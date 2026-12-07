// Usage: node .agents/skills/design-audit/scripts/geometry.mjs <page> <frameId> <url> [section] [--all]
// Matches every Figma TEXT node of a page frame (absolute x/y from
// figma/metadata.xml, the get_metadata XML of the canvas) to the DOM element
// with the same text and prints the delta. dy is relative to the section
// start (maps/<page>.json + site/<page>.json from capture.mjs), so an offset
// in one section does not cascade into the next. Rows within 2px are hidden
// unless --all is passed.
import { chromium } from "@playwright/test"
import { readFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const args = process.argv.slice(2)
const showAll = args.includes("--all")
const [pageName, frameId, url, onlySection] = args.filter((a) => a !== "--all")
const auditDir =
  join(dirname(fileURLToPath(import.meta.url)), "../../../../design-audit") +
  "/"
const lines = readFileSync(`${auditDir}figma/metadata.xml`, "utf8").split("\n")
const sectionMap = JSON.parse(
  readFileSync(`${auditDir}maps/${pageName}.json`, "utf8"),
)
const siteBlocks = JSON.parse(
  readFileSync(`${auditDir}site/${pageName}.json`, "utf8"),
)
function sectionFor(figmaY) {
  const entry = sectionMap.find(
    (e) => figmaY >= e.figma[0] && figmaY < e.figma[0] + e.figma[1],
  )
  if (!entry) return { name: "?", shift: 0 }
  return {
    name: entry.name,
    shift: siteBlocks[entry.site[0]].y - entry.figma[0],
  }
}

const attr = (line, k) => {
  const m = line.match(new RegExp(`\\s${k}="([^"]*)"`))
  return m ? m[1] : null
}
const decode = (s) =>
  s
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) =>
      String.fromCodePoint(parseInt(n, 16)),
    )
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
const norm = (s) =>
  decode(s)
    .replace(/[\u2028\u00a0]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase()

// Build the frame subtree. x/y are relative to the parent frame — except that
// Figma GROUPs (exported as <frame> too) do not create a coordinate space:
// their children are positioned relative to the group's own parent.
const start = lines.findIndex((l) => l.includes(`id="${frameId}"`))
if (start < 0) throw new Error(`frame ${frameId} not found`)
const indent = (l) => l.length - l.trimStart().length
const baseIndent = indent(lines[start])
const defaults = JSON.parse(
  readFileSync(new URL("../defaults.json", import.meta.url), "utf8"),
)
if (!defaults.viewport) {
  throw new Error(
    "Set viewport in .agents/skills/design-audit/defaults.json to the Figma frame width",
  )
}
const viewport = Number(defaults.viewport)
const root = {
  indent: baseIndent,
  x: 0,
  y: 0,
  w: viewport,
  h: 1e6,
  children: [],
}
const stack = [root]
for (const line of lines.slice(start + 1)) {
  if (!line.trim().startsWith("<") || line.trim().startsWith("</")) continue
  const d = indent(line)
  if (d <= baseIndent) break
  while (stack.length > 1 && stack.at(-1).indent >= d) stack.pop()
  const node = {
    indent: d,
    tag: line.trim().match(/^<([a-z-]+)/)[1],
    id: attr(line, "id"),
    name: decode(attr(line, "name") ?? ""),
    x: Number(attr(line, "x")),
    y: Number(attr(line, "y")),
    w: Number(attr(line, "width")),
    h: Number(attr(line, "height")),
    hidden: attr(line, "hidden") === "true",
    children: [],
  }
  stack.at(-1).children.push(node)
  stack.push(node)
}

const fits = (n, ox, oy) =>
  n.children.every(
    (c) =>
      c.x >= ox - 1 &&
      c.y >= oy - 1 &&
      c.x + c.w <= ox + n.w + 1 &&
      c.y + c.h <= oy + n.h + 1,
  )
function isGroup(n) {
  if (n.tag !== "frame" || !n.children.length || (n.x === 0 && n.y === 0))
    return false
  const asFrame = fits(n, 0, 0)
  const asGroup = fits(n, n.x, n.y)
  if (asGroup && !asFrame) return true
  if (asGroup && asFrame)
    return /^(Group|Clip path group|Mask group)\b/.test(n.name)
  return false
}

const texts = []
function walk(n, ox, oy, hidden) {
  for (const c of n.children) {
    const ax = ox + c.x
    const ay = oy + c.y
    const h = hidden || c.hidden
    if (c.tag === "text" && !h) {
      texts.push({ id: c.id, text: norm(c.name), x: ax, y: ay, w: c.w, h: c.h })
    }
    if (isGroup(c)) walk(c, ox, oy, h)
    else walk(c, ax, ay, h)
  }
}
walk(root, 0, 0, false)

const browser = await chromium.launch()
const page = await browser.newPage({
  viewport: { width: viewport, height: 900 },
})
await page.goto(url, { waitUntil: "networkidle" })
await page.evaluate(() => document.fonts.ready)
const domTexts = await page.evaluate(() => {
  const out = []
  for (const el of document.body.querySelectorAll("*")) {
    if (
      el.closest(
        "nuxt-devtools, nuxt-devtools-frame, #nuxt-devtools-container, nuxt-loading-indicator, astro-dev-toolbar, script, style, .sr-only",
      )
    )
      continue
    const own = [...el.childNodes].some(
      (n) => n.nodeType === 3 && n.textContent.trim(),
    )
    if (!own) continue
    const range = document.createRange()
    range.selectNodeContents(el)
    const r = range.getBoundingClientRect()
    if (!r.width) continue
    const cs = getComputedStyle(el)
    // Block boxes: top of the first line box (matches Figma's text box top).
    // Inline boxes: the glyph range is the only reliable geometry.
    const box = el.getBoundingClientRect()
    const hasMedia = !!el.querySelector(
      ":scope > img, :scope > svg, :scope > picture",
    )
    if (hasMedia) {
      const textNodes = [...el.childNodes].filter(
        (n) => n.nodeType === 3 && n.textContent.trim(),
      )
      range.setStart(textNodes[0], 0)
      range.setEnd(textNodes.at(-1), textNodes.at(-1).textContent.length)
    }
    const tr = range.getBoundingClientRect()
    if (hasMedia) {
      // Glyph range → line box: remove the half-leading the range adds.
      const lh = parseFloat(cs.lineHeight) || tr.height
      const lines = Math.max(1, Math.round(tr.height / lh))
      const pad = (tr.height - lines * lh) / 2
      out.push({
        tag: el.tagName.toLowerCase(),
        text: el.textContent,
        x: tr.left,
        y: tr.top + pad + window.scrollY,
        w: tr.width,
        h: tr.height - 2 * pad,
        font: `${cs.fontWeight} ${cs.fontSize}/${cs.lineHeight} ${cs.color}`,
      })
      continue
    }
    const block = cs.display !== "inline"
    const top = block
      ? box.top + parseFloat(cs.paddingTop) + parseFloat(cs.borderTopWidth)
      : r.top
    const bottom = block
      ? box.bottom -
        parseFloat(cs.paddingBottom) -
        parseFloat(cs.borderBottomWidth)
      : r.bottom
    out.push({
      tag: el.tagName.toLowerCase(),
      text: el.textContent,
      x: r.left,
      y: top + window.scrollY,
      w: r.width,
      h: bottom - top,
      font: `${cs.fontWeight} ${cs.fontSize}/${cs.lineHeight} ${cs.color}`,
    })
  }
  return out
})
await browser.close()
for (const t of domTexts) t.key = norm(t.text)

const f1 = (n) => (Math.round(n * 10) / 10).toString()
let shown = 0
let lastSection = null
for (const t of texts.sort((a, b) => a.y - b.y || a.x - b.x)) {
  const section = sectionFor(t.y)
  if (onlySection && section.name !== onlySection) continue
  const probe = t.text.slice(0, 40)
  if (!probe) continue
  if (section.name !== lastSection) {
    console.log(
      `\n## ${section.name} (site section starts ${section.shift >= 0 ? "+" : ""}${section.shift}px vs figma)`,
    )
    lastSection = section.name
  }
  const candidates = domTexts.filter(
    (d) =>
      d.key.startsWith(probe) || (probe.length > 12 && d.key.includes(probe)),
  )
  if (!candidates.length) {
    console.log(
      `MISSING  ${t.id.padEnd(10)} y=${f1(t.y)} "${t.text.slice(0, 60)}"`,
    )
    shown++
    continue
  }
  const best = candidates.sort(
    (a, b) =>
      Math.abs(a.y - t.y - section.shift) - Math.abs(b.y - t.y - section.shift),
  )[0]
  // Figma boxes are often fixed-width while the DOM range hugs the glyphs, so
  // accept a match on the left edge, the centre or the right edge.
  const dx = best.x - t.x
  const dcx = best.x + best.w / 2 - (t.x + t.w / 2)
  const drx = best.x + best.w - (t.x + t.w)
  const hx = [dx, dcx, drx].reduce((a, b) =>
    Math.abs(b) < Math.abs(a) ? b : a,
  )
  const dy = best.y - t.y - section.shift
  const dh = best.h - t.h
  const off = Math.abs(hx) > 2 || Math.abs(dy) > 2
  if (!off && !showAll) continue
  shown++
  console.log(
    `${off ? "OFF " : "ok  "}     ${t.id.padEnd(10)} fig(${f1(t.x)},${f1(t.y)} ${f1(t.w)}x${f1(t.h)}) ` +
      `dx=${f1(dx)} dxBest=${f1(hx)} dy=${f1(dy)} dh=${f1(dh)} siteW=${f1(best.w)} [${best.tag} ${best.font}] "${t.text.slice(0, 50)}"`,
  )
}
console.log(`-- ${texts.length} figma texts, ${shown} shown`)
