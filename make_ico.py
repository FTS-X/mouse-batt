#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""生成程序图标 app.ico（多尺寸）。"""
from PIL import Image, ImageDraw

SIZE = 256
img = Image.new("RGBA", (SIZE, SIZE), (0, 0, 0, 0))
d = ImageDraw.Draw(img)

# 电池外壳
d.rounded_rectangle([18, 74, 194, 190], radius=24, outline=(245, 245, 245, 255), width=14)
# 正极触头
d.rounded_rectangle([200, 112, 232, 152], radius=10, fill=(245, 245, 245, 255))
# 内部电量条
d.rounded_rectangle([44, 98, 146, 166], radius=10, fill=(70, 205, 100, 255))
# 右侧留白电量刻度
d.rounded_rectangle([152, 98, 168, 166], radius=6, fill=(90, 90, 90, 255))
# 小鼠标剪影（右下角点缀）
d.ellipse([150, 176, 214, 240], fill=(120, 200, 255, 255))

img.save("app.ico", sizes=[(16, 16), (24, 24), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)])
print("已生成 app.ico")
