# -*- coding: utf-8 -*-
"""前行者 GS02（接收器 249A:5C2F）电量协议。

厂商 HID 接口：UsagePage=0xFF01, Usage=0x10，IN/OUT 报告均为 33 字节。
（鼠标/键盘顶层集合被 Windows 禁止用户态打开，电量只能走这里。）

命令帧：
    [0]    0x00                report id
    [1]    命令 ID
    [2..3] 设备状态（设备回帧时改写）
    [4]    数据长度
    [5..]  数据
    [32]   校验：sum(整帧) & 0xFF == 0xFF

应答：
    0x10 -> 00 10 00 01 <len> "ZN90" ... byte[14]=电量% byte[15]=放电标志
    0x91 -> 00 C0 <放电标志> <电量%>

注意 byte[15] / C0 帧的 byte[2] 是「电池供电标志」，不是充电标志：
    0 = 充电器在位（充电中）
    1 = 未充电，电池供电
拔掉充电器后该位由 0 变 1（2026-12-18 实测）。

接收器会把主机发出的帧镜像回上行方向。镜像帧 byte[4] 恒为 0（请求帧没填长度）、
byte[2..3] 被改写成递增计数，所以「byte[4] != 0」是真信息应答的判据。
"""
from __future__ import annotations

import time
from dataclasses import dataclass

from app import winhid

VENDOR_ID = 0x249A
PRODUCT_ID = 0x5C2F
VENDOR_USAGE_PAGE = 0xFF01
VENDOR_USAGE = 0x10

CMD_INFO = 0x10
CMD_STATUS = 0x91
REPLY_STATUS = 0xC0
REPORT_LEN = 33

_PATH_KEY = "vid_249a&pid_5c2f"

_candidates: list[str] | None = None


@dataclass(frozen=True)
class Sample:
    level: int
    charging: bool
    source: str
    model: str = ""


def build_frame(cmd: int) -> bytes:
    """构造 33 字节命令帧，末字节让整帧字节和为 0xFF。"""
    buf = bytearray(REPORT_LEN)
    buf[1] = cmd & 0xFF
    buf[REPORT_LEN - 1] = (0xFF - (sum(buf[: REPORT_LEN - 1]) & 0xFF)) & 0xFF
    return bytes(buf)


def _model(frame: bytes) -> str:
    raw = bytes(frame[5:9])
    if all(32 <= c < 127 for c in raw):
        return raw.decode("ascii")
    return ""


def parse(frame: bytes) -> Sample | None:
    """把一帧上行报告解析成电量；不是有效应答则返回 None。"""
    if len(frame) < 16 or frame[0] != 0x00:
        return None
    if frame[1] == CMD_INFO and frame[4] > 0:      # 镜像帧的 byte[4] 恒为 0
        level = frame[14]
        if level <= 100:
            return Sample(level, frame[15] == 0, "info", _model(frame))
        return None
    if frame[1] == REPLY_STATUS:
        level = frame[3]
        if level <= 100:
            return Sample(level, frame[2] == 0, "status")
    return None


def candidates() -> list[str]:
    """接收器厂商接口的候选路径，mi_02 排在最前。"""
    global _candidates
    if _candidates is not None:
        return _candidates
    try:
        paths = winhid.enumerate_paths()
    except OSError:
        return []
    found = [p for p in paths if _PATH_KEY in p.lower()]
    found.sort(key=lambda p: 0 if "mi_02" in p.lower() else 1)
    if found:                       # 空结果不缓存，接收器重新插上后能再次发现
        _candidates = found
    return found


def reset_candidates() -> None:
    """接收器可能已拔插，下次重新枚举。"""
    global _candidates
    _candidates = None


def _drain(dev: winhid.Device, seconds: float = 0.05) -> None:
    end = time.monotonic() + seconds
    while time.monotonic() < end:
        try:
            dev.read(60)
        except TimeoutError:
            pass


def _query(dev: winhid.Device, timeout: float) -> Sample | None:
    _drain(dev)
    deadline = time.monotonic() + timeout
    for cmd in (CMD_INFO, CMD_STATUS):
        if time.monotonic() >= deadline:
            break
        try:
            dev.write(build_frame(cmd))
        except (OSError, TimeoutError):
            continue
        cmd_deadline = min(deadline, time.monotonic() + max(0.4, timeout / 2))
        while time.monotonic() < cmd_deadline:
            try:
                frame = dev.read(200)
            except TimeoutError:
                continue
            sample = parse(frame)
            if sample:
                return sample
    return None


def read_sample(timeout: float = 1.5) -> Sample | None:
    """读一次电量。接收器不在或鼠标无应答时返回 None。"""
    global _candidates
    for path in candidates():
        try:
            with winhid.Device(path) as dev:
                if dev.usage_page not in (0, VENDOR_USAGE_PAGE):
                    continue
                if dev.in_len < 16 or dev.out_len < 16:
                    continue
                sample = _query(dev, timeout)
                if sample:
                    return sample
        except (OSError, TimeoutError):
            _candidates = None      # 路径可能已失效，下次重新枚举
            continue
    return None


def describe(sample: Sample | None) -> str:
    if sample is None:
        return "未检测到接收器，或鼠标已关机/休眠"
    text = "鼠标剩余电量 %d%%" % sample.level
    if sample.model:
        text += "（%s）" % sample.model
    if sample.charging:
        text += "，充电中"
    return text
