#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""在 JS bundle 中按关键词精确搜索并输出小段上下文（UTF-8 报告）。

用法: python find_in_js.py <目录> --out r.txt --terms 9369,23599,XCTECH,reqLen
"""
from __future__ import annotations

import argparse
import os

DEFAULT_TERMS = ["9369", "23599", "0x249a", "0x249A", "249a", "249A",
                 "5c2f", "5C2F", "XCTECH", "xctech", "Wireless-Receiver",
                 "reqLen", "battery", "电量", "dpi", "DPI"]


def iter_files(target):
    if os.path.isfile(target):
        yield target
        return
    for dirpath, _d, files in os.walk(target):
        for f in files:
            yield os.path.join(dirpath, f)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("target")
    ap.add_argument("--out", default="find-report.txt")
    ap.add_argument("--terms", default="")
    ap.add_argument("--before", type=int, default=200)
    ap.add_argument("--after", type=int, default=300)
    ap.add_argument("--max", type=int, default=6)
    args = ap.parse_args()
    terms = [t for t in (args.terms.split(",") if args.terms else DEFAULT_TERMS) if t]

    with open(args.out, "w", encoding="utf-8") as out:
        def w(*a):
            out.write(" ".join(str(x) for x in a) + "\n")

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
            for term in terms:
                idx = 0
                count = 0
                found = 0
                while True:
                    i = text.find(term, idx)
                    if i < 0:
                        break
                    found += 1
                    idx = i + 1
                if not found:
                    continue
                w("--- 关键词 %r: %d 处" % (term, found))
                idx = 0
                shown = 0
                while shown < args.max:
                    i = text.find(term, idx)
                    if i < 0:
                        break
                    s = max(0, i - args.before)
                    snippet = text[s:i + args.after].replace("\n", "\\n").replace("\r", "")
                    w("    @%d ...%s..." % (i, snippet))
                    idx = i + 1
                    shown += 1
    print("报告写入 %s" % args.out)


if __name__ == "__main__":
    main()
