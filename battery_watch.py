#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""三段实验：
  1) 镜像保真度测试 —— 发一帧独特参数，看设备镜像是否原样保留（决定能否借它读厂商App发出的命令）
  2) 电量查询连发 45 秒 —— 看是否有"延迟应答"（镜像之后才到的真数据）
  3) 纯被动监听 30 秒 —— 看是否有主动推送帧（早前见过 00 C0 00 5E）

用法: python battery_watch.py [--quick]
"""
from __future__ import annotations

import argparse
import sys
import time

import hidwin as H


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


def p(*a):
    print(*a, flush=True)


def drain(dev, seconds: float, tag: str, limit: int = 200) -> list[bytes]:
    out: list[bytes] = []
    t_end = time.time() + seconds
    while time.time() < t_end and len(out) < limit:
        try:
            d = dev.read_input(dev.in_len, timeout_ms=250)
        except TimeoutError:
            continue
        except Exception as e:
            p("  [%s] 读取异常 %s" % (tag, e))
            break
        out.append(d)
        p("  [%s %s] %s" % (tag, time.strftime("%H:%M:%S"), d.hex(" ")))
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--quick", action="store_true")
    ap.add_argument("--path-key", default="mi_02")
    args = ap.parse_args()

    paths = [x for x in H.enumerate_paths() if args.path_key.lower() in x.lower()]
    if not paths:
        p("找不到接口")
        return

    with H.HidDevice(paths[0]) as dev:
        p("接口 in_len=%d out_len=%d feat_len=%d" % (dev.in_len, dev.out_len, dev.feat_len))

        # ---- 1. 镜像保真度 ----
        p("=" * 100)
        p("### 1. 镜像保真度测试")
        payload = bytes(range(0x01, 0x1C))  # 01 02 03 ... 1B (27 字节)
        frame = build(0x02, payload=payload)
        p("发送: %s" % frame.hex(" "))
        dev.send(frame)
        got = drain(dev, 2.0, "mirror")
        for g in got:
            same = all(a == b for i, (a, b) in enumerate(zip(frame, g)) if i not in (2, 3))
            p("  参数区是否原样保留(忽略 byte2/3): %s" % ("是" if same else "否"))
            p("  实际差异: %s" % " ".join("%02X->%02X@%d" % (a, b, i)
                                        for i, (a, b) in enumerate(zip(frame, g)) if a != b))

        # ---- 2. 电量查询连发 ----
        p("=" * 100)
        p("### 2. 电量查询连发 %s 秒，观察是否有延迟应答"
          % ("20" if args.quick else "45"))
        dur = 20.0 if args.quick else 45.0
        query = build(0xAA)
        t_end = time.time() + dur
        n_send = 0
        all_frames: list[bytes] = []
        while time.time() < t_end:
            dev.send(query)
            n_send += 1
            p("  -> 第 %d 次发送查询 @%s" % (n_send, time.strftime("%H:%M:%S")))
            all_frames += drain(dev, 3.0, "q%d" % n_send)
        p("  共发送 %d 次，收到 %d 帧" % (n_send, len(all_frames)))

        # 统计不同帧
        uniq: dict[str, int] = {}
        for f in all_frames:
            uniq[f.hex(" ")] = uniq.get(f.hex(" "), 0) + 1
        p("  不同帧型：")
        for k, v in sorted(uniq.items(), key=lambda kv: -kv[1]):
            p("    ×%-4d %s" % (v, k))

        # ---- 3. 被动监听 ----
        p("=" * 100)
        p("### 3. 纯被动监听 30 秒（不发任何命令）")
        frames = drain(dev, 30.0, "passive")
        p("  收到 %d 帧" % len(frames))
        uniq = {}
        for f in frames:
            uniq[f.hex(" ")] = uniq.get(f.hex(" "), 0) + 1
        for k, v in sorted(uniq.items(), key=lambda kv: -kv[1]):
            p("    ×%-4d %s" % (v, k))

    p("=" * 100)
    p("实验完成")


if __name__ == "__main__":
    main()
