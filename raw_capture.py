#!/usr/bin/env python -u
# -*- coding: utf-8 -*-
"""原始抓取：不过滤任何帧，记录厂商通道上出现的每一帧（带时间戳）。
用于观察"按 DPI 键 / 切换模式 / 插拔充电线"时鼠标是否主动上报了什么。

用法: python raw_capture.py --seconds 90 --out raw.txt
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


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--seconds", type=float, default=90)
    ap.add_argument("--out", default="raw.txt")
    args = ap.parse_args()
    sys.stdout = Tee(args.out)

    paths = [x for x in H.enumerate_paths() if "mi_02" in x.lower()]
    if not paths:
        print("找不到厂商接口")
        return

    print("原始抓取 %.0f 秒（不做任何过滤）" % args.seconds)
    print(">>> 请依次做，每步之间停 5 秒：")
    print("      ① 连按 DPI+ 键 3 次")
    print("      ② 连按 DPI- 键 3 次（如果有）")
    print("      ③ 缓慢移动鼠标、滚轮")
    print("      ④ 插上充电线等 10 秒再拔（如果方便）")
    print("=" * 104)

    seen: dict[str, int] = {}
    with H.HidDevice(paths[0], write=False) as dev:
        t_end = time.time() + args.seconds
        n = 0
        while time.time() < t_end:
            try:
                f = dev.read_input(dev.in_len, timeout_ms=300)
            except TimeoutError:
                continue
            except Exception as e:
                print("读取异常: %s" % e)
                break
            n += 1
            key = f.hex(" ")
            first = key not in seen
            seen[key] = seen.get(key, 0) + 1
            # 位移帧太多，折叠显示
            if f[:2] == b"\x00\xc2":
                if seen[key] == 1:
                    print("  [%s] %s  (位移帧首次出现)" % (time.strftime("%H:%M:%S"), key))
                continue
            print("  [%s] %s%s" % (time.strftime("%H:%M:%S"), key, "   ★新帧型" if first else ""))

    print("=" * 104)
    print("共 %d 帧，不同帧型 %d 种：" % (n, len(seen)))
    for k, v in sorted(seen.items(), key=lambda kv: -kv[1]):
        print("   ×%-6d %s" % (v, k))


if __name__ == "__main__":
    main()
