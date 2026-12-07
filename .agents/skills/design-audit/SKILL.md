---
name: design-audit
description: >-
  Compares each section of a Figma page frame against the running Nuxt site
  and fixes layout until it matches. Use when the user asks for a design audit,
  design fidelity, pixel perfect, pixel perfecto, auditoría de diseño, or to
  match a page to Figma.
---

# Design fidelity audit

Compare one Figma page frame against the running AVMETI site, section by section, and fix layout. Read [inventory.md](inventory.md) before choosing a page and [lessons.md](lessons.md) before the first fix. Viewport, mobile width, canvas id, and title-colour tokens live in [defaults.json](defaults.json). The scripts read `viewport` from that file when no width argument is passed.

## Rules

- On the first session, `get_metadata` (no `nodeId`) and write `viewport` (the page frame's width), `canvasId`, and `canvasName` into `defaults.json`. Do not assume 1512. A frame a couple of pixels off that width stays on the frame width you recorded.
- Reference capture is that viewport wide, device pixel ratio 1. Desktop-only fixes use the Tailwind prefix whose breakpoint contains that width (`lg:` is 1024, `xl:` is 1280). After a fix, capture the touched page at `mobile` (390) and confirm the phone layout did not change.
- Site under test: `npm run dev` → `http://localhost:3000`. Confirm the response is this site before capturing. If 3000 is another project, start this repo on a free port (`npx nuxt dev --port <free>`) and pass that URL to capture.
- Figma file key is `FIGMA_FILE_KEY` in `.env`. Never print it, and never use a Figma asset URL as a production image.
- Read Figma through the `plugin-figma-figma` MCP tools. Call `create_session` before other file tools. Pass `skillNames: "figma-design-to-code"` to `get_design_context`. The REST key often returns 403; do not block on it.
- Export the website canvas, not the design-system page. Confirm the page name with `get_metadata` if `canvasId` is empty. Page frames are the direct children of that canvas. Skip frames with `hidden="true"`.
- Artifacts go in `design-audit/` at the repo root. That directory is gitignored. Do not commit screenshots.
- Layout fixes stay in `components/sections/Section*.vue`, `layouts/`, and tokens in `tailwind.config.js` or `assets/css/style.css`. Do not put hex in components when a token exists. Do not change CMS content for a layout fix. Publishing copy needs explicit approval.
- Text layers may be named semantically (`Eyebrow`, `Heading`, `Action label`). `geometry.mjs` will report them MISSING. That is expected. Check type with zoom, `measure.mjs`, and `get_design_context`.
- A heading can use two or more colours inside one Figma text node. `get_metadata` does not show fills. Read `get_design_context` for every heading. Map each run with `title-colors.mjs` to a class in `defaults.json` `titleColors`. A whole line of one colour is a class on the element. A colour change mid-line is a `<span>`. Do not flatten a split title to one colour. `SafeHtml` strips `class`, so the span belongs in the Vue template. Height and mismatch % do not catch this.
- Capture blocks are `nav`, each section inside the innermost `<main>`, and `footer`. CMS pages nest a second `<main>` (`pages/[[slug]].vue`). `/uber-uns` wraps sections in one `div`. See lessons.md.
- The home route renders `SectionHero` plus `components/home/*`, not `AnySection`. Other slugs still use `AnySection`. Fix the component that route actually paints.
- Before the first edit on a page, copy `design-audit/site/<page>.png` to `design-audit/before/<page>.png`. The later recapture overwrites the site PNG. The report needs before, Figma, and after.

## Loop

```
- [ ] Read the page row in inventory.md and the designer comments on its frame
- [ ] Confirm defaults.json viewport and canvas, then export the frame and capture the route
- [ ] Write maps/<page>.json
- [ ] compare → geometry → zoom where a number is unclear
- [ ] Title colour runs match Figma (title-colors.mjs vs get_design_context)
- [ ] Copy the first site capture to design-audit/before/<page>.png
- [ ] get_design_context on every eyebrow, card, panel, quote, icon, and CTA, then fix
- [ ] Chrome pass: pills, fills, border width, shadows, icons, form stretch (lessons.md)
- [ ] Recapture and repeat until the stop condition holds
- [ ] 390px capture, lint + typecheck
- [ ] Update inventory.md and append to DESIGN-AUDIT-LOG.md
```

1. **Comments.** `get_comments` with `nodeId` set to the page frame. Check `git log` before re-implementing one.
2. **Export.** `get_screenshot` with `maxDimension` equal to the frame height (that yields 1x). Confirm the response `width` and `height` match the frame, then save the PNG to `design-audit/figma/<page>.png`. `get_metadata` of the website canvas once per session, save as `design-audit/figma/metadata.xml` (the XML only; drop any trailing tool note).
3. **Capture.** `node .agents/skills/design-audit/scripts/capture.mjs <url> <page>`.
4. **Map.** Pair each section frame's `y` and `height` from the metadata with the site block indices printed by capture. Write `design-audit/maps/<page>.json`:

```json
[{ "name": "hero", "figma": [0, 800], "site": [0, 1] }]
```

`site` is `[firstBlock, lastBlock]` from `design-audit/site/<page>.json`. Include the nav block in the first section when the Figma nav sits inside that frame. A childless frame (image fill) still gets a row; its type specs come from `get_design_context`.

5. **Compare.** `python3 .agents/skills/design-audit/scripts/compare.py <page> [name]`.
6. **Geometry.** `node .agents/skills/design-audit/scripts/geometry.mjs <page> <frameId> <url> [section]`. Rows within 2px are hidden. A page of MISSING rows means renamed layers, not missing copy.
7. **Zoom** when the score and the picture disagree. `python3 .agents/skills/design-audit/scripts/zoom.py <page> <section> <x> <y> <w> <h> [scale]`. Coordinates are section-relative.
8. **Title colours.** `node .agents/skills/design-audit/scripts/title-colors.mjs <url>`. For each heading, compare the printed runs with the fills in `get_design_context`. Add an unmapped `rgb()` to `defaults.json` `titleColors` instead of hard-coding a hex.
9. **Specs.** `get_design_context` on the section node with `excludeScreenshot: true` and `skillNames: "figma-design-to-code"`. Convert to Vue and the existing tokens. Do not paste the generated React.
10. **Recapture** the page and re-run compare and title colours.

**Stop when** every section height is within ±2px of Figma, every heading colour run matches Figma, the chrome pass in lessons.md has been applied from `get_design_context` (pills, card fill, border width, shadow, icons, quote, CTA, form), and every remaining visual difference is explained (designer comment still open, dynamic content, a product override in lessons.md, or a known tool artefact). A height delta of 0 is not a finished page. The first home run stopped there and left the pills, borders, shadows, icons, quote, CTA, and form for a manual pass.

## Scripts

| Script        | Command                                                                                          |
| ------------- | ------------------------------------------------------------------------------------------------ |
| Capture       | `node .agents/skills/design-audit/scripts/capture.mjs <url> <page> [width]`                      |
| Compare       | `python3 .agents/skills/design-audit/scripts/compare.py <page> [section]`                        |
| Geometry      | `node .agents/skills/design-audit/scripts/geometry.mjs <page> <frameId> <url> [section] [--all]` |
| Zoom          | `python3 .agents/skills/design-audit/scripts/zoom.py <page> <section> x y w h [scale]`           |
| Measure DOM   | `node .agents/skills/design-audit/scripts/measure.mjs <url> "<selector>" [width]`                |
| Title colours | `node .agents/skills/design-audit/scripts/title-colors.mjs <url> [width]`                        |

Needs devDependency `@playwright/test` (Playwright browsers installed) and Python with Pillow. Run from the repo root. Set `viewport` in `defaults.json` before the first capture.

## After the fixes

- `npm run eslint` and `npm run typecheck`.
- Set the page's status in [inventory.md](inventory.md), including the date and what was left open.
- Append findings to `DESIGN-AUDIT-LOG.md`. Do not rewrite earlier rounds.
- Report in the user's language: a per-section table (height delta, mismatch %), the side-by-side images from `design-audit/compare/<page>/`, open designer comments, and decisions.
