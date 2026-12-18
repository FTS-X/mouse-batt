#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""只读注册表：导出 HID 报告描述符 + USB 设备注册表信息（不调用 hid.dll，零崩溃风险）。

用法: python dump_desc.py [路径关键字...]      默认 mi_02 mi_00 mi_01
"""
from __future__ import annotations

import sys
import winreg

import hidrd
import hidwin


def dump_values(key_path: str, title: str) -> None:
    print("=" * 110)
    print("### %s" % title)
    print("    HKLM\\%s" % key_path)
    try:
        with winreg.OpenKey(winreg.HKEY_LOCAL_MACHINE, key_path) as k:
            n_sub, n_val, _ = winreg.QueryInfoKey(k)
            for i in range(n_val):
                name, val, _typ = winreg.EnumValue(k, i)
                if isinstance(val, bytes):
                    print("    %-28s <%d 字节> %s" % (name, len(val), val[:80].hex(" ")))
                else:
                    print("    %-28s %r" % (name, val))
            for i in range(n_sub):
                print("    [子键] %s" % winreg.EnumKey(k, i))
    except FileNotFoundError:
        print("    <不存在>")


def report_descriptor_of(path: str) -> None:
    print("=" * 110)
    print("### HID 报告描述符  %s" % path)
    raw = hidwin.get_report_descriptor_bytes(path)
    if not raw:
        print("    <注册表里没有 ReportDescriptor>")
        return
    print("    共 %d 字节" % len(raw))
    print(hidrd.hexdump(raw))
    p = hidrd.parse(raw)
    print("    ---- 解析 ----")
    print(hidrd.summarize(p))
    print("    ---- 集合 ----")
    for c in p["collections"]:
        print("      Collection type=%d page=%s usage=%s"
              % (c["type"], hidrd.USAGE_PAGES.get(c["usage_page"], "%04X" % c["usage_page"]),
                 hidrd._usage_name(c["usage_page"], c["usage"])))
    print("    ---- 出现的 UsagePage ----")
    pages = sorted({up for up, _ in p["usages_seen"]})
    for up in pages:
        print("      %04X  %s" % (up, hidrd.USAGE_PAGES.get(up, "?")))


def main() -> None:
    needles = sys.argv[1:] or ["mi_02", "mi_00", "mi_01"]
    paths = hidwin.enumerate_paths()
    for needle in needles:
        hits = [p for p in paths if needle.lower() in p.lower()]
        if not hits:
            print("没有匹配 %r 的接口" % needle)
            continue
        for path in hits:
            report_descriptor_of(path)

    print()
    print("#" * 110)
    print("### USB 侧注册表信息")
    dump_values(r"SYSTEM\CurrentControlSet\Enum\USB\VID_249A&PID_5C2F\12345", "复合设备")
    for mi in ("MI_00", "MI_01", "MI_02"):
        base = r"SYSTEM\CurrentControlSet\Enum\USB\VID_249A&PID_5C2F&" + mi
        try:
            with winreg.OpenKey(winreg.HKEY_LOCAL_MACHINE, base) as k:
                for i in range(winreg.QueryInfoKey(k)[0]):
                    inst = winreg.EnumKey(k, i)
                    dump_values(base + "\\" + inst + r"\Device Parameters", "%s 接口的 Device Parameters" % mi)
        except FileNotFoundError:
            print("%s 的 USB 注册表键不存在" % mi)


if __name__ == "__main__":
    main()
