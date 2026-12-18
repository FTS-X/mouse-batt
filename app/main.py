# -*- coding: utf-8 -*-
"""前行者 GS02 鼠标电量 —— 任务栏挂件入口。

用法：
    python main.py           常驻：在任务栏托盘左侧显示鼠标电量
    python main.py --read    只读一次并打印
"""
from __future__ import annotations

import ctypes
import os
import sys
import threading
import time

from app import protocol, taskbar

MUTEX_NAME = "Local\\EweadnBatteryTaskbar"
REFRESH_OK = 60.0
REFRESH_FAIL = 6.0
LOG_LIMIT = 1 << 20


def log(text: str) -> None:
    try:
        path = os.path.join(os.environ.get("TEMP", "."), "eweadn_battery.log")
        try:
            if os.path.getsize(path) > LOG_LIMIT:
                os.replace(path, path + ".1")
        except OSError:
            pass
        with open(path, "a", encoding="utf-8") as fh:
            fh.write("%s  %s\n" % (time.strftime("%Y-%m-%d %H:%M:%S"), text))
    except Exception:
        pass


class Poller(threading.Thread):
    """后台读电量：成功 60 秒一次，失败 6 秒重试，点击挂件可立即唤醒。"""

    def __init__(self, widget: "taskbar.TaskbarWidget"):
        super().__init__(name="battery-poller", daemon=True)
        self.widget = widget
        self.wake = threading.Event()
        self.stopped = False

    def run(self) -> None:
        delay = 0.2
        while not self.stopped:
            if self.wake.wait(delay):
                self.wake.clear()
            if self.stopped:
                break
            started = time.monotonic()
            try:
                sample = protocol.read_sample()
            except Exception as exc:
                log("读取异常: %s" % exc)
                sample = None
            log("刷新 %.2fs -> %s" % (time.monotonic() - started, protocol.describe(sample)))
            self.widget.post_sample(sample)
            delay = REFRESH_OK if sample else REFRESH_FAIL

    def trigger(self) -> None:
        self.wake.set()

    def stop(self) -> None:
        self.stopped = True
        self.wake.set()


def _attach_console() -> None:
    """窗口版 exe 从 cmd 里跑 --read 时，借用父进程的控制台。"""
    if sys.stdout is not None:
        return
    try:
        k32 = ctypes.WinDLL("kernel32", use_last_error=True)
        if k32.AttachConsole(-1):          # ATTACH_PARENT_PROCESS
            sys.stdout = open("CONOUT$", "w", encoding="utf-8", errors="replace")
            sys.stderr = open("CONOUT$", "w", encoding="utf-8", errors="replace")
    except Exception:
        pass


def _print_once() -> int:
    _attach_console()
    sample = protocol.read_sample()
    text = protocol.describe(sample)
    if sys.stdout is not None:
        try:
            if hasattr(sys.stdout, "reconfigure"):
                sys.stdout.reconfigure(encoding="utf-8", errors="replace")
        except Exception:
            pass
        print(text)
    return 0 if sample else 1


def main(argv: list[str] | None = None) -> int:
    args = list(sys.argv[1:] if argv is None else argv)
    if "--read" in args:
        return _print_once()

    k32 = ctypes.WinDLL("kernel32", use_last_error=True)
    k32.CreateMutexW.argtypes = [ctypes.c_void_p, ctypes.c_int, ctypes.c_wchar_p]
    k32.CreateMutexW.restype = ctypes.c_void_p
    mutex = k32.CreateMutexW(None, False, MUTEX_NAME)      # 句柄保持到进程结束
    if ctypes.get_last_error() == 183:                    # ERROR_ALREADY_EXISTS
        log("已有实例在运行，本次退出")
        return 0

    log("启动")
    widget = taskbar.TaskbarWidget(log=log)
    poller = Poller(widget)
    widget.on_refresh = poller.trigger
    widget.on_exit = widget.close
    poller.start()
    try:
        return widget.run()
    finally:
        poller.stop()
        log("已退出")
