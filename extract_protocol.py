#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""从压缩过的 JS 里挖协议实现：按锚点输出宽上下文 + 平衡函数体。

用法:
  python extract_protocol.py <js文件> --anchors lanyi,0xc0,batteryLevel --out p.txt
  python extract_protocol.py <js文件> --funcs getBattery,setDpi --out p.txt
"""
from __future__ import annotations

import argparse
import re


def wide_context(text, pos, before=1200, after=2000):
    s = max(0, pos - before)
    return text[s:pos + after].replace("\r", "")


def balanced_body(text, open_index, max_len=6000):
    """从 open_index 处的 '{' 开始取平衡花括号内容。"""
    depth = 0
    i = open_index
    while i < len(text) and i - open_index < max_len:
        c = text[i]
        if c == "{":
            depth += 1
        elif c == "}":
            depth -= 1
            if depth == 0:
                return text[open_index:i + 1]
        i += 1
    return text[open_index:open_index + max_len]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("jsfile")
    ap.add_argument("--anchors", default="")
    ap.add_argument("--funcs", default="")
    ap.add_argument("--out", default="protocol.txt")
    ap.add_argument("--max", type=int, default=6)
    args = ap.parse_args()

    with open(args.jsfile, "rb") as fh:
        text = fh.read().decode("utf-8", "replace")

    with open(args.out, "w", encoding="utf-8") as out:
        def w(*a):
            out.write(" ".join(str(x) for x in a) + "\n")

        w("### 文件 %s (%d 字符)" % (args.jsfile, len(text)))

        for anchor in [a for a in args.anchors.split(",") if a]:
            hits = [m.start() for m in re.finditer(re.escape(anchor), text)]
            w("")
            w("=" * 100)
            w("### 锚点 %r  共 %d 处" % (anchor, len(hits)))
            for pos in hits[: args.max]:
                w("-" * 100)
                w(wide_context(text, pos))

        for fn in [f for f in args.funcs.split(",") if f]:
            # 匹配 fn( ... ){ body }
            pat = re.compile(re.escape(fn) + r"\s*\([^)]*\)\s*\{")
            hits = list(pat.finditer(text))
            w("")
            w("=" * 100)
            w("### 函数 %r 定义 %d 处" % (fn, len(hits)))
            for m in hits[: args.max]:
                brace = text.find("{", m.end() - 1)
                w("-" * 100)
                w("位置 @%d" % m.start())
                w(balanced_body(text, brace))
    print("写入 %s" % args.out)


if __name__ == "__main__":
    main()
