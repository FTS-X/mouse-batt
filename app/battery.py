# -*- coding: utf-8 -*-
"""电量来源：厂商协议优先，其次标准 HID Battery Strength。

- 前行者 GS02 接收器：厂商指令帧（见 protocol.py）；
- 其他鼠标：HID Generic Device Controls 的 Battery Strength（UsagePage 0x06，
  Usage 0x20），蓝牙/无线鼠标普遍声明它，Windows 设置页的鼠标电量也来自同一字段。

标准字段只读 Feature 报告 —— 读 Input 报告会把鼠标移动数据从队列里取走。
"""
from __future__ import annotations

from app import protocol, winhid

_path: str | None = None


def _level_from(path: str) -> int | None:
    with winhid.Device(path) as dev:
        field = dev.battery_field()
        if not field:
            return None
        raw = dev.get_feature(field["report_id"], dev.feature_len)
        if raw is None:
            return None
        level = winhid.field_value(raw, field)
        if 0 <= level <= 100:
            return level
    return None


def standard_level() -> int | None:
    """在所有 HID 接口里找第一个能读出标准电池电量的设备。"""
    global _path
    if _path:
        try:
            level = _level_from(_path)
            if level is not None:
                return level
        except (OSError, TimeoutError, ValueError):
            pass
        _path = None
    try:
        paths = winhid.enumerate_paths()
    except OSError:
        return None
    for path in paths:
        try:
            level = _level_from(path)
        except (OSError, TimeoutError, ValueError):
            continue
        if level is not None:
            _path = path
            return level
    return None


def read_sample(timeout: float = 1.5) -> protocol.Sample | None:
    """读一次电量，返回厂商协议或标准 HID 的结果；都失败返回 None。"""
    sample = protocol.read_sample(timeout)
    if sample:
        return sample
    level = standard_level()
    if level is None:
        return None
    return protocol.Sample(level, False, "hid", "")


def describe(sample: protocol.Sample | None) -> str:
    return protocol.describe(sample)