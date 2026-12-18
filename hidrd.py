#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""HID 报告描述符 (Report Descriptor) 解析器。

把描述符字节流解析成结构化的报告条目列表，用来回答：
  * 这个接口有哪些报告 ID / 报告类型（Input/Output/Feature）
  * 每个字段的 Usage Page / Usage、位宽、数量、逻辑范围
  * 有没有厂商自定义集合（0xFF00~0xFFFF 段）
  * 电量相关的标准用法（0x06 通用设备控制 / 0x85 电池系统）

规范：HID 1.11 §6.2.2 短项目格式
  bit0-1  : bSize (数据字节数, 3 表示 4 字节)
  bit2-3  : bType (0=Main, 1=Global, 2=Local)
  bit4-7  : bTag
"""
from __future__ import annotations

TYPE_MAIN, TYPE_GLOBAL, TYPE_LOCAL = 0, 1, 2

MAIN_TAGS = {0x8: "Input", 0x9: "Output", 0xB: "Feature", 0xA: "Collection", 0xC: "EndCollection"}
GLOBAL_TAGS = {
    0x0: "UsagePage", 0x1: "LogicalMin", 0x2: "LogicalMax", 0x3: "PhysicalMin",
    0x4: "PhysicalMax", 0x5: "UnitExp", 0x6: "Unit", 0x7: "ReportSize",
    0x8: "ReportID", 0x9: "ReportCount", 0xA: "Push", 0xB: "Pop",
}
LOCAL_TAGS = {
    0x0: "Usage", 0x1: "UsageMin", 0x2: "UsageMax", 0x3: "DesignatorIndex",
    0x4: "DesignatorMin", 0x5: "DesignatorMax", 0x7: "StringIndex",
    0x8: "StringMin", 0x9: "StringMax", 0xA: "Delimiter",
}

INPUT_FLAGS = [
    (0x001, "Constant", "Data"),
    (0x002, "Array", "Variable"),
    (0x004, "Relative", "Absolute"),
    (0x008, "Wrap", "NoWrap"),
    (0x010, "NonLinear", "Linear"),
    (0x020, "NoPreferred", "PreferredState"),
    (0x040, "NullState", "NoNullPosition"),
    (0x080, "Volatile", "NonVolatile"),
    (0x100, "BufferedBytes", "BitField"),
]

# 常用 Usage Page 名称
USAGE_PAGES = {
    0x01: "GenericDesktop", 0x02: "Simulation", 0x03: "VR", 0x04: "Sport",
    0x05: "Game", 0x06: "GenericDeviceControls", 0x07: "Keyboard",
    0x08: "LED", 0x09: "Button", 0x0A: "Ordinal", 0x0B: "Telephony",
    0x0C: "Consumer", 0x0D: "Digitizer", 0x0E: "Haptics",
    0x0F: "PID", 0x10: "Unicode", 0x14: "AlphanumericDisplay",
    0x20: "Sensor", 0x40: "Medical", 0x80: "Monitor",
    0x81: "MonitorEnum", 0x84: "PowerDevice", 0x85: "BatterySystem",
    0x8C: "BarcodeScanner", 0x8D: "Scales", 0x8E: "MagneticStripeReader",
    0x90: "CameraControl", 0x91: "Arcade", 0x92: "GamingDevice",
    0xFF00: "Vendor(FF00)", 0xFF01: "Vendor(FF01)", 0xFF02: "Vendor(FF02)",
    0xFF03: "Vendor(FF03)", 0xFF04: "Vendor(FF04)", 0xFF05: "Vendor(FF05)",
    0xFFFF: "Vendor(FFFF)",
}

KNOWN_USAGES = {
    (0x06, 0x20): "BatteryStrength(0x06:0x20)",
    (0x06, 0x21): "WirelessChannel",
    (0x06, 0x22): "WirelessID",
    (0x06, 0x23): "DiscoverWirelessControl",
    (0x06, 0x24): "SecurityCodeCharacterEntered",
    (0x06, 0x25): "SecurityCodeCleared",
    (0x85, 0x66): "BatterySystem/BatteryStrength?",
    (0x85, 0x65): "BatterySystem/StateOfCharge",
    (0x85, 0x44): "BatterySystem/Charging",
    (0x84, 0x04): "PowerDevice/Battery?",
    (0x01, 0x30): "X", (0x01, 0x31): "Y", (0x01, 0x38): "Wheel",
    (0x01, 0x80): "SystemControl", (0x0C, 0x01): "ConsumerControl",
}


def _signed(val: int, nbytes: int) -> int:
    if nbytes == 0:
        return 0
    bits = nbytes * 8
    if val & (1 << (bits - 1)):
        return val - (1 << bits)
    return val


def _usage_name(page: int, usage: int) -> str:
    if (page, usage) in KNOWN_USAGES:
        return KNOWN_USAGES[(page, usage)]
    return "%04X:%04X" % (page, usage)


def parse(data: bytes) -> dict:
    """解析描述符，返回 {"reports": [...], "collections": [...], "usages_seen": set}"""
    reports: list[dict] = []
    collections: list[dict] = []
    usages_seen: set[tuple[int, int]] = set()

    usage_page = 0
    report_size = 0
    report_count = 0
    report_id = 0
    logical_min = 0
    logical_max = 0
    physical_min = 0
    physical_max = 0
    unit = 0
    unit_exp = 0

    usages: list[tuple[int, int]] = []
    usage_min = usage_max = None
    stack: list[tuple] = []

    i = 0
    n = len(data)
    while i < n:
        b = data[i]
        i += 1
        if b == 0xFE:  # 长项目（极少见）
            if i + 2 > n:
                break
            dsize = data[i]
            i += 2 + dsize
            continue
        size = b & 0x03
        btype = (b >> 2) & 0x03
        btag = (b >> 4) & 0x0F
        nbytes = 4 if size == 3 else size
        raw = data[i:i + nbytes]
        i += nbytes
        if len(raw) < nbytes:
            break
        val = int.from_bytes(raw, "little") if nbytes else 0

        if btype == TYPE_GLOBAL:
            name = GLOBAL_TAGS.get(btag)
            if name == "UsagePage":
                usage_page = val
            elif name == "LogicalMin":
                logical_min = _signed(val, nbytes)
            elif name == "LogicalMax":
                logical_max = _signed(val, nbytes)
            elif name == "PhysicalMin":
                physical_min = _signed(val, nbytes)
            elif name == "PhysicalMax":
                physical_max = _signed(val, nbytes)
            elif name == "Unit":
                unit = val
            elif name == "UnitExp":
                unit_exp = _signed(val, nbytes)
            elif name == "ReportSize":
                report_size = val
            elif name == "ReportCount":
                report_count = val
            elif name == "ReportID":
                report_id = val
            elif name == "Push":
                stack.append((usage_page, report_size, report_count, report_id,
                              logical_min, logical_max, physical_min, physical_max, unit, unit_exp))
            elif name == "Pop" and stack:
                (usage_page, report_size, report_count, report_id,
                 logical_min, logical_max, physical_min, physical_max, unit, unit_exp) = stack.pop()

        elif btype == TYPE_LOCAL:
            name = LOCAL_TAGS.get(btag)
            if name == "Usage":
                if nbytes == 4:  # 扩展用法：高 16 位是 page
                    page, uid = (val >> 16) & 0xFFFF, val & 0xFFFF
                else:
                    page, uid = usage_page, val
                usages.append((page, uid))
                usages_seen.add((page, uid))
            elif name == "UsageMin":
                usage_min = val
            elif name == "UsageMax":
                usage_max = val

        else:  # Main
            name = MAIN_TAGS.get(btag)
            if name == "Collection":
                ctype = usages[0] if usages else (usage_page, val)
                collections.append({
                    "type": val,
                    "usage_page": ctype[0] if isinstance(ctype, tuple) else usage_page,
                    "usage": ctype[1] if isinstance(ctype, tuple) else val,
                    "report_id": report_id,
                })
                usages = []
                usage_min = usage_max = None
            elif name == "EndCollection":
                usages = []
                usage_min = usage_max = None
            elif name in ("Input", "Output", "Feature"):
                entries = []
                if usage_min is not None and usage_max is not None:
                    for u in range(usage_min, usage_max + 1):
                        entries.append((usage_page, u))
                        usages_seen.add((usage_page, u))
                entries.extend(usages)
                reports.append({
                    "kind": name,
                    "report_id": report_id,
                    "report_size": report_size,
                    "report_count": report_count,
                    "bits": report_size * report_count,
                    "usage_page": usage_page,
                    "usages": entries,
                    "flags": val,
                    "logical_min": logical_min,
                    "logical_max": logical_max,
                    "physical_min": physical_min,
                    "physical_max": physical_max,
                    "unit": unit,
                    "unit_exp": unit_exp,
                    "constant": bool(val & 0x001),
                })
                usages = []
                usage_min = usage_max = None

    return {"reports": reports, "collections": collections, "usages_seen": usages_seen}


def _flag_text(flags: int) -> str:
    out = []
    for mask, on, off in INPUT_FLAGS:
        out.append(on if flags & mask else off)
    return ",".join(out)


def summarize(parsed: dict) -> str:
    """人类可读的摘要：按 报告类型 + 报告ID 汇总位数与用法。"""
    lines: list[str] = []
    by_report: dict[tuple[str, int], list[dict]] = {}
    for r in parsed["reports"]:
        by_report.setdefault((r["kind"], r["report_id"]), []).append(r)

    for (kind, rid), items in sorted(by_report.items(), key=lambda kv: (kv[0][0], kv[0][1])):
        total_bits = sum(x["bits"] for x in items)
        lines.append("  [%s] ReportID=0x%02X  共 %d 个字段 / %d bit (%d 字节)"
                     % (kind, rid, len(items), total_bits, (total_bits + 7) // 8))
        for x in items:
            u = x["usages"]
            if not u:
                us = "(无 Usage)"
            elif len(u) <= 6:
                us = " ".join(_usage_name(p, i) for p, i in u)
            else:
                us = "%s ... 共%d个" % (_usage_name(*u[0]), len(u))
            lines.append(
                "      %-9s page=%s bits=%d count=%d logical=[%d..%d] %s%s"
                % (
                    "常量" if x["constant"] else "数据",
                    USAGE_PAGES.get(x["usage_page"], "%04X" % x["usage_page"]),
                    x["report_size"], x["report_count"],
                    x["logical_min"], x["logical_max"],
                    us,
                    "  flags=" + _flag_text(x["flags"]) if x["kind"] == "Input" else "",
                )
            )
    return "\n".join(lines) if lines else "  (没有解析到任何 Input/Output/Feature 报告)"


def hexdump(data: bytes, width: int = 16) -> str:
    lines = []
    for off in range(0, len(data), width):
        chunk = data[off:off + width]
        hx = " ".join("%02X" % c for c in chunk)
        asc = "".join(chr(c) if 32 <= c < 127 else "." for c in chunk)
        lines.append("%04X  %-*s  %s" % (off, width * 3 - 1, hx, asc))
    return "\n".join(lines)


if __name__ == "__main__":
    # 自检：用一段经典的鼠标描述符验证解析
    sample = bytes.fromhex(
        "05 01 09 02 A1 01 09 01 A1 00 05 09 19 01 29 05 15 00 25 01 95 05 75 01 81 02"
        "95 01 75 03 81 01 05 01 09 30 09 31 09 38 15 81 25 7F 75 08 95 03 81 06 C0 C0"
    )
    p = parse(sample)
    print("自检解析结果：")
    print(summarize(p))
