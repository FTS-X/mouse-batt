#!/usr/bin/env python -u
# -*- coding: utf-8 -*-
"""确认两种发送方式(中断OUT / SET_OUTPUT控制传输)是否都会产生镜像，
以保证 spy 能捕获厂商 App 的命令（无论 App 用哪种方式）。

用法: python send_method_test.py [--seconds 300]
"""
from __future__ import annotations

import argparse
import sys
import time

import hidwin as H

TEE = None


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


def build(b2: int, payload: bytes = b"", total_sum: int = 0xFF) -> bytes:
    buf = bytearray(33)
    buf[0] = 0x00
    buf[1] = 0x0A
    buf[2] = b2
    buf[3] = 0xFF
    buf[4] = 0xDD
    if payload:
        buf[5:5 + len(payload)] = payload[:27]
    buf[32] = (total_sum - (sum(buf[:32]) & 0xFF)) & 0xFF
    return bytes(buf)


def drain(dev, seconds: float) -> list[bytes]:
    out = []
    t_end = time.time() + seconds
    while time.time() < t_end:
        try:
            out.append(dev.read_input(dev.in_len, timeout_ms=250))
        except TimeoutError:
            pass
        except Exception as e:
            print("  读取异常: %s" % e)
            break
    return out


def main():
    global TEE
    ap = argparse.ArgumentParser()
    ap.add_argument("--seconds", type=float, default=240,
                    help="之后持续被动监听这么久，便于同时打开厂商 App 观察")
    ap.add_argument("--out", default="log-send-method.txt")
    args = ap.parse_args()
    sys.stdout = Tee(args.out)

    paths = [x for x in H.enumerate_paths() if "mi_02" in x.lower()]
    if not paths:
        print("找不到厂商接口")
        return
    with H.HidDevice(paths[0]) as dev:
        print("接口 in_len=%d out_len=%d" % (dev.in_len, dev.out_len))
        print("=" * 96)

        f1 = build(0x02, bytes([0x11, 0x22, 0x33, 0x44]))
        print("[1] 用 WriteFile(中断OUT) 发送: %s" % f1.hex(" "))
        n = dev.write_file(f1)
        print("    已发送 %d 字节" % n)
        got = drain(dev, 1.5)
        print("    收到 %d 帧: %s" % (len(got), [g.hex(" ") for g in got]))
        print("    => 中断OUT 是否产生镜像: %s" % ("是" if got else "否"))

        f2 = build(0x02, bytes([0x55, 0x66, 0x77, 0x88]))
        print("[2] 用 HidD_SetOutputReport(SET_OUTPUT控制传输) 发送: %s" % f2.hex(" "))
        try:
            dev.set_output(f2)
            print("    已发送")
        except Exception as e:
            print("    发送失败: %s" % e)
        got2 = drain(dev, 1.5)
        print("    收到 %d 帧: %s" % (len(got2), [g.hex(" ") for g in got2]))
        print("    => SET_OUTPUT 是否产生镜像: %s" % ("是" if got2 else "否"))

        print("=" * 96)
        print("接下来被动监听 %.0f 秒。" % args.seconds)
        print(">>> 请现在打开厂商 App，按顺序做这几件事，每件之间停 8 秒以上：")
        print("      ① 打开 App 让它连上设备（观察是否有报文）")
        print("      ② 点开/刷新电量显示")
        print("      ③ 把 DPI 设为 1600")
        print("      ④ 把 DPI 设为 3200")
        print("      ⑤ 把 DPI 设回原值")
        print(">>> 做完后告诉我每一步的大致时间点，我来对齐解析。")
        print("-" * 96)

        t_end = time.time() + args.seconds
        seen: dict[str, int] = {}
        last = None
        idx = 0
        while time.time() < t_end:
            try:
                f = dev.read_input(dev.in_len, timeout_ms=300)
            except TimeoutError:
                continue
            except Exception as e:
                print("读取异常: %s" % e)
                break
            idx += 1
            key = f.hex(" ")
            seen[key] = seen.get(key, 0) + 1
            note = ""
            if f[0] == 0x00 and f[1] == 0xC0:
                note = "PUSH"
            elif f[0] == 0x00 and f[1] == 0x0A:
                note = "MIRROR/CMD cksum=%s" % ("ok" if (sum(f) & 0xFF) == 0xFF else "BAD")
            if last is not None and f != last:
                note += "  <==changed"
            last = f
            print("  #%04d [%s] %s  %s" % (idx, time.strftime("%H:%M:%S"), key, note))

        print("-" * 96)
        print("不同帧型统计：")
        for k, v in sorted(seen.items(), key=lambda kv: -kv[1]):
            print("   ×%-5d %s" % (v, k))


if __name__ == "__main__":
    main()
