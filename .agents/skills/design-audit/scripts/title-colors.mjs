// Usage: node .agents/skills/design-audit/scripts/title-colors.mjs <url> [width]
// Prints each colour run inside display titles and h1–h3. One Figma TEXT node
// can hold several fills; compare this list with get_design_context. A single
// colour for the whole title is a miss when Figma splits the line.
import { readFileSync } from "node:fs"
import { chromium } from "@playwright/test"

const [url, widthArg] = process.argv.slice(2)
if (!url) {
  console.error("usage: title-colors.mjs <url> [width]")
  process.exit(1)
}
const defaults = JSON.parse(
  readFileSync(new URL("../defaults.json", import.meta.url), "utf8"),
)
const TOKENS = defaults.titleColors ?? {}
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
const blocks = await page.evaluate(() => {
  const heads = [
    ...document.querySelectorAll(".page-display, h1, h2, h3"),
  ].filter((el) => !el.closest(".page-display") || el.matches(".page-display"))
  return heads.flatMap((el) => {
    const runs = []
    const walk = (node, fallback) => {
      if (node.nodeType === 3) {
        const text = node.textContent.replace(/\s+/g, " ").trim()
        if (text) runs.push({ text, color: fallback })
        return
      }
      if (node.nodeType !== 1) return
      const color = getComputedStyle(node).color
      const kids = [...node.childNodes]
      if (!kids.length) return
      for (const kid of kids) walk(kid, color)
    }
    walk(el, getComputedStyle(el).color)
    if (!runs.length) return []
    const box = el.getBoundingClientRect()
    return [
      {
        y: Math.round(box.top + window.scrollY),
        tag: el.tagName.toLowerCase(),
        runs,
      },
    ]
  })
})
await browser.close()
for (const block of blocks) {
  const summary = block.runs
    .map((run) => {
      const token = TOKENS[run.color] ?? "UNMAPPED"
      return `${token} "${run.text}"`
    })
    .join(" | ")
  console.log(
    `y=${String(block.y).padStart(5)} ${block.tag.padEnd(4)} ${summary}`,
  )
}
