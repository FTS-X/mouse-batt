#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""监听实验：验证厂商接口(FF01)上报规律 + 鼠标接口(0001:0002)报告结构。

实验内容：
  1) 反复 open/read/close 厂商接口 10 次 —— 看是否"一打开就上报状态"
  2) 并行监听厂商接口与鼠标接口 60 秒 —— 看上报周期
  3) 用 METHOD_NEITHER 控制码拿报告描述符 —— 拿到鼠标 8 字节报告的字段布局

用法: python listen_multi.py [秒数]
"""
from __future__ import annotations

import ctypes
import sys
import threading
import time

import hidwin as H
import hidrd

VENDOR = "mi_02"
MOUSE = "mi_00"

# IOCTL_HID_GET_REPORT_DESCRIPTOR / GET_DEVICE_DESCRIPTOR（METHOD_NEITHER 家族）
IOCTL_NEITHER = {
    "GET_DEVICE_DESCRIPTOR": 0x000B0003,
    "GET_REPORT_DESCRIPTOR": 0x000B0007,
    "GET_STRING": 0x000B0013,
}


def p(*a):
    print(*a, flush=True)


def paths_for(needle: str) -> list[str]:
    return [x for x in H.enumerate_paths() if needle.lower() in x.lower()]


def try_ioctl_descriptors(tag: str, path: str) -> None:
    p("=" * 110)
    p("### 用 METHOD_NEITHER 控制码取描述符 [%s]" % tag)
    h = H.kernel32.CreateFileW(path, H.GENERIC_READ | H.GENERIC_WRITE,
                               H.FILE_SHARE_READ | H.FILE_SHARE_WRITE,
                               None, H.OPEN_EXISTING, 0, None)
    if h == H.INVALID_HANDLE_VALUE:
        p("    打不开 err=%d" % ctypes.get_last_error())
        return
    for name, code in IOCTL_NEITHER.items():
        try:
            data = H.ioctl(h, code, 4096)
            p("    %-24s 0x%08X -> %d 字节" % (name, code, len(data)))
            if data:
                p("        %s" % data[:64].hex(" "))
                if name == "GET_REPORT_DESCRIPTOR" and len(data) > 4:
                    parsed = hidrd.parse(data)
                    p("        ---- 解析 ----")
                    for line in hidrd.summarize(parsed).splitlines():
                        p("        " + line)
        except OSError as e:
            p("    %-24s 0x%08X -> 失败 %s" % (name, code, e))
    H.kernel32.CloseHandle(h)


def reopen_test(path: str, times: int = 10) -> None:
    p("=" * 110)
    p("### 反复 open/read/close 厂商接口 %d 次（每次读超时 3s）" % times)
    for i in range(times):
        try:
            with H.HidDevice(path) as d:
                data = d.read_input(d.in_len, timeout_ms=3000)
                p("    #%02d 立刻读到: %s" % (i + 1, data.hex(" ")))
        except TimeoutError:
            p("    #%02d 3 秒内无上报" % (i + 1))
        except Exception as e:
            p("    #%02d 异常: %s" % (i + 1, e))
        time.sleep(0.3)


def listen_thread(path: str, tag: str, seconds: float, results: list) -> None:
    try:
        with H.HidDevice(path) as d:
            t_end = time.time() + seconds
            while time.time() < t_end:
                try:
                    data = d.read_input(d.in_len, timeout_ms=500)
                    line = "[%s] %-8s %s" % (time.strftime("%H:%M:%S"), tag, data.hex(" "))
                    results.append(line)
                    p(line)
                except TimeoutError:
                    continue
                except Exception as e:
                    p("[%s] %-8s ERROR %s" % (time.strftime("%H:%M:%S"), tag, e))
                    return
    except Exception as e:
        p("[%s] %-8s 打开失败 %s" % (time.strftime("%H:%M:%S"), tag, e))


def main():
    seconds = float(sys.argv[1]) if len(sys.argv) > 1 else 60.0
    vpaths = paths_for(VENDOR)
    mpaths = paths_for(MOUSE)
    if not vpaths:
        p("找不到厂商接口")
        return
    p("厂商接口: %s" % vpaths[0])
    p("鼠标接口: %s" % (mpaths[0] if mpaths else "<无>"))

    try_ioctl_descriptors("厂商", vpaths[0])
    if mpaths:
        try_ioctl_descriptors("鼠标", mpaths[0])

    reopen_test(vpaths[0], 10)

    p("=" * 110)
    p("### 并行监听 %.0f 秒（厂商接口 + 鼠标接口）" % seconds)
    p("    期间请【缓慢移动鼠标/滚轮】，好让我看清 8 字节报告的字段变化")
    results: list = []
    threads = [threading.Thread(target=listen_thread, args=(vpaths[0], "VENDOR", seconds, results), daemon=True)]
    if mpaths:
        threads.append(threading.Thread(target=listen_thread, args=(mpaths[0], "MOUSE", seconds, results), daemon=True))
    for t in threads:
        t.start()
    for t in threads:
        t.join()
    p("### 监听结束，共 %d 帧" % len(results))


if __name__ == "__main__":
    main()
