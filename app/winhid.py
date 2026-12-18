# -*- coding: utf-8 -*-
"""Win32 HID 访问层 —— 纯 ctypes，无第三方依赖。

只保留电量读取需要的能力：枚举 HID 接口路径、打开一个接口、收发定长报告。
句柄一律用 FILE_FLAG_OVERLAPPED 打开 —— 只有 overlapped 句柄上的 ReadFile
才能真正超时，否则会永久阻塞到有数据为止。
"""
from __future__ import annotations

import ctypes
from ctypes import wintypes as wt

hid = ctypes.WinDLL("hid.dll", use_last_error=True)
setupapi = ctypes.WinDLL("setupapi.dll", use_last_error=True)
k32 = ctypes.WinDLL("kernel32.dll", use_last_error=True)
ole32 = ctypes.WinDLL("ole32.dll", use_last_error=True)

DIGCF_PRESENT = 0x02
DIGCF_DEVICEINTERFACE = 0x10
ERROR_NO_MORE_ITEMS = 259
ERROR_IO_PENDING = 997
GENERIC_READ = 0x80000000
GENERIC_WRITE = 0x40000000
FILE_SHARE_READ = 0x1
FILE_SHARE_WRITE = 0x2
OPEN_EXISTING = 3
FILE_FLAG_OVERLAPPED = 0x40000000
INVALID_HANDLE_VALUE = ctypes.c_void_p(-1).value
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
    wt.HANDLE, ctypes.c_void_p, ctypes.c_void_p, wt.DWORD,
    ctypes.POINTER(SP_DEVICE_INTERFACE_DATA),
]
setupapi.SetupDiEnumDeviceInterfaces.restype = wt.BOOL
setupapi.SetupDiGetDeviceInterfaceDetailW.argtypes = [
    wt.HANDLE, ctypes.POINTER(SP_DEVICE_INTERFACE_DATA), ctypes.c_void_p, wt.DWORD,
    ctypes.POINTER(wt.DWORD), ctypes.c_void_p,
]
setupapi.SetupDiGetDeviceInterfaceDetailW.restype = wt.BOOL
setupapi.SetupDiDestroyDeviceInfoList.argtypes = [wt.HANDLE]
setupapi.SetupDiDestroyDeviceInfoList.restype = wt.BOOL

hid.HidD_GetAttributes.argtypes = [wt.HANDLE, ctypes.POINTER(HIDD_ATTRIBUTES)]
hid.HidD_GetAttributes.restype = wt.BOOLEAN
hid.HidD_GetPreparsedData.argtypes = [wt.HANDLE, ctypes.POINTER(ctypes.c_void_p)]
hid.HidD_GetPreparsedData.restype = wt.BOOLEAN
hid.HidD_FreePreparsedData.argtypes = [ctypes.c_void_p]
hid.HidD_FreePreparsedData.restype = wt.BOOLEAN
hid.HidP_GetCaps.argtypes = [ctypes.c_void_p, ctypes.POINTER(HIDP_CAPS)]
hid.HidP_GetCaps.restype = wt.LONG
# hid.dll 里获取报告描述符的导出名是 HidD_GetPhysicalDescriptor
hid.HidD_GetPhysicalDescriptor.argtypes = [wt.HANDLE, ctypes.c_void_p, wt.ULONG]
hid.HidD_GetPhysicalDescriptor.restype = wt.BOOLEAN
hid.HidD_GetFeature.argtypes = [wt.HANDLE, ctypes.c_void_p, wt.ULONG]
hid.HidD_GetFeature.restype = wt.BOOLEAN

k32.CreateFileW.argtypes = [
    wt.LPCWSTR, wt.DWORD, wt.DWORD, ctypes.c_void_p, wt.DWORD, wt.DWORD, wt.HANDLE,
]
k32.CreateFileW.restype = wt.HANDLE
k32.CloseHandle.argtypes = [wt.HANDLE]
k32.CloseHandle.restype = wt.BOOL
k32.ReadFile.argtypes = [
    wt.HANDLE, ctypes.c_void_p, wt.DWORD, ctypes.POINTER(wt.DWORD), ctypes.c_void_p,
]
k32.ReadFile.restype = wt.BOOL
k32.WriteFile.argtypes = [
    wt.HANDLE, ctypes.c_void_p, wt.DWORD, ctypes.POINTER(wt.DWORD), ctypes.c_void_p,
]
k32.WriteFile.restype = wt.BOOL
k32.CreateEventW.argtypes = [ctypes.c_void_p, wt.BOOL, wt.BOOL, wt.LPCWSTR]
k32.CreateEventW.restype = wt.HANDLE
k32.ResetEvent.argtypes = [wt.HANDLE]
k32.ResetEvent.restype = wt.BOOL
k32.WaitForSingleObject.argtypes = [wt.HANDLE, wt.DWORD]
k32.WaitForSingleObject.restype = wt.DWORD
k32.CancelIoEx.argtypes = [wt.HANDLE, ctypes.c_void_p]
k32.CancelIoEx.restype = wt.BOOL
k32.GetOverlappedResult.argtypes = [
    wt.HANDLE, ctypes.POINTER(OVERLAPPED), ctypes.POINTER(wt.DWORD), wt.BOOL,
]
k32.GetOverlappedResult.restype = wt.BOOL

ole32.CLSIDFromString.argtypes = [wt.LPCWSTR, ctypes.POINTER(GUID)]
ole32.CLSIDFromString.restype = ctypes.c_long


def _guid(text: str) -> GUID:
    g = GUID()
    if ole32.CLSIDFromString(text, ctypes.byref(g)) != 0:
        raise OSError("GUID 解析失败: %s" % text)
    return g


# ---------------------------------------------------------------- 枚举
def enumerate_paths() -> list[str]:
    r"""返回所有 HID 设备接口路径（\\?\hid#...）。"""
    guid = _guid(GUID_DEVINTERFACE_HID)
    hdev = setupapi.SetupDiGetClassDevsW(
        ctypes.byref(guid), None, None, DIGCF_PRESENT | DIGCF_DEVICEINTERFACE
    )
    if not hdev or hdev == INVALID_HANDLE_VALUE:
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
            # SP_DEVICE_INTERFACE_DETAIL_DATA_W.cbSize：64 位 = 8，32 位 = 6
            cb = 8 if ctypes.sizeof(ctypes.c_void_p) == 8 else 6
            ctypes.cast(buf, ctypes.POINTER(wt.DWORD))[0] = cb
            need = wt.DWORD(0)
            ok = setupapi.SetupDiGetDeviceInterfaceDetailW(
                hdev, ctypes.byref(did), ctypes.cast(buf, ctypes.c_void_p),
                ctypes.sizeof(buf), ctypes.byref(need), None,
            )
            if ok:
                # 路径紧跟 cbSize(DWORD, 4 字节) 之后，UTF-16LE、NUL 结尾。
                # 不能用 .contents.DevicePath（c_wchar*1 只返回 1 个字符）。
                path = buf.raw[4:].decode("utf-16-le", "ignore").split("\x00")[0]
                if path:
                    paths.append(path)
            idx += 1
    finally:
        setupapi.SetupDiDestroyDeviceInfoList(hdev)
    return paths


# ---------------------------------------------------------------- 设备
class Device:
    """一个已打开的 HID 接口，收发定长报告，所有传输都有超时。"""

    def __init__(self, path: str):
        self.path = path
        handle = k32.CreateFileW(
            path, GENERIC_READ | GENERIC_WRITE, FILE_SHARE_READ | FILE_SHARE_WRITE,
            None, OPEN_EXISTING, FILE_FLAG_OVERLAPPED, None,
        )
        if not handle or handle == INVALID_HANDLE_VALUE:
            raise OSError(ctypes.get_last_error(), "打开 HID 接口失败: %s" % path)
        self._handle = handle
        self._event = k32.CreateEventW(None, True, False, None)
        if not self._event:
            k32.CloseHandle(self._handle)
            raise OSError(ctypes.get_last_error(), "CreateEventW 失败")
        self.vid = 0
        self.pid = 0
        self.usage_page = 0
        self.usage = 0
        self.in_len = 0
        self.out_len = 0
        self.feature_len = 0
        self._load_caps()

    def _load_caps(self) -> None:
        attrs = HIDD_ATTRIBUTES()
        attrs.Size = ctypes.sizeof(attrs)
        if hid.HidD_GetAttributes(self._handle, ctypes.byref(attrs)):
            self.vid = attrs.VendorID
            self.pid = attrs.ProductID
        pp = ctypes.c_void_p()
        if not hid.HidD_GetPreparsedData(self._handle, ctypes.byref(pp)):
            return
        try:
            caps = HIDP_CAPS()
            if hid.HidP_GetCaps(pp, ctypes.byref(caps)) == HIDP_STATUS_SUCCESS:
                self.usage_page = caps.UsagePage
                self.usage = caps.Usage
                self.in_len = caps.InputReportByteLength
                self.out_len = caps.OutputReportByteLength
                self.feature_len = caps.FeatureReportByteLength
        finally:
            hid.HidD_FreePreparsedData(pp)

    def _transfer(self, fn, buf, length: int, timeout_ms: int) -> int:
        ov = OVERLAPPED()
        ov.hEvent = self._event
        k32.ResetEvent(self._event)
        if fn(self._handle, buf, length, None, ctypes.byref(ov)):
            got = wt.DWORD(length)
            k32.GetOverlappedResult(self._handle, ctypes.byref(ov), ctypes.byref(got), False)
            return got.value or length
        err = ctypes.get_last_error()
        if err != ERROR_IO_PENDING:
            raise OSError(err, "HID 传输失败")
        if k32.WaitForSingleObject(self._event, timeout_ms) != 0:
            k32.CancelIoEx(self._handle, ctypes.byref(ov))
            k32.WaitForSingleObject(self._event, 1000)   # 等取消落地，避免悬挂 IRP
            raise TimeoutError("HID 传输超时 (%d ms)" % timeout_ms)
        got = wt.DWORD(0)
        if not k32.GetOverlappedResult(self._handle, ctypes.byref(ov), ctypes.byref(got), False):
            raise OSError(ctypes.get_last_error(), "HID 传输完成失败")
        return got.value

    def write(self, data: bytes, timeout_ms: int = 1000) -> int:
        buf = ctypes.create_string_buffer(bytes(data), len(data))
        return self._transfer(k32.WriteFile, buf, len(data), timeout_ms)

    def read(self, timeout_ms: int = 200) -> bytes:
        if self.in_len <= 0:
            raise ValueError("该接口没有 input 报告")
        buf = ctypes.create_string_buffer(self.in_len)
        got = self._transfer(k32.ReadFile, buf, self.in_len, timeout_ms)
        return buf.raw[:got]

    def descriptor(self) -> bytes:
        """设备自己的报告描述符（缓冲区尾部为 0，解析器会自然跳过）。"""
        buf = ctypes.create_string_buffer(4096)
        if not hid.HidD_GetPhysicalDescriptor(self._handle, buf, len(buf)):
            return b""
        return buf.raw

    def get_feature(self, report_id: int, length: int) -> bytes | None:
        if length <= 0:
            return None
        buf = ctypes.create_string_buffer(length)
        if report_id:
            buf[0] = bytes([report_id])
        if not hid.HidD_GetFeature(self._handle, buf, length):
            return None
        return buf.raw[:length]

    def battery_field(self) -> dict | None:
        """标准电池电量字段（Generic Device Controls / Battery Strength）。"""
        if self.feature_len <= 0:
            return None
        for field in parse_descriptor(self.descriptor()):
            if field["page"] == 0x06 and field["usage"] == 0x20:
                return field
        return None

    def close(self) -> None:
        if getattr(self, "_event", None):
            k32.CloseHandle(self._event)
            self._event = None
        if getattr(self, "_handle", None):
            k32.CloseHandle(self._handle)
            self._handle = None

    def __enter__(self):
        return self

    def __exit__(self, *exc):
        self.close()


# ---------------------------------------------------------------- 描述符解析
_TAG_COLLECTION = 0xA0
_TAG_END_COLLECTION = 0xC0
_MAIN_ITEMS = {0x80: "input", 0x90: "output", 0xB0: "feature"}


def parse_descriptor(data: bytes) -> list[dict]:
    """把 HID 报告描述符拆成字段表（每个 main item 的每个 usage 一项）。

    只解码电量判断需要的 global/local 项，其余按长度跳过；
    返回项的 bit_offset 是报告体内的位偏移（不含 Report ID 字节）。
    """
    fields: list[dict] = []
    page = report_id = size = count = logical_max = 0
    usages: list[int] = []
    bit = 0
    index = 0
    total = len(data)
    while index < total:
        prefix = data[index]
        if prefix == 0xFE:                       # long item
            if index + 2 >= total:
                break
            index += 3 + data[index + 1]
            continue
        length = (0, 1, 2, 4)[prefix & 0x03]
        tag = prefix & 0xFC
        if index + 1 + length > total:
            break
        value = (int.from_bytes(data[index + 1:index + 1 + length], "little")
                 if length else 0)
        index += 1 + length
        if tag == 0x04:                          # Usage Page
            page = value
        elif tag == 0x08:                        # Usage
            usages.append(value)
        elif tag == 0x24:                        # Logical Maximum
            logical_max = value
        elif tag == 0x74:                        # Report Size
            size = value
        elif tag == 0x84:                        # Report ID
            report_id = value
            bit = 0
        elif tag == 0x94:                        # Report Count
            count = value
        elif tag in _MAIN_ITEMS:                 # Input / Output / Feature
            kind = _MAIN_ITEMS[tag]
            for slot in range(max(count, 1)):
                usage = usages[slot] if slot < len(usages) else (
                    usages[0] if len(usages) == 1 else None)
                field_page = page
                if usage is not None and usage > 0xFFFF:
                    field_page, usage = usage >> 16, usage & 0xFFFF
                fields.append({
                    "kind": kind,
                    "page": field_page,
                    "usage": usage,
                    "report_id": report_id,
                    "bit_offset": bit,
                    "size": size,
                    "count": count,
                    "logical_max": logical_max,
                })
                bit += size
            usages = []
        elif tag in (_TAG_COLLECTION, _TAG_END_COLLECTION):
            usages = []
    return fields


def field_value(raw: bytes, field: dict) -> int:
    """按字段的位偏移/位宽从报告里取出无符号值。"""
    offset = field["bit_offset"] + (8 if field["report_id"] else 0)
    value = 0
    for index in range(field["size"]):
        position = offset + index
        if position // 8 >= len(raw):
            break
        value |= ((raw[position // 8] >> (position % 8)) & 1) << index
    return value
