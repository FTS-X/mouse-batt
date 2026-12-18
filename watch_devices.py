#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""轮询 HID 设备列表，记录设备的出现/消失，用于"拔插接收器"身份确认实验。

用法: python watch_devices.py --seconds 90 --out watch-dev.txt
实验期间请：拔掉鼠标的 2.4G 接收器，停 5 秒，再插回去。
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


def snapshot() -> dict[str, set[str]]:
    """返回 {vid:pid: 路径集合}。"""
    out: dict[str, set[str]] = {}
    for p in H.enumerate_paths():
        key = "unknown"
        # 从路径里解析 vid/pid
        seg = p.lower()
        if "vid_" in seg:
            try:
                vid = seg.split("vid_")[1][:4]
                pid = seg.split("pid_")[1][:4]
                key = "%s:%s" % (vid.upper(), pid.upper())
            except IndexError:
                pass
        out.setdefault(key, set()).add(p)
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--seconds", type=float, default=90)
    ap.add_argument("--out", default="watch-dev.txt")
    ap.add_argument("--interval", type=float, default=0.4)
    args = ap.parse_args()
    sys.stdout = Tee(args.out)

    print("开始轮询 HID 设备列表，共 %.0f 秒" % args.seconds)
    print(">>> 请现在【拔掉鼠标的 2.4G 接收器】，心里数 5 秒，再【插回原来的 USB 口】")
    print("=" * 96)

    prev = snapshot()
    print("[%s] 初始设备: %s" % (time.strftime("%H:%M:%S"), sorted(prev.keys())))
    t_end = time.time() + args.seconds
    events = 0
    while time.time() < t_end:
        time.sleep(args.interval)
        cur = snapshot()
        added = set(cur) - set(prev)
        removed = set(prev) - set(cur)
        for k in sorted(removed):
            print("[%s] *** 消失: %s  (%d 个接口)" % (time.strftime("%H:%M:%S"), k, len(prev[k])))
            events += 1
        for k in sorted(added):
            print("[%s] *** 出现: %s  (%d 个接口)" % (time.strftime("%H:%M:%S"), k, len(cur[k])))
            events += 1
        # 接口数量变化也算
        for k in sorted(set(cur) & set(prev)):
            if len(cur[k]) != len(prev[k]):
                print("[%s] *** 接口数变化: %s  %d -> %d"
                      % (time.strftime("%H:%M:%S"), k, len(prev[k]), len(cur[k])))
                events += 1
        prev = cur

    print("=" * 96)
    print("结束。共记录 %d 次变化。最终设备列表：" % events)
    for k in sorted(prev):
        print("    %-12s %d 个接口" % (k, len(prev[k])))


if __name__ == "__main__":
    main()
