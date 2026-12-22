// Captures the pictures of the three product demos for the home page: the client's phone and the owner's screen,
// in the three demo languages, with transparent corners. Output: tools/.shots/home/<id>-<side>-<lang>.png.
// Run after tools/build-demos.mjs, then tools/optimize-home.py turns them into public/home/*.webp.
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const { chromium } = createRequire(import.meta.url)("playwright");
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "tools", ".shots", "home");
mkdirSync(out, { recursive: true });

const CLEAR = "html, body { background: transparent !important; } .toast { display: none !important; }";
const browser = await chromium.launch();

async function open(id, lang, query = "") {
  const page = await browser.newPage({ viewport: { width: 1320, height: 900 }, deviceScaleFactor: 2 });
  page.setDefaultTimeout(8000);
  page.on("pageerror", (e) => console.log(id, lang, "PAGE ERROR", e.message));
  await page.goto(`file://${join(root, "demos", id, "index.html")}?lang=${lang}&skip=1${query}`);
  await page.addStyleTag({ content: CLEAR });
  await page.waitForTimeout(600);
  return page;
}
const snap = (page, sel, name) => page.locator(sel).first().screenshot({ path: join(out, name + ".png"), omitBackground: true });

const jobs = ["ru", "kk", "en"].flatMap((lang) => [
  async () => {
    const p = await open("restaurant", lang);
    await snap(p, ".phone", `restaurant-phone-${lang}`);
    await snap(p, ".desk", `restaurant-desk-${lang}`);
    await p.click("[data-a=tab][data-v=money]");
    await p.waitForTimeout(300);
    await snap(p, ".desk", `restaurant-money-${lang}`);
    await p.close();
  },
  async () => {
    const p = await open("garage", lang, "&kind=salon");
    await snap(p, ".desk", `garage-desk-${lang}`);
    await p.close();
  },
  async () => {
    const p = await open("botfactory", lang, "&brand=1");
    await p.click(".kb >> nth=0");
    await p.waitForTimeout(700);
    await snap(p, ".phone", `botfactory-phone-${lang}`);
    await p.close();
  },
]);
await Promise.all(jobs.map((j) => j()));
await browser.close();
