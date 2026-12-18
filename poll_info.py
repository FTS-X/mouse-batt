#!/usr/bin/env python -u
# -*- coding: utf-8 -*-
"""轮询 0x10 / 0x1A / 0x91 / 0xA5，打印每帧并标注相对上一帧的变化。
用于"字段指纹"实验：用户按 DPI 键 / 插拔充电线，看哪个字节跟着变。

用法: python poll_info.py --seconds 150 --out poll.txt
"""
from __future__ import annotations

import argparse
import sys
import time

import hidwin as H


class Tee:
    def __init__(self, path):
        self.f = open(path, "w", encoding="utf-8") if path else None

    def write(self, s):
        if self.f:
            self.f.write(s)
            self.f.flush()
        try:
            sys.__stdout__.write(s.encode("ascii", "backslashreplace").decode("ascii"))
        except Exception:
            pass
        return len(s)

    def flush(self):
        try:
            sys.__stdout__.flush()
        except Exception:
            pass


def mkframe(cmd: int) -> bytes:
    buf = bytearray(33)
    buf[0] = 0x00
    buf[1] = cmd
    buf[32] = (0xFF - (sum(buf[:32]) & 0xFF)) & 0xFF
    return bytes(buf)


def diff(prev, cur) -> str:
    if prev is None or len(prev) != len(cur):
        return ""
    return " ".join("%02X->%02X@%d" % (a, b, i) for i, (a, b) in enumerate(zip(prev, cur)) if a != b)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--seconds", type=float, default=150)
    ap.add_argument("--interval", type=float, default=2.0)
    ap.add_argument("--out", default="poll.txt")
    args = ap.parse_args()
    sys.stdout = Tee(args.out)

    paths = [x for x in H.enumerate_paths() if "mi_02" in x.lower()]
    if not paths:
        print("找不到厂商接口")
        return
    cmds = [0x10, 0x1A, 0x91, 0xA5]
    prev: dict[int, bytes] = {}

    with H.HidDevice(paths[0]) as dev:
        print("轮询命令 %s，每 %.1f 秒一轮，共 %.0f 秒"
              % (["0x%02X" % c for c in cmds], args.interval, args.seconds))
        print(">>> 请在期间做：① 连按 2~3 次鼠标上的 DPI 按键；② 插上充电线，停 10 秒，再拔掉")
        print("=" * 110)
        t_end = time.time() + args.seconds
        rnd = 0
        while time.time() < t_end:
            rnd += 1
            print("--- 第 %d 轮 @%s" % (rnd, time.strftime("%H:%M:%S")))
            for cmd in cmds:
                # 清空
                t = time.time() + 0.25
                while time.time() < t:
                    try:
                        dev.read_input(dev.in_len, timeout_ms=100)
                    except TimeoutError:
                        pass
                f = mkframe(cmd)
                try:
                    dev.send(f)
                except Exception as e:
                    print("   0x%02X 发送失败 %s" % (cmd, e))
                    continue
                got = []
                t = time.time() + 0.9
                while time.time() < t:
                    try:
                        got.append(dev.read_input(dev.in_len, timeout_ms=150))
                    except TimeoutError:
                        pass
                # 只保留非镜像
                real = [g for g in got
                        if g[:2] not in (f[:2],) or any(a != b for i, (a, b) in enumerate(zip(f, g)) if i not in (2, 3))]
                if not real:
                    print("   0x%02X -> 无有效应答 (收到 %d 帧)" % (cmd, len(got)))
                    continue
                for g in real:
                    d = diff(prev.get(cmd), g)
                    prev[cmd] = g
                    print("   0x%02X -> %s%s" % (cmd, g.hex(" "), ("   Δ " + d) if d else ""))
            time.sleep(max(0.0, args.interval - 1.2))
    print("=" * 110)
    print("结束")


if __name__ == "__main__":
    main()
