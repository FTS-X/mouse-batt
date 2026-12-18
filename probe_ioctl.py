#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""试探 IOCTL_HID_GET_REPORT_DESCRIPTOR 的正确控制码，并监听厂商接口的主动上报。

用法: python probe_ioctl.py [路径关键字]
"""
from __future__ import annotations

import ctypes
import sys
import time

import hidwin as H

# 候选：CTL_CODE(FILE_DEVICE_KEYBOARD=0x0B, Function, METHOD_BUFFERED=0, FILE_ANY_ACCESS=0)
CANDIDATES = [
    ("Function0", 0x000B0000),
    ("Function1", 0x000B0004),
    ("Function2", 0x000B0008),
    ("Function3", 0x000B000C),
]


def p(*a):
    print(*a, flush=True)


def main():
    needle = sys.argv[1] if len(sys.argv) > 1 else "mi_02"
    paths = [x for x in H.enumerate_paths() if needle.lower() in x.lower()]
    if not paths:
        p("no match:", needle)
        return
    for path in paths:
        p("=" * 110)
        p("PATH %s" % path)
        h = H.kernel32.CreateFileW(path, H.GENERIC_READ | H.GENERIC_WRITE,
                                   H.FILE_SHARE_READ | H.FILE_SHARE_WRITE,
                                   None, H.OPEN_EXISTING, 0, None)
        if h == H.INVALID_HANDLE_VALUE:
            p("  打不开 err=%d" % ctypes.get_last_error())
            continue
        p("  -- IOCTL 试探 --")
        for name, code in CANDIDATES:
            try:
                data = H.ioctl(h, code, 4096)
                p("  %s 0x%08X -> %3d 字节  %s" % (name, code, len(data), data[:48].hex(" ")))
            except OSError as e:
                p("  %s 0x%08X -> 失败 %s" % (name, code, e))
        H.kernel32.CloseHandle(h)

    # 监听厂商接口的主动上报
    p("=" * 110)
    p("监听 mi_02 的 interrupt IN 报告，20 秒（不动鼠标，看是否有主动上报）")
    with H.HidDevice(paths[0]) as dev:
        p("  in_len=%d out_len=%d feat_len=%d" % (dev.in_len, dev.out_len, dev.feat_len))
        t_end = time.time() + 20
        n = 0
        while time.time() < t_end:
            try:
                data = dev.read_input(dev.in_len, timeout_ms=1000)
                n += 1
                p("  [%s] %s" % (time.strftime("%H:%M:%S"), data.hex(" ")))
            except TimeoutError:
                pass
            except Exception as e:
                p("  读取异常: %s" % e)
                break
        p("  20 秒内收到 %d 个报告" % n)


if __name__ == "__main__":
    main()
