#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""解析网页版 HUB 的 webpack 分包表，下载全部 chunk，并标记含协议关键词的 chunk。

用法: python fetch_chunks.py [--base https://new-hub.eweadn.cn] [--dir webhub/chunks]
"""
from __future__ import annotations

import argparse
import os
import re
import urllib.request
from collections import Counter

RUNTIME = r"webhub\_main.dc95903b1384ea3c21d0.js"
KEYWORDS = ["battery", "Battery", "dpi", "DPI", "电量", "lanyi", "freq",
            "checksum", "sendReport", "sendFeatureReport", "0xc0", "0xC0",
            "170", "221", "reply", "parseReport", "getBattery"]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--base", default="https://new-hub.eweadn.cn")
    ap.add_argument("--dir", default="webhub/chunks")
    ap.add_argument("--runtime", default=RUNTIME)
    args = ap.parse_args()
    os.makedirs(args.dir, exist_ok=True)

    with open(args.runtime, "r", encoding="utf-8", errors="replace") as fh:
        rt = fh.read()

    # 名称表：({482:"sdk-kbd-dakai",...}[e]||e)
    names = {}
    m = re.search(r'\[e\]\|\|e\)\+"\."\+\{(.*?)\}\[e\]\+"\.js"', rt, re.S)
    name_part = None
    mm = re.search(r'"main\."\+\(\{(.*?)\}\[e\]\|\|e\)', rt, re.S)
    if mm:
        name_part = mm.group(1)
    if name_part:
        for cid, name in re.findall(r'(\d+):"([^"]+)"', name_part):
            names[int(cid)] = name

    # 哈希表
    hashes = {}
    if m:
        for cid, h in re.findall(r'(\d+):"([0-9a-f]{8,})"', m.group(1)):
            hashes[int(cid)] = h
    if not hashes:
        # 退路：全文件里 id:"hash" 形式
        for cid, h in re.findall(r'(\d+):"([0-9a-f]{16,})"', rt):
            hashes[int(cid)] = h

    print("分包数: %d，名称表: %d 项" % (len(hashes), len(names)))
    for cid in sorted(hashes):
        print("   %-6s %-26s %s" % (cid, names.get(cid, "(无名)"), hashes[cid]))

    ok = 0
    for cid, h in sorted(hashes.items()):
        name = names.get(cid, str(cid))
        fname = "main.%s.%s.js" % (name, h)
        path = os.path.join(args.dir, fname)
        url = "%s/%s" % (args.base.rstrip("/"), fname)
        if os.path.exists(path) and os.path.getsize(path) > 0:
            ok += 1
            continue
        try:
            with urllib.request.urlopen(url, timeout=60) as r:
                data = r.read()
            with open(path, "wb") as fh:
                fh.write(data)
            ok += 1
            print("下载 %-42s %8d 字节" % (fname, len(data)))
        except Exception as ex:
            print("失败 %-42s %s" % (fname, ex))
    print("共成功 %d 个" % ok)

    # 关键词扫描
    print()
    print("=== 关键词扫描 ===")
    for f in sorted(os.listdir(args.dir)):
        p = os.path.join(args.dir, f)
        try:
            with open(p, "rb") as fh:
                text = fh.read().decode("utf-8", "replace")
        except OSError:
            continue
        c = Counter()
        for k in KEYWORDS:
            n = text.count(k)
            if n:
                c[k] = n
        if c:
            print("%-52s %s" % (f, dict(c)))


if __name__ == "__main__":
    main()
