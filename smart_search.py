#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""智能搜索：按"字节值/关键词"定位位置，仅保留上下文命中过滤词的那些，输出宽上下文。

用法:
  python smart_search.py <js文件> --anchor 192 --filter "battery|charge|level|dpi|report" --out x.txt
"""
from __future__ import annotations

import argparse
import re


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("jsfile")
    ap.add_argument("--anchor", required=True)
    ap.add_argument("--filter", default="")
    ap.add_argument("--before", type=int, default=500)
    ap.add_argument("--after", type=int, default=900)
    ap.add_argument("--max", type=int, default=25)
    ap.add_argument("--out", default="smart.txt")
    args = ap.parse_args()

    with open(args.jsfile, "rb") as fh:
        text = fh.read().decode("utf-8", "replace")
    filt = re.compile(args.filter, re.I) if args.filter else None

    hits = [m.start() for m in re.finditer(re.escape(args.anchor), text)]
    kept = []
    for pos in hits:
        s = max(0, pos - args.before)
        e = pos + args.after
        win = text[s:e]
        if filt and not filt.search(win):
            continue
        kept.append((pos, win.replace("\r", "")))

    with open(args.out, "w", encoding="utf-8") as out:
        out.write("### %s 锚点=%r 总命中=%d 过滤后=%d\n" % (args.jsfile, args.anchor, len(hits), len(kept)))
        for i, (pos, win) in enumerate(kept[: args.max]):
            out.write("\n" + "-" * 100 + "\n")
            out.write("### [%d] @%d\n" % (i + 1, pos))
            out.write(win + "\n")
    print("锚点 %r: 总 %d 命中，过滤后 %d，写入 %s" % (args.anchor, len(hits), len(kept), args.out))


if __name__ == "__main__":
    main()
