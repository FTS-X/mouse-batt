#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""Windows HID 底层访问封装 —— 纯 ctypes，无任何第三方依赖。

依赖的系统 DLL：
  hid.dll       HidD_* / HidP_*
  setupapi.dll  枚举 HID 设备接口
  kernel32.dll  CreateFileW / ReadFile(overlapped) 等

术语：
  顶层集合 (top-level collection, TLC) —— 一个 HID 接口里的一组功能，
  由 (UsagePage, Usage) 标识。接收器通常一个物理接口暴露多个 TLC
  （鼠标、键盘、Consumer Control、厂商自定义 0xFF00/0xFF01...）。
"""
from __future__ import annotations

import ctypes
import winreg
from ctypes import wintypes as wt

hid = ctypes.WinDLL("hid.dll", use_last_error=True)
setupapi = ctypes.WinDLL("setupapi.dll", use_last_error=True)
kernel32 = ctypes.WinDLL("kernel32.dll", use_last_error=True)

# ---------------------------------------------------------------- 常量
DIGCF_PRESENT = 0x02
DIGCF_DEVICEINTERFACE = 0x10
ERROR_NO_MORE_ITEMS = 259

GENERIC_READ = 0x80000000
GENERIC_WRITE = 0x40000000
FILE_SHARE_READ = 0x00000001
FILE_SHARE_WRITE = 0x00000002
OPEN_EXISTING = 3
FILE_FLAG_OVERLAPPED = 0x40000000
INVALID_HANDLE_VALUE = ctypes.c_void_p(-1).value

HidP_Input, HidP_Output, HidP_Feature = 0, 1, 2
HIDP_STATUS_SUCCESS = 0x00110000

GUID_DEVINTERFACE_HID = "{4D1E55B2-F16F-11CF-88CB-001111000030}"

# ---------------------------------------------------------------- 结构体


class GUID(ctypes.Structure):
    _fields_ = [
        ("Data1", wt.DWORD),
        ("Data2", wt.WORD),
        ("Data3", wt.WORD),
        ("Data4", ctypes.c_ubyte * 8),
    ]


class SP_DEVICE_INTERFACE_DATA(ctypes.Structure):
    _fields_ = [
        ("cbSize", wt.DWORD),
        ("InterfaceClassGuid", GUID),
        ("Flags", wt.DWORD),
        ("Reserved", ctypes.c_void_p),
    ]


class SP_DEVICE_INTERFACE_DETAIL_DATA_W(ctypes.Structure):
    # 64 位下 sizeof == 8（DWORD + WCHAR[1] 对齐到 4）
    _fields_ = [("cbSize", wt.DWORD), ("DevicePath", ctypes.c_wchar * 1)]


class HIDD_ATTRIBUTES(ctypes.Structure):
    _fields_ = [
        ("Size", wt.ULONG),
        ("VendorID", wt.USHORT),
        ("ProductID", wt.USHORT),
        ("VersionNumber", wt.USHORT),
    ]


class HIDP_CAPS(ctypes.Structure):
    _fields_ = [
        ("Usage", wt.USHORT),
        ("UsagePage", wt.USHORT),
        ("InputReportByteLength", wt.USHORT),
        ("OutputReportByteLength", wt.USHORT),
        ("FeatureReportByteLength", wt.USHORT),
        ("Reserved", wt.USHORT * 17),
        ("NumberLinkCollectionNodes", wt.USHORT),
        ("NumberInputButtonCaps", wt.USHORT),
        ("NumberInputValueCaps", wt.USHORT),
        ("NumberInputDataIndices", wt.USHORT),
        ("NumberOutputButtonCaps", wt.USHORT),
        ("NumberOutputValueCaps", wt.USHORT),
        ("NumberOutputDataIndices", wt.USHORT),
        ("NumberFeatureButtonCaps", wt.USHORT),
        ("NumberFeatureValueCaps", wt.USHORT),
        ("NumberFeatureDataIndices", wt.USHORT),
    ]


class _VCUnion(ctypes.Union):
    class _Range(ctypes.Structure):
        _fields_ = [("UsageMin", wt.USHORT), ("UsageMax", wt.USHORT), ("Reserved1", wt.USHORT)]

    class _NotRange(ctypes.Structure):
        _fields_ = [("Usage", wt.USHORT), ("Reserved1", wt.USHORT), ("Reserved2", wt.USHORT)]

    _fields_ = [("Range", _Range), ("NotRange", _NotRange)]


class HIDP_VALUE_CAPS(ctypes.Structure):
    _fields_ = [
        ("UsagePage", wt.USHORT),
        ("ReportID", ctypes.c_ubyte),
        ("IsAlias", ctypes.c_ubyte),
        ("BitField", wt.USHORT),
        ("LinkCollection", wt.USHORT),
        ("LinkUsage", wt.USHORT),
        ("LinkUsagePage", wt.USHORT),
        ("IsRange", wt.BOOLEAN),
        ("IsStringRange", wt.BOOLEAN),
        ("IsDesignatorRange", wt.BOOLEAN),
        ("IsAbsolute", wt.BOOLEAN),
        ("HasNull", wt.BOOLEAN),
        ("Reserved", ctypes.c_ubyte),
        ("BitSize", wt.USHORT),
        ("ReportCount", wt.USHORT),
        ("Reserved2", wt.USHORT * 5),
        ("UnitsExp", wt.ULONG),
        ("Units", wt.ULONG),
        ("LogicalMin", ctypes.c_long),
        ("LogicalMax", ctypes.c_long),
        ("PhysicalMin", ctypes.c_long),
        ("PhysicalMax", ctypes.c_long),
        ("u", _VCUnion),
    ]


class OVERLAPPED(ctypes.Structure):
    _fields_ = [
        ("Internal", ctypes.c_void_p),
        ("InternalHigh", ctypes.c_void_p),
        ("Offset", wt.DWORD),
        ("OffsetHigh", wt.DWORD),
        ("hEvent", wt.HANDLE),
    ]


# ---------------------------------------------------------------- 绑定
setupapi.SetupDiGetClassDevsW.argtypes = [ctypes.c_void_p, wt.LPCWSTR, wt.HWND, wt.DWORD]
setupapi.SetupDiGetClassDevsW.restype = wt.HANDLE
setupapi.SetupDiEnumDeviceInterfaces.argtypes = [
    wt.HANDLE, ctypes.c_void_p, ctypes.c_void_p, wt.DWORD, ctypes.POINTER(SP_DEVICE_INTERFACE_DATA)
]
setupapi.SetupDiEnumDeviceInterfaces.restype = wt.BOOL
setupapi.SetupDiGetDeviceInterfaceDetailW.argtypes = [
    wt.HANDLE, ctypes.POINTER(SP_DEVICE_INTERFACE_DATA),
    ctypes.POINTER(SP_DEVICE_INTERFACE_DETAIL_DATA_W), wt.DWORD,
    ctypes.POINTER(wt.DWORD), ctypes.c_void_p,
]
setupapi.SetupDiGetDeviceInterfaceDetailW.restype = wt.BOOL
setupapi.SetupDiDestroyDeviceInfoList.argtypes = [wt.HANDLE]
setupapi.SetupDiDestroyDeviceInfoList.restype = wt.BOOL

hid.HidD_GetAttributes.argtypes = [wt.HANDLE, ctypes.POINTER(HIDD_ATTRIBUTES)]
hid.HidD_GetAttributes.restype = wt.BOOLEAN
for _fn in ("HidD_GetManufacturerString", "HidD_GetProductString", "HidD_GetSerialNumberString"):
    getattr(hid, _fn).argtypes = [wt.HANDLE, ctypes.c_void_p, wt.ULONG]
    getattr(hid, _fn).restype = wt.BOOLEAN
hid.HidD_GetPreparsedData.argtypes = [wt.HANDLE, ctypes.POINTER(ctypes.c_void_p)]
hid.HidD_GetPreparsedData.restype = wt.BOOLEAN
hid.HidD_FreePreparsedData.argtypes = [ctypes.c_void_p]
hid.HidD_FreePreparsedData.restype = wt.BOOLEAN
hid.HidP_GetCaps.argtypes = [ctypes.c_void_p, ctypes.POINTER(HIDP_CAPS)]
hid.HidP_GetCaps.restype = wt.LONG
hid.HidP_GetValueCaps.argtypes = [
    ctypes.c_int, ctypes.POINTER(HIDP_VALUE_CAPS), ctypes.POINTER(wt.USHORT), ctypes.c_void_p
]
hid.HidP_GetValueCaps.restype = wt.LONG
hid.HidD_GetFeature.argtypes = [wt.HANDLE, ctypes.c_void_p, wt.ULONG]
hid.HidD_GetFeature.restype = wt.BOOLEAN
hid.HidD_SetFeature.argtypes = [wt.HANDLE, ctypes.c_void_p, wt.ULONG]
hid.HidD_SetFeature.restype = wt.BOOLEAN
hid.HidD_GetInputReport.argtypes = [wt.HANDLE, ctypes.c_void_p, wt.ULONG]
hid.HidD_GetInputReport.restype = wt.BOOLEAN
hid.HidD_SetOutputReport.argtypes = [wt.HANDLE, ctypes.c_void_p, wt.ULONG]
hid.HidD_SetOutputReport.restype = wt.BOOLEAN
hid.HidD_FlushQueue.argtypes = [wt.HANDLE]
hid.HidD_FlushQueue.restype = wt.BOOLEAN

kernel32.CreateFileW.argtypes = [
    wt.LPCWSTR, wt.DWORD, wt.DWORD, ctypes.c_void_p, wt.DWORD, wt.DWORD, wt.HANDLE
]
kernel32.CreateFileW.restype = wt.HANDLE
kernel32.CloseHandle.argtypes = [wt.HANDLE]
kernel32.CloseHandle.restype = wt.BOOL
kernel32.ReadFile.argtypes = [
    wt.HANDLE, ctypes.c_void_p, wt.DWORD, ctypes.POINTER(wt.DWORD), ctypes.c_void_p
]
kernel32.ReadFile.restype = wt.BOOL
kernel32.WriteFile.argtypes = [
    wt.HANDLE, ctypes.c_void_p, wt.DWORD, ctypes.POINTER(wt.DWORD), ctypes.c_void_p
]
kernel32.WriteFile.restype = wt.BOOL
kernel32.CreateEventW.argtypes = [ctypes.c_void_p, wt.BOOL, wt.BOOL, wt.LPCWSTR]
kernel32.CreateEventW.restype = wt.HANDLE
kernel32.WaitForSingleObject.argtypes = [wt.HANDLE, wt.DWORD]
kernel32.WaitForSingleObject.restype = wt.DWORD
kernel32.CancelIoEx.argtypes = [wt.HANDLE, ctypes.c_void_p]
kernel32.CancelIoEx.restype = wt.BOOL
kernel32.GetOverlappedResult.argtypes = [
    wt.HANDLE, ctypes.POINTER(OVERLAPPED), ctypes.POINTER(wt.DWORD), wt.BOOL
]
kernel32.GetOverlappedResult.restype = wt.BOOL
kernel32.DeviceIoControl.argtypes = [
    wt.HANDLE, wt.DWORD, ctypes.c_void_p, wt.DWORD,
    ctypes.c_void_p, wt.DWORD, ctypes.POINTER(wt.DWORD), ctypes.c_void_p,
]
kernel32.DeviceIoControl.restype = wt.BOOL

# CTL_CODE(FILE_DEVICE_KEYBOARD(0x0B), Function, METHOD_BUFFERED(0), FILE_ANY_ACCESS(0))
#   = (0x0B << 16) | (Function << 2)
IOCTL_HID_GET_DEVICE_DESCRIPTOR = 0x000B0000  # Function 0
IOCTL_HID_GET_REPORT_DESCRIPTOR = 0x000B0004  # Function 1
IOCTL_HID_GET_STRING = 0x000B0010             # Function 4


def _guid_from_string(s: str) -> GUID:
    g = GUID()
    hr = ctypes.windll.ole32.CLSIDFromString(ctypes.c_wchar_p(s), ctypes.byref(g))
    if hr != 0:
        raise OSError("GUID 解析失败: %s (hr=0x%08X)" % (s, hr & 0xFFFFFFFF))
    return g


# ---------------------------------------------------------------- 枚举
def enumerate_paths() -> list[str]:
    r"""返回所有 HID 设备接口路径（\\?\hid#...）。"""
    guid = _guid_from_string(GUID_DEVINTERFACE_HID)
    hdev = setupapi.SetupDiGetClassDevsW(
        ctypes.byref(guid), None, None, DIGCF_PRESENT | DIGCF_DEVICEINTERFACE
    )
    if hdev == INVALID_HANDLE_VALUE:
        raise ctypes.WinError(ctypes.get_last_error())
    paths: list[str] = []
    try:
        idx = 0
        while True:
            did = SP_DEVICE_INTERFACE_DATA()
            did.cbSize = ctypes.sizeof(did)
            if not setupapi.SetupDiEnumDeviceInterfaces(
                hdev, None, ctypes.byref(guid), idx, ctypes.byref(did)
            ):
                err = ctypes.get_last_error()
                if err == ERROR_NO_MORE_ITEMS:
                    break
                raise ctypes.WinError(err)
            buf = ctypes.create_string_buffer(4096)
            # SP_DEVICE_INTERFACE_DETAIL_DATA_W.cbSize:
            #   64 位 = 8 (DWORD 4 + WCHAR[1] 2 -> 对齐到 8)
            #   32 位 = 6 (不填充)
            cb = 8 if ctypes.sizeof(ctypes.c_void_p) == 8 else 6
            ctypes.cast(buf, ctypes.POINTER(wt.DWORD))[0] = cb
            need = wt.DWORD(0)
            ok = setupapi.SetupDiGetDeviceInterfaceDetailW(
                hdev, ctypes.byref(did),
                ctypes.cast(buf, ctypes.POINTER(SP_DEVICE_INTERFACE_DETAIL_DATA_W)),
                ctypes.sizeof(buf), ctypes.byref(need), None,
            )
            if ok:
                # 不能用 .contents.DevicePath —— ctypes 对 `c_wchar * 1` 字段
                # 只会返回 1 个字符。路径紧跟在 cbSize(DWORD, 4 字节) 之后，
                # 是 UTF-16LE 且以 NUL 结尾，直接按字节偏移取。
                path = buf.raw[4:].decode("utf-16-le", "ignore").split("\x00")[0]
                if path:
                    paths.append(path)
            idx += 1
    finally:
        setupapi.SetupDiDestroyDeviceInfoList(hdev)
    return paths


def _hstring(handle, name: str) -> str:
    buf = ctypes.create_unicode_buffer(256)
    if getattr(hid, name)(handle, buf, ctypes.sizeof(buf)):
        return buf.value
    return ""


def _dev_caps(handle):
    pp = ctypes.c_void_p()
    if not hid.HidD_GetPreparsedData(handle, ctypes.byref(pp)):
        return None, None
    caps = HIDP_CAPS()
    status = hid.HidP_GetCaps(pp, ctypes.byref(caps))
    if status != HIDP_STATUS_SUCCESS:
        hid.HidD_FreePreparsedData(pp)
        return None, None
    return caps, pp


def _value_caps(pp, report_type: int, count: int):
    if not count:
        return []
    arr = (HIDP_VALUE_CAPS * count)()
    length = wt.USHORT(count)
    status = hid.HidP_GetValueCaps(report_type, arr, ctypes.byref(length), pp)
    if status != HIDP_STATUS_SUCCESS:
        return []
    out = []
    for i in range(length.value):
        c = arr[i]
        if c.IsRange:
            usages = "%04X:%04X..%04X" % (c.UsagePage, c.u.Range.UsageMin, c.u.Range.UsageMax)
        else:
            usages = "%04X:%04X" % (c.UsagePage, c.u.NotRange.Usage)
        out.append(
            {
                "usage_page": c.UsagePage,
                "report_id": c.ReportID,
                "usages": usages,
                "bit_size": c.BitSize,
                "report_count": c.ReportCount,
                "logical_min": c.LogicalMin,
                "logical_max": c.LogicalMax,
                "link_usage_page": c.LinkUsagePage,
                "link_usage": c.LinkUsage,
                "is_absolute": bool(c.IsAbsolute),
                "has_null": bool(c.HasNull),
            }
        )
    return out


def ioctl(handle, code: int, out_size: int, in_buf=None, in_size: int = 0) -> bytes:
    """调用 DeviceIoControl，返回实际写出的字节。"""
    out = ctypes.create_string_buffer(out_size) if out_size else None
    ret = wt.DWORD(0)
    ok = kernel32.DeviceIoControl(
        handle, code, in_buf, in_size, out, out_size, ctypes.byref(ret), None
    )
    if not ok:
        raise ctypes.WinError(ctypes.get_last_error())
    return out.raw[: ret.value] if out is not None else b""


def get_report_descriptor_from_handle(handle) -> bytes | None:
    """用 IOCTL_HID_GET_REPORT_DESCRIPTOR 直接向 HID 类驱动要报告描述符。

    这是权威来源：不依赖注册表缓存，也不需要会崩溃的 HidP_GetValueCaps。
    """
    try:
        # 先问长度：给一个足够大的缓冲区直接拿
        data = ioctl(handle, IOCTL_HID_GET_REPORT_DESCRIPTOR, 4096)
        return data or None
    except OSError:
        return None


def get_device_descriptor_from_handle(handle) -> bytes | None:
    try:
        data = ioctl(handle, IOCTL_HID_GET_DEVICE_DESCRIPTOR, 256)
        return data or None
    except OSError:
        return None


def query(path: str, keep_open: bool = False, want_value_caps: bool = False) -> dict:
    """读取单个 HID 接口的元数据。

    want_value_caps 默认 False —— 某些厂商集合（如 VID_249A&PID_5C2F 的 MI_02）
    会让 HidP_GetValueCaps 触发访问冲突，属于驱动侧问题，因此默认不调用；
    报告结构改由 IOCTL_HID_GET_REPORT_DESCRIPTOR + 自行解析获得。
    """
    d: dict = {"path": path}
    handle = kernel32.CreateFileW(
        path, GENERIC_READ | GENERIC_WRITE, FILE_SHARE_READ | FILE_SHARE_WRITE,
        None, OPEN_EXISTING, 0, None,
    )
    if handle == INVALID_HANDLE_VALUE:
        d["open_mode"] = "rw:failed"
        handle = kernel32.CreateFileW(
            path, 0, FILE_SHARE_READ | FILE_SHARE_WRITE, None, OPEN_EXISTING, 0, None
        )
        if handle == INVALID_HANDLE_VALUE:
            d["error"] = "CreateFileW 失败, err=%d" % ctypes.get_last_error()
            return d
        d["open_mode"] = "none"
    else:
        d["open_mode"] = "rw"
    try:
        attrs = HIDD_ATTRIBUTES()
        attrs.Size = ctypes.sizeof(attrs)
        if hid.HidD_GetAttributes(handle, ctypes.byref(attrs)):
            d["vid"] = attrs.VendorID
            d["pid"] = attrs.ProductID
            d["version"] = attrs.VersionNumber
        d["manufacturer"] = _hstring(handle, "HidD_GetManufacturerString")
        d["product"] = _hstring(handle, "HidD_GetProductString")
        d["serial"] = _hstring(handle, "HidD_GetSerialNumberString")
        caps, pp = _dev_caps(handle)
        if caps is not None:
            d["usage_page"] = caps.UsagePage
            d["usage"] = caps.Usage
            d["in_len"] = caps.InputReportByteLength
            d["out_len"] = caps.OutputReportByteLength
            d["feat_len"] = caps.FeatureReportByteLength
            d["n_feature_value_caps"] = caps.NumberFeatureValueCaps
            d["n_input_value_caps"] = caps.NumberInputValueCaps
            d["n_output_value_caps"] = caps.NumberOutputValueCaps
            d["n_link_collections"] = caps.NumberLinkCollectionNodes
            if keep_open:
                d["_preparsed"] = pp
            else:
                if want_value_caps:
                    d["feature_value_caps"] = _value_caps(pp, HidP_Feature, caps.NumberFeatureValueCaps)
                    d["input_value_caps"] = _value_caps(pp, HidP_Input, caps.NumberInputValueCaps)
                    d["output_value_caps"] = _value_caps(pp, HidP_Output, caps.NumberOutputValueCaps)
                hid.HidD_FreePreparsedData(pp)
        else:
            d["n_feature_value_caps"] = 0
        # 报告描述符：直接问驱动要（权威、无需注册表、不触发崩溃）
        rd = get_report_descriptor_from_handle(handle)
        if rd:
            d["report_descriptor"] = rd
            d["report_descriptor_hex"] = rd.hex(" ")
        dd = get_device_descriptor_from_handle(handle)
        if dd:
            d["device_descriptor_hex"] = dd.hex(" ")
    finally:
        if not keep_open:
            kernel32.CloseHandle(handle)
    if keep_open:
        d["_handle"] = handle
    return d


def enumerate_all(want_value_caps: bool = False) -> list[dict]:
    return [query(p, want_value_caps=want_value_caps) for p in enumerate_paths()]


def find(vid: int | None = None, pid: int | None = None,
         want_value_caps: bool = False) -> list[dict]:
    """按 VID/PID 过滤（都不给则返回全部）。"""
    out = []
    for d in enumerate_all(want_value_caps=want_value_caps):
        if "error" in d:
            continue
        if vid is not None and d.get("vid") != vid:
            continue
        if pid is not None and d.get("pid") != pid:
            continue
        out.append(d)
    return out


# ---------------------------------------------------------------- 报告描述符（注册表）
def get_report_descriptor_bytes(device_path: str) -> bytes | None:
    """HID 类驱动把报告描述符缓存在注册表里，从设备路径反查。

    设备路径形如:
      \\\\?\\hid#vid_a8a5&pid_2255&mi_00#8&2f3e1a2b&0&0000#{4d1e55b2-...}
    对应注册表:
      HKLM\\SYSTEM\\CurrentControlSet\\Enum\\HID\\VID_A8A5&PID_2255&MI_00\\<实例>\\Device Parameters
    """
    p = device_path
    if p.startswith("\\\\?\\"):
        p = p[4:]
    parts = p.split("#")
    if len(parts) < 3:
        return None
    hwid, instance = parts[1].upper(), parts[2].upper()
    base = r"SYSTEM\CurrentControlSet\Enum\HID"
    try:
        with winreg.OpenKey(winreg.HKEY_LOCAL_MACHINE, base) as k:
            for i in range(winreg.QueryInfoKey(k)[0]):
                name = winreg.EnumKey(k, i)
                if name.upper() != hwid:
                    continue
                sub = base + "\\" + name
                with winreg.OpenKey(winreg.HKEY_LOCAL_MACHINE, sub) as k2:
                    for j in range(winreg.QueryInfoKey(k2)[0]):
                        sname = winreg.EnumKey(k2, j)
                        if sname.upper() != instance:
                            continue
                        dp = sub + "\\" + sname + r"\Device Parameters"
                        try:
                            with winreg.OpenKey(winreg.HKEY_LOCAL_MACHINE, dp) as k3:
                                val, _typ = winreg.QueryValueEx(k3, "ReportDescriptor")
                                return bytes(val)
                        except FileNotFoundError:
                            return None
    except FileNotFoundError:
        return None
    return None


# ---------------------------------------------------------------- 设备句柄
class HidDevice:
    """一个已打开的 HID 接口，可读写 feature / output / input 报告。

    句柄用 FILE_FLAG_OVERLAPPED 打开：只有 overlapped 句柄上的 ReadFile
    才能真正超时（非 overlapped 句柄会同步阻塞到有数据为止）。因此写操作
    也必须带 OVERLAPPED 结构。
    """

    def __init__(self, path: str, write: bool = True, keep_open: bool = False):
        self.path = path
        access = GENERIC_READ | (GENERIC_WRITE if write else 0)
        self._handle = kernel32.CreateFileW(
            path, access, FILE_SHARE_READ | FILE_SHARE_WRITE, None, OPEN_EXISTING,
            FILE_FLAG_OVERLAPPED, None
        )
        self.writable = True
        if self._handle == INVALID_HANDLE_VALUE and write:
            self._handle = kernel32.CreateFileW(
                path, GENERIC_READ, FILE_SHARE_READ | FILE_SHARE_WRITE,
                None, OPEN_EXISTING, FILE_FLAG_OVERLAPPED, None,
            )
            self.writable = False
        if self._handle == INVALID_HANDLE_VALUE:
            raise ctypes.WinError(ctypes.get_last_error())
        d = query(path, keep_open=False)
        self.vid = d.get("vid")
        self.pid = d.get("pid")
        self.usage_page = d.get("usage_page")
        self.usage = d.get("usage")
        self.in_len = d.get("in_len") or 0
        self.out_len = d.get("out_len") or 0
        self.feat_len = d.get("feat_len") or 0

    def close(self):
        if getattr(self, "_handle", None) not in (None, INVALID_HANDLE_VALUE):
            kernel32.CloseHandle(self._handle)
            self._handle = None

    def __enter__(self):
        return self

    def __exit__(self, *exc):
        self.close()

    # -- feature report ------------------------------------------------
    def get_feature(self, report_id: int, length: int) -> bytes:
        if length <= 0:
            raise ValueError("该接口没有 feature 报告 (FeatureReportByteLength=0)")
        buf = ctypes.create_string_buffer(length)
        buf[0] = bytes([report_id & 0xFF])
        if not hid.HidD_GetFeature(self._handle, buf, length):
            raise ctypes.WinError(ctypes.get_last_error())
        return buf.raw

    def set_feature(self, data: bytes) -> None:
        length = len(data)
        buf = ctypes.create_string_buffer(data, length)
        if not hid.HidD_SetFeature(self._handle, buf, length):
            raise ctypes.WinError(ctypes.get_last_error())

    # -- output report -------------------------------------------------
    def set_output(self, data: bytes) -> None:
        """HidD_SetOutputReport —— 走控制传输 SET_OUTPUT。"""
        length = len(data)
        buf = ctypes.create_string_buffer(data, length)
        if not hid.HidD_SetOutputReport(self._handle, buf, length):
            raise ctypes.WinError(ctypes.get_last_error())

    def write_file(self, data: bytes, timeout_ms: int = 3000) -> int:
        """WriteFile —— 走中断 OUT 端点（hidapi 的 hid_write 就是这样发的）。

        厂商接口通常只认这条路：Linux 侧对应 hid_hw_output_report()。
        """
        length = len(data)
        buf = ctypes.create_string_buffer(bytes(data), length)
        ev = kernel32.CreateEventW(None, True, False, None)
        if not ev:
            raise ctypes.WinError(ctypes.get_last_error())
        ov = OVERLAPPED()
        ov.hEvent = ev
        got = wt.DWORD(0)
        try:
            ok = kernel32.WriteFile(self._handle, buf, length, None, ctypes.byref(ov))
            if not ok:
                err = ctypes.get_last_error()
                if err != 997:  # ERROR_IO_PENDING
                    raise ctypes.WinError(err)
                if kernel32.WaitForSingleObject(ev, timeout_ms) != 0:
                    kernel32.CancelIoEx(self._handle, ctypes.byref(ov))
                    kernel32.WaitForSingleObject(ev, 1000)
                    raise TimeoutError("写入 output 报告超时 (%d ms)" % timeout_ms)
                if not kernel32.GetOverlappedResult(
                    self._handle, ctypes.byref(ov), ctypes.byref(got), False
                ):
                    raise ctypes.WinError(ctypes.get_last_error())
            else:
                got = wt.DWORD(length)
            return got.value
        finally:
            kernel32.CloseHandle(ev)

    def send(self, data: bytes) -> tuple[str, int]:
        """先试中断 OUT(WriteFile)，失败再退化到 HidD_SetOutputReport。

        返回 (使用的方式, 发送字节数)。
        """
        try:
            return "WriteFile", self.write_file(data)
        except OSError:
            self.set_output(data)
            return "HidD_SetOutputReport", len(data)

    def get_input_report(self, report_id: int, length: int) -> bytes:
        buf = ctypes.create_string_buffer(length)
        buf[0] = bytes([report_id & 0xFF])
        if not hid.HidD_GetInputReport(self._handle, buf, length):
            raise ctypes.WinError(ctypes.get_last_error())
        return buf.raw

    # -- interrupt IN 读取（带超时） ------------------------------------
    def read_input(self, length: int | None = None, timeout_ms: int = 1000) -> bytes:
        length = length or self.in_len
        if length <= 0:
            raise ValueError("该接口没有 input 报告")
        buf = ctypes.create_string_buffer(length)
        ev = kernel32.CreateEventW(None, True, False, None)
        if not ev:
            raise ctypes.WinError(ctypes.get_last_error())
        ov = OVERLAPPED()
        ov.hEvent = ev
        got = wt.DWORD(0)
        try:
            ok = kernel32.ReadFile(self._handle, buf, length, None, ctypes.byref(ov))
            if not ok:
                err = ctypes.get_last_error()
                if err != 997:  # ERROR_IO_PENDING
                    raise ctypes.WinError(err)
                rc = kernel32.WaitForSingleObject(ev, timeout_ms)
                if rc != 0:  # WAIT_OBJECT_0 == 0
                    kernel32.CancelIoEx(self._handle, ctypes.byref(ov))
                    kernel32.WaitForSingleObject(ev, 1000)  # 等取消落地，避免悬挂 IRP
                    raise TimeoutError("读取 input 报告超时 (%d ms)" % timeout_ms)
                if not kernel32.GetOverlappedResult(
                    self._handle, ctypes.byref(ov), ctypes.byref(got), False
                ):
                    raise ctypes.WinError(ctypes.get_last_error())
            else:
                got = wt.DWORD(length)
            return buf.raw[: got.value]
        finally:
            kernel32.CloseHandle(ev)


def check_layout() -> dict:
    """自检：结构与系统 ABI 的尺寸是否一致。"""
    return {
        "ptr_bits": ctypes.sizeof(ctypes.c_void_p) * 8,
        "SP_DEVICE_INTERFACE_DATA": ctypes.sizeof(SP_DEVICE_INTERFACE_DATA),
        "SP_DEVICE_INTERFACE_DETAIL_DATA_W": ctypes.sizeof(SP_DEVICE_INTERFACE_DETAIL_DATA_W),
        "HIDD_ATTRIBUTES": ctypes.sizeof(HIDD_ATTRIBUTES),
        "HIDP_CAPS": ctypes.sizeof(HIDP_CAPS),
        "HIDP_VALUE_CAPS": ctypes.sizeof(HIDP_VALUE_CAPS),
    }


if __name__ == "__main__":
    for k, v in check_layout().items():
        print("%-36s %s" % (k, v))
    print("HID 接口数量:", len(enumerate_paths()))
