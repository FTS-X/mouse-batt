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

from app import battery, protocol, taskbar, winhid

MUTEX_NAME = "Local\\EweadnBatteryTaskbar"
REFRESH_OK = 15.0
REFRESH_FAIL = 6.0
QUERY_INTERVAL = 1.0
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
    """常驻监听：设备主动推送的状态帧即时更新，15 秒查询一次兜底。"""

    def __init__(self, widget: "taskbar.TaskbarWidget"):
        super().__init__(name="battery-poller", daemon=True)
        self.widget = widget
        self.wake = threading.Event()
        self.stopped = False
        self._last = None

    def run(self) -> None:
        while not self.stopped:
            try:
                handled = self._run_vendor()
            except Exception as exc:
                log("读取异常: %s" % exc)
                handled = False
            if self.stopped:
                break
            if handled:
                continue
            self._poll_standard()
            if self.stopped:
                break
            self.wake.wait(REFRESH_OK if self._last else REFRESH_FAIL)
            self.wake.clear()

    def _run_vendor(self) -> bool:
        """打开厂商接口并常驻监听。设备不在返回 False，会话结束返回 True。"""
        for path in protocol.candidates():
            try:
                with winhid.Device(path) as dev:
                    if dev.usage_page not in (0, protocol.VENDOR_USAGE_PAGE):
                        continue
                    if dev.in_len < 16 or dev.out_len < 16:
                        continue
                    started = time.monotonic()
                    self._session(dev)
                    if time.monotonic() - started < 1.0:
                        protocol.reset_candidates()
                        return False
                    return True
            except (OSError, TimeoutError):
                continue
        protocol.reset_candidates()
        return False

    def _session(self, dev) -> None:
        """持续读上行报告（C0 状态帧即时生效），每秒发一次 0x10 查询。"""
        next_query = 0.0
        while not self.stopped:
            now = time.monotonic()
            if now >= next_query or self.wake.is_set():
                self.wake.clear()
                try:
                    dev.write(protocol.build_frame(protocol.CMD_INFO))
                except (OSError, TimeoutError):
                    return
                next_query = now + QUERY_INTERVAL
            try:
                frame = dev.read(250)
            except TimeoutError:
                continue
            except OSError:
                return
            sample = protocol.parse(frame)
            if sample is None:
                continue
            key = (sample.level, sample.charging)
            if key != self._last:
                self._last = key
                self.widget.post_sample(sample)
                log("刷新 -> %s" % battery.describe(sample))
                next_query = time.monotonic() + QUERY_INTERVAL

    def _poll_standard(self) -> None:
        """没有厂商接收器时，轮询标准 HID Battery Strength。"""
        try:
            level = battery.standard_level()
        except Exception as exc:
            log("读取异常: %s" % exc)
            level = None
        if level is None:
            if self._last is not None:
                self._last = None
                self.widget.post_sample(None)
                log("刷新 -> 未检测到设备")
            return
        if self._last != (level, False):
            self._last = (level, False)
            sample = protocol.Sample(level, False, "hid", "")
            self.widget.post_sample(sample)
            log("刷新 -> %s" % battery.describe(sample))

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
    sample = battery.read_sample()
    text = battery.describe(sample)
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
