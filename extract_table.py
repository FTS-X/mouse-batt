#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""导出网页版 HUB 里的设备配置表，并定位我们的设备与其协议模块。

用法: python extract_table.py <js文件> --out table.txt
"""
from __future__ import annotations

import argparse
import re

OUR_VID = 9370    # 0x249A
OUR_PID = 23599   # 0x5C2F
OUR_USAGE_PAGE = 0xFF01  # 65281
OUR_USAGE = 0x10         # 16


def find_object_spans(text: str, key: str, max_len: int = 4000):
    """找出包含 key 的平衡花括号对象，并返回 (start, end, 文本)。"""
    out = []
    for m in re.finditer(re.escape(key), text):
        i = m.start()
        # 向左找 '{'
        s = text.rfind("{", max(0, i - 1500), i)
        if s < 0:
            continue
        depth = 0
        j = s
        end = None
        while j < len(text) and j - s < max_len:
            c = text[j]
            if c == "{":
                depth += 1
            elif c == "}":
                depth -= 1
                if depth == 0:
                    end = j + 1
                    break
            j += 1
        if end:
            out.append((s, end, text[s:end]))
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("jsfile")
    ap.add_argument("--out", default="table.txt")
    args = ap.parse_args()

    with open(args.jsfile, "rb") as fh:
        text = fh.read().decode("utf-8", "replace")

    with open(args.out, "w", encoding="utf-8") as out:
        def w(*a):
            out.write(" ".join(str(x) for x in a) + "\n")

        # 所有形如 {vendorId:...,productId:...} 的条目
        entries = []
        for m in re.finditer(r"vendorId\s*:\s*(\d+)", text):
            s = text.rfind("{", max(0, m.start() - 2000), m.start())
            if s < 0:
                continue
            depth = 0
            j = s
            while j < len(text) and j - s < 4000:
                if text[j] == "{":
                    depth += 1
                elif text[j] == "}":
                    depth -= 1
                    if depth == 0:
                        break
                j += 1
            entries.append(text[s:j + 1])
        uniq = []
        seen = set()
        for e in entries:
            if e in seen:
                continue
            seen.add(e)
            uniq.append(e)
        w("### 设备表条目总数(去重) %d" % len(uniq))
        w("")

        w("### 1) 与我们设备相关的条目")
        w("")
        for e in uniq:
            hit = []
            if re.search(r"vendorId\s*:\s*%d\b" % OUR_VID, e):
                hit.append("VID=%d" % OUR_VID)
            if re.search(r"productId\s*:\s*%d\b" % OUR_PID, e):
                hit.append("PID=%d" % OUR_PID)
            if re.search(r"usagePage\s*:\s*%d\b" % OUR_USAGE_PAGE, e):
                hit.append("usagePage=0xFF01")
            if re.search(r"usage\s*:\s*%d\b" % OUR_USAGE, e):
                hit.append("usage=16")
            if "Wireless-Receiver" in e or "XCTECH" in e:
                hit.append("名称匹配")
            if hit:
                w("  [%s] %s" % (", ".join(hit), e[:1200]))
                w("")

        w("### 2) 所有 solutionRovider 取值统计")
        provs = re.findall(r"solutionRovider\s*:\s*\"([^\"]+)\"", text)
        from collections import Counter
        for k, v in Counter(provs).most_common():
            w("    %-16s %d" % (k, v))
        w("")

        w("### 3) 全部条目（压缩为一行，便于检索）")
        for e in uniq:
            vid = re.search(r"vendorId\s*:\s*(\d+)", e)
            pid = re.search(r"productId\s*:\s*(\d+)", e)
            name = re.search(r'productName\s*:\s*"([^"]*)"', e)
            dev = re.search(r'deviceId\s*:\s*"([^"]*)"', e)
            prov = re.search(r'solutionRovider\s*:\s*"([^"]*)"', e)
            up = re.search(r"usagePage\s*:\s*(\d+)", e)
            us = re.search(r"\busage\s*:\s*(\d+)", e)
            w("    vid=%-6s pid=%-6s prov=%-8s up=%-6s us=%-4s name=%-26s dev=%s"
              % (vid.group(1) if vid else "?", pid.group(1) if pid else "?",
                 prov.group(1) if prov else "?", up.group(1) if up else "-",
                 us.group(1) if us else "-", (name.group(1) if name else "")[:26],
                 dev.group(1) if dev else "-"))
    print("写入 %s" % args.out)


if __name__ == "__main__":
    main()
