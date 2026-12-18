#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""验证：同一 HID 接口被多个句柄同时打开时，输入报告是"各拿一份"还是"被抢"。

这决定了能否在厂商 App 运行的同时旁路监听它的报文。
"""
from __future__ import annotations

import time

import hidwin as H


def build(b2: int, payload: bytes = b"", total_sum: int = 0xFF) -> bytes:
    buf = bytearray(33)
    buf[0] = 0x00
    buf[1] = 0x0A
    buf[2] = b2
    buf[3] = 0xFF
    buf[4] = 0xDD
    if payload:
        buf[5:5 + len(payload)] = payload[:27]
    buf[32] = (total_sum - (sum(buf[:32]) & 0xFF)) & 0xFF
    return bytes(buf)


def drain(dev, seconds: float) -> list[bytes]:
    out = []
    t_end = time.time() + seconds
    while time.time() < t_end:
        try:
            out.append(dev.read_input(dev.in_len, timeout_ms=250))
        except TimeoutError:
            pass
        except Exception as e:
            print("    读取异常: %s" % e)
            break
    return out


def main():
    paths = [x for x in H.enumerate_paths() if "mi_02" in x.lower()]
    if not paths:
        print("找不到接口")
        return
    path = paths[0]

    a = H.HidDevice(path)
    b = H.HidDevice(path, write=False)
    try:
        print("A(rw) + B(ro) 都已打开同一接口")
        print("=" * 96)

        f1 = build(0x02, bytes([0xA1, 0xA2, 0xA3]))
        print("[实验1] 从 A 发送独有帧 %s，先读 A 再读 B" % f1.hex(" "))
        a.send(f1)
        time.sleep(0.4)
        ra = drain(a, 1.2)
        rb = drain(b, 1.2)
        print("   A 收到 %d 帧: %s" % (len(ra), [x.hex(" ") for x in ra]))
        print("   B 收到 %d 帧: %s" % (len(rb), [x.hex(" ") for x in rb]))
        print("   => %s" % ("两边都拿到副本" if ra and rb else
                            "只有一边拿到（报告会被抢）" if (ra or rb) else "都没拿到"))

        f2 = build(0x02, bytes([0xB1, 0xB2, 0xB3]))
        print("[实验2] 从 A 发送独有帧 %s，先读 B 再读 A" % f2.hex(" "))
        a.send(f2)
        time.sleep(0.4)
        rb2 = drain(b, 1.2)
        ra2 = drain(a, 1.2)
        print("   B 收到 %d 帧: %s" % (len(rb2), [x.hex(" ") for x in rb2]))
        print("   A 收到 %d 帧: %s" % (len(ra2), [x.hex(" ") for x in ra2]))
        print("   => %s" % ("先读的一边拿走了" if rb2 and not ra2 else
                            "两边都拿到副本" if rb2 and ra2 else "情况复杂，见上"))
    finally:
        a.close()
        b.close()


if __name__ == "__main__":
    main()
