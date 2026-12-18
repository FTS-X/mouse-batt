#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""对指定接口逐步调用 API，每步 flush，定位原生崩溃的确切调用。

用法: python debug_one.py mi_02
"""
from __future__ import annotations

import ctypes
import sys
import traceback

import hidwin as H


def p(*a):
    print(*a, flush=True)


def main():
    needle = sys.argv[1] if len(sys.argv) > 1 else "mi_02"
    paths = [x for x in H.enumerate_paths() if needle.lower() in x.lower()]
    if not paths:
        p("没有匹配 %r 的接口" % needle)
        return
    path = paths[0]
    p("目标: %s" % path)

    p("[1] CreateFileW(RW) ...")
    handle = H.kernel32.CreateFileW(path, H.GENERIC_READ | H.GENERIC_WRITE,
                                    H.FILE_SHARE_READ | H.FILE_SHARE_WRITE,
                                    None, H.OPEN_EXISTING, 0, None)
    if handle == H.INVALID_HANDLE_VALUE:
        p("    RW 失败 err=%d，改只读" % ctypes.get_last_error())
        handle = H.kernel32.CreateFileW(path, 0, H.FILE_SHARE_READ | H.FILE_SHARE_WRITE,
                                        None, H.OPEN_EXISTING, 0, None)
    p("    handle=%r" % (handle,))
    if handle == H.INVALID_HANDLE_VALUE:
        p("    打不开，err=%d" % ctypes.get_last_error())
        return

    p("[2] HidD_GetAttributes ...")
    attrs = H.HIDD_ATTRIBUTES()
    attrs.Size = ctypes.sizeof(attrs)
    ok = H.hid.HidD_GetAttributes(handle, ctypes.byref(attrs))
    p("    ok=%s vid=%04X pid=%04X ver=%d" % (ok, attrs.VendorID, attrs.ProductID, attrs.VersionNumber))

    for fn in ("HidD_GetManufacturerString", "HidD_GetProductString", "HidD_GetSerialNumberString"):
        p("[3] %s ..." % fn)
        p("    -> %r" % H._hstring(handle, fn))

    p("[4] HidD_GetPreparsedData ...")
    pp = ctypes.c_void_p()
    ok = H.hid.HidD_GetPreparsedData(handle, ctypes.byref(pp))
    p("    ok=%s pp=%r" % (ok, pp.value))
    if not ok:
        H.kernel32.CloseHandle(handle)
        return

    p("[5] HidP_GetCaps ...")
    caps = H.HIDP_CAPS()
    st = H.hid.HidP_GetCaps(pp, ctypes.byref(caps))
    p("    status=0x%08X" % (st & 0xFFFFFFFF))
    if st != H.HIDP_STATUS_SUCCESS:
        p("    GetCaps 失败")
        H.hid.HidD_FreePreparsedData(pp)
        H.kernel32.CloseHandle(handle)
        return
    for f, _t in H.HIDP_CAPS._fields_:
        if f == "Reserved":
            continue
        p("      %-28s = %s" % (f, getattr(caps, f)))

    p("[6] HidP_GetValueCaps (逐类型，单独 try) ...")
    for name, rt, cnt in (("Input", H.HidP_Input, caps.NumberInputValueCaps),
                          ("Output", H.HidP_Output, caps.NumberOutputValueCaps),
                          ("Feature", H.HidP_Feature, caps.NumberFeatureValueCaps)):
        p("    -- %s count=%d" % (name, cnt))
        if not cnt:
            continue
        try:
            arr = (H.HIDP_VALUE_CAPS * cnt)()
            p("       数组已分配 %d 字节" % ctypes.sizeof(arr))
            length = H.wt.USHORT(cnt)
            p("       调用 HidP_GetValueCaps ...")
            st = H.hid.HidP_GetValueCaps(rt, arr, ctypes.byref(length), pp)
            p("       status=0x%08X 返回 %d 项" % (st & 0xFFFFFFFF, length.value))
            for i in range(length.value):
                c = arr[i]
                p("         [%d] page=%04X rid=0x%02X usages=%s bits=%d n=%d"
                  % (i, c.UsagePage, c.ReportID,
                     ("%04X:%04X..%04X" % (c.UsagePage, c.u.Range.UsageMin, c.u.Range.UsageMax))
                     if c.IsRange else ("%04X:%04X" % (c.UsagePage, c.u.NotRange.Usage)),
                     c.BitSize, c.ReportCount))
        except Exception:
            p("       Python 异常:")
            traceback.print_exc()

    p("[7] 注册表报告描述符 ...")
    raw = H.get_report_descriptor_bytes(path)
    p("    %s" % (("%d 字节" % len(raw)) if raw else "未取到"))

    p("[8] 释放")
    H.hid.HidD_FreePreparsedData(pp)
    H.kernel32.CloseHandle(handle)
    p("=== 全部步骤完成，未崩溃 ===")


if __name__ == "__main__":
    main()
