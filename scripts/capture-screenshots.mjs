import { chromium } from 'playwright-core';
import { mkdir } from 'node:fs/promises';

const base = 'http://localhost:4174/the-life-i-walked-through/';
const outDir = 'docs/screenshots';
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch({
  executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  headless: true
});

const consoleErrors = [];
const failedRequests = [];
const report = [];

const openPage = async (viewport, deviceScaleFactor = 1) => {
  const page = await browser.newPage({ viewport, deviceScaleFactor });
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('pageerror', (error) => consoleErrors.push(`PAGEERROR ${error.message}`));
  page.on('response', (response) => {
    if (response.status() >= 400) failedRequests.push(`${response.status()} ${response.url()}`);
  });
  return page;
};

const settle = async (page) => {
  await page.waitForLoadState('networkidle');
  await page.evaluate(async () => {
    for (const image of document.images) image.loading = 'eager';
    const step = Math.max(window.innerHeight - 120, 420);
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 70));
    }
    window.scrollTo(0, 0);
  });
  await page
    .waitForFunction(() => [...document.images].every((image) => image.complete && image.naturalWidth > 0), null, {
      timeout: 25000
    })
    .catch(() => {});
  await page.waitForTimeout(400);
};

const inspect = async (page, label) => {
  const data = await page.evaluate(() => ({
    title: document.title,
    overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    brokenImages: [...document.images]
      .filter((image) => !image.complete || image.naturalWidth === 0)
      .map((image) => image.getAttribute('src')),
    imageCount: document.images.length,
    bodyFont: getComputedStyle(document.querySelector('.story-body') || document.body).fontFamily,
    footer: Boolean(document.querySelector('.site-footer'))
  }));
  report.push({ label, ...data });
  return data;
};

const visit = async (page, hash) => {
  await page.goto(`${base}#${hash}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(250);
  await settle(page);
};

// ---------------------------------------------------------------- desktop
const desktop = await openPage({ width: 1440, height: 1000 }, 1);

await visit(desktop, '/');
await inspect(desktop, 'home');
await desktop.screenshot({ path: `${outDir}/home-desktop.png` });
await desktop.screenshot({ path: `${outDir}/home-full.png`, fullPage: true });

await visit(desktop, '/stories');
await inspect(desktop, 'stories');
await desktop.screenshot({ path: `${outDir}/stories-desktop.png` });

await visit(desktop, '/stories/1');
await inspect(desktop, 'story-1');
await desktop.screenshot({ path: `${outDir}/story-1-desktop.png` });

await visit(desktop, '/stories/25');
await inspect(desktop, 'story-25');
await desktop.screenshot({ path: `${outDir}/story-25-desktop.png` });

await visit(desktop, '/stories/100');
await inspect(desktop, 'story-100');
await desktop.screenshot({ path: `${outDir}/story-100-desktop.png` });

await visit(desktop, '/chapters/4');
await inspect(desktop, 'chapter-4');
await desktop.screenshot({ path: `${outDir}/chapter-4-desktop.png` });

await visit(desktop, '/characters');
await inspect(desktop, 'characters');
await desktop.screenshot({ path: `${outDir}/characters-desktop.png` });

await visit(desktop, '/about');
await inspect(desktop, 'about');
await desktop.screenshot({ path: `${outDir}/about-desktop.png` });

await visit(desktop, '/not-a-page');
await inspect(desktop, 'not-found');
await desktop.screenshot({ path: `${outDir}/not-found-desktop.png` });

await desktop.close();

// ---------------------------------------------------------------- mobile
const mobile = await openPage({ width: 390, height: 844 }, 2);

await visit(mobile, '/');
await inspect(mobile, 'home-mobile');
await mobile.screenshot({ path: `${outDir}/home-mobile.png` });

await mobile.click('[data-menu-toggle]');
await mobile.waitForTimeout(400);
await mobile.screenshot({ path: `${outDir}/menu-mobile.png` });
await mobile.click('[data-menu-toggle]');
await mobile.waitForTimeout(250);

await visit(mobile, '/stories/25');
await inspect(mobile, 'story-mobile');
await mobile.screenshot({ path: `${outDir}/story-mobile.png` });

await visit(mobile, '/stories');
await inspect(mobile, 'stories-mobile');
await mobile.screenshot({ path: `${outDir}/stories-mobile.png` });

await mobile.close();
await browser.close();

console.log(JSON.stringify(report, null, 2));
console.log('CONSOLE ERRORS', consoleErrors);
console.log('FAILED REQUESTS', [...new Set(failedRequests)]);
