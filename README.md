# Mouse Battery Taskbar Widget

A tiny Windows widget that shows your wireless mouse battery right on the
taskbar: mouse icon, percentage, and a thin divider. It is drawn with per-pixel
transparency, so there is no window, no panel and no background block —
wallpaper and acrylic show straight through.

![preview](docs/preview.png)

## Features

- Sits just left of the system tray and follows the taskbar on any DPI and any
  screen edge
- Percentage color: **green** while charging, **red** at ≤ 20 %, otherwise
  black or white depending on the taskbar brightness
- Fully transparent background (GDI+, premultiplied alpha)
- Left click refreshes immediately, right click opens the menu (refresh / exit)
- Single instance: queries the receiver every second and also listens to pushed
  status frames, so plugging the charger shows up within about a second
- Never reads Input reports, so mouse movement data is untouched

## Supported devices

1. **EWEADN GS02** (receiver `249A:5C2F`) — vendor HID protocol on the vendor
   collection (`UsagePage 0xFF01`): command `0x10` answers with the level in
   byte 14 and a **discharge flag** in byte 15 (`0` = charger present, `1` =
   running on battery); status frames are `00 C0 <discharge> <level>`.
2. **Any HID device** that declares Battery Strength (`UsagePage 0x06`,
   `Usage 0x20`) as a Feature report — read with `HidD_GetFeature`. This covers
   most Bluetooth mice and many 2.4 GHz receivers.

If neither source answers, the widget shows `--`.

## Usage

Download `MouseBattery.exe` from the latest release and run it — no Python
required.

From source (Windows 10/11, Python 3.9+):

```bat
python main.py            :: taskbar widget
python main.py --read     :: print the battery level once
```

## Build

```bat
pip install pyinstaller
python -m PyInstaller MouseBattery.spec
```

The result is a single `dist\MouseBattery.exe` (no console window, no
third-party runtime dependencies).

## Project layout

```
main.py                 entry point
app/main.py             single instance, background poller, logging
app/taskbar.py          widget window, GDI+ rendering, context menu
app/battery.py          battery source selection
app/protocol.py         EWEADN vendor protocol
app/winhid.py           SetupAPI + HID I/O, report descriptor parser
docs/preview.png        running sample
```

## Notes

- Log file: `%TEMP%\eweadn_battery.log`, rotated at 1 MB.
- The taskbar is located through `Shell_TrayWnd` / `TrayNotifyWnd`, so the
  widget follows the tray when the taskbar moves or changes size.

## License

MIT