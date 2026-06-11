import { chromium } from "playwright";
import { existsSync, mkdirSync } from "fs";

const OUT = "C:/Users/user/Downloads/tttt/barahi-dham/screenshots";
if (!existsSync(OUT)) mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setViewportSize({ width: 1280, height: 900 });

await page.goto("http://localhost:3000", { waitUntil: "networkidle" });

// Scroll through the page slowly to trigger all IntersectionObserver animations
const pageHeight = await page.evaluate(() => document.body.scrollHeight);
for (let y = 0; y <= pageHeight; y += 300) {
  await page.evaluate((yPos) => window.scrollTo(0, yPos), y);
  await page.waitForTimeout(120);
}
// Scroll back to top
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(800);

// Capture each named section as a viewport screenshot
const sections = [
  { id: "home",       label: "01-hero" },
  { id: "about",      label: "02-about" },
  { id: "attractions",label: "03-attractions" },
  { id: "campaign",   label: "04-campaign" },
  { id: "donation",   label: "06-donation" },
  { id: "news",       label: "07-news" },
  { id: "volunteer",  label: "08-volunteer" },
  { id: "contact",    label: "09-contact" },
];

for (const { id, label } of sections) {
  await page.evaluate((sId) => {
    const el = document.getElementById(sId);
    if (el) el.scrollIntoView({ behavior: "instant" });
  }, id);
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${OUT}/${label}.png` });
  console.log(`✓ ${label}`);
}

// Full-page after animations are all visible
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(500);
await page.screenshot({ path: `${OUT}/full-page.png`, fullPage: true });
console.log("✓ full-page");

await browser.close();
console.log("Done →", OUT);
