#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""逐设备调用 hidwin.query()，用 flush 定位原生崩溃点。"""
from __future__ import annotations

import sys
import traceback

import hidwin


def p(*a):
    print(*a, flush=True)


p("=== enumerate_paths ===")
paths = hidwin.enumerate_paths()
p("共", len(paths), "个接口")

for i, path in enumerate(paths):
    p("--- [%d] %s" % (i, path))
    try:
        d = hidwin.query(path)
    except Exception:
        p("    Python 异常：")
        traceback.print_exc()
        continue
    keys = ("vid", "pid", "version", "usage_page", "usage", "in_len", "out_len",
            "feat_len", "n_feature_value_caps", "n_input_value_caps",
            "n_output_value_caps", "product", "manufacturer", "serial",
            "open_mode", "error")
    p("    " + "  ".join("%s=%r" % (k, d.get(k)) for k in keys if k in d))
    for k in ("feature_value_caps", "input_value_caps", "output_value_caps"):
        caps = d.get(k) or []
        if caps:
            p("    %s: %d 项" % (k, len(caps)))
            for c in caps[:8]:
                p("        %s" % (c,))
p("=== done ===")
