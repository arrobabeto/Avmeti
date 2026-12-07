#!/usr/bin/env python3
"""Zoomed side-by-side of one region, section-relative.

Usage: python3 .agents/skills/design-audit/scripts/zoom.py <page> <section> <x> <y> <w> <h> [scale]
Writes design-audit/compare/<page>/zoom-<section>.png (Figma left, site right),
with a 10px grid so offsets can be read off directly.
"""
import json
import sys
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[4] / "design-audit"

page, section = sys.argv[1], sys.argv[2]
x, y, w, h = (int(v) for v in sys.argv[3:7])
scale = int(sys.argv[7]) if len(sys.argv) > 7 else 2
entry = next(
    e for e in json.loads((ROOT / "maps" / f"{page}.json").read_text())
    if e["name"] == section
)
blocks = json.loads((ROOT / "site" / f"{page}.json").read_text())
fy = entry["figma"][0]
sy = blocks[entry["site"][0]]["y"]

panels = []
for img_path, top in ((ROOT / "figma" / f"{page}.png", fy), (ROOT / "site" / f"{page}.png", sy)):
    img = Image.open(img_path).convert("RGB").crop((x, top + y, x + w, top + y + h))
    img = img.resize((w * scale, h * scale), Image.NEAREST)
    d = ImageDraw.Draw(img)
    for gx in range(0, w, 10):
        d.line([(gx * scale, 0), (gx * scale, 4)], fill=(255, 0, 255))
    for gy in range(0, h, 10):
        d.line([(0, gy * scale), (4, gy * scale)], fill=(255, 0, 255))
    panels.append(img)

out = Image.new("RGB", (panels[0].width * 2 + 16, panels[0].height), (255, 0, 255))
out.paste(panels[0], (0, 0))
out.paste(panels[1], (panels[0].width + 16, 0))
dest = ROOT / "compare" / page / f"zoom-{section}.png"
out.save(dest)
print(dest)
