#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""定向分析网页版 HUB 的 JS bundle：
  1) 提取设备表 {vendorId, productId, reqLen, ...} —— 找我们的 249A:5C2F 与 reqLen:33
  2) 提取含 170(0xAA)/221(0xDD) 的字节数组字面量 —— 找命令帧模板
  3) 提取 sendReport / receiveReport / checksum 相关代码上下文
结果写入 UTF-8 文件，避免控制台编码问题。

用法: python analyze_js.py <目录或文件> --out report.txt
"""
from __future__ import annotations

import argparse
import os
import re

OUR_VID = 0x249A   # 9369
OUR_PID = 0x5C2F   # 23599


def iter_files(target):
    if os.path.isfile(target):
        yield target
        return
    for dirpath, _d, files in os.walk(target):
        for f in files:
            if f.lower().endswith((".js", ".html", ".json", ".css", ".txt")):
                yield os.path.join(dirpath, f)


def ctx(text, pos, before=180, after=260):
    s = max(0, pos - before)
    return text[s:pos + after].replace("\n", "\\n").replace("\r", "")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("target")
    ap.add_argument("--out", default="js-report.txt")
    ap.add_argument("--max", type=int, default=40)
    args = ap.parse_args()

    out = open(args.out, "w", encoding="utf-8")
    def w(*a):
        out.write(" ".join(str(x) for x in a) + "\n")

    dev_re = re.compile(r"\{[^{}]*?vendorId\s*:\s*(\d+)[^{}]*?productId\s*:\s*(\d+)[^{}]*?\}")
    vid_re = re.compile(r"vendorId\s*:\s*(\d+)")
    pid_re = re.compile(r"productId\s*:\s*(\d+)")
    req_re = re.compile(r"reqLen\s*:\s*(\d+)")
    our_re = re.compile(r"\b%d\b|\b%d\b|\b%d\b|\b%d\b" % (OUR_VID, OUR_PID, 0x249A, 0x5C2F))
    aa_dd_re = re.compile(r"[\[,]\s*(?:0x0?a|10)\s*,\s*(?:0x?a?a|170)\s*,\s*(?:0xff|255)\s*,\s*(?:0x?dd|221)\b", re.I)
    b_arr_re = re.compile(r"\[(?:\s*(?:0x[0-9a-f]{1,2}|\d{1,3})\s*,){6,}(?:\s*(?:0x[0-9a-f]{1,2}|\d{1,3})\s*)\]", re.I)
    send_re = re.compile(r"sendReport|sendFeatureReport|receiveReport|oninputreport", re.I)
    cksum_re = re.compile(r"checksum|checkSum|CheckSum|校验|0xff\s*-\s*|255\s*-", re.I)
    dpi_re = re.compile(r"dpi|DPI")

    for path in iter_files(args.target):
        try:
            with open(path, "rb") as fh:
                raw = fh.read()
        except OSError:
            continue
        if not raw:
            continue
        try:
            text = raw.decode("utf-8")
        except UnicodeDecodeError:
            text = raw.decode("latin-1")
        w("=" * 110)
        w("文件 %s (%d 字符)" % (path, len(text)))

        # 1) 设备表
        devs = []
        for m in dev_re.finditer(text):
            vid, pid = int(m.group(1)), int(m.group(2))
            reqm = req_re.search(m.group(0))
            devs.append((vid, pid, int(reqm.group(1)) if reqm else None, m.start()))
        w("--- 设备表条目 %d 个 (去重) ---" % len(devs))
        seen = set()
        for vid, pid, req, pos in devs:
            key = (vid, pid, req)
            if key in seen:
                continue
            seen.add(key)
            mark = "  <<< 我们的设备!" if (vid == OUR_VID and pid == OUR_PID) else ""
            w("    vendorId=%d(0x%04X) productId=%d(0x%04X) reqLen=%s%s"
              % (vid, vid, pid, pid, req, mark))
        if not devs:
            w("    (没匹配到结构化条目，改为统计字段出现次数)")
            w("    vendorId 出现 %d 次, productId %d 次, reqLen %d 次"
              % (len(vid_re.findall(text)), len(pid_re.findall(text)), len(req_re.findall(text))))
            w("    reqLen 取值: %s" % sorted(set(int(x) for x in req_re.findall(text))))

        # 2) 我们的 VID/PID
        hits = list(our_re.finditer(text))
        w("--- 出现我们的 VID/PID 数字 %d 处 ---" % len(hits))
        for m in hits[: args.max]:
            w("    @%d ...%s..." % (m.start(), ctx(text, m.start())))

        # 3) 含 AA FF DD 的帧头数组
        hits = list(aa_dd_re.finditer(text))
        w("--- 疑似帧头 [.., AA, FF, DD] %d 处 ---" % len(hits))
        for m in hits[: args.max]:
            w("    @%d ...%s..." % (m.start(), ctx(text, m.start())))

        # 4) 长度>=7 的字节数组（可能有命令表）
        arrs = list(b_arr_re.finditer(text))
        interesting = [a for a in arrs if "170" in a.group(0) or "0xaa" in a.group(0).lower()]
        w("--- 字节数组字面量 %d 个，其中含 AA 的 %d 个 ---" % (len(arrs), len(interesting)))
        for m in interesting[: args.max]:
            w("    @%d %s" % (m.start(), m.group(0)[:300]))
        w("    前 12 个字节数组样例：")
        for m in arrs[:12]:
            w("      @%d %s" % (m.start(), m.group(0)[:220]))

        # 5) sendReport 上下文
        hits = list(send_re.finditer(text))
        w("--- sendReport/receiveReport %d 处 ---" % len(hits))
        for m in hits[:8]:
            w("    @%d ...%s..." % (m.start(), ctx(text, m.start())))

        # 6) 校验和代码
        hits = list(cksum_re.finditer(text))
        w("--- 校验和相关 %d 处（前 10） ---" % len(hits))
        for m in hits[:10]:
            w("    @%d ...%s..." % (m.start(), ctx(text, m.start(), 120, 160)))

        # 7) dpi
        hits = list(dpi_re.finditer(text))
        w("--- dpi 相关 %d 处（前 12） ---" % len(hits))
        for m in hits[:12]:
            w("    @%d ...%s..." % (m.start(), ctx(text, m.start(), 120, 160)))

    out.close()
    print("报告已写入 %s" % args.out)


if __name__ == "__main__":
    main()
