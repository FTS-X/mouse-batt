#!/usr/bin/env python -u
# -*- coding: utf-8 -*-
"""命令触发实验：找出哪个命令能诱使设备主动推送 00 C0 状态/电量帧。

判据：
  * 镜像是"我们发什么就回什么"（可能延迟）
  * 真应答/推送是 00 C0 开头的帧，或 payload 与发送内容不同

用法: python trigger_test.py [--reads 3] [--out trigger.txt]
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


def frame(*head, payload: bytes = b"", fill: int = 0, cksum: bool = True,
          total_sum: int = 0xFF) -> bytes:
    buf = bytearray(33)
    for i, b in enumerate(head):
        buf[i] = b
    if payload:
        buf[len(head):len(head) + len(payload)] = payload
    if fill:
        for i in range(len(head) + len(payload), 32):
            buf[i] = fill
    if cksum:
        buf[32] = (total_sum - (sum(buf[:32]) & 0xFF)) & 0xFF
    return bytes(buf)


def drain_quiet(dev, seconds: float, sent: bytes, out: list):
    """读取并分类：镜像 / 推送 / 其它。"""
    t_end = time.time() + seconds
    while time.time() < t_end:
        try:
            f = dev.read_input(dev.in_len, timeout_ms=250)
        except TimeoutError:
            continue
        kind = "?"
        if f[:2] == b"\x00\xc0":
            kind = "PUSH"
        elif sent and all(a == b for i, (a, b) in enumerate(zip(sent, f)) if i not in (2, 3)):
            kind = "mirror"
        else:
            kind = "OTHER"
        out.append((kind, f))
        if kind != "mirror":
            print("      >>> %-6s %s" % (kind, f.hex(" ")))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--reads", type=float, default=3.0)
    ap.add_argument("--out", default="trigger.txt")
    ap.add_argument("--drain", type=float, default=1.0, help="发送前清空队列的时间")
    args = ap.parse_args()
    sys.stdout = Tee(args.out)

    paths = [x for x in H.enumerate_paths() if "mi_02" in x.lower()]
    if not paths:
        print("找不到厂商接口")
        return

    cases: list[tuple[str, bytes]] = [
        ("全零", frame()),
        ("00 C0", frame(0x00, 0xC0)),
        ("00 C0 00 00", frame(0x00, 0xC0, 0x00, 0x00)),
        ("00 C0 01 00", frame(0x00, 0xC0, 0x01, 0x00)),
        ("00 C0 00 01", frame(0x00, 0xC0, 0x00, 0x01)),
        ("00 C0 00 5E", frame(0x00, 0xC0, 0x00, 0x5E)),
        ("00 01", frame(0x00, 0x01)),
        ("00 02", frame(0x00, 0x02)),
        ("00 03", frame(0x00, 0x03)),
        ("00 04", frame(0x00, 0x04)),
        ("00 05", frame(0x00, 0x05)),
        ("00 06", frame(0x00, 0x06)),
        ("00 07", frame(0x00, 0x07)),
        ("00 08", frame(0x00, 0x08)),
        ("00 10", frame(0x00, 0x10)),
        ("00 20", frame(0x00, 0x20)),
        ("00 40", frame(0x00, 0x40)),
        ("00 80", frame(0x00, 0x80)),
        ("00 FF", frame(0x00, 0xFF)),
        ("UNCTRL电量查询", frame(0x00, 0x0A, 0xAA, 0xFF, 0xDD)),
        ("00 0A 02 FF DD", frame(0x00, 0x0A, 0x02, 0xFF, 0xDD)),
        ("00 C0 全 FF", frame(0x00, 0xC0, fill=0xFF)),
        ("00 00 全 FF", frame(0x00, 0x00, fill=0xFF)),
        ("b1=01..08 各字节=index", bytes([0x00, 0x01] + list(range(1, 32)))),
    ]

    with H.HidDevice(paths[0]) as dev:
        print("接口 in_len=%d out_len=%d" % (dev.in_len, dev.out_len))
        print("=" * 100)
        interesting = []
        for name, f in cases:
            # 清空
            drain_quiet(dev, args.drain, None, [])
            print("--- 发送 %-18s %s" % (name, f.hex(" ")))
            try:
                dev.send(f)
            except Exception as e:
                print("      发送失败: %s" % e)
                continue
            got: list = []
            drain_quiet(dev, args.reads, f, got)
            kinds = [k for k, _ in got]
            print("      收到 %d 帧: %s" % (len(got), kinds))
            if any(k in ("PUSH", "OTHER") for k in kinds):
                interesting.append((name, f, [x for k, x in got if k != "mirror"]))
            time.sleep(0.2)

        print("=" * 100)
        print("### 有非镜像回应的命令：")
        for name, f, resps in interesting:
            print("  %-20s 发送 %s" % (name, f.hex(" ")))
            for r in resps:
                print("        应答 %s" % r.hex(" "))
        if not interesting:
            print("  （没有：所有命令都只得到镜像回显）")


if __name__ == "__main__":
    main()
