import { chromium } from 'playwright-core';
import { mkdir } from 'node:fs/promises';

const base = 'http://localhost:4174/the-life-i-walked-through/';
const outDir = 'docs/screenshots';
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch({
  executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  headless: true
});

const errors = [];
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
page.on('pageerror', (e) => errors.push(`PAGEERROR ${e.message}`));

const settle = async () => {
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(120);
};

// 1) 遍历 100 篇
const storyReport = [];
for (let id = 1; id <= 100; id += 1) {
  await page.goto(`${base}#/stories/${id}`, { waitUntil: 'networkidle' });
  await page.evaluate(() => {
    for (const img of document.images) img.loading = 'eager';
  });
  await page
    .waitForFunction(() => [...document.images].every((img) => img.complete), null, { timeout: 15000 })
    .catch(() => {});
  await page.waitForTimeout(80);
  const info = await page.evaluate(() => ({
    title: document.querySelector('.story-hero h1')?.textContent?.trim(),
    paragraphs: document.querySelectorAll('.story-body p').length,
    chars: [...document.querySelectorAll('.story-body p')].reduce((sum, p) => sum + p.textContent.length, 0),
    broken: [...document.images].filter((img) => !img.complete || img.naturalWidth === 0).length,
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    reflection: document.querySelector('.reflection p')?.textContent?.length || 0,
    hasDossier: Boolean(document.querySelector('.dossier'))
  }));
  storyReport.push({ id, ...info });
}
const badStories = storyReport.filter(
  (s) => !s.title || s.paragraphs < 20 || s.chars < 900 || s.broken > 0 || s.overflow > 0 || !s.reflection || !s.hasDossier
);

// 2) 正文与回望截图
await page.goto(`${base}#/stories/1`, { waitUntil: 'networkidle' });
await page.evaluate(() => window.scrollTo(0, 900));
await page.waitForTimeout(300);
await page.screenshot({ path: `${outDir}/story-01-body.png` });

// 3) 关于页真实与重构
await page.goto(`${base}#/about`, { waitUntil: 'networkidle' });
await page.locator('#literary').scrollIntoViewIfNeeded();
await page.waitForTimeout(300);
await page.screenshot({ path: `${outDir}/about-literary.png` });
await page.locator('#catalog').scrollIntoViewIfNeeded();
await page.waitForTimeout(300);
await page.screenshot({ path: `${outDir}/about-catalog.png` });

// 4) 人物档案
await page.goto(`${base}#/characters`, { waitUntil: 'networkidle' });
await page.locator('#father').scrollIntoViewIfNeeded();
await page.waitForTimeout(300);
await page.screenshot({ path: `${outDir}/characters-father.png` });

// 5) 搜索与筛选
await page.goto(`${base}#/stories`, { waitUntil: 'networkidle' });
await page.fill('[data-story-search]', '苏州');
await page.waitForTimeout(500);
const searchCount = await page.evaluate(() => document.querySelectorAll('.story-card').length);
await page.screenshot({ path: `${outDir}/stories-search.png` });

await page.goto(`${base}#/stories`, { waitUntil: 'networkidle' });
await page.click('[data-filter-category="family"]');
await page.waitForTimeout(400);
const familyCount = await page.evaluate(() => document.querySelectorAll('.story-card').length);

// 6) 收藏 + 字号
await page.goto(`${base}#/stories/1`, { waitUntil: 'networkidle' });
await page.click('[data-favorite]');
await page.waitForTimeout(300);
const favoriteBadge = await page.evaluate(() => document.querySelector('[data-favorite-count]')?.textContent?.trim());
const saved = await page.evaluate(() => window.localStorage.getItem('memoir:favorites'));
await page.click('[data-font-cycle]');
await page.waitForTimeout(200);
const scale = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--reading-scale').trim());

// 7) 部切换条
await page.goto(`${base}#/chapters/4`, { waitUntil: 'networkidle' });
const switcher = await page.evaluate(() => {
  const el = document.querySelector('.chapter-switcher');
  return el ? { scrollWidth: el.scrollWidth, clientWidth: el.clientWidth, wrap: getComputedStyle(el).flexWrap } : null;
});

// 8) 页脚
await page.goto(`${base}#/`, { waitUntil: 'networkidle' });
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await page.waitForTimeout(300);
await page.screenshot({ path: `${outDir}/footer.png` });

console.log(
  JSON.stringify(
    {
      badStories,
      storyCount: storyReport.length,
      searchCount,
      familyCount,
      favoriteBadge,
      saved,
      scale,
      switcher,
      errors
    },
    null,
    2
  )
);

await browser.close();
