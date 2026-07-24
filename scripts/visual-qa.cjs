/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("node:fs/promises");
const path = require("node:path");
const { chromium } = require("playwright");

const widths = process.argv.slice(2).map(Number).filter(Boolean);
const targets = widths.length ? widths : [1440, 1280];
const cycle = process.env.QA_CYCLE || "cycle-1";
const output = path.join(process.cwd(), "docs", "qa", cycle);

async function run() {
  await fs.mkdir(output, { recursive: true });
  const browser = await chromium.launch({ headless: true });

  try {
    for (const width of targets) {
      const context = await browser.newContext({
        viewport: { width, height: 900 },
        deviceScaleFactor: 1,
        reducedMotion: "reduce",
      });
      const page = await context.newPage();
      await page.goto("http://127.0.0.1:3000/it/", {
        waitUntil: "networkidle",
        timeout: 60000,
      });
      await page.evaluate(async () => {
        await document.fonts.ready;
        const step = Math.max(500, Math.round(innerHeight * 0.75));
        for (let top = 0; top < document.documentElement.scrollHeight; top += step) {
          scrollTo(0, top);
          await new Promise((resolve) => setTimeout(resolve, 90));
        }
        scrollTo(0, 0);
        await new Promise((resolve) => setTimeout(resolve, 500));
        document.querySelectorAll("[style]").forEach((item) => {
          if (getComputedStyle(item).opacity === "0") {
            item.style.opacity = "1";
            item.style.transform = "none";
          }
        });
      });
      await page.addStyleTag({
        content:
          "nextjs-portal{display:none!important}*{animation:none!important;transition:none!important}",
      });

      const metrics = await page.evaluate(() => {
        const overflow = [...document.querySelectorAll("body *")]
          .map((element) => {
            const bounds = element.getBoundingClientRect();
            return {
              tag: element.tagName,
              className:
                typeof element.className === "string" ? element.className : "",
              left: Math.round(bounds.left),
              right: Math.round(bounds.right),
            };
          })
          .filter(({ left, right }) => left < -2 || right > innerWidth + 2)
          .slice(0, 30);

        return {
          width: innerWidth,
          documentWidth: document.documentElement.scrollWidth,
          documentHeight: document.documentElement.scrollHeight,
          h1: document.querySelectorAll("h1").length,
          brokenImages: [...document.images]
            .filter((image) => !image.complete || !image.naturalWidth)
            .map((image) => image.currentSrc),
          overflow,
        };
      });

      await page.screenshot({
        path: path.join(output, `fiabella-${width}.png`),
        fullPage: true,
        animations: "disabled",
        timeout: 60000,
      });
      process.stdout.write(`${JSON.stringify(metrics)}\n`);
      await context.close();
    }
  } finally {
    await browser.close();
  }
}

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
