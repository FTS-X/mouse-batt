#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""测试鼠标接口(mi_00)的各种打开方式，确认 Windows 的访问限制边界。"""
from __future__ import annotations

import ctypes

import hidwin as H

COMBOS = [
    ("access=0        flags=0", 0, 0),
    ("access=R        flags=0", H.GENERIC_READ, 0),
    ("access=RW       flags=0", H.GENERIC_READ | H.GENERIC_WRITE, 0),
    ("access=0        flags=OVERLAPPED", 0, H.FILE_FLAG_OVERLAPPED),
    ("access=R        flags=OVERLAPPED", H.GENERIC_READ, H.FILE_FLAG_OVERLAPPED),
    ("access=RW       flags=OVERLAPPED", H.GENERIC_READ | H.GENERIC_WRITE, H.FILE_FLAG_OVERLAPPED),
]


def probe(path: str, tag: str):
    print("=" * 100)
    print("%s  %s" % (tag, path))
    for name, access, flags in COMBOS:
        h = H.kernel32.CreateFileW(path, access, H.FILE_SHARE_READ | H.FILE_SHARE_WRITE,
                                   None, H.OPEN_EXISTING, flags, None)
        if h == H.INVALID_HANDLE_VALUE:
            print("   %-34s -> 失败 err=%d (%s)" % (name, ctypes.get_last_error(),
                                                   ctypes.FormatError(ctypes.get_last_error()).strip()))
        else:
            print("   %-34s -> 成功 handle=%s" % (name, h))
            H.kernel32.CloseHandle(h)


def main():
    paths = H.enumerate_paths()
    print("当前进程信息：")
    print("  IsUserAnAdmin:", bool(ctypes.windll.shell32.IsUserAnAdmin()))
    for tag, key in (("鼠标TLC", "mi_00"), ("厂商TLC", "mi_02"), ("键盘TLC", "mi_01&col01")):
        hit = [p for p in paths if key.lower() in p.lower()]
        if hit:
            probe(hit[0], tag)
        else:
            print("%s 未找到 (%s)" % (tag, key))


if __name__ == "__main__":
    main()
