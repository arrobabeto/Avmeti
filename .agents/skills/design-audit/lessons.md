# Lessons

Generic measurement lessons from the source audit, then the facts of this Nuxt site. Read before changing a measurement or a component. Do not copy another project's frame width, content box, or colour tokens.

## Figma metadata

1. Export at 1x: `get_screenshot` with `maxDimension` = frame height, so 1 Figma px = 1 CSS px at the frame's viewport. Confirm the response width and height before comparing. A first call at full height can fail; retry once.
2. `get_metadata` coordinates are parent-relative, except inside GROUPs (also exported as `<frame>`). Their children are relative to the group's parent. Detect with a fit test plus a name prefix of `Group`, `Clip path group`, or `Mask group`. `geometry.mjs` already does this.
3. A frame with an image fill can come back childless. Use `get_design_context` for it.
4. TEXT layer names may be semantic (`Eyebrow`, `Heading`, `Action label`), not the characters. `geometry.mjs` then reports MISSING. Use zoom and `measure.mjs`.
5. Names can contain HTML entities (`&#39;`). `geometry.mjs` decodes numeric and hex entities.
6. Figma text boxes are often fixed-width and may be wider than their parent's padding. Compare left, centre, and right edges (the tool prints `dxBest`) and reproduce the text width, not the padding.
7. "Equal" columns often are not. Read the widths instead of assuming `grid-cols-2`.
8. A Figma fixed height is a fixed height, not `min-h` plus padding. Padding changes the total.
9. `gap` belongs on the element that parents the items. A gap on the card does nothing when the items live in a list inside it.

## This site

10. Nuxt. `npm run dev` serves `http://localhost:3000`. The layout is `nav`, then `main`, then `footer` (`layouts/default.vue`).
11. CMS pages (`pages/[[slug]].vue`) nest a second `<main>` inside the layout main. `capture.mjs` uses the innermost main and skips `.sr-only`. `pages/uber-uns.vue` puts its sections in one wrapper `div`; capture unwraps that single `div` or nested `main`.
12. Nav is `layouts/components/Navigation.vue` (`<nav>`), not a Figma frame of its own if the file puts the symbol inside the hero. Map nav + first section together when the metadata says so.
13. Footer is `layouts/components/Footer.vue` (`<footer>`), a sibling of `main`. Include it only when the page frame has a footer.
14. Colours are Tailwind tokens in `tailwind.config.js` (`text-brand-ink`, `text-brand-red`, `text-brand-blue`, `text-white`, …) and a few classes in `assets/css/style.css` (`.brand-gradient`, `.bg-soft`). `defaults.json` maps those computed `rgb()` values. An `UNMAPPED` run needs a token, not a raw hex in the component.
15. `components/common/SafeHtml.vue` runs `sanitize-html` with the default allowlist, which drops `class`. A split title colour belongs on the Vue template. Do not expect a class inside CMS HTML to survive.
16. Desktop spacing already uses `lg:` and `xl:` (nav gutters are `xl:px-[120px]`). Match the prefix to the breakpoint that actually contains the reference viewport. Do not assume `lg:` means 1512.
17. The REST token can be expired while MCP still works. Do not block the audit on a REST 403.

## Measurement

18. Report `dy` relative to the section start. One wrong section height otherwise flags every later section. The tool does this.
19. Use the element box for `y`, not the glyph range, when `line-height` is smaller than the content height.
20. Hide Nuxt devtools and the loading indicator in captures. `capture.mjs` does this, and it also disables animations. Cookie or consent UI that covers the page is not part of the frame; note it, do not treat it as a section.
21. An image's aspect ratio can define a grid row (`h-full` on an `<img>` in an auto row). Use `h-0 min-h-full` when the text panel should define the height.
22. Figma "auto" / "normal" line height is not Tailwind `leading-normal` (1.5). Body copy here is `text-base` / `leading-6` (16px / 24px) in `assets/css/style.css`. Measure before changing it.
23. Mismatch % counts pixels with a channel delta over 40. Text on a photo stays high from anti-aliasing even when the boxes match. Trust the crops over the percentage there.

## Tool artefacts to ignore

- A flex-centred badge: `dy` and `dh` disagree because Figma reports the glyph box and the site reports the flex box.
- A multi-paragraph Figma text node split into a heading plus paragraphs on the site shows up as MISSING.
- Semantic text-layer names show up as MISSING for the whole page. That is not missing copy.
- One Figma TEXT node can contain several fills. Metadata will not say so. Read `get_design_context` and `title-colors.mjs`.
- A short string whose layer name is the real copy can match the wrong DOM node. A large `dy` on a CTA is unverified until a zoom crop agrees.

## Product overrides

These were set by hand after the audit. Apply them. Do not "fix" them back to the raw frame.

1. Titles that say "KMU" in Figma stay "Unternehmen". The open comment on home frame `6:294` authorizes it. Do not restore "KMU".
2. The nav (`layouts/components/Navigation.vue`) is `relative`. Never `sticky` or `fixed`.
3. Desktop nav height is 80% of the Figma bar (131px → `xl:h-[105px]`). The logo scales the same way (91px → `xl:h-[73px]`). Below `xl` the bar stays `h-16`. Do not restore 131px.
4. Only the home hero fills the viewport under that bar: `xl:h-[calc(100dvh-105px)]`, content vertically centered (`items-center`, no `xl:pt-[120px]` that pins the block to the top and leaves a hole underneath). No other section is `100vh`.
5. Every section eyebrow that is a pill uses `.section-pill` in `assets/css/style.css` (24px, weight 700, `rgba(255,255,255,0.2)`, radius 27px, padding 16px 20px). Do not leave a `text-sm rounded-full bg-white/15` chip beside it.

## Chrome the first run missed

Height ±2px did not catch any of these. On every section, `get_design_context` the eyebrow, each card, each panel, the quote, and the CTA before writing classes.

1. Do not invent `border-white/15` and `bg-white/[0.06]`. The recurring card is fill `rgba(206,193,193,0.2)`, border `1px solid #fff` (use `border-white/80` only when the node says 0.8), radius 20px, shadow `0 4px 35.2px rgba(0,0,0,0.4)`.
2. A border that looks too heavy is usually that faint border on the wrong fill. Match the node's width. Some frames use `0.5px`. Do not thicken a 1px stroke to "fix" it.
3. Testimonial cards on the gradient have no border and fill `rgba(255,255,255,0.2)`. Stars and the industry icon are frame SVGs, not a `★★★★★` string.
4. Icons are the node's SVG, saved under `public/img/icons/` and drawn with `components/home/FigmaIcon.vue` (a plain `<img>`, so the vector stays sharp). `NuxtImg` rasterizes SVGs. Do not ship a Figma MCP asset URL. A step card's corner check is part of the frame.
5. A photo with a filled rounded rectangle is not a `backdrop-blur` glass panel. Read the inner frame's fill and border.
6. A form column uses `items-start` and `h-fit` so the white card is the height of its fields, not the height of the sibling column.
7. A quote frame includes its icon, its rule, and the node's own border and fill. A generic bordered box is not that frame.
8. After heights match, open the compare crops. If a border, shadow, pill, or icon still differs from `get_design_context`, fix it in that same run.
