#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""在网页版 HUB 的 JS bundle 里搜索 HID 协议特征。

用法: python grep_js.py <文件或目录> [--max 6] [--ctx 200]
"""
from __future__ import annotations

import argparse
import os
import re
import sys

# 每项: (显示名, 正则)
PATTERNS = [
    ("WebHID设备过滤", r"requestDevice"),
    ("HID过滤器", r"filters\s*:\s*\["),
    ("vendorId", r"vendorId\s*:"),
    ("productId", r"productId\s*:"),
    ("usagePage", r"usagePage\s*:"),
    ("本设备VID 9369/0x249a", r"9369|0x249a|0x249A"),
    ("本设备PID 23599/0x5c2f", r"23599|0x5c2f|0x5C2F"),
    ("帧头 170(0xAA)", r"\b170\b|0xaa|0xAA"),
    ("帧标记 221(0xDD)", r"\b221\b|0xdd|0xDD"),
    ("字节数组 10,170", r"10\s*,\s*170"),
    ("字节数组 255,221", r"255\s*,\s*221"),
    ("checksum", r"checksum|checkSum|CheckSum"),
    ("crc", r"\bcrc\b|CRC"),
    ("校验(中文)", r"校验"),
    ("battery", r"battery|Battery|BATTERY"),
    ("电量(中文)", r"电量"),
    ("dpi", r"\bdpi\b|DPI|Dpi"),
    ("sendReport/write", r"sendReport|outputReport|write\s*\("),
    ("receiveReport", r"inputreport|receiveReport|oninputreport"),
    ("magic 0x0A", r"\b10\s*,\s*170\s*,\s*255\s*,\s*221\b"),
    ("33字节", r"\b33\b"),
    ("帧头字符串", r"AAFFDD|0aAAffDD"),
]


def iter_files(target: str):
    if os.path.isfile(target):
        yield target
        return
    for dirpath, _d, files in os.walk(target):
        for f in files:
            yield os.path.join(dirpath, f)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("target")
    ap.add_argument("--max", type=int, default=6, help="每种模式每个文件最多打印几条")
    ap.add_argument("--ctx", type=int, default=180)
    args = ap.parse_args()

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
        print("=" * 112)
        print("文件 %s  (%d 字符)" % (path, len(text)))
        for name, pat in PATTERNS:
            try:
                rx = re.compile(pat)
            except re.error:
                continue
            hits = list(rx.finditer(text))
            if not hits:
                continue
            print("  --- %s : %d 处" % (name, len(hits)))
            for m in hits[: args.max]:
                s = max(0, m.start() - args.ctx)
                snippet = text[s:m.end() + args.ctx].replace("\n", "\\n")
                print("      @%d  ...%s..." % (m.start(), snippet))
            if len(hits) > args.max:
                print("      (还有 %d 处未显示)" % (len(hits) - args.max))


if __name__ == "__main__":
    main()
