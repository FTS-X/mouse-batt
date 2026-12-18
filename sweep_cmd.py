#!/usr/bin/env -S python -u
# -*- coding: utf-8 -*-
"""正确姿势的命令扫描：byte[1] 是命令 ID，扫描它并识别"真应答"（非镜像）。

真应答判据：收到的帧 ≠ （发送帧把 byte[2]/byte[3] 替换掉后的样子）

用法:
  python sweep_cmd.py --from 0x00 --to 0x7f --reads 1.2 --out sweep-cmd.txt
  python sweep_cmd.py --cmd 0x10 --detail        # 单个命令反复测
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


def mkframe(cmd: int, payload: bytes = b"", cksum: bool = True, fill: int = 0) -> bytes:
    buf = bytearray(33)
    buf[0] = 0x00
    buf[1] = cmd & 0xFF
    if payload:
        buf[2:2 + len(payload)] = payload[:31]
    for i in range(2 + len(payload), 32):
        buf[i] = fill
    if cksum:
        buf[32] = (0xFF - (sum(buf[:32]) & 0xFF)) & 0xFF
    return bytes(buf)


def is_mirror(sent: bytes, got: bytes) -> bool:
    if len(sent) != len(got):
        return False
    for i, (a, b) in enumerate(zip(sent, got)):
        if i in (2, 3):
            continue
        if a != b:
            return False
    return True


def describe(f: bytes) -> str:
    """把信息帧里的可读字段提取出来。"""
    parts = []
    s = bytes(f[5:9])
    if all(32 <= c < 127 for c in s):
        parts.append("ASCII(%r)" % s.decode("ascii"))
    parts.append("byte4=%d byte9=0x%02X byte10=%d byte11=%d byte12=%d byte13=%d byte14=%d"
                 % (f[4], f[9], f[10], f[11], f[12], f[13], f[14]))
    return " | ".join(parts)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--from", dest="cfrom", type=lambda x: int(x, 0), default=0x00)
    ap.add_argument("--to", dest="cto", type=lambda x: int(x, 0), default=0x7F)
    ap.add_argument("--cmd", type=lambda x: int(x, 0), default=None)
    ap.add_argument("--reads", type=float, default=1.2)
    ap.add_argument("--detail", action="store_true")
    ap.add_argument("--out", default="sweep-cmd.txt")
    ap.add_argument("--no-cksum", action="store_true")
    args = ap.parse_args()
    sys.stdout = Tee(args.out)

    paths = [x for x in H.enumerate_paths() if "mi_02" in x.lower()]
    if not paths:
        print("找不到厂商接口")
        return

    cmds = [args.cmd] if args.cmd is not None else list(range(args.cfrom, args.cto + 1))
    hits: list[tuple[int, list[bytes]]] = []

    with H.HidDevice(paths[0]) as dev:
        print("接口 in_len=%d out_len=%d，共测 %d 个命令"
              % (dev.in_len, dev.out_len, len(cmds)))
        print("=" * 104)
        for cmd in cmds:
            f = mkframe(cmd, cksum=not args.no_cksum)
            # 清空
            t = time.time() + 0.3
            while time.time() < t:
                try:
                    dev.read_input(dev.in_len, timeout_ms=120)
                except TimeoutError:
                    pass
            try:
                dev.send(f)
            except Exception as e:
                print("cmd 0x%02X 发送失败: %s" % (cmd, e))
                continue
            got: list[bytes] = []
            t = time.time() + (args.reads * (3 if args.detail else 1))
            while time.time() < t:
                try:
                    got.append(dev.read_input(dev.in_len, timeout_ms=200))
                except TimeoutError:
                    pass
            real = [g for g in got if not is_mirror(f, g)]
            if real:
                hits.append((cmd, real))
                print("cmd 0x%02X  ★真应答 %d 帧" % (cmd, len(real)))
                for g in real:
                    print("      %s" % g.hex(" "))
                    print("      %s" % describe(g))
            elif args.detail or len(got) == 0:
                print("cmd 0x%02X  镜像 %d 帧 / 无应答" % (cmd, len(got)))
            time.sleep(0.05)

        print("=" * 104)
        print("### 汇总：%d 个命令给出真应答" % len(hits))
        for cmd, frames in hits:
            print("  cmd 0x%02X:" % cmd)
            for g in frames:
                print("      %s" % g.hex(" "))
                print("      %s" % describe(g))


if __name__ == "__main__":
    main()
