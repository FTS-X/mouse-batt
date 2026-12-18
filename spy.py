#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""被动监听厂商接口，捕获"厂商 App 发出的命令"（借助接收器的镜像行为）。

已确认：接收器把 Output 报告缓冲区直接映射到 Input 报告，因此 App 发出的
33 字节命令会以镜像形式出现在上行方向。

用法：
  python spy.py --seconds 120
  python spy.py --seconds 300 --out spy-log.txt

监听期间：打开厂商 App，去电量页看一眼、再改一次 DPI，然后回到这里看日志。
"""
from __future__ import annotations

import argparse
import sys
import time

import hidwin as H

FRAME_LEN = 33


def classify(f: bytes) -> str:
    if len(f) < 5:
        return "短帧"
    if f[0] == 0x00 and f[1] == 0xC0:
        return "PUSH(设备主动推送)"
    if f[0] == 0x00 and f[1] == 0x0A:
        ok = (sum(f) & 0xFF) == 0xFF
        return "MIRROR/命令 (校验和%s)" % ("合法" if ok else "非法")
    if all(b == 0 for b in f):
        return "全零"
    return "其它"


def p(*a):
    print(*a, flush=True)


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


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--seconds", type=float, default=120)
    ap.add_argument("--out", help="同时写入 UTF-8 日志")
    ap.add_argument("--path-key", default="mi_02")
    args = ap.parse_args()

    if args.out:
        sys.stdout = Tee(args.out)

    paths = [x for x in H.enumerate_paths() if args.path_key.lower() in x.lower()]
    if not paths:
        p("找不到接口 %s" % args.path_key)
        return
    p("监听接口: %s" % paths[0])
    p("时长 %.0f 秒。请现在打开厂商 App：先看电量页，再改一次 DPI。"
      % args.seconds)
    p("=" * 108)

    seen: dict[str, int] = {}
    last: bytes | None = None
    changes = 0
    n = 0
    with H.HidDevice(paths[0], write=False) as dev:
        p("in_len=%d out_len=%d" % (dev.in_len, dev.out_len))
        t_end = time.time() + args.seconds
        while time.time() < t_end:
            try:
                f = dev.read_input(dev.in_len, timeout_ms=300)
            except TimeoutError:
                continue
            except Exception as e:
                p("读取异常: %s" % e)
                break
            n += 1
            key = f.hex(" ")
            seen[key] = seen.get(key, 0) + 1
            note = classify(f)
            marker = ""
            if last is not None and f != last:
                d = " ".join("%02X->%02X@%d" % (a, b, i)
                             for i, (a, b) in enumerate(zip(last, f)) if a != b)
                marker = "  <== 相对上一帧变化: %s" % d
                changes += 1
            last = f
            p("  #%03d [%s] %s  %s%s" % (n, time.strftime("%H:%M:%S"), key, note, marker))

    p("=" * 108)
    p("共收到 %d 帧，其中帧型变化 %d 次。不同帧型统计：" % (n, changes))
    for k, v in sorted(seen.items(), key=lambda kv: -kv[1]):
        p("   ×%-4d %s   %s" % (v, k, classify(bytes.fromhex(k))))


if __name__ == "__main__":
    main()
