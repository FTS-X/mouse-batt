#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""用已安装的 hidapi（`hid` 包）枚举 HID 设备，作为 ctypes 实现的交叉验证。

用法：
    python hidapi_probe.py [输出文件]
"""
from __future__ import annotations

import sys
import traceback

OUT = sys.argv[1] if len(sys.argv) > 1 else None


class Tee:
    def __init__(self, path=None):
        self.f = open(path, "w", encoding="utf-8") if path else None

    def write(self, s):
        if self.f:
            self.f.write(s)
        try:
            sys.__stdout__.write(s.encode("ascii", "backslashreplace").decode("ascii"))
        except Exception:
            pass
        return len(s)

    def flush(self):
        if self.f:
            self.f.flush()
        try:
            sys.__stdout__.flush()
        except Exception:
            pass


sys.stdout = Tee(OUT)

try:
    import hid
except Exception:
    print("导入 hid 失败，真实异常如下：")
    traceback.print_exc()
    sys.exit(1)

print("hidapi 版本: %s" % getattr(hid, "__version__", "?"))
print("hid.__file__ = %s" % getattr(hid, "__file__", "?"))
devs = hid.enumerate()
print("共枚举到 %d 个 HID 接口" % len(devs))
print("=" * 130)
devs.sort(key=lambda d: (d.get("vendor_id") or 0, d.get("product_id") or 0,
                         d.get("usage_page") or 0, d.get("usage") or 0))
for d in devs:
    vid = d.get("vendor_id") or 0
    pid = d.get("product_id") or 0
    path = d.get("path")
    if isinstance(path, (bytes, bytearray)):
        path = bytes(path).decode("utf-8", "replace")
    print("%04X:%04X up=%04X usage=%04X iface=%-4s %-32s %-24s %s"
          % (vid, pid, d.get("usage_page") or 0, d.get("usage") or 0,
             d.get("interface_number"), (d.get("product_string") or "")[:32],
             (d.get("manufacturer_string") or "")[:24], path))
print("=" * 130)
from collections import Counter
c = Counter("%04X:%04X" % (d.get("vendor_id") or 0, d.get("product_id") or 0) for d in devs)
print("按 VID:PID 统计:", dict(c))
