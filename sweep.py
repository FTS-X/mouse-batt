#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""系统扫描厂商通道的命令空间，找有效应答。

帧格式（已由校验和反推确认）：
    [0]=0x00 report id
    [1]=0x0A
    [2]=命令/类型字节  <-- 本轮扫描重点
    [3]=0xFF
    [4]=0xDD
    [5..31]=27 字节参数
    [32]=校验和，使整帧 33 字节之和 & 0xFF == 0xFF

用法: python sweep.py [--reads 2.0]
"""
from __future__ import annotations

import argparse
import time

import hidwin as H

HEAD = (0x0A, 0xFF, 0xDD)


def build(b2: int, b1: int = 0x0A, b3: int = 0xFF, b4: int = 0xDD,
          payload: bytes = b"", total_sum: int = 0xFF) -> bytes:
    buf = bytearray(33)
    buf[0] = 0x00
    buf[1] = b1
    buf[2] = b2
    buf[3] = b3
    buf[4] = b4
    if payload:
        buf[5:5 + len(payload)] = payload[:27]
    buf[32] = (total_sum - (sum(buf[:32]) & 0xFF)) & 0xFF
    return bytes(buf)


def diff(sent: bytes, recv: bytes) -> str:
    if len(sent) != len(recv):
        return "长度不同 %d vs %d" % (len(sent), len(recv))
    parts = ["%02X->%02X@%d" % (s, r, i) for i, (s, r) in enumerate(zip(sent, recv)) if s != r]
    return " ".join(parts) if parts else "完全相同"


def p(*a):
    print(*a, flush=True)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--reads", type=float, default=2.0, help="每次发送后监听秒数")
    ap.add_argument("--path-key", default="mi_02")
    args = ap.parse_args()

    paths = [x for x in H.enumerate_paths() if args.path_key.lower() in x.lower()]
    if not paths:
        p("找不到接口")
        return

    # 先确认校验和规则
    ref = build(0xAA)
    p("校验和自检: 0xAA 帧尾 = 0x%02X (LKML 补丁里是 0x6F) -> %s"
      % (ref[32], "一致" if ref[32] == 0x6F else "不一致"))
    p("参考帧: %s" % ref.hex(" "))
    p("=" * 108)

    cases: list[tuple[str, bytes]] = []
    for b2 in list(range(0x00, 0x10)) + [0x20, 0x21, 0x30, 0x40, 0x42, 0x50, 0x60,
                                         0x6F, 0x80, 0x90, 0xA0, 0xAA, 0xC0, 0xC1,
                                         0xD0, 0xE0, 0xF0, 0xFE, 0xFF]:
        cases.append(("b2=0x%02X" % b2, build(b2)))
    # 变体：换掉 0xFF/0xDD 或第 1 字节
    cases.append(("b1=0x05", build(0xAA, b1=0x05)))
    cases.append(("b1=0x00", build(0xAA, b1=0x00)))
    cases.append(("b3=0x00", build(0xAA, b3=0x00)))
    cases.append(("b4=0x00", build(0xAA, b4=0x00)))
    cases.append(("全零帧", bytes(33)))
    cases.append(("b2=0x02", build(0x02)))

    with H.HidDevice(paths[0]) as dev:
        p("in_len=%d out_len=%d" % (dev.in_len, dev.out_len))
        for name, frame in cases:
            try:
                dev.send(frame)
            except Exception as e:
                p("%-12s 发送失败: %s" % (name, e))
                continue
            got: list[bytes] = []
            t_end = time.time() + args.reads
            while time.time() < t_end:
                try:
                    got.append(dev.read_input(dev.in_len, timeout_ms=300))
                except TimeoutError:
                    pass
            if not got:
                p("%-12s 发 %s  ->  无应答" % (name, frame[2:5].hex(" ")))
            for r in got:
                p("%-12s 发[2]=%02X ->  收 %s   | diff: %s"
                  % (name, frame[2], r.hex(" "), diff(frame, r)))
            time.sleep(0.15)
    p("=" * 108)
    p("扫描完成")


if __name__ == "__main__":
    main()
