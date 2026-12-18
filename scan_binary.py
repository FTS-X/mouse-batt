#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""在厂商程序的二进制里搜出 33 字节命令表。

原理：我们已经确认帧模板与校验和规则
    [0]=0x00  [1]=0x0A  [2]=命令  [3]=0xFF  [4]=0xDD  [5..31]=参数
    [32]=校验和，使整帧 33 字节之和 & 0xFF == 0xFF

随机 33 字节窗口同时满足 byte1==0x0A、byte3==0xFF、byte4==0xDD、校验和正确的
概率约 (1/256)^4 ≈ 2e-10，所以在这种规模的程序里基本不会有误报 —— 找到的
几乎一定是程序内嵌的命令表。

用法：
  python scan_binary.py <文件或目录> [--magic-only] [--min-len 33]
  python scan_binary.py "C:\\Program Files\\前行者EHUB" --strings
"""
from __future__ import annotations

import argparse
import os
import re
import sys

TEMPLATE_HEAD = bytes([0x00, 0x0A])
TEMPLATE_TAIL = bytes([0xFF, 0xDD])
MAGIC = bytes([0x0A, 0xAA, 0xFF, 0xDD])
FRAME_LEN = 33


def checksum_ok(buf: bytes) -> bool:
    return (sum(buf) & 0xFF) == 0xFF


def fixed_checksum(buf: bytes) -> int:
    return (0xFF - (sum(buf[:32]) & 0xFF)) & 0xFF


def iter_files(root: str):
    if os.path.isfile(root):
        yield root
        return
    for dirpath, _dirs, files in os.walk(root):
        for f in files:
            yield os.path.join(dirpath, f)


def scan_file(path: str) -> tuple[list[tuple[int, bytes]], list[int]]:
    """返回 (校验和合法的候选帧, 裸 magic 命中偏移)。"""
    frames: list[tuple[int, bytes]] = []
    magics: list[int] = []
    try:
        with open(path, "rb") as fh:
            data = fh.read()
    except OSError:
        return frames, magics

    # 裸 magic（不要求校验和）
    start = 0
    while True:
        i = data.find(MAGIC, start)
        if i < 0:
            break
        magics.append(i - 1 if i > 0 and data[i - 1] == 0x00 else i)
        start = i + 1

    # 模板 + 校验和
    start = 0
    while True:
        i = data.find(TEMPLATE_HEAD, start)
        if i < 0:
            break
        start = i + 1
        if i + FRAME_LEN > len(data):
            continue
        win = data[i:i + FRAME_LEN]
        if win[3] != TEMPLATE_TAIL[0] or win[4] != TEMPLATE_TAIL[1]:
            continue
        if checksum_ok(win):
            frames.append((i, win))
    return frames, magics


def nearby_strings(data_window: bytes) -> str:
    """从窗口附近提取可读字符串，帮助判断这条命令的含义。"""
    txt = data_window.decode("latin-1")
    found = re.findall(r"[ -~]{4,}", txt)
    return " | ".join(found[:4])


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("target", help="文件或目录")
    ap.add_argument("--strings", action="store_true", help="显示命中处附近的可读字符串")
    ap.add_argument("--context", type=int, default=64, help="字符串上下文范围")
    ap.add_argument("--max-per-file", type=int, default=200)
    args = ap.parse_args()

    total_frames = 0
    total_magics = 0
    scanned = 0
    for path in iter_files(args.target):
        try:
            if os.path.getsize(path) == 0:
                continue
        except OSError:
            continue
        frames, magics = scan_file(path)
        scanned += 1
        if not frames and not magics:
            continue
        print("=" * 112)
        print("文件: %s  (%d 字节)" % (path, os.path.getsize(path)))
        for off, win in frames[: args.max_per_file]:
            total_frames += 1
            print("  [校验和合法] 0x%08X  %s" % (off, win.hex(" ")))
            print("                byte1=0x%02X (命令域?) byte2=0x%02X byte5=0x%02X byte6=0x%02X"
                  % (win[1], win[2], win[5], win[6]))
            if args.strings:
                try:
                    with open(path, "rb") as fh:
                        fh.seek(max(0, off - args.context))
                        ctx = fh.read(FRAME_LEN + args.context * 2)
                    s = nearby_strings(ctx)
                    if s:
                        print("                附近字符串: %s" % s)
                except OSError:
                    pass
        if magics and not frames:
            print("  裸 magic 0A AA FF DD 命中 %d 处（无合法校验和帧）" % len(magics))
            for off in magics[:20]:
                print("    0x%08X" % off)
        total_magics += len(magics)

    print("=" * 112)
    print("扫描文件数 %d，校验和合法帧 %d 个，裸 magic 命中 %d 处"
          % (scanned, total_frames, total_magics))


if __name__ == "__main__":
    main()
