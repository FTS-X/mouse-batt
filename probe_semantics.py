#!/usr/bin/env python -u
# -*- coding: utf-8 -*-
"""协议机制探测：校验和是否被验证、帧长是否必须 33、请求里 byte2..4 是否被当作参数。

全部是只读/无害探测（只对已知的查询命令 0x10 / 0x1A / 0x91 做变形）。

用法: python probe_semantics.py --out semantics.txt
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


def frame(cmd: int, b2: int = 0, b3: int = 0, b4: int = 0,
          crc_mode: str = "0xff", length: int = 33) -> bytes:
    buf = bytearray(33)
    buf[0] = 0x00
    buf[1] = cmd
    buf[2] = b2
    buf[3] = b3
    buf[4] = b4
    s = sum(buf[:32]) & 0xFF
    if crc_mode == "0xff":
        buf[32] = (0xFF - s) & 0xFF
    elif crc_mode == "0x55":
        buf[32] = (0x55 - s) & 0xFF
    elif crc_mode == "0x00":
        buf[32] = 0x00
    elif crc_mode == "none":
        buf[32] = 0xAA
    return bytes(buf[:length])


def run(dev, label: str, f: bytes, wait: float = 1.2) -> list[bytes]:
    t = time.time() + 0.3
    while time.time() < t:
        try:
            dev.read_input(dev.in_len, timeout_ms=100)
        except TimeoutError:
            pass
    print("--- %s" % label)
    print("    发送(%d字节) %s" % (len(f), f.hex(" ")))
    try:
        n = dev.write_file(f)
        print("    已写入 %d 字节" % n)
    except Exception as e:
        print("    写入失败: %s" % e)
        return []
    got = []
    t = time.time() + wait
    while time.time() < t:
        try:
            got.append(dev.read_input(dev.in_len, timeout_ms=200))
        except TimeoutError:
            pass
    for g in got:
        print("    收到 %s" % g.hex(" "))
    if not got:
        print("    (无回应)")
    return got


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default="semantics.txt")
    args = ap.parse_args()
    sys.stdout = Tee(args.out)

    paths = [x for x in H.enumerate_paths() if "mi_02" in x.lower()]
    if not paths:
        print("找不到厂商接口")
        return
    with H.HidDevice(paths[0]) as dev:
        print("接口 in_len=%d out_len=%d" % (dev.in_len, dev.out_len))
        print("=" * 104)

        print("### A. 校验和是否被验证（命令 0x10）")
        for mode, desc in (("0xff", "0xFF-sum（我一直在用的）"), ("0x55", "0x55-sum（freq 协议规则）"),
                           ("0x00", "固定 0x00"), ("none", "固定 0xAA")):
            run(dev, "crc=%s %s" % (mode, desc), frame(0x10, crc_mode=mode))

        print()
        print("### B. 帧长是否必须 33 字节（命令 0x10）")
        for ln in (33, 17, 16, 8):
            run(dev, "长度=%d" % ln, frame(0x10, length=ln))
        # 短帧用真实长度写入
        for ln in (17, 16):
            buf = bytearray(33)
            buf[0] = 0x00
            buf[1] = 0x10
            buf[ln - 1] = (0xFF - (sum(buf[:ln - 1]) & 0xFF)) & 0xFF
            run(dev, "短写真实长度=%d" % ln, bytes(buf[:ln]))

        print()
        print("### C. 请求里 byte2..4 是否被当作参数（命令 0x10）")
        for b2, b3, b4 in ((0, 0, 0), (0, 1, 0x0B), (0xFF, 0xFF, 0xFF), (0, 0, 0x20)):
            run(dev, "b2=%02X b3=%02X b4=%02X" % (b2, b3, b4), frame(0x10, b2, b3, b4))

        print()
        print("### D. 0x91 / 0xA5 连发 8 次，看回答是否稳定")
        for cmd in (0x91, 0xA5, 0x10):
            print("  === 命令 0x%02X ===" % cmd)
            for i in range(8):
                f = frame(cmd)
                try:
                    dev.write_file(f)
                except Exception as e:
                    print("    写入失败 %s" % e)
                    break
                got = []
                t = time.time() + 0.8
                while time.time() < t:
                    try:
                        got.append(dev.read_input(dev.in_len, timeout_ms=200))
                    except TimeoutError:
                        pass
                real = [g for g in got if not (len(g) == len(f) and all(a == b for j, (a, b) in enumerate(zip(f, g)) if j not in (2, 3)))]
                print("    #%d 发送 %s -> %s" % (i + 1, f[:5].hex(" "),
                                                 " | ".join(r.hex(" ") for r in real) or "无真应答"))


if __name__ == "__main__":
    main()
