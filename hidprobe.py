#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""HID 侦察工具：枚举接口、解析报告描述符、读取 feature 报告、监听 input 报告。

用法：
  python hidprobe.py list                 # 列出所有 HID 接口
  python hidprobe.py list --vid a8a5      # 只看某个 VID
  python hidprobe.py json > devices.json  # 导出全部元数据
  python hidprobe.py desc                 # 打印报告描述符（十六进制 + 解析摘要）
  python hidprobe.py caps                 # 打印 Value Caps（字段级能力）
  python hidprobe.py read  --report-id 5  # 读一次 feature 报告
  python hidprobe.py scan                 # 读遍描述符里声明的所有 feature 报告
  python hidprobe.py listen --seconds 20  # 监听 interrupt IN 报告（看有没有主动上报电量）
"""
from __future__ import annotations

import argparse
import json
import sys
import time

# 注意：不要强行把 stdout 改成 UTF-8。Windows 控制台默认 cp936，
# 这里保持默认编码，交给外层重定向（Get-Content / Out-File）处理。
import hidwin
import hidrd


def parse_id(s: str) -> int:
    return int(s, 16) if s.lower().startswith(("0x",)) or any(c in "abcdefABCDEF" for c in s) else int(s)


class _Tee:
    """把输出同时写到 UTF-8 文件和控制台（控制台转成纯 ASCII 转义，避免三方编码打架）。"""

    def __init__(self, path: str):
        self._f = open(path, "w", encoding="utf-8")
        self._raw = sys.__stdout__

    def write(self, s: str):
        self._f.write(s)
        try:
            self._raw.write(s.encode("ascii", "backslashreplace").decode("ascii"))
        except Exception:
            pass
        return len(s)

    def flush(self):
        try:
            self._f.flush()
            self._raw.flush()
        except Exception:
            pass

    def close(self):
        try:
            self._f.close()
        except Exception:
            pass


def dev_label(d: dict) -> str:
    vid = d.get("vid")
    pid = d.get("pid")
    return "%04X:%04X" % (vid or 0, pid or 0)


def cmd_list(args):
    devs = hidwin.enumerate_all()
    if args.vid:
        devs = [d for d in devs if d.get("vid") == parse_id(args.vid)]
    if args.pid:
        devs = [d for d in devs if d.get("pid") == parse_id(args.pid)]
    devs.sort(key=lambda d: (d.get("vid", 0), d.get("pid", 0),
                             d.get("usage_page", 0), d.get("usage", 0)))
    print("共 %d 个 HID 接口" % len(devs))
    print("=" * 118)
    print("%-9s %-7s %-7s %-6s %-6s %-24s %-24s %s"
          % ("VID:PID", "UP", "Usage", "in", "out", "feat", "product", "路径后缀"))
    print("-" * 118)
    for d in devs:
        tail = d["path"].split("#")[-2] if "#" in d["path"] else d["path"]
        print("%-9s %-7s %-7s %-6s %-6s %-24s %-24s %s"
              % (dev_label(d),
                 "%04X" % d.get("usage_page", 0),
                 "%04X" % d.get("usage", 0),
                 d.get("in_len", "-"),
                 d.get("out_len", "-"),
                 "%s n=%s" % (d.get("feat_len", "-"), d.get("n_feature_value_caps", "-")),
                 (d.get("product") or d.get("error") or "")[:24],
                 tail))
    print("=" * 118)
    # 汇总
    from collections import Counter
    c = Counter(dev_label(d) for d in devs)
    print("按设备统计：", dict(c))


def cmd_json(args):
    devs = hidwin.enumerate_all()
    for d in devs:
        d.pop("_preparsed", None)
        d.pop("_handle", None)
        d.pop("report_descriptor", None)
    print(json.dumps(devs, ensure_ascii=False, indent=2, default=str))


def _targets(args):
    vid = parse_id(args.vid) if args.vid else None
    pid = parse_id(args.pid) if args.pid else None
    devs = hidwin.find(vid, pid, want_value_caps=bool(getattr(args, "value_caps", False)))
    if not devs:
        print("!! 没找到匹配的 HID 接口 (vid=%s pid=%s)" % (args.vid, args.pid))
    return devs


def cmd_desc(args):
    devs = _targets(args)
    for d in devs:
        print("=" * 118)
        print("设备 %s  UP=%04X Usage=%04X  len(in/out/feat)=%s/%s/%s"
              % (dev_label(d), d.get("usage_page", 0), d.get("usage", 0),
                 d.get("in_len"), d.get("out_len"), d.get("feat_len")))
        print("product=%r manufacturer=%r serial=%r"
              % (d.get("product"), d.get("manufacturer"), d.get("serial")))
        print("path=%s" % d["path"])
        raw = d.get("report_descriptor") or hidwin.get_report_descriptor_bytes(d["path"])
        if not raw:
            print("  (没拿到报告描述符)")
            continue
        print("  报告描述符共 %d 字节 (来源: IOCTL_HID_GET_REPORT_DESCRIPTOR)")
        p = hidrd.parse(raw)
        print("  解析摘要：")
        print(hidrd.summarize(p))
        cols = p["collections"]
        if cols:
            print("  集合 (UsagePage:Usage)：")
            seen = []
            for c in cols:
                t = (c["usage_page"], c["usage"])
                if t not in seen:
                    seen.append(t)
            for up, u in seen:
                print("     %s : %s" % (hidrd.USAGE_PAGES.get(up, "%04X" % up), hidrd._usage_name(up, u)))
        print("  出现的 UsagePage：%s"
              % ", ".join("%04X(%s)" % (up, hidrd.USAGE_PAGES.get(up, "?"))
                          for up in sorted({u for u, _ in p["usages_seen"]})))
        print("  ---- 原始字节 ----")
        print(hidrd.hexdump(raw))
        print()


def cmd_caps(args):
    for d in _targets(args):
        print("=" * 118)
        print("设备 %s UP=%04X Usage=%04X" % (dev_label(d), d.get("usage_page", 0), d.get("usage", 0)))
        for key, title in (("feature_value_caps", "Feature"),
                           ("input_value_caps", "Input"),
                           ("output_value_caps", "Output")):
            caps = d.get(key) or []
            print("  -- %s 字段 (%d) --" % (title, len(caps)))
            for c in caps:
                print("     page=%-22s reportID=0x%02X usages=%-22s bits=%d count=%d logical=[%s..%s]"
                      % (hidrd.USAGE_PAGES.get(c["usage_page"], "%04X" % c["usage_page"]),
                         c["report_id"], c["usages"], c["bit_size"], c["report_count"],
                         c["logical_min"], c["logical_max"]))


def _declared_feature_ids(d: dict):
    raw = d.get("report_descriptor")
    if not raw:
        return {}
    p = hidrd.parse(raw)
    out: dict[int, int] = {}
    for r in p["reports"]:
        if r["kind"] == "Feature":
            rid = r["report_id"]
            out[rid] = out.get(rid, 0) + r["bits"]
    return out


def cmd_read(args):
    rid = parse_id(args.report_id)
    for d in _targets(args):
        if not d.get("feat_len"):
            print("%s 没有 feature 报告，跳过" % dev_label(d))
            continue
        length = args.len or d["feat_len"]
        try:
            with hidwin.HidDevice(d["path"]) as h:
                data = h.get_feature(rid, length)
            print("%s UP=%04X ReportID=0x%02X -> %s" % (dev_label(d), d.get("usage_page", 0), rid,
                                                        data.hex(" ")))
        except Exception as e:
            print("%s UP=%04X ReportID=0x%02X -> 失败: %s" % (dev_label(d), d.get("usage_page", 0), rid, e))


def cmd_scan(args):
    for d in _targets(args):
        if not d.get("feat_len"):
            print("%s UP=%04X: 没有 feature 报告，跳过" % (dev_label(d), d.get("usage_page", 0)))
            continue
        ids = _declared_feature_ids(d)
        print("=" * 118)
        print("设备 %s UP=%04X Usage=%04X feat_len=%d 描述符声明的 Feature ReportID: %s"
              % (dev_label(d), d.get("usage_page", 0), d.get("usage", 0), d["feat_len"],
                 ["0x%02X" % i for i in sorted(ids)] or "(无)"))
        try:
            with hidwin.HidDevice(d["path"]) as h:
                for rid in sorted(ids):
                    length = max(d["feat_len"], (ids[rid] + 7) // 8 + 1)
                    sys.stdout.write("   ID=0x%02X len=%d ... " % (rid, length))
                    sys.stdout.flush()
                    t0 = time.time()
                    try:
                        data = h.get_feature(rid, length)
                        dt = (time.time() - t0) * 1000
                        nz = [(i, b) for i, b in enumerate(data) if b]
                        print("%.0fms  %s  非零字节=%s" % (dt, data.hex(" "), nz))
                    except Exception as e:
                        print("失败: %s" % e)
        except Exception as e:
            print("  打开设备失败: %s" % e)


def cmd_listen(args):
    secs = args.seconds
    for d in _targets(args):
        if not d.get("in_len"):
            print("%s 没有 input 报告，跳过" % dev_label(d))
            continue
        print("=" * 118)
        print("监听 %s UP=%04X Usage=%04X in_len=%d，共 %d 秒"
              % (dev_label(d), d.get("usage_page", 0), d.get("usage", 0), d["in_len"], secs))
        try:
            with hidwin.HidDevice(d["path"]) as h:
                h.get_input_report  # noqa
                t_end = time.time() + secs
                n = 0
                while time.time() < t_end:
                    try:
                        data = h.read_input(d["in_len"], timeout_ms=1000)
                        n += 1
                        print("  %s  %s" % (time.strftime("%H:%M:%S"), data.hex(" ")))
                    except TimeoutError:
                        pass
                print("  共收到 %d 个报告" % n)
        except Exception as e:
            print("  打开设备失败: %s" % e)


def main():
    ap = argparse.ArgumentParser(description="HID 侦察工具（纯 ctypes）")
    ap.add_argument("--vid", help="过滤 VID，如 a8a5")
    ap.add_argument("--pid", help="过滤 PID，如 2255")
    ap.add_argument("--out", help="把所有输出写成 UTF-8 日志文件（控制台只显示 ASCII 转义）")
    sub = ap.add_subparsers(dest="cmd", required=True)

    p = sub.add_parser("list", help="列出 HID 接口")
    p.add_argument("--vid"); p.add_argument("--pid")
    p.set_defaults(func=cmd_list)

    p = sub.add_parser("json", help="导出 JSON")
    p.set_defaults(func=cmd_json)

    for name, fn in (("desc", cmd_desc), ("caps", cmd_caps), ("scan", cmd_scan)):
        p = sub.add_parser(name)
        p.add_argument("--vid"); p.add_argument("--pid")
        p.add_argument("--hex", action="store_true", help="打印描述符原始字节")
        if name == "caps":
            p.add_argument("--value-caps", action="store_true",
                           help="真的调用 HidP_GetValueCaps（部分厂商集合会崩溃，慎用）")
        p.set_defaults(func=fn)

    p = sub.add_parser("read")
    p.add_argument("--vid"); p.add_argument("--pid")
    p.add_argument("--report-id", required=True)
    p.add_argument("--len", type=int)
    p.set_defaults(func=cmd_read)

    p = sub.add_parser("listen")
    p.add_argument("--vid"); p.add_argument("--pid")
    p.add_argument("--seconds", type=int, default=20)
    p.set_defaults(func=cmd_listen)

    args = ap.parse_args()
    if getattr(args, "out", None):
        sys.stdout = _Tee(args.out)
    args.func(args)


if __name__ == "__main__":
    main()
