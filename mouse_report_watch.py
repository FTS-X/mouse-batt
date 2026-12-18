#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""采集鼠标接口(0001:0002)的 8 字节点位报告，分析每个字节的变化规律，
寻找可能的电量字节（标准鼠标只需 6~7 字节，多出的字节很可疑）。

用法: python mouse_report_watch.py --seconds 60
采集期间请【缓慢移动鼠标、滚动滚轮、左右键各点几下】。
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
    ap.add_argument("--seconds", type=float, default=60)
    ap.add_argument("--out")
    ap.add_argument("--path-key", default="mi_00")
    args = ap.parse_args()
    if args.out:
        sys.stdout = Tee(args.out)

    paths = [x for x in H.enumerate_paths() if args.path_key.lower() in x.lower()]
    if not paths:
        print("找不到鼠标接口 %s" % args.path_key)
        return
    path = paths[0]
    print("鼠标接口: %s" % path)
    print("采集 %.0f 秒 —— 请现在开始移动鼠标 / 滚轮 / 点击左右键" % args.seconds)
    print("=" * 100)

    frames: list[bytes] = []
    with H.HidDevice(path, write=False) as dev:
        print("in_len=%d" % dev.in_len)
        t_end = time.time() + args.seconds
        last = None
        while time.time() < t_end:
            try:
                f = dev.read_input(dev.in_len, timeout_ms=300)
            except TimeoutError:
                continue
            except Exception as e:
                print("读取异常: %s" % e)
                break
            frames.append(f)
            if f != last:
                print("  [%s] %s" % (time.strftime("%H:%M:%S"), f.hex(" ")))
                last = f

    print("=" * 100)
    print("共采集 %d 帧" % len(frames))
    if not frames:
        print("没有数据 —— 鼠标可能未连接，或采集期间没有操作")
        return
    n = len(frames[0])
    print("按字节统计（长度 %d）：" % n)
    for i in range(n):
        vals = [f[i] for f in frames if len(f) > i]
        uniq = sorted(set(vals))
        print("   byte[%d]: 取值数=%-4d 范围=[%d..%d] 前几个取值=%s"
              % (i, len(uniq), min(vals), max(vals), uniq[:8]))
    print()
    print("解读参考：")
    print("  * 取值极多、范围大的字节 => X/Y 位移（或滚轮）")
    print("  * 取值很少、且落在 0..100 的字节 => 可疑电量字段")
    print("  * 一直是常量的字节 => 固定头部/标志位")


if __name__ == "__main__":
    main()
