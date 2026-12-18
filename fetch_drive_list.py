#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""抓取前行者官网驱动页，列出所有产品驱动文件（正确 UTF-8 解码），并标出可能与 GS02 相关的。

用法: python fetch_drive_list.py [--out drive-list.txt]
"""
from __future__ import annotations

import argparse
import re
import urllib.request

URL = "https://www.eweadn.cn/drive/index.html"
UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default="drive-list.txt")
    args = ap.parse_args()

    req = urllib.request.Request(URL, headers=UA)
    with urllib.request.urlopen(req, timeout=60) as r:
        html = r.read().decode("utf-8", "replace")
    print("页面 %d 字符" % len(html))

    # 提取所有 file.eweadn.cn 链接
    urls = sorted(set(re.findall(r'https://file\.eweadn\.cn/[^\s"\'<>\\]+', html)))
    print("共 %d 个下载链接" % len(urls))

    lines = []
    for u in urls:
        name = u.rsplit("/", 1)[-1]
        mark = ""
        if re.search(r'GS02|GSO2|GS-?0?2|ZN90|249A|2\.4G|dongle', u, re.I):
            mark = "   <<< 关键"
        lines.append("%-100s %s" % (u, mark))

    with open(args.out, "w", encoding="utf-8") as fh:
        fh.write("共 %d 个下载链接\n\n" % len(urls))
        fh.write("\n".join(lines) + "\n")

    # 也把 GS / 鼠标相关的挑出来打印
    print()
    print("=== 含 GS / 2.4G / dongle / ZN90 的条目 ===")
    for l in lines:
        if l.strip().endswith("<<< 关键"):
            print("  " + l)
    print()
    print("=== 文件名含'鼠标'的条目 ===")
    for u in urls:
        if "鼠标" in u or "榧犳爣" in u:
            print("  " + u)
    print("明细写入 %s" % args.out)


if __name__ == "__main__":
    main()
