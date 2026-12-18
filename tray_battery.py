#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""前行者 GS02 鼠标电量 —— 托盘常驻小工具（纯 ctypes，无第三方依赖）。

行为：
  * 常驻系统托盘，鼠标悬停即显示电量
  * 左键单击托盘图标 -> 在屏幕右下角弹出一张电量卡片（4 秒后自动消失，点一下也关）
  * 右键 -> 菜单：立即刷新电量 / 退出
  * 托盘图标按电量着色（绿/黄/红），低电量带感叹号
  * 每 60 秒自动刷新一次

命令行：
  tray_battery.py             以托盘方式常驻后台
  tray_battery.py --read      只读一次电量并打印（自检/命令行用）
  tray_battery.py --selftest  建好托盘图标后 6 秒自退
  tray_battery.py --test-popup 建好托盘后自动"点一下自己"，弹卡片，8 秒自退
"""
from __future__ import annotations

import ctypes
import os
import sys
import time
from ctypes import wintypes as wt

import mouse_battery

APP_NAME = "前行者GS02鼠标电量"
ICON_UID = 1
WM_TRAY = 0x8001              # WM_APP + 1
WM_TIMER_TRAY = 1
WM_TIMER_POPUP = 2
REFRESH_MS = 60_000
POPUP_MS = 4000
POPUP_W, POPUP_H = 240, 96

# ------------------------------------------------------------------ 常量
NIM_ADD, NIM_MODIFY, NIM_DELETE = 0, 1, 2
NIF_MESSAGE, NIF_ICON, NIF_TIP = 0x01, 0x02, 0x04
WM_LBUTTONUP, WM_RBUTTONUP, WM_LBUTTONDBLCLK = 0x0202, 0x0205, 0x0203
WM_TIMER, WM_DESTROY, WM_COMMAND, WM_PAINT, WM_CLOSE = 0x0113, 0x0002, 0x0111, 0x000F, 0x0010
WM_LBUTTONDOWN = 0x0201
WM_RBUTTONDOWN = 0x0204
MF_STRING, TPM_RIGHTBUTTON, TPM_RETURNCMD = 0x0000, 0x0002, 0x0100
IDM_REFRESH, IDM_EXIT = 1001, 1002
SW_HIDE, SW_SHOWNOACTIVATE = 0, 4
WS_POPUP, WS_EX_TOOLWINDOW, WS_EX_TOPMOST, WS_EX_NOACTIVATE = 0x80000000, 0x00000080, 0x00000008, 0x08000000
HWND_MESSAGE = -3
DT_LEFT, DT_SINGLELINE, DT_VCENTER, DT_NOPREFIX = 0x00000000, 0x00000020, 0x00000004, 0x00000800
TRANSPARENT = 1
DEFAULT_CHARSET, CLEARTYPE_QUALITY = 1, 5
FW_NORMAL, FW_BOLD = 400, 700

user32 = ctypes.WinDLL("user32", use_last_error=True)
shell32 = ctypes.WinDLL("shell32", use_last_error=True)
kernel32 = ctypes.WinDLL("kernel32", use_last_error=True)
gdi32 = ctypes.WinDLL("gdi32", use_last_error=True)


# ------------------------------------------------------------------ 结构
class WNDCLASSW(ctypes.Structure):
    _fields_ = [
        ("style", wt.UINT), ("lpfnWndProc", ctypes.c_void_p),
        ("cbClsExtra", ctypes.c_int), ("cbWndExtra", ctypes.c_int),
        ("hInstance", wt.HINSTANCE), ("hIcon", wt.HICON), ("hCursor", wt.HANDLE),
        ("hbrBackground", wt.HBRUSH), ("lpszMenuName", wt.LPCWSTR),
        ("lpszClassName", wt.LPCWSTR),
    ]


class NOTIFYICONDATAW(ctypes.Structure):
    _fields_ = [
        ("cbSize", wt.DWORD), ("hWnd", wt.HWND), ("uID", wt.UINT), ("uFlags", wt.UINT),
        ("uCallbackMessage", wt.UINT), ("hIcon", wt.HICON), ("szTip", wt.WCHAR * 128),
        ("dwState", wt.DWORD), ("dwStateMask", wt.DWORD), ("szInfo", wt.WCHAR * 256),
        ("uVersion", wt.UINT), ("szInfoTitle", wt.WCHAR * 64), ("dwInfoFlags", wt.DWORD),
        ("guidItem", ctypes.c_byte * 16), ("hBalloonIcon", wt.HICON),
    ]


class BITMAPINFOHEADER(ctypes.Structure):
    _fields_ = [
        ("biSize", wt.DWORD), ("biWidth", ctypes.c_long), ("biHeight", ctypes.c_long),
        ("biPlanes", wt.WORD), ("biBitCount", wt.WORD), ("biCompression", wt.DWORD),
        ("biSizeImage", wt.DWORD), ("biXPelsPerMeter", ctypes.c_long),
        ("biYPelsPerMeter", ctypes.c_long), ("biClrUsed", wt.DWORD), ("biClrImportant", wt.DWORD),
    ]


class BITMAPINFO(ctypes.Structure):
    _fields_ = [("bmiHeader", BITMAPINFOHEADER), ("bmiColors", wt.DWORD * 3)]


class ICONINFO(ctypes.Structure):
    _fields_ = [("fIcon", wt.BOOL), ("xHotspot", wt.DWORD), ("yHotspot", wt.DWORD),
                ("hbmMask", wt.HBITMAP), ("hbmColor", wt.HBITMAP)]


class PAINTSTRUCT(ctypes.Structure):
    _fields_ = [("hdc", wt.HDC), ("fErase", wt.BOOL), ("rcPaint", wt.RECT),
                ("fRestore", wt.BOOL), ("fIncUpdate", wt.BOOL),
                ("rgbReserved", ctypes.c_byte * 32)]


WNDPROC = ctypes.WINFUNCTYPE(ctypes.c_longlong, wt.HWND, wt.UINT, wt.WPARAM, wt.LPARAM)

# --- user32 / shell32 / gdi32 / kernel32 绑定（不声明会让 64 位句柄溢出错）
user32.DefWindowProcW.restype = ctypes.c_longlong
user32.DefWindowProcW.argtypes = [wt.HWND, wt.UINT, wt.WPARAM, wt.LPARAM]
user32.CreateWindowExW.restype = wt.HWND
user32.CreateWindowExW.argtypes = [wt.DWORD, wt.LPCWSTR, wt.LPCWSTR, wt.DWORD,
                                   ctypes.c_int, ctypes.c_int, ctypes.c_int, ctypes.c_int,
                                   wt.HWND, wt.HMENU, wt.HINSTANCE, ctypes.c_void_p]
user32.TrackPopupMenu.argtypes = [wt.HMENU, wt.UINT, ctypes.c_int, ctypes.c_int,
                                  ctypes.c_int, wt.HWND, ctypes.c_void_p]
user32.TrackPopupMenu.restype = wt.BOOL
user32.CreatePopupMenu.argtypes = []
user32.CreatePopupMenu.restype = wt.HMENU
user32.DestroyIcon.argtypes = [wt.HICON]
user32.DestroyIcon.restype = wt.BOOL
user32.RegisterClassW.argtypes = [ctypes.POINTER(WNDCLASSW)]
user32.RegisterClassW.restype = wt.ATOM
user32.AppendMenuW.argtypes = [wt.HMENU, wt.UINT, wt.WPARAM, wt.LPCWSTR]
user32.AppendMenuW.restype = wt.BOOL
user32.DestroyMenu.argtypes = [wt.HMENU]
user32.DestroyMenu.restype = wt.BOOL
user32.GetCursorPos.argtypes = [ctypes.POINTER(wt.POINT)]
user32.GetCursorPos.restype = wt.BOOL
user32.SetForegroundWindow.argtypes = [wt.HWND]
user32.SetForegroundWindow.restype = wt.BOOL
user32.SetTimer.argtypes = [wt.HWND, ctypes.c_void_p, wt.UINT, ctypes.c_void_p]
user32.SetTimer.restype = ctypes.c_void_p
user32.KillTimer.argtypes = [wt.HWND, ctypes.c_void_p]
user32.KillTimer.restype = wt.BOOL
user32.PostMessageW.argtypes = [wt.HWND, wt.UINT, wt.WPARAM, wt.LPARAM]
user32.PostMessageW.restype = wt.BOOL
user32.SendMessageW.argtypes = [wt.HWND, wt.UINT, wt.WPARAM, wt.LPARAM]
user32.SendMessageW.restype = ctypes.c_longlong
user32.GetMessageW.argtypes = [ctypes.POINTER(wt.MSG), wt.HWND, wt.UINT, wt.UINT]
user32.GetMessageW.restype = ctypes.c_int
user32.TranslateMessage.argtypes = [ctypes.POINTER(wt.MSG)]
user32.TranslateMessage.restype = wt.BOOL
user32.DispatchMessageW.argtypes = [ctypes.POINTER(wt.MSG)]
user32.DispatchMessageW.restype = ctypes.c_longlong
user32.DestroyWindow.argtypes = [wt.HWND]
user32.DestroyWindow.restype = wt.BOOL
user32.PostQuitMessage.argtypes = [ctypes.c_int]
user32.PostQuitMessage.restype = None
user32.ShowWindow.argtypes = [wt.HWND, ctypes.c_int]
user32.ShowWindow.restype = wt.BOOL
user32.InvalidateRect.argtypes = [wt.HWND, ctypes.c_void_p, wt.BOOL]
user32.InvalidateRect.restype = wt.BOOL
user32.SetWindowPos.argtypes = [wt.HWND, wt.HWND, ctypes.c_int, ctypes.c_int,
                                ctypes.c_int, ctypes.c_int, wt.UINT]
user32.SetWindowPos.restype = wt.BOOL
user32.BeginPaint.argtypes = [wt.HWND, ctypes.POINTER(PAINTSTRUCT)]
user32.BeginPaint.restype = wt.HDC
user32.EndPaint.argtypes = [wt.HWND, ctypes.POINTER(PAINTSTRUCT)]
user32.EndPaint.restype = wt.BOOL
user32.GetClientRect.argtypes = [wt.HWND, ctypes.POINTER(wt.RECT)]
user32.GetClientRect.restype = wt.BOOL
user32.FillRect.argtypes = [wt.HDC, ctypes.POINTER(wt.RECT), wt.HBRUSH]
user32.FillRect.restype = ctypes.c_int
user32.DrawTextW.argtypes = [wt.HDC, wt.LPCWSTR, ctypes.c_int, ctypes.POINTER(wt.RECT), wt.UINT]
user32.DrawTextW.restype = ctypes.c_int
gdi32.SetBkMode.argtypes = [wt.HDC, ctypes.c_int]
gdi32.SetBkMode.restype = ctypes.c_int
gdi32.SetTextColor.argtypes = [wt.HDC, wt.DWORD]
gdi32.SetTextColor.restype = wt.DWORD
user32.SystemParametersInfoW.argtypes = [wt.UINT, wt.UINT, ctypes.c_void_p, wt.UINT]
user32.SystemParametersInfoW.restype = wt.BOOL

gdi32.CreateCompatibleDC.argtypes = [wt.HDC]
gdi32.CreateCompatibleDC.restype = wt.HDC
gdi32.CreateDIBSection.restype = wt.HBITMAP
gdi32.CreateDIBSection.argtypes = [wt.HDC, ctypes.POINTER(BITMAPINFO), wt.UINT,
                                   ctypes.POINTER(ctypes.c_void_p), wt.HANDLE, wt.DWORD]
gdi32.CreateBitmap.argtypes = [ctypes.c_int, ctypes.c_int, wt.UINT, wt.UINT, ctypes.c_void_p]
gdi32.CreateBitmap.restype = wt.HBITMAP
gdi32.DeleteObject.argtypes = [ctypes.c_void_p]
gdi32.DeleteObject.restype = wt.BOOL
gdi32.DeleteDC.argtypes = [wt.HDC]
gdi32.DeleteDC.restype = wt.BOOL
gdi32.CreateSolidBrush.argtypes = [wt.DWORD]
gdi32.CreateSolidBrush.restype = wt.HBRUSH
gdi32.CreateFontW.argtypes = [ctypes.c_int, ctypes.c_int, ctypes.c_int, ctypes.c_int,
                              ctypes.c_int, wt.DWORD, wt.DWORD, wt.DWORD, wt.DWORD,
                              wt.DWORD, wt.DWORD, wt.DWORD, wt.DWORD, wt.LPCWSTR]
gdi32.CreateFontW.restype = wt.HFONT
gdi32.SelectObject.argtypes = [wt.HDC, ctypes.c_void_p]
gdi32.SelectObject.restype = ctypes.c_void_p

shell32.Shell_NotifyIconW.argtypes = [wt.DWORD, ctypes.POINTER(NOTIFYICONDATAW)]
shell32.Shell_NotifyIconW.restype = wt.BOOL
user32.CreateIconIndirect.argtypes = [ctypes.POINTER(ICONINFO)]
user32.CreateIconIndirect.restype = wt.HICON

kernel32.GetModuleHandleW.argtypes = [wt.LPCWSTR]
kernel32.GetModuleHandleW.restype = wt.HMODULE
kernel32.GetConsoleWindow.argtypes = []
kernel32.GetConsoleWindow.restype = wt.HWND
kernel32.CreateMutexW.argtypes = [ctypes.c_void_p, wt.BOOL, wt.LPCWSTR]
kernel32.CreateMutexW.restype = wt.HANDLE


def rgb(r: int, g: int, b: int) -> int:
    return r | (g << 8) | (b << 16)


# ------------------------------------------------------------------ 画托盘图标
def make_battery_icon(level: int, size: int = 32) -> int:
    """按电量画电池图标，返回 HICON（失败返回 0）。"""
    level = max(0, min(100, level))
    px = bytearray(size * size * 4)

    def put(x, y, r, g, b, a=255):
        if 0 <= x < size and 0 <= y < size:
            o = (y * size + x) * 4
            px[o], px[o + 1], px[o + 2], px[o + 3] = b, g, r, a

    def rect(x0, y0, x1, y1, color, a=255):
        for y in range(y0, y1 + 1):
            for x in range(x0, x1 + 1):
                put(x, y, color[0], color[1], color[2], a)

    if level >= 60:
        fill = (60, 200, 90)
    elif level >= 25:
        fill = (240, 180, 40)
    else:
        fill = (230, 70, 70)
    white, dark = (245, 245, 245), (40, 40, 40)

    rect(3, 8, 24, 23, dark)
    rect(4, 9, 23, 22, white)
    rect(25, 13, 27, 18, dark)
    inner_x0, inner_x1 = 6, 21
    fill_w = int((inner_x1 - inner_x0 + 1) * level / 100.0)
    if fill_w > 0:
        rect(inner_x0, 11, inner_x0 + fill_w - 1, 20, fill)
    if level < 25:
        rect(13, 12, 14, 16, (255, 255, 255))
        rect(13, 18, 14, 19, (255, 255, 255))

    hdc = gdi32.CreateCompatibleDC(None)
    bmi = BITMAPINFO()
    bmi.bmiHeader.biSize = ctypes.sizeof(BITMAPINFOHEADER)
    bmi.bmiHeader.biWidth = size
    bmi.bmiHeader.biHeight = -size
    bmi.bmiHeader.biPlanes = 1
    bmi.bmiHeader.biBitCount = 32
    bits = ctypes.c_void_p()
    hbm_color = gdi32.CreateDIBSection(hdc, ctypes.byref(bmi), 0, ctypes.byref(bits), None, 0)
    mask_bytes = bytes(size * ((size + 15) // 16) * 2)
    hbm_mask = gdi32.CreateBitmap(size, size, 1, 1, mask_bytes)
    if not hbm_color or not bits or not hbm_mask:
        if hbm_color:
            gdi32.DeleteObject(hbm_color)
        if hbm_mask:
            gdi32.DeleteObject(hbm_mask)
        gdi32.DeleteDC(hdc)
        return 0
    ctypes.memmove(bits, bytes(px), len(px))
    ii = ICONINFO()
    ii.fIcon = True
    ii.hbmMask = hbm_mask
    ii.hbmColor = hbm_color
    hicon = user32.CreateIconIndirect(ctypes.byref(ii))
    gdi32.DeleteObject(hbm_color)
    gdi32.DeleteObject(hbm_mask)
    gdi32.DeleteDC(hdc)
    return hicon or 0


# ------------------------------------------------------------------ 电量卡片弹窗
class PopupCard:
    """屏幕右下角的一张自绘小卡片：必定可见，不依赖系统通知设置。"""

    CLS = "EweadnGS02BatteryCard"

    def __init__(self, hinst, log):
        self.hinst = hinst
        self.log = log
        self.hwnd = None
        self.level = 0
        self.text = ""
        self._proc = WNDPROC(self._wndproc)
        self._registered = False
        self._font_title = 0
        self._font_big = 0
        self._brush_bg = 0

    def _ensure_class(self):
        if self._registered:
            return
        wc = WNDCLASSW()
        wc.lpfnWndProc = ctypes.cast(self._proc, ctypes.c_void_p).value
        wc.hInstance = self.hinst
        wc.lpszClassName = self.CLS
        if not user32.RegisterClassW(ctypes.byref(wc)):
            err = ctypes.get_last_error()
            if err != 1410:
                self.log("卡片窗口类注册失败 err=%d" % err)
        self._registered = True

    def _ensure_gdi(self):
        if not self._brush_bg:
            self._brush_bg = gdi32.CreateSolidBrush(rgb(38, 38, 42))
        if not self._font_title:
            self._font_title = gdi32.CreateFontW(-15, 0, 0, 0, FW_NORMAL, 0, 0, 0,
                                                 DEFAULT_CHARSET, 0, 0, CLEARTYPE_QUALITY, 0,
                                                 "Microsoft YaHei UI")
        if not self._font_big:
            self._font_big = gdi32.CreateFontW(-30, 0, 0, 0, FW_BOLD, 0, 0, 0,
                                               DEFAULT_CHARSET, 0, 0, CLEARTYPE_QUALITY, 0,
                                               "Microsoft YaHei UI")

    def _place(self):
        """放在工作区右下角（任务栏上方）。"""
        rect = wt.RECT()
        user32.SystemParametersInfoW(0x0030, 0, ctypes.byref(rect), 0)   # SPI_GETWORKAREA
        x = rect.right - POPUP_W - 16
        y = rect.bottom - POPUP_H - 16
        return x, y

    def show(self, title: str, level: int, failed: bool = False) -> None:
        try:
            self._ensure_class()
            self._ensure_gdi()
            self.text = title
            self.level = level
            self.failed = failed
            if not self.hwnd:
                x, y = self._place()
                self.hwnd = user32.CreateWindowExW(
                    WS_EX_TOPMOST | WS_EX_TOOLWINDOW | WS_EX_NOACTIVATE,
                    self.CLS, "", WS_POPUP, x, y, POPUP_W, POPUP_H,
                    None, None, self.hinst, None)
                if not self.hwnd:
                    self.log("卡片窗口创建失败 err=%d" % ctypes.get_last_error())
                    return
            else:
                x, y = self._place()
                user32.SetWindowPos(self.hwnd, wt.HWND(-1), x, y, POPUP_W, POPUP_H,
                                    0x0010 | 0x0040)   # SWP_NOACTIVATE | SWP_SHOWWINDOW
            user32.KillTimer(self.hwnd, WM_TIMER_POPUP)
            user32.SetTimer(self.hwnd, WM_TIMER_POPUP, POPUP_MS, None)
            user32.InvalidateRect(self.hwnd, None, True)
            user32.ShowWindow(self.hwnd, SW_SHOWNOACTIVATE)
        except Exception as e:
            self.log("显示卡片异常: %s" % e)

    def hide(self):
        if self.hwnd:
            user32.ShowWindow(self.hwnd, SW_HIDE)
            user32.KillTimer(self.hwnd, WM_TIMER_POPUP)

    def _wndproc(self, hwnd, msg, wparam, lparam):
        if msg == WM_PAINT:
            # EndPaint 必须无条件执行，否则会陷入无限重绘
            ps = PAINTSTRUCT()
            hdc = user32.BeginPaint(hwnd, ctypes.byref(ps))
            try:
                self._paint(hdc)
            except Exception as e:
                self.log("卡片绘制异常: %s" % e)
            finally:
                user32.EndPaint(hwnd, ctypes.byref(ps))
            return 0
        try:
            if msg == WM_TIMER and wparam == WM_TIMER_POPUP:
                self.hide()
                return 0
            if msg in (WM_LBUTTONDOWN, WM_RBUTTONDOWN):
                self.hide()
                return 0
            if msg == WM_DESTROY:
                return 0
        except Exception as e:
            self.log("卡片消息处理异常: %s" % e)
        return user32.DefWindowProcW(hwnd, msg, wparam, lparam)

    def _paint(self, hdc):
        rc = wt.RECT()
        user32.GetClientRect(self.hwnd, ctypes.byref(rc))
        user32.FillRect(hdc, ctypes.byref(rc), self._brush_bg)
        gdi32.SetBkMode(hdc, TRANSPARENT)

        # 标题
        gdi32.SelectObject(hdc, self._font_title)
        gdi32.SetTextColor(hdc, rgb(170, 170, 175))
        r1 = wt.RECT(16, 10, POPUP_W - 16, 34)
        user32.DrawTextW(hdc, self.text, -1, ctypes.byref(r1),
                         DT_LEFT | DT_SINGLELINE | DT_VCENTER | DT_NOPREFIX)

        # 大字
        gdi32.SelectObject(hdc, self._font_big)
        if getattr(self, "failed", False):
            gdi32.SetTextColor(hdc, rgb(235, 120, 120))
            big = "未检测到"
        else:
            gdi32.SetTextColor(hdc, rgb(255, 255, 255))
            big = "%d%%" % self.level
        r2 = wt.RECT(16, 32, 140, 70)
        user32.DrawTextW(hdc, big, -1, ctypes.byref(r2),
                         DT_LEFT | DT_SINGLELINE | DT_VCENTER | DT_NOPREFIX)

        # 右侧电池图形
        bx0, by0, bx1, by1 = 150, 40, 218, 64
        br = gdi32.CreateSolidBrush(rgb(90, 90, 95))
        outer = wt.RECT(bx0, by0, bx1, by1)
        user32.FillRect(hdc, ctypes.byref(outer), br)
        gdi32.DeleteObject(br)
        inner = wt.RECT(bx0 + 3, by0 + 3, bx1 - 3, by1 - 3)
        br = gdi32.CreateSolidBrush(rgb(38, 38, 42))
        user32.FillRect(hdc, ctypes.byref(inner), br)
        gdi32.DeleteObject(br)
        if not getattr(self, "failed", False) and self.level > 0:
            if self.level >= 60:
                col = rgb(60, 200, 90)
            elif self.level >= 25:
                col = rgb(240, 180, 40)
            else:
                col = rgb(230, 70, 70)
            br = gdi32.CreateSolidBrush(col)
            w = int((bx1 - 3 - (bx0 + 3) - 1) * min(self.level, 100) / 100.0)
            if w > 0:
                fill = wt.RECT(bx0 + 3, by0 + 3, bx0 + 3 + w, by1 - 3)
                user32.FillRect(hdc, ctypes.byref(fill), br)
            gdi32.DeleteObject(br)
        tip = gdi32.CreateSolidBrush(rgb(90, 90, 95))
        nub = wt.RECT(bx1, by0 + 8, bx1 + 5, by1 - 8)
        user32.FillRect(hdc, ctypes.byref(nub), tip)
        gdi32.DeleteObject(tip)


# ------------------------------------------------------------------ 托盘应用
class TrayApp:
    def __init__(self):
        self.hwnd = None
        self.hicon = 0
        self.last = None
        self.last_text = "正在读取…"
        self._wndproc_ref = WNDPROC(self._wndproc)
        self.hinst = kernel32.GetModuleHandleW(None)
        self.card = PopupCard(self.hinst, self._log)
        self.icon_added = False

    # ---- 读电量并刷新界面
    def refresh(self, show_card: bool = False) -> None:
        t0 = time.time()
        res = mouse_battery.read_battery(timeout=2.0)
        dt = time.time() - t0
        failed = res is None
        if res:
            self.last = res
            pct = res["battery"]
            title = "前行者 GS02 鼠标"
            if res.get("model"):
                title += "（%s）" % res["model"]
            self.last_text = "鼠标剩余电量：%d%%" % pct
            new_icon = make_battery_icon(pct)
        else:
            self.last = None
            pct = 0
            title = "前行者 GS02 鼠标"
            self.last_text = ("未检测到接收器（249A:5C2F）"
                              if mouse_battery.find_vendor_path() is None
                              else "鼠标无应答（可能已关机或休眠）")
            new_icon = make_battery_icon(0)
        if new_icon:
            old = self.hicon
            self.hicon = new_icon
            if old:
                user32.DestroyIcon(old)
        self._update_icon()
        if show_card:
            self.card.show(title, pct, failed=failed)
        self._log("刷新 用时%.2fs -> %s" % (dt, self.last_text))

    def _update_icon(self) -> None:
        nid = NOTIFYICONDATAW()
        nid.cbSize = ctypes.sizeof(NOTIFYICONDATAW)
        nid.hWnd = self.hwnd
        nid.uID = ICON_UID
        nid.uFlags = NIF_ICON | NIF_TIP | NIF_MESSAGE
        nid.uCallbackMessage = WM_TRAY
        nid.hIcon = self.hicon
        nid.szTip = self.last_text[:127]
        ok = shell32.Shell_NotifyIconW(NIM_MODIFY, ctypes.byref(nid))
        if not ok and self.icon_added:
            self._log("更新托盘图标失败 err=%d" % ctypes.get_last_error())

    # ---- 窗口过程
    def _wndproc(self, hwnd, msg, wparam, lparam):
        if msg == WM_TRAY:
            if lparam in (WM_LBUTTONUP, WM_LBUTTONDBLCLK):
                self.refresh(show_card=True)
            elif lparam == WM_RBUTTONUP:
                self._show_menu()
            return 0
        if msg == WM_TIMER and wparam == WM_TIMER_TRAY:
            self.refresh(show_card=False)
            return 0
        if msg == WM_COMMAND:
            cmd = wparam & 0xFFFF
            if cmd == IDM_REFRESH:
                self.refresh(show_card=True)
            elif cmd == IDM_EXIT:
                user32.DestroyWindow(hwnd)
            return 0
        if msg == WM_DESTROY:
            nid = NOTIFYICONDATAW()
            nid.cbSize = ctypes.sizeof(NOTIFYICONDATAW)
            nid.hWnd = hwnd
            nid.uID = ICON_UID
            shell32.Shell_NotifyIconW(NIM_DELETE, ctypes.byref(nid))
            user32.PostQuitMessage(0)
            return 0
        return user32.DefWindowProcW(hwnd, msg, wparam, lparam)

    def _show_menu(self) -> None:
        hmenu = user32.CreatePopupMenu()
        user32.AppendMenuW(hmenu, MF_STRING, IDM_REFRESH, "立即刷新电量")
        user32.AppendMenuW(hmenu, MF_STRING, IDM_EXIT, "退出")
        pt = wt.POINT()
        user32.GetCursorPos(ctypes.byref(pt))
        user32.SetForegroundWindow(self.hwnd)
        cmd = user32.TrackPopupMenu(hmenu, TPM_RIGHTBUTTON | TPM_RETURNCMD,
                                    pt.x, pt.y, 0, self.hwnd, None)
        user32.DestroyMenu(hmenu)
        if cmd:
            user32.PostMessageW(self.hwnd, WM_COMMAND, cmd, 0)

    # ---- 启动
    def run(self, selftest_seconds: float = 0.0, poke: bool = False) -> int:
        cls = "EweadnGS02BatteryTrayWnd"
        wc = WNDCLASSW()
        wc.lpfnWndProc = ctypes.cast(self._wndproc_ref, ctypes.c_void_p).value
        wc.hInstance = self.hinst
        wc.lpszClassName = cls
        if not user32.RegisterClassW(ctypes.byref(wc)):
            err = ctypes.get_last_error()
            if err != 1410:
                self._log("RegisterClassW 失败 err=%d" % err)
                return 2
        self.hwnd = user32.CreateWindowExW(0, cls, APP_NAME, 0, 0, 0, 0, 0,
                                          wt.HWND(HWND_MESSAGE), None, self.hinst, None)
        if not self.hwnd:
            self._log("CreateWindowExW 失败 err=%d" % ctypes.get_last_error())
            return 3

        self.refresh(show_card=False)
        nid = NOTIFYICONDATAW()
        nid.cbSize = ctypes.sizeof(NOTIFYICONDATAW)
        nid.hWnd = self.hwnd
        nid.uID = ICON_UID
        nid.uFlags = NIF_ICON | NIF_TIP | NIF_MESSAGE
        nid.uCallbackMessage = WM_TRAY
        nid.hIcon = self.hicon
        nid.szTip = self.last_text[:127]
        if not shell32.Shell_NotifyIconW(NIM_ADD, ctypes.byref(nid)):
            self._log("托盘图标添加失败 err=%d" % ctypes.get_last_error())
            return 4
        self.icon_added = True
        self._log("托盘图标已添加：%s" % self.last_text)

        user32.SetTimer(self.hwnd, WM_TIMER_TRAY, REFRESH_MS, None)

        if selftest_seconds > 0 or poke:
            import threading

            def _act():
                if poke:
                    time.sleep(1.5)
                    self._log("自检：模拟左键点击托盘图标")
                    user32.PostMessageW(self.hwnd, WM_TRAY, ICON_UID, WM_LBUTTONUP)
                time.sleep(selftest_seconds if selftest_seconds > 0 else 8.0)
                user32.PostMessageW(self.hwnd, WM_COMMAND, IDM_EXIT, 0)

            th = threading.Thread(target=_act, daemon=True)
            th.start()

        msg = wt.MSG()
        while user32.GetMessageW(ctypes.byref(msg), None, 0, 0) > 0:
            user32.TranslateMessage(ctypes.byref(msg))
            user32.DispatchMessageW(ctypes.byref(msg))
        if self.hicon:
            user32.DestroyIcon(self.hicon)
        self._log("已退出")
        return 0

    @staticmethod
    def _log(text: str) -> None:
        try:
            path = os.path.join(os.environ.get("TEMP", "."), "eweadn_battery.log")
            with open(path, "a", encoding="utf-8") as fh:
                fh.write("%s  %s\n" % (time.strftime("%Y-%m-%d %H:%M:%S"), text))
        except Exception:
            pass


def hide_console() -> None:
    try:
        hwnd = kernel32.GetConsoleWindow()
        if hwnd:
            user32.ShowWindow(hwnd, SW_HIDE)
    except Exception:
        pass


def main() -> int:
    args = sys.argv[1:]
    if "--read" in args:
        text = None
        r = mouse_battery.read_battery()
        if r:
            text = "电量 %d%%  型号 %s  来源 %s" % (r["battery"], r.get("model", "?"), r["source"])
        else:
            text = "读取失败：%s" % mouse_battery.describe()
        if sys.stdout is not None:
            try:
                if hasattr(sys.stdout, "reconfigure"):
                    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
                print(text)
            except Exception:
                pass
        return 0 if r else 1
    if "--selftest" in args:
        return TrayApp().run(selftest_seconds=6.0)
    if "--test-popup" in args:
        return TrayApp().run(poke=True)

    hide_console()
    kernel32.CreateMutexW(None, False, "Local\\EweadnGS02BatteryTray")
    if ctypes.get_last_error() == 183:          # ERROR_ALREADY_EXISTS
        TrayApp._log("已有实例在运行，本次退出")
        return 0
    return TrayApp().run()


if __name__ == "__main__":
    sys.exit(main())
