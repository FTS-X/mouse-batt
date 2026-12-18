# -*- coding: utf-8 -*-
"""任务栏电量挂件。

在 Windows 任务栏的系统托盘左侧贴一块自绘面板：鼠标图标 + 电量百分比。
    * 充电中          -> 数字绿色
    * 电量 <= 20%     -> 数字红色
    * 其余            -> 跟随任务栏明暗（浅色任务栏黑字 / 深色任务栏白字）
面板背景取任务栏实际像素颜色，看上去就是任务栏的一部分；右边缘一条竖线
把面板和托盘里的其他图标隔开。面板每 2 秒重新对位一次，任务栏移动、
换主题、改分辨率都会自动跟上。
"""
from __future__ import annotations

import ctypes
from ctypes import wintypes as wt

ICON_STYLE = "mouse"        # "mouse" | "battery"

PAD_LEFT, PAD_RIGHT = 8, 6
ICON_GAP = 5
SEP_GAP = 6

WM_APP_UPDATE = 0x8001
TIMER_LAYOUT = 1
IDM_REFRESH, IDM_EXIT = 1001, 1002

WM_DESTROY = 0x0002
WM_CLOSE = 0x0010
WM_TIMER = 0x0113
WM_LBUTTONUP = 0x0202
WM_RBUTTONUP = 0x0205
WM_MOUSEACTIVATE = 0x0021
WM_SETCURSOR = 0x0020
MA_NOACTIVATE = 3
HTCLIENT = 1
IDC_ARROW = 32512

WS_POPUP = 0x80000000
WS_EX_TOOLWINDOW = 0x00000080
WS_EX_TOPMOST = 0x00000008
WS_EX_NOACTIVATE = 0x08000000
WS_EX_LAYERED = 0x00080000
SW_HIDE = 0
SW_SHOWNOACTIVATE = 4
SWP_NOSIZE, SWP_NOMOVE = 0x0001, 0x0002
SWP_NOACTIVATE, SWP_NOOWNERZORDER = 0x0010, 0x0200
HWND_TOPMOST = -1
DT_LEFT, DT_SINGLELINE, DT_VCENTER, DT_NOPREFIX = 0x0, 0x20, 0x4, 0x800
TRANSPARENT = 1
CLEARTYPE_QUALITY = 5
PS_SOLID = 0
NULL_BRUSH = 5
SRCCOPY = 0x00CC0020
MF_STRING, TPM_RIGHTBUTTON, TPM_RETURNCMD = 0x0, 0x0002, 0x0100

user32 = ctypes.WinDLL("user32", use_last_error=True)
gdi32 = ctypes.WinDLL("gdi32", use_last_error=True)
k32 = ctypes.WinDLL("kernel32", use_last_error=True)


class WNDCLASSW(ctypes.Structure):
    _fields_ = [
        ("style", wt.UINT), ("lpfnWndProc", ctypes.c_void_p),
        ("cbClsExtra", ctypes.c_int), ("cbWndExtra", ctypes.c_int),
        ("hInstance", wt.HINSTANCE), ("hIcon", wt.HICON), ("hCursor", wt.HANDLE),
        ("hbrBackground", wt.HBRUSH), ("lpszMenuName", wt.LPCWSTR),
        ("lpszClassName", wt.LPCWSTR),
    ]


class BITMAPINFOHEADER(ctypes.Structure):
    _fields_ = [
        ("biSize", wt.DWORD), ("biWidth", ctypes.c_long), ("biHeight", ctypes.c_long),
        ("biPlanes", wt.WORD), ("biBitCount", wt.WORD), ("biCompression", wt.DWORD),
        ("biSizeImage", wt.DWORD), ("biXPelsPerMeter", ctypes.c_long),
        ("biYPelsPerMeter", ctypes.c_long), ("biClrUsed", wt.DWORD),
        ("biClrImportant", wt.DWORD),
    ]


class BITMAPINFO(ctypes.Structure):
    _fields_ = [("bmiHeader", BITMAPINFOHEADER), ("bmiColors", wt.DWORD * 3)]


class BLENDFUNCTION(ctypes.Structure):
    _fields_ = [
        ("BlendOp", ctypes.c_ubyte), ("BlendFlags", ctypes.c_ubyte),
        ("SourceConstantAlpha", ctypes.c_ubyte), ("AlphaFormat", ctypes.c_ubyte),
    ]


WNDPROC = ctypes.WINFUNCTYPE(ctypes.c_longlong, wt.HWND, wt.UINT, wt.WPARAM, wt.LPARAM)

user32.DefWindowProcW.argtypes = [wt.HWND, wt.UINT, wt.WPARAM, wt.LPARAM]
user32.DefWindowProcW.restype = ctypes.c_longlong
user32.RegisterClassW.argtypes = [ctypes.POINTER(WNDCLASSW)]
user32.RegisterClassW.restype = wt.ATOM
user32.CreateWindowExW.argtypes = [
    wt.DWORD, wt.LPCWSTR, wt.LPCWSTR, wt.DWORD,
    ctypes.c_int, ctypes.c_int, ctypes.c_int, ctypes.c_int,
    wt.HWND, wt.HMENU, wt.HINSTANCE, ctypes.c_void_p,
]
user32.CreateWindowExW.restype = wt.HWND
user32.DestroyWindow.argtypes = [wt.HWND]
user32.DestroyWindow.restype = wt.BOOL
user32.ShowWindow.argtypes = [wt.HWND, ctypes.c_int]
user32.ShowWindow.restype = wt.BOOL
user32.SetWindowPos.argtypes = [
    wt.HWND, wt.HWND, ctypes.c_int, ctypes.c_int, ctypes.c_int, ctypes.c_int, wt.UINT,
]
user32.SetWindowPos.restype = wt.BOOL
user32.FindWindowW.argtypes = [wt.LPCWSTR, wt.LPCWSTR]
user32.FindWindowW.restype = wt.HWND
user32.FindWindowExW.argtypes = [wt.HWND, wt.HWND, wt.LPCWSTR, wt.LPCWSTR]
user32.FindWindowExW.restype = wt.HWND
user32.GetWindowRect.argtypes = [wt.HWND, ctypes.POINTER(wt.RECT)]
user32.GetWindowRect.restype = wt.BOOL
user32.IsWindowVisible.argtypes = [wt.HWND]
user32.IsWindowVisible.restype = wt.BOOL
user32.GetSystemMetrics.argtypes = [ctypes.c_int]
user32.GetSystemMetrics.restype = ctypes.c_int
user32.GetMessageW.argtypes = [ctypes.POINTER(wt.MSG), wt.HWND, wt.UINT, wt.UINT]
user32.GetMessageW.restype = ctypes.c_int
user32.TranslateMessage.argtypes = [ctypes.POINTER(wt.MSG)]
user32.TranslateMessage.restype = wt.BOOL
user32.DispatchMessageW.argtypes = [ctypes.POINTER(wt.MSG)]
user32.DispatchMessageW.restype = ctypes.c_longlong
user32.PostMessageW.argtypes = [wt.HWND, wt.UINT, wt.WPARAM, wt.LPARAM]
user32.PostMessageW.restype = wt.BOOL
user32.PostQuitMessage.argtypes = [ctypes.c_int]
user32.PostQuitMessage.restype = None
user32.SetTimer.argtypes = [wt.HWND, ctypes.c_void_p, wt.UINT, ctypes.c_void_p]
user32.SetTimer.restype = ctypes.c_void_p
user32.KillTimer.argtypes = [wt.HWND, ctypes.c_void_p]
user32.KillTimer.restype = wt.BOOL
user32.GetDC.argtypes = [wt.HWND]
user32.GetDC.restype = wt.HDC
user32.ReleaseDC.argtypes = [wt.HWND, wt.HDC]
user32.ReleaseDC.restype = ctypes.c_int
gdi32.BitBlt.argtypes = [wt.HDC, ctypes.c_int, ctypes.c_int, ctypes.c_int, ctypes.c_int,
                         wt.HDC, ctypes.c_int, ctypes.c_int, wt.DWORD]
gdi32.BitBlt.restype = wt.BOOL
user32.FillRect.argtypes = [wt.HDC, ctypes.POINTER(wt.RECT), wt.HBRUSH]
user32.FillRect.restype = ctypes.c_int
user32.DrawTextW.argtypes = [wt.HDC, wt.LPCWSTR, ctypes.c_int, ctypes.POINTER(wt.RECT), wt.UINT]
user32.DrawTextW.restype = ctypes.c_int
user32.UpdateLayeredWindow.argtypes = [
    wt.HWND, wt.HDC, ctypes.POINTER(wt.POINT), ctypes.POINTER(wt.SIZE), wt.HDC,
    ctypes.POINTER(wt.POINT), wt.DWORD, ctypes.POINTER(BLENDFUNCTION), wt.DWORD,
]
user32.UpdateLayeredWindow.restype = wt.BOOL
user32.CreatePopupMenu.argtypes = []
user32.CreatePopupMenu.restype = wt.HMENU
user32.AppendMenuW.argtypes = [wt.HMENU, wt.UINT, wt.WPARAM, wt.LPCWSTR]
user32.AppendMenuW.restype = wt.BOOL
user32.DestroyMenu.argtypes = [wt.HMENU]
user32.DestroyMenu.restype = wt.BOOL
user32.TrackPopupMenu.argtypes = [wt.HMENU, wt.UINT, ctypes.c_int, ctypes.c_int,
                                  ctypes.c_int, wt.HWND, ctypes.c_void_p]
user32.TrackPopupMenu.restype = ctypes.c_int
user32.GetCursorPos.argtypes = [ctypes.POINTER(wt.POINT)]
user32.GetCursorPos.restype = wt.BOOL
user32.SetForegroundWindow.argtypes = [wt.HWND]
user32.SetForegroundWindow.restype = wt.BOOL
user32.LoadCursorW.argtypes = [wt.HINSTANCE, ctypes.c_void_p]
user32.LoadCursorW.restype = ctypes.c_void_p
user32.SetCursor.argtypes = [ctypes.c_void_p]
user32.SetCursor.restype = ctypes.c_void_p

gdi32.CreateCompatibleDC.argtypes = [wt.HDC]
gdi32.CreateCompatibleDC.restype = wt.HDC
gdi32.DeleteDC.argtypes = [wt.HDC]
gdi32.DeleteDC.restype = wt.BOOL
gdi32.CreateDIBSection.argtypes = [
    wt.HDC, ctypes.POINTER(BITMAPINFO), wt.UINT, ctypes.POINTER(ctypes.c_void_p),
    wt.HANDLE, wt.DWORD,
]
gdi32.CreateDIBSection.restype = wt.HBITMAP
gdi32.SelectObject.argtypes = [wt.HDC, ctypes.c_void_p]
gdi32.SelectObject.restype = ctypes.c_void_p
gdi32.DeleteObject.argtypes = [ctypes.c_void_p]
gdi32.DeleteObject.restype = wt.BOOL
gdi32.CreateSolidBrush.argtypes = [wt.DWORD]
gdi32.CreateSolidBrush.restype = wt.HBRUSH
gdi32.CreatePen.argtypes = [ctypes.c_int, ctypes.c_int, wt.DWORD]
gdi32.CreatePen.restype = ctypes.c_void_p
gdi32.CreateFontW.argtypes = [
    ctypes.c_int, ctypes.c_int, ctypes.c_int, ctypes.c_int, ctypes.c_int,
    wt.DWORD, wt.DWORD, wt.DWORD, wt.DWORD, wt.DWORD, wt.DWORD, wt.DWORD, wt.DWORD, wt.LPCWSTR,
]
gdi32.CreateFontW.restype = wt.HFONT
gdi32.GetStockObject.argtypes = [ctypes.c_int]
gdi32.GetStockObject.restype = ctypes.c_void_p
gdi32.SetBkMode.argtypes = [wt.HDC, ctypes.c_int]
gdi32.SetBkMode.restype = ctypes.c_int
gdi32.SetTextColor.argtypes = [wt.HDC, wt.DWORD]
gdi32.SetTextColor.restype = wt.DWORD
gdi32.GetTextExtentPoint32W.argtypes = [wt.HDC, wt.LPCWSTR, ctypes.c_int,
                                        ctypes.POINTER(wt.SIZE)]
gdi32.GetTextExtentPoint32W.restype = wt.BOOL
gdi32.RoundRect.argtypes = [wt.HDC, ctypes.c_int, ctypes.c_int, ctypes.c_int,
                            ctypes.c_int, ctypes.c_int, ctypes.c_int]
gdi32.RoundRect.restype = wt.BOOL
gdi32.Rectangle.argtypes = [wt.HDC, ctypes.c_int, ctypes.c_int, ctypes.c_int, ctypes.c_int]
gdi32.Rectangle.restype = wt.BOOL
gdi32.MoveToEx.argtypes = [wt.HDC, ctypes.c_int, ctypes.c_int, ctypes.c_void_p]
gdi32.MoveToEx.restype = wt.BOOL
gdi32.LineTo.argtypes = [wt.HDC, ctypes.c_int, ctypes.c_int]
gdi32.LineTo.restype = wt.BOOL

k32.GetModuleHandleW.argtypes = [wt.LPCWSTR]
k32.GetModuleHandleW.restype = wt.HMODULE

# ---------------------------------------------------------------- GDI+（透明绘制）
gdiplus = ctypes.WinDLL("gdiplus")


class GdiplusStartupInput(ctypes.Structure):
    _fields_ = [
        ("GdiplusVersion", ctypes.c_uint32),
        ("DebugEventCallback", ctypes.c_void_p),
        ("SuppressBackgroundThread", ctypes.c_int),
        ("SuppressExternalCodecs", ctypes.c_int),
    ]


class RECTF(ctypes.Structure):
    _fields_ = [
        ("X", ctypes.c_float), ("Y", ctypes.c_float),
        ("Width", ctypes.c_float), ("Height", ctypes.c_float),
    ]


PIXEL_FORMAT_PRGB32 = 0x000E200B
UNIT_PIXEL = 2
SMOOTHING_ANTIALIAS = 4
TEXT_ANTIALIAS = 4
FONT_STYLE_REGULAR, FONT_STYLE_BOLD = 0, 1
ALIGN_NEAR, LINE_ALIGN_CENTER = 0, 1

_gdiplus_token = ctypes.c_size_t()
_gdiplus_input = GdiplusStartupInput(1, None, 0, 0)

gdiplus.GdiplusStartup.argtypes = [
    ctypes.POINTER(ctypes.c_size_t), ctypes.POINTER(GdiplusStartupInput), ctypes.c_void_p,
]
gdiplus.GdiplusStartup.restype = ctypes.c_int
gdiplus.GdipCreateBitmapFromScan0.argtypes = [
    ctypes.c_int, ctypes.c_int, ctypes.c_int, ctypes.c_int,
    ctypes.c_void_p, ctypes.POINTER(ctypes.c_void_p),
]
gdiplus.GdipCreateBitmapFromScan0.restype = ctypes.c_int
gdiplus.GdipGetImageGraphicsContext.argtypes = [ctypes.c_void_p, ctypes.POINTER(ctypes.c_void_p)]
gdiplus.GdipSetSmoothingMode.argtypes = [ctypes.c_void_p, ctypes.c_int]
gdiplus.GdipSetTextRenderingHint.argtypes = [ctypes.c_void_p, ctypes.c_int]
gdiplus.GdipCreateSolidFill.argtypes = [ctypes.c_uint32, ctypes.POINTER(ctypes.c_void_p)]
gdiplus.GdipCreatePen1.argtypes = [ctypes.c_uint32, ctypes.c_float, ctypes.c_int,
                                   ctypes.POINTER(ctypes.c_void_p)]
gdiplus.GdipDrawEllipse.argtypes = [ctypes.c_void_p, ctypes.c_void_p, ctypes.c_float,
                                    ctypes.c_float, ctypes.c_float, ctypes.c_float]
gdiplus.GdipDrawLine.argtypes = [ctypes.c_void_p, ctypes.c_void_p, ctypes.c_float,
                                 ctypes.c_float, ctypes.c_float, ctypes.c_float]
gdiplus.GdipCreateFontFamilyFromName.argtypes = [ctypes.c_wchar_p, ctypes.c_void_p,
                                                 ctypes.POINTER(ctypes.c_void_p)]
gdiplus.GdipCreateFont.argtypes = [ctypes.c_void_p, ctypes.c_float, ctypes.c_int,
                                   ctypes.c_int, ctypes.POINTER(ctypes.c_void_p)]
gdiplus.GdipCreateStringFormat.argtypes = [ctypes.c_int, ctypes.c_int,
                                           ctypes.POINTER(ctypes.c_void_p)]
gdiplus.GdipSetStringFormatAlign.argtypes = [ctypes.c_void_p, ctypes.c_int]
gdiplus.GdipSetStringFormatLineAlign.argtypes = [ctypes.c_void_p, ctypes.c_int]
gdiplus.GdipDrawString.argtypes = [ctypes.c_void_p, ctypes.c_wchar_p, ctypes.c_int,
                                   ctypes.c_void_p, ctypes.POINTER(RECTF),
                                   ctypes.c_void_p, ctypes.c_void_p]
for _fn in ("GdipDeleteBrush", "GdipDeletePen", "GdipDeleteFont", "GdipDeleteFontFamily",
            "GdipDeleteStringFormat", "GdipDeleteGraphics", "GdipDisposeImage"):
    getattr(gdiplus, _fn).argtypes = [ctypes.c_void_p]


def _gdiplus_start() -> bool:
    return gdiplus.GdiplusStartup(
        ctypes.byref(_gdiplus_token), ctypes.byref(_gdiplus_input), None
    ) == 0


def _argb(color: tuple[int, int, int], alpha: int = 255) -> int:
    return (alpha << 24) | (color[0] << 16) | (color[1] << 8) | color[2]


def _draw_icon(gr, x: float, y: float, size: float,
               color: tuple[int, int, int], style: str) -> None:
    """鼠标/电池轮廓：GDI+ 描边，抗锯齿，背景保持透明。"""
    pen = ctypes.c_void_p()
    if gdiplus.GdipCreatePen1(_argb(color), max(2.0, size / 8.0), UNIT_PIXEL,
                              ctypes.byref(pen)) != 0:
        return
    try:
        if style == "battery":
            gdiplus.GdipDrawEllipse(gr, pen, x + size * 0.18, y + size * 0.22,
                                    size * 0.64, size * 0.74)
        else:
            left = x + size * 0.24
            top = y + size * 0.04
            width = size * 0.52
            height = size * 0.92
            gdiplus.GdipDrawEllipse(gr, pen, left, top, width, height)
            split_y = top + height * 0.34
            gdiplus.GdipDrawLine(gr, pen, left, split_y, left + width, split_y)
            center = left + width / 2.0
            gdiplus.GdipDrawLine(gr, pen, center, top + height * 0.12,
                                 center, split_y - 1.0)
    finally:
        gdiplus.GdipDeletePen(pen)


def _dpi_aware() -> None:
    """必须在创建任何窗口之前调用，否则任务栏坐标会被系统缩放。"""
    fn = getattr(user32, "SetProcessDpiAwarenessContext", None)
    if fn is not None:
        try:
            fn.argtypes = [ctypes.c_void_p]
            fn.restype = ctypes.c_int
            if fn(ctypes.c_void_p(-4)):        # PER_MONITOR_AWARE_V2
                return
        except Exception:
            pass
    try:
        user32.SetProcessDPIAware()
    except Exception:
        pass


def _rgb(color: tuple[int, int, int]) -> int:
    return color[0] | (color[1] << 8) | (color[2] << 16)


def _mix(a: tuple[int, int, int], b: tuple[int, int, int], t: float) -> tuple[int, int, int]:
    return (
        int(a[0] + (b[0] - a[0]) * t),
        int(a[1] + (b[1] - a[1]) * t),
        int(a[2] + (b[2] - a[2]) * t),
    )


def _create_dib(hdc, width: int, height: int):
    """32bpp 顶朝下 DIB section，返回 (HBITMAP, bits 指针)。"""
    bmi = BITMAPINFO()
    header = bmi.bmiHeader
    header.biSize = ctypes.sizeof(BITMAPINFOHEADER)
    header.biWidth = width
    header.biHeight = -height
    header.biPlanes = 1
    header.biBitCount = 32
    header.biCompression = 0
    bits = ctypes.c_void_p()
    hbm = gdi32.CreateDIBSection(hdc, ctypes.byref(bmi), 0, ctypes.byref(bits), None, 0)
    return hbm, bits


def sample_background(rect: wt.RECT) -> tuple[int, int, int]:
    """取任务栏顶部一条像素的平均色 —— 挂件背景就是它，看起来无缝。"""
    fallback = (243, 243, 243)
    hdc_screen = user32.GetDC(None)
    if not hdc_screen:
        return fallback
    hdc = gdi32.CreateCompatibleDC(hdc_screen)
    hbm, bits = _create_dib(hdc_screen, 8, 4)
    if not hbm or not bits:
        gdi32.DeleteDC(hdc)
        user32.ReleaseDC(None, hdc_screen)
        return fallback
    old = gdi32.SelectObject(hdc, hbm)
    try:
        x = max(rect.left, (rect.left + rect.right) // 2 - 4)
        y = rect.top + 1
        gdi32.BitBlt(hdc, 0, 0, 8, 4, hdc_screen, x, y, SRCCOPY)
        raw = ctypes.string_at(bits, 8 * 4 * 4)
    finally:
        gdi32.SelectObject(hdc, old)
        gdi32.DeleteObject(hbm)
        gdi32.DeleteDC(hdc)
        user32.ReleaseDC(None, hdc_screen)
    n = 8 * 4
    return (
        sum(raw[i * 4 + 2] for i in range(n)) // n,
        sum(raw[i * 4 + 1] for i in range(n)) // n,
        sum(raw[i * 4] for i in range(n)) // n,
    )


def _colors(bg: tuple[int, int, int], level: int | None, charging: bool):
    lum = (bg[0] * 299 + bg[1] * 587 + bg[2] * 114) // 1000
    base = (32, 32, 32) if lum > 140 else (240, 240, 240)
    if charging:
        fg = (38, 178, 96)
    elif level is not None and level <= 20:
        fg = (229, 57, 53)
    else:
        fg = base
    return fg, base, _mix(bg, base, 0.35)


class TaskbarWidget:
    """托盘左侧的常驻小面板。"""

    CLS = "EweadnBatteryTaskbarWidget"

    def __init__(self, log=print):
        self.log = log
        self.hwnd = 0
        self.hicon = 0
        self.sample = None
        self._pending = None
        self.visible = False
        self._last_key = None
        self._proc = WNDPROC(self._wndproc)
        self._font = 0
        self._font_size = 0
        self._cursor = 0
        self.on_refresh = lambda: None
        self.on_exit = self.close

    # ------------------------------------------------------------ 外部接口
    def post_sample(self, sample) -> None:
        self._pending = sample
        if self.hwnd:
            user32.PostMessageW(self.hwnd, WM_APP_UPDATE, 0, 0)
        else:
            # 窗口还没创建：先落到 sample，run() 创建窗口后直接用
            self.sample = sample

    def close(self) -> None:
        if self.hwnd:
            user32.PostMessageW(self.hwnd, WM_CLOSE, 0, 0)

    # ------------------------------------------------------------ 布局
    @staticmethod
    def _tray_rects():
        tray = user32.FindWindowW("Shell_TrayWnd", None)
        if not tray or not user32.IsWindowVisible(tray):
            return None
        tr = wt.RECT()
        if not user32.GetWindowRect(tray, ctypes.byref(tr)):
            return None
        if tr.bottom - tr.top < 12 or tr.bottom <= 0:
            return None
        if tr.top >= user32.GetSystemMetrics(1) - 2:      # 自动隐藏时在屏幕外
            return None
        notify = user32.FindWindowExW(tray, None, "TrayNotifyWnd", None)
        nr = wt.RECT()
        if notify and user32.GetWindowRect(notify, ctypes.byref(nr)):
            right = nr.left
        else:
            right = tr.right - 240
        return tr, right

    def _ensure_font(self, height: int) -> int:
        size = -max(12, int(round(height * 0.50)))
        if size != self._font_size:
            if self._font:
                gdi32.DeleteObject(self._font)
            self._font = gdi32.CreateFontW(
                size, 0, 0, 0, 600, 0, 0, 0, 1, 0, 0, CLEARTYPE_QUALITY, 0, "Segoe UI",
            )
            self._font_size = size
        return self._font

    def _text_width(self, height: int, text: str) -> int:
        font = self._ensure_font(height)
        hdc = gdi32.CreateCompatibleDC(None)
        old = gdi32.SelectObject(hdc, font)
        extent = wt.SIZE()
        gdi32.GetTextExtentPoint32W(hdc, text, len(text), ctypes.byref(extent))
        gdi32.SelectObject(hdc, old)
        gdi32.DeleteDC(hdc)
        return max(extent.cx, 10)

    def _geometry(self):
        rects = self._tray_rects()
        if rects is None:
            return None
        tr, right = rects
        height = (tr.bottom - tr.top) - 8
        level = self.sample.level if self.sample else None
        charging = bool(self.sample and self.sample.charging)
        text = "--" if level is None else "%d%%" % level
        icon = max(14, min(26, int(round(height * 0.5))))
        text_w = self._text_width(height, text)
        width = PAD_LEFT + icon + ICON_GAP + text_w + PAD_RIGHT + 1 + SEP_GAP
        x = right - width - 2
        if x < tr.left + 4:
            x = tr.left + 4
        bg = sample_background(tr)
        fg, icon_color, sep = _colors(bg, level, charging)
        return {
            "x": x, "y": tr.top + 4, "w": width, "h": height,
            "icon": icon, "text": text, "bg": bg, "fg": fg,
            "icon_color": icon_color, "sep": sep,
        }

    def _layout_and_render(self, force: bool = False) -> None:
        if not self.hwnd:
            return
        geo = self._geometry()
        if geo is None:
            if self.visible:
                user32.ShowWindow(self.hwnd, SW_HIDE)
                self.visible = False
            return
        lum = (geo["bg"][0] * 299 + geo["bg"][1] * 587 + geo["bg"][2] * 114) // 1000
        key = (geo["x"], geo["y"], geo["w"], geo["h"], geo["text"], geo["fg"], lum > 140)
        if not force and key == self._last_key and self.visible:
            return
        if not self._render(geo):
            self.visible = False
            return
        self._last_key = key
        user32.ShowWindow(self.hwnd, SW_SHOWNOACTIVATE)
        self.visible = True
        user32.SetWindowPos(
            self.hwnd, wt.HWND(HWND_TOPMOST), 0, 0, 0, 0,
            SWP_NOMOVE | SWP_NOSIZE | SWP_NOACTIVATE | SWP_NOOWNERZORDER,
        )

    # ------------------------------------------------------------ 绘制
    def _font_px(self, height: int) -> float:
        return max(12.0, height * 0.50)

    def _draw_text(self, graphics, geo) -> None:
        family = ctypes.c_void_p()
        style = FONT_STYLE_REGULAR
        if gdiplus.GdipCreateFontFamilyFromName(
                "Segoe UI Semibold", None, ctypes.byref(family)) != 0:
            family = ctypes.c_void_p()
            if gdiplus.GdipCreateFontFamilyFromName(
                    "Segoe UI", None, ctypes.byref(family)) != 0:
                return
            style = FONT_STYLE_BOLD
        font = ctypes.c_void_p()
        brush = ctypes.c_void_p()
        fmt = ctypes.c_void_p()
        try:
            if gdiplus.GdipCreateFont(family, self._font_px(geo["h"]), style, UNIT_PIXEL,
                                      ctypes.byref(font)) != 0:
                return
            if gdiplus.GdipCreateSolidFill(_argb(geo["fg"]), ctypes.byref(brush)) != 0:
                return
            if gdiplus.GdipCreateStringFormat(0, 0, ctypes.byref(fmt)) != 0:
                return
            gdiplus.GdipSetStringFormatAlign(fmt, ALIGN_NEAR)
            gdiplus.GdipSetStringFormatLineAlign(fmt, LINE_ALIGN_CENTER)
            left = float(PAD_LEFT + geo["icon"] + ICON_GAP)
            rect = RECTF(left, 0.0, float(geo["w"]) - left - 2.0, float(geo["h"]))
            gdiplus.GdipDrawString(graphics, geo["text"], -1, font,
                                   ctypes.byref(rect), fmt, brush)
        finally:
            if fmt:
                gdiplus.GdipDeleteStringFormat(fmt)
            if brush:
                gdiplus.GdipDeleteBrush(brush)
            if font:
                gdiplus.GdipDeleteFont(font)
            if family:
                gdiplus.GdipDeleteFontFamily(family)

    def _render(self, geo) -> bool:
        width, height = geo["w"], geo["h"]
        hdc_screen = user32.GetDC(None)
        if not hdc_screen:
            return False
        hdc = gdi32.CreateCompatibleDC(hdc_screen)
        hbm, bits = _create_dib(hdc_screen, width, height)
        if not hbm or not bits:
            if hbm:
                gdi32.DeleteObject(hbm)
            gdi32.DeleteDC(hdc)
            user32.ReleaseDC(None, hdc_screen)
            return False
        old_bmp = gdi32.SelectObject(hdc, hbm)
        bitmap = ctypes.c_void_p()
        graphics = ctypes.c_void_p()
        try:
            ctypes.memset(bits, 0, width * height * 4)   # 全透明，只画图标和文字
            if gdiplus.GdipCreateBitmapFromScan0(
                    width, height, width * 4, PIXEL_FORMAT_PRGB32, bits,
                    ctypes.byref(bitmap)) != 0:
                return False
            if gdiplus.GdipGetImageGraphicsContext(bitmap, ctypes.byref(graphics)) != 0:
                return False
            gdiplus.GdipSetSmoothingMode(graphics, SMOOTHING_ANTIALIAS)
            gdiplus.GdipSetTextRenderingHint(graphics, TEXT_ANTIALIAS)

            icon = geo["icon"]
            _draw_icon(graphics, float(PAD_LEFT), (height - icon) / 2.0, float(icon),
                       geo["icon_color"], ICON_STYLE)
            self._draw_text(graphics, geo)

            sep_pen = ctypes.c_void_p()
            if gdiplus.GdipCreatePen1(_argb(geo["sep"]), 1.0, UNIT_PIXEL,
                                      ctypes.byref(sep_pen)) == 0:
                sep_x = float(width - SEP_GAP)
                gdiplus.GdipDrawLine(graphics, sep_pen, sep_x, height * 0.30,
                                     sep_x, height * 0.70)
                gdiplus.GdipDeletePen(sep_pen)

            blend = BLENDFUNCTION(0, 0, 255, 1)          # AC_SRC_OVER + AC_SRC_ALPHA
            dst = wt.POINT(geo["x"], geo["y"])
            size = wt.SIZE(width, height)
            src = wt.POINT(0, 0)
            return bool(user32.UpdateLayeredWindow(
                self.hwnd, hdc_screen, ctypes.byref(dst), ctypes.byref(size),
                hdc, ctypes.byref(src), 0, ctypes.byref(blend), 2,
            ))
        finally:
            if graphics:
                gdiplus.GdipDeleteGraphics(graphics)
            if bitmap:
                gdiplus.GdipDisposeImage(bitmap)
            gdi32.SelectObject(hdc, old_bmp)
            gdi32.DeleteObject(hbm)
            gdi32.DeleteDC(hdc)
            user32.ReleaseDC(None, hdc_screen)

    # ------------------------------------------------------------ 消息
    def _menu(self) -> None:
        hmenu = user32.CreatePopupMenu()
        user32.AppendMenuW(hmenu, MF_STRING, IDM_REFRESH, "立即刷新")
        user32.AppendMenuW(hmenu, MF_STRING, IDM_EXIT, "退出")
        pt = wt.POINT()
        user32.GetCursorPos(ctypes.byref(pt))
        user32.SetForegroundWindow(self.hwnd)
        cmd = user32.TrackPopupMenu(
            hmenu, TPM_RIGHTBUTTON | TPM_RETURNCMD, pt.x, pt.y, 0, self.hwnd, None,
        )
        user32.DestroyMenu(hmenu)
        if cmd == IDM_REFRESH:
            self.on_refresh()
        elif cmd == IDM_EXIT:
            self.close()

    def _wndproc(self, hwnd, msg, wparam, lparam):
        try:
            if msg == WM_APP_UPDATE:
                self.sample = self._pending
                self._layout_and_render()
                return 0
            if msg == WM_TIMER and wparam == TIMER_LAYOUT:
                self._layout_and_render()
                return 0
            if msg == WM_SETCURSOR:
                # 窗口类没设光标时 DefWindowProc 会给出忙碌光标（悬停一直转圈），
                # 这里明确要求普通箭头。
                if (lparam & 0xFFFF) == HTCLIENT:
                    user32.SetCursor(self._cursor)
                    return 1
                return user32.DefWindowProcW(hwnd, msg, wparam, lparam)
            if msg == WM_MOUSEACTIVATE:
                return MA_NOACTIVATE
            if msg == WM_LBUTTONUP:
                self.on_refresh()
                return 0
            if msg == WM_RBUTTONUP:
                self._menu()
                return 0
            if msg == WM_CLOSE:
                user32.DestroyWindow(hwnd)
                return 0
            if msg == WM_DESTROY:
                user32.KillTimer(hwnd, TIMER_LAYOUT)
                user32.PostQuitMessage(0)
                return 0
        except Exception as exc:
            self.log("挂件消息异常: %s" % exc)
        return user32.DefWindowProcW(hwnd, msg, wparam, lparam)

    # ------------------------------------------------------------ 启动
    def run(self) -> int:
        _dpi_aware()
        if not _gdiplus_start():
            self.log("GDI+ 初始化失败")
            return 4
        hinst = k32.GetModuleHandleW(None)
        self._cursor = user32.LoadCursorW(None, ctypes.c_void_p(IDC_ARROW))
        wc = WNDCLASSW()
        wc.lpfnWndProc = ctypes.cast(self._proc, ctypes.c_void_p).value
        wc.hInstance = hinst
        wc.hCursor = self._cursor
        wc.lpszClassName = self.CLS
        if not user32.RegisterClassW(ctypes.byref(wc)):
            err = ctypes.get_last_error()
            if err != 1410:
                self.log("RegisterClassW 失败 err=%d" % err)
                return 2
        self.hwnd = user32.CreateWindowExW(
            WS_EX_TOOLWINDOW | WS_EX_TOPMOST | WS_EX_NOACTIVATE | WS_EX_LAYERED,
            self.CLS, "鼠标电量", WS_POPUP, 0, 0, 10, 10,
            None, None, hinst, None,
        )
        if not self.hwnd:
            self.log("CreateWindowExW 失败 err=%d" % ctypes.get_last_error())
            return 3
        if self._pending is not None:
            self.sample = self._pending
        user32.SetTimer(self.hwnd, TIMER_LAYOUT, 2000, None)
        self._layout_and_render(force=True)

        msg = wt.MSG()
        while user32.GetMessageW(ctypes.byref(msg), None, 0, 0) > 0:
            user32.TranslateMessage(ctypes.byref(msg))
            user32.DispatchMessageW(ctypes.byref(msg))
        if self._font:
            gdi32.DeleteObject(self._font)
            self._font = 0
        return 0
