#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""极简 JS 反混淆/美化：在 ; { } 后断行并缩进，便于阅读压缩过的协议代码。

用法: python beautify.py <输入.js> <输出.js>
"""
from __future__ import annotations

import sys


def beautify(src: str) -> str:
    out = []
    indent = 0
    i = 0
    n = len(src)
    in_str = None
    while i < n:
        c = src[i]
        if in_str:
            out.append(c)
            if c == "\\":
                if i + 1 < n:
                    out.append(src[i + 1])
                    i += 2
                    continue
            elif c == in_str:
                in_str = None
            i += 1
            continue
        if c in "\"'`":
            in_str = c
            out.append(c)
            i += 1
            continue
        if c == ";":
            out.append(";\n" + "  " * indent)
        elif c == "{":
            indent += 1
            out.append("{\n" + "  " * indent)
        elif c == "}":
            indent = max(0, indent - 1)
            out.append("\n" + "  " * indent + "}")
        elif c == "\n":
            out.append(" ")
        else:
            out.append(c)
        i += 1
    text = "".join(out)
    # 折叠多余空行
    lines = [ln.rstrip() for ln in text.split("\n")]
    res = []
    blank = 0
    for ln in lines:
        if not ln.strip():
            blank += 1
            if blank > 1:
                continue
        else:
            blank = 0
        res.append(ln)
    return "\n".join(res)


def main():
    src = open(sys.argv[1], "r", encoding="utf-8", errors="replace").read()
    dst = beautify(src)
    open(sys.argv[2], "w", encoding="utf-8").write(dst)
    print("%s -> %s  (%d -> %d 行)" % (sys.argv[1], sys.argv[2],
                                       src.count("\n") + 1, dst.count("\n") + 1))


if __name__ == "__main__":
    main()
