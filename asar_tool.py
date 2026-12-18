#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""Electron app.asar 解析 / 搜索 / 提取（纯 Python，无需 npm 包）。

asar 布局:
    [0:4]   UInt32LE = 4
    [4:8]   UInt32LE = headerSize
    [8:12]  UInt32LE = payloadSize
    [12:16] UInt32LE = jsonSize
    [16:16+jsonSize] JSON 目录树
    数据区起点 = 8 + headerSize，文件 offset 相对于数据区

用法:
  python asar_tool.py list  <app.asar> [--filter js]
  python asar_tool.py grep  <app.asar> --patterns "XCTECH,249A,9370,23599" [--ext js]
  python asar_tool.py x     <app.asar> --name out/renderer/index.html --out dir
"""
from __future__ import annotations

import argparse
import json
import os
import re
import struct
import sys


class Asar:
    def __init__(self, path: str):
        self.path = path
        with open(path, "rb") as fh:
            head = fh.read(16)
            _a, header_size, _b, json_size = struct.unpack("<IIII", head)
            raw = fh.read(json_size)
            self.header = json.loads(raw.decode("utf-8"))
            self.data_start = 8 + header_size
        self.files: list[tuple[str, int, int]] = []   # (name, offset, size)
        self._walk(self.header.get("files", {}), "")
        self.files.sort(key=lambda x: -x[2])

    def _walk(self, node: dict, prefix: str):
        for name, info in node.items():
            full = (prefix + "/" + name) if prefix else name
            if "files" in info:
                self._walk(info["files"], full)
            else:
                self.files.append((full, int(info.get("offset", 0)), int(info.get("size", 0))))

    def read(self, offset: int, size: int) -> bytes:
        with open(self.path, "rb") as fh:
            fh.seek(self.data_start + offset)
            return fh.read(size)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("cmd", choices=["list", "grep", "x"])
    ap.add_argument("asar")
    ap.add_argument("--filter", default="")
    ap.add_argument("--ext", default="")
    ap.add_argument("--patterns", default="")
    ap.add_argument("--name", default="")
    ap.add_argument("--out", default="asar_out")
    ap.add_argument("--ctx", type=int, default=220)
    ap.add_argument("--max", type=int, default=6)
    ap.add_argument("--big", type=int, default=40)
    args = ap.parse_args()

    a = Asar(args.asar)
    print("asar 文件总数: %d，数据区起点: %d" % (len(a.files), a.data_start))

    if args.cmd == "list":
        if args.filter:
            hits = [f for f in a.files if re.search(args.filter, f[0], re.I)]
        else:
            hits = a.files
        print("匹配 %d 个，显示最大的 %d 个：" % (len(hits), args.big))
        for n, o, s in hits[: args.big]:
            print("   %-70s %10d B" % (n, s))

    elif args.cmd == "grep":
        pats = [p for p in args.patterns.split(",") if p]
        exts = [e.strip() for e in args.ext.split(",") if e.strip()] or [".js", ".json", ".html", ".txt"]
        print("搜索 %d 个模式，扩展名过滤: %s" % (len(pats), exts))
        total = 0
        for name, off, size in a.files:
            if not any(name.lower().endswith(e) for e in exts):
                continue
            if size > 200 * 1024 * 1024:
                continue
            try:
                data = a.read(off, size)
            except OSError:
                continue
            try:
                text = data.decode("utf-8")
            except UnicodeDecodeError:
                text = data.decode("latin-1")
            for p in pats:
                if p not in text:
                    continue
                total += 1
                print("=" * 100)
                print("文件 %s (%d B) 命中 %r" % (name, size, p))
                idx = 0
                shown = 0
                while shown < args.max:
                    i = text.find(p, idx)
                    if i < 0:
                        break
                    s = max(0, i - args.ctx)
                    print("   @%d ...%s..." % (i, text[s:i + args.ctx].replace("\n", " ")))
                    idx = i + 1
                    shown += 1
        print("命中总次数: %d" % total)

    else:  # x
        if not args.name:
            print("需要 --name")
            return
        want = args.name.replace("\\", "/").lstrip("/")
        for name, off, size in a.files:
            if name == want or name.endswith("/" + want) or name == want:
                dst = os.path.join(args.out, name.replace("/", os.sep))
                os.makedirs(os.path.dirname(dst), exist_ok=True)
                with open(dst, "wb") as fh:
                    fh.write(a.read(off, size))
                print("已提取 %s (%d B) -> %s" % (name, size, dst))
                return
        print("没找到 %s" % want)


if __name__ == "__main__":
    main()
