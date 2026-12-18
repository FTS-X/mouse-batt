#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""前行者 GS02（接收器 249A:5C2F "XCTECH Wireless-Receiver"）鼠标电量读取。

协议要点（逆向自实测，详见 README）：
  * 电池信息只走【厂商自定义 HID 接口】：UsagePage=0xFF01, Usage=0x10, 33 字节 IN/OUT
    （鼠标/键盘顶层集合被 Windows 禁止用户态访问，所以绝不能从鼠标的 8 字节报告读）
  * 命令帧 33 字节，byte[1] 是命令 ID，byte[32] 是校验（sum(全部字节) & 0xFF == 0xFF）
  * 命令 0x10 = 读设备信息，应答里 byte[4]=数据长度，byte[5..] 是数据，byte[14]=电量百分比
  * 命令 0x91 = 读状态，应答 00 C0 <flag> <百分比>
  * 接收器会把主机发出的帧镜像回上行方向，所以读的时候必须按内容筛选真应答

对外接口：
    read_battery(timeout=...) -> dict | None
    describe() -> str
"""
from __future__ import annotations

import time

import hidwin as H

# 本鼠标接收器
VENDOR_ID = 0x249A
PRODUCT_ID = 0x5C2F
VENDOR_USAGE_PAGE = 0xFF01
VENDOR_USAGE = 0x10

CMD_INFO = 0x10      # 读设备信息（应答 byte[14] = 电量）
CMD_STATUS = 0x91    # 读状态（应答 00 C0 <flag> <电量>）
CMD_STATUS_ALT = 0xA5
REPORT_LEN = 33


def build_frame(cmd: int, payload: bytes = b"") -> bytes:
    """构造 33 字节命令帧，末字节校验使整帧之和 & 0xFF == 0xFF。"""
    buf = bytearray(REPORT_LEN)
    buf[0] = 0x00
    buf[1] = cmd & 0xFF
    if payload:
        buf[2:2 + len(payload)] = payload[:REPORT_LEN - 3]
    buf[REPORT_LEN - 1] = (0xFF - (sum(buf[:REPORT_LEN - 1]) & 0xFF)) & 0xFF
    return bytes(buf)


def find_vendor_path() -> str | None:
    """找到厂商自定义接口的设备路径。"""
    for d in H.enumerate_all():
        if "error" in d:
            continue
        if d.get("vid") != VENDOR_ID or d.get("pid") != PRODUCT_ID:
            continue
        if d.get("usage_page") == VENDOR_USAGE_PAGE and d.get("usage") == VENDOR_USAGE:
            return d["path"]
    return None


def parse_info_frame(f: bytes) -> dict | None:
    """校验并解析 0x10 信息应答。"""
    if len(f) < 16 or f[0] != 0x00 or f[1] != CMD_INFO:
        return None
    length = f[4]
    if length == 0:
        return None                      # 这是我们自己发出去的帧被镜像回来
    battery = f[14]
    if not 0 <= battery <= 100:
        return None
    model = bytes(f[5:9])
    return {
        "battery": battery,
        "source": "info(0x10)",
        "model": model.decode("ascii", "replace") if all(32 <= c < 127 for c in model) else "",
        "flag": f[15],
        "raw": f.hex(" "),
    }


def parse_status_frame(f: bytes) -> dict | None:
    """校验并解析 00 C0 <flag> <battery> 状态应答。"""
    if len(f) < 4 or f[0] != 0x00 or f[1] != 0xC0:
        return None
    battery = f[3]
    if not 0 <= battery <= 100:
        return None
    return {"battery": battery, "source": "status(0x91)", "flag": f[2], "raw": f.hex(" ")}


def _drain(dev, seconds: float) -> None:
    t = time.time() + seconds
    while time.time() < t:
        try:
            dev.read_input(dev.in_len, timeout_ms=60)
        except TimeoutError:
            pass


def read_battery(timeout: float = 2.5, path: str | None = None) -> dict | None:
    """读取电量。返回 dict（含 battery/source/model/flag）或 None（设备不在/无应答）。"""
    path = path or find_vendor_path()
    if not path:
        return None

    with H.HidDevice(path) as dev:
        if dev.in_len < 16 or dev.out_len < 16:
            return None
        _drain(dev, 0.15)

        # 主查询：0x10 信息帧
        for cmd in (CMD_INFO, CMD_STATUS, CMD_STATUS_ALT):
            try:
                dev.send(build_frame(cmd))
            except Exception:
                return None
            t_end = time.time() + timeout / 3.0
            while time.time() < t_end:
                try:
                    f = dev.read_input(dev.in_len, timeout_ms=250)
                except TimeoutError:
                    continue
                except Exception:
                    return None
                info = parse_info_frame(f) if cmd == CMD_INFO else None
                if info:
                    info["charging"] = bool(info.get("flag"))
                    return info
                status = parse_status_frame(f)
                if status and cmd != CMD_INFO:
                    status["charging"] = bool(status.get("flag"))
                    return status
        return None


def describe(timeout: float = 2.5) -> str:
    """返回一句可直接显示的中文描述。"""
    if find_vendor_path() is None:
        return "未找到鼠标接收器（249A:5C2F）"
    r = read_battery(timeout=timeout)
    if not r:
        return "接收器已连接，但鼠标无应答（可能已关机或休眠）"
    txt = "鼠标剩余电量：%d%%" % r["battery"]
    if r.get("model"):
        txt += "（%s）" % r["model"]
    return txt


if __name__ == "__main__":
    import sys
    if hasattr(sys.stdout, "buffer"):
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    p = find_vendor_path()
    print("厂商接口: %s" % (p or "<未找到>"))
    t0 = time.time()
    r = read_battery()
    print("耗时: %.2f 秒" % (time.time() - t0))
    if r:
        print("原始帧: %s" % r.get("raw"))
        print(describe())
    else:
        print(describe())
