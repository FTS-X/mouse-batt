#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""隔离测试 HidP_GetValueCaps 的三种 ReportType，确认哪种会访问冲突。

用法: python debug_caps_type.py mi_02 Input|Output|Feature
每次只在一个独立进程里调用一种类型，崩溃就不会影响其他测试。
"""
from __future__ import annotations

import ctypes
import sys

import hidwin as H


def main():
    needle = sys.argv[1] if len(sys.argv) > 1 else "mi_02"
    which = (sys.argv[2] if len(sys.argv) > 2 else "Input").lower()
    rt = {"input": H.HidP_Input, "output": H.HidP_Output, "feature": H.HidP_Feature}[which]

    paths = [p for p in H.enumerate_paths() if needle.lower() in p.lower()]
    if not paths:
        print("no match", flush=True)
        return
    path = paths[0]
    h = H.kernel32.CreateFileW(path, H.GENERIC_READ | H.GENERIC_WRITE,
                               H.FILE_SHARE_READ | H.FILE_SHARE_WRITE,
                               None, H.OPEN_EXISTING, 0, None)
    if h == H.INVALID_HANDLE_VALUE:
        print("open failed", ctypes.get_last_error(), flush=True)
        return
    pp = ctypes.c_void_p()
    assert H.hid.HidD_GetPreparsedData(h, ctypes.byref(pp))
    caps = H.HIDP_CAPS()
    assert H.hid.HidP_GetCaps(pp, ctypes.byref(caps)) == H.HIDP_STATUS_SUCCESS
    cnt = {"input": caps.NumberInputValueCaps, "output": caps.NumberOutputValueCaps,
           "feature": caps.NumberFeatureValueCaps}[which]
    print("type=%s count=%d  sizeof(HIDP_VALUE_CAPS)=%d" % (which, cnt, ctypes.sizeof(H.HIDP_VALUE_CAPS)), flush=True)
    if cnt:
        arr = (H.HIDP_VALUE_CAPS * cnt)()
        length = H.wt.USHORT(cnt)
        print("calling HidP_GetValueCaps ...", flush=True)
        st = H.hid.HidP_GetValueCaps(rt, arr, ctypes.byref(length), pp)
        print("status=0x%08X n=%d" % (st & 0xFFFFFFFF, length.value), flush=True)
        for i in range(length.value):
            c = arr[i]
            print("  [%d] page=%04X rid=0x%02X bits=%d n=%d is_range=%s"
                  % (i, c.UsagePage, c.ReportID, c.BitSize, c.ReportCount, bool(c.IsRange)), flush=True)
    H.hid.HidD_FreePreparsedData(pp)
    H.kernel32.CloseHandle(h)
    print("OK", flush=True)


if __name__ == "__main__":
    main()
