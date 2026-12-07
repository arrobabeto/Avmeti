// Usage: node .agents/skills/design-audit/scripts/capture.mjs <url> <outName> [width]
// Full-page screenshot at 1x + JSON with the bounding box of nav, each section
// inside the innermost <main> (unwrapping one div/main), and footer.
import { chromium } from "@playwright/test"
import { readFileSync, writeFileSync, mkdirSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const outDir =
  join(
    dirname(fileURLToPath(import.meta.url)),
    "../../../../design-audit/site",
  ) + "/"

const [url, name, widthArg] = process.argv.slice(2)
if (!url || !name) {
  console.error("usage: capture.mjs <url> <outName> [width]")
  process.exit(1)
}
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
mkdirSync(outDir, { recursive: true })

const browser = await chromium.launch()
const page = await browser.newPage({
  viewport: { width, height: 900 },
  deviceScaleFactor: 1,
})
await page.goto(url, { waitUntil: "networkidle" })
await page.addStyleTag({
  content:
    "*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important} html{scroll-behavior:auto!important} nuxt-devtools,nuxt-devtools-frame,#nuxt-devtools-container,.nuxt-devtools-icon,nuxt-loading-indicator,astro-dev-toolbar{display:none!important}",
})
// Scroll to trigger lazy images, then back to top.
await page.evaluate(async () => {
  for (let y = 0; y < document.body.scrollHeight; y += 600) {
    window.scrollTo(0, y)
    await new Promise((r) => setTimeout(r, 60))
  }
  window.scrollTo(0, 0)
})
await page.waitForLoadState("networkidle")
await page.evaluate(() => document.fonts.ready)
await page.evaluate(() =>
  Promise.all(
    [...document.images]
      .filter((img) => !img.complete)
      .map((img) => new Promise((r) => (img.onload = img.onerror = r))),
  ),
)

const blocks = await page.evaluate(() => {
  const skip = ".sr-only, script, style"
  const mains = [...document.querySelectorAll("main")]
  const main = mains.at(-1)
  let sections = main
    ? [...main.children].filter((el) => !el.matches(skip))
    : []
  // Layout <main> often wraps the page in one <div> or a nested <main>.
  if (sections.length === 1 && sections[0].matches("div, main")) {
    const inner = [...sections[0].children].filter((el) => !el.matches(skip))
    if (inner.length) sections = inner
  }
  const nodes = [
    document.querySelector("nav"),
    ...sections,
    document.querySelector("footer"),
  ].filter(Boolean)
  return nodes.map((el, i) => {
    const r = el.getBoundingClientRect()
    return {
      index: i,
      tag: el.tagName.toLowerCase(),
      id: el.id || null,
      cls: (el.getAttribute("class") || "").slice(0, 120),
      heading: (el.querySelector("h1,h2,h3")?.textContent || "")
        .trim()
        .slice(0, 80),
      y: Math.round(r.top + window.scrollY),
      height: Math.round(r.height),
    }
  })
})

await page.screenshot({ path: `${outDir}${name}.png`, fullPage: true })
writeFileSync(`${outDir}${name}.json`, JSON.stringify(blocks, null, 2))
await browser.close()
console.log(`${name}: ${blocks.length} blocks`)
for (const b of blocks)
  console.log(
    `${String(b.index).padStart(2)} ${b.tag.padEnd(8)} y=${b.y} h=${b.height} ${b.heading}`,
  )
