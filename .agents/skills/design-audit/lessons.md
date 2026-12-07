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
