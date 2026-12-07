#!/usr/bin/env python3
"""Per-section Figma vs site comparison.

Usage: python3 .agents/skills/design-audit/scripts/compare.py <page> [section-filter]

Reads design-audit/maps/<page>.json:
  [{"name": "hero", "figma": [y, h], "site": [firstBlock, lastBlock]}, ...]
and design-audit/{figma,site}/<page>.png + site/<page>.json (from capture.mjs).

Writes design-audit/compare/<page>/<nn>-<name>-{figma,site,side,diff}.png and
prints a mismatch score per section (share of pixels whose max channel delta
exceeds THRESH, measured on the overlapping height, top-aligned).
"""
import json
import sys
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw

ROOT = Path(__file__).resolve().parents[4] / "design-audit"
THRESH = 40
SHIFT = 4


def crop(img, y, h):
    return img.crop((0, y, img.width, min(img.height, y + h)))


def main():
    page = sys.argv[1]
    only = sys.argv[2] if len(sys.argv) > 2 else None
    mapping = json.loads((ROOT / "maps" / f"{page}.json").read_text())
    blocks = json.loads((ROOT / "site" / f"{page}.json").read_text())
    figma = Image.open(ROOT / "figma" / f"{page}.png").convert("RGB")
    site = Image.open(ROOT / "site" / f"{page}.png").convert("RGB")
    out = ROOT / "compare" / page
    out.mkdir(parents=True, exist_ok=True)

    for n, entry in enumerate(mapping):
        name = entry["name"]
        if only and only not in name:
            continue
        fy, fh = entry["figma"]
        first, last = entry["site"]
        sy = blocks[first]["y"]
        sh = blocks[last]["y"] + blocks[last]["height"] - sy
        f = crop(figma, fy, fh)
        s = crop(site, sy, sh)
        h = min(f.height, s.height)
        w = min(f.width, s.width)
        fc = f.crop((0, 0, w, h))

        def mismatch(dx, dy):
            sc = s.crop((dx, dy, dx + w, dy + h))
            m = ImageChops.difference(fc, sc).convert("L").point(
                lambda v: 255 if v > THRESH else 0
            )
            return m.histogram()[255] / (w * h) * 100, m

        score, mask = mismatch(0, 0)
        # Best whole-section shift within ±SHIFT px: separates "section is
        # offset by 1–2px" from "content differs".
        best = (score, 0, 0)
        small_f = fc.resize((w // 4, h // 4))
        for dy in range(-SHIFT, SHIFT + 1):
            for dx in range(-SHIFT, SHIFT + 1):
                if (dx, dy) == (0, 0):
                    continue
                sc = s.crop((dx, dy, dx + w, dy + h)).resize((w // 4, h // 4))
                m = ImageChops.difference(small_f, sc).convert("L")
                approx = m.point(lambda v: 255 if v > THRESH else 0).histogram()[255]
                approx = approx / ((w // 4) * (h // 4)) * 100
                if approx < best[0]:
                    best = (approx, dx, dy)
        aligned, _ = mismatch(best[1], best[2]) if best[1:] != (0, 0) else (score, mask)
        if aligned >= score:
            aligned, best = score, (score, 0, 0)

        base = s.crop((0, 0, w, h)).convert("L").convert("RGB")
        base = Image.blend(base, Image.new("RGB", base.size, "white"), 0.6)
        red = Image.new("RGB", base.size, (230, 0, 0))
        diff = Image.composite(red, base, mask)

        tall = max(f.height, s.height)
        side = Image.new("RGB", (f.width + s.width + 20, tall + 40), "white")
        side.paste(f, (0, 40))
        side.paste(s, (f.width + 20, 40))
        d = ImageDraw.Draw(side)
        d.text((10, 10), f"FIGMA y={fy} h={fh}", fill="black")
        d.text((f.width + 30, 10), f"SITE y={sy} h={sh}", fill="black")
        side = side.resize((side.width // 2, side.height // 2), Image.LANCZOS)

        stem = f"{n:02d}-{name}"
        f.save(out / f"{stem}-figma.png")
        s.save(out / f"{stem}-site.png")
        side.save(out / f"{stem}-side.png")
        diff.save(out / f"{stem}-diff.png")
        print(
            f"{stem:32s} figma h={fh:5d} site h={sh:5d} dh={sh - fh:+5d} "
            f"mismatch={score:5.1f}%  aligned={aligned:5.1f}% @({best[1]:+d},{best[2]:+d})"
        )


if __name__ == "__main__":
    main()
