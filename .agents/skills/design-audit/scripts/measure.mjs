// Usage: node .agents/skills/design-audit/scripts/measure.mjs <url> "<css selector>" [width]
// Prints page-absolute boxes plus key computed styles for every match, to
// compare against Figma node x/y/width/height and text styles.
import { readFileSync } from "node:fs"
import { chromium } from "@playwright/test"

const [url, selector, widthArg] = process.argv.slice(2)
const defaults = JSON.parse(
  readFileSync(new URL("../defaults.json", import.meta.url), "utf8"),
)
if (!widthArg && !defaults.viewport) {
  console.error(
    "Set viewport in .agents/skills/design-audit/defaults.json to the Figma frame width",
  )
  process.exit(1)
}
const width = Number(widthArg ?? defaults.viewport)
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width, height: 900 } })
await page.goto(url, { waitUntil: "networkidle" })
await page.addStyleTag({
  content:
    "nuxt-devtools,nuxt-devtools-frame,#nuxt-devtools-container,.nuxt-devtools-icon,nuxt-loading-indicator,astro-dev-toolbar{display:none!important}",
})
await page.evaluate(() => document.fonts.ready)
const rows = await page.$$eval(selector, (els) =>
  els.flatMap((el) => {
    const r = el.getBoundingClientRect()
    if (r.width < 1 || r.height < 1) return []
    const cs = getComputedStyle(el)
    return [
      {
        text: (el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 50),
        x: +r.left.toFixed(1),
        y: +(r.top + window.scrollY).toFixed(1),
        w: +r.width.toFixed(1),
        h: +r.height.toFixed(1),
        font: `${cs.fontFamily.split(",")[0]} ${cs.fontWeight} ${cs.fontSize}/${cs.lineHeight}`,
        ls: cs.letterSpacing,
        color: cs.color,
        bg: cs.backgroundColor,
        radius: cs.borderRadius,
      },
    ]
  }),
)
for (const r of rows) console.log(JSON.stringify(r))
await browser.close()
