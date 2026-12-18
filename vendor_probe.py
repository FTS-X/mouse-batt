#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""厂商通道探针：向 FF01 接口发送 33 字节命令帧，并读回上报。

默认发送 LKML 补丁 (hid-unctrl-m1.c) 里的电量查询帧：
    00 0A AA FF DD  (00 × 27)  6F
应答格式（补丁原文，Linux 侧 report ID 已被剥离）：
    data[0..3] = 0A AA FF DD   （帧头）
    data[4]    = 电量百分比
    data[5]    = 模式 0x01=2.4G接收器 / 0x44=有线
Windows 侧 ReadFile 会把 report ID 放在最前面，所以上面字段整体后移 1 字节。

用法：
  python vendor_probe.py                     # 发默认电量查询
  python vendor_probe.py --hex "00 0A AA FF DD ..."   # 发自定义帧
  python vendor_probe.py --repeat 3          # 连发 3 次
"""
from __future__ import annotations

import argparse
import sys
import time

import hidwin as H

HEADER = bytes([0x0A, 0xAA, 0xFF, 0xDD])
MODE_RECEIVER = 0x01
MODE_WIRED = 0x44

# 补丁里的电量查询帧（33 字节）
BATTERY_QUERY = bytes([0x00]) + HEADER + bytes(27) + bytes([0x6F])


def p(*a):
    print(*a, flush=True)


def parse_hex(s: str) -> bytes:
    return bytes.fromhex(s.replace(",", " ").replace("0x", " ").replace("0X", " "))


def analyse(data: bytes) -> str:
    """判断一帧是不是有效应答（兼容 report ID 有无两种情况）。"""
    for off, label in ((1, "带reportID"), (0, "无reportID")):
        if len(data) >= off + 6 and data[off:off + 4] == HEADER:
            cap = data[off + 4]
            mode = data[off + 5]
            mode_name = {MODE_RECEIVER: "2.4G接收器", MODE_WIRED: "有线"}.get(mode, "未知(0x%02X)" % mode)
            return "★ %s 帧头匹配 | 电量=%d%% | 模式=%s" % (label, cap, mode_name)
    if data[1:5] == HEADER or data[0:4] == HEADER:
        return "帧头匹配但长度不足"
    return ""


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--hex", help="要发送的帧（十六进制字符串）")
    ap.add_argument("--repeat", type=int, default=1)
    ap.add_argument("--read-seconds", type=float, default=6.0)
    ap.add_argument("--path-key", default="mi_02")
    args = ap.parse_args()

    frame = parse_hex(args.hex) if args.hex else BATTERY_QUERY
    if len(frame) != 33:
        p("!! 帧长度 %d != 33，仍会发送" % len(frame))

    paths = [x for x in H.enumerate_paths() if args.path_key.lower() in x.lower()]
    if not paths:
        p("找不到接口 %s" % args.path_key)
        return
    path = paths[0]
    p("接口: %s" % path)
    p("发送帧(%d 字节): %s" % (len(frame), frame.hex(" ")))
    p("=" * 108)

    with H.HidDevice(path) as dev:
        p("in_len=%d out_len=%d feat_len=%d" % (dev.in_len, dev.out_len, dev.feat_len))
        for i in range(args.repeat):
            try:
                how, n = dev.send(frame)
                p("第 %d 次发送: 方式=%s 字节数=%d" % (i + 1, how, n))
            except Exception as e:
                p("第 %d 次发送失败: %s" % (i + 1, e))
                return
            time.sleep(0.2)

        p("-" * 108)
        p("读取上报（%.0f 秒，最多 40 帧）..." % args.read_seconds)
        t_end = time.time() + args.read_seconds
        n = 0
        hits = []
        while time.time() < t_end and n < 40:
            try:
                data = dev.read_input(dev.in_len, timeout_ms=700)
            except TimeoutError:
                continue
            except Exception as e:
                p("读取异常: %s" % e)
                break
            n += 1
            note = analyse(data)
            if note:
                hits.append((data, note))
            p("  #%02d [%s] %s   %s" % (n, time.strftime("%H:%M:%S"), data.hex(" "), note))

        p("-" * 108)
        if hits:
            p("命中帧 %d 个：" % len(hits))
            for data, note in hits:
                p("   %s   %s" % (data.hex(" "), note))
        else:
            p("没有解析出有效应答（共收 %d 帧）" % n)


if __name__ == "__main__":
    main()
