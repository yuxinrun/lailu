import { readdir } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const dir = path.resolve('src/data/stories');
const files = (await readdir(dir))
  .filter((file) => /^\d{2,3}\.js$/.test(file))
  .sort();

const categories = new Set(['childhood', 'family', 'school', 'drift', 'code', 'career', 'home']);
const countHan = (text) => (text.match(/[\u4e00-\u9fa5]/g) || []).length;

const stories = [];
let hasError = false;
let hasWarning = false;

for (const file of files) {
  const mod = await import(pathToFileURL(path.join(dir, file)).href);
  stories.push({ file, ...mod.default });
}

stories.sort((a, b) => a.id - b.id);

const seen = new Set();
const titles = new Set();

for (const story of stories) {
  const errors = [];
  const warnings = [];
  const where = `${String(story.id).padStart(2, '0')}.js`;

  const fileId = Number(story.file.slice(0, -3));
  if (!/^\d{2,3}\.js$/.test(story.file) || !Number.isInteger(fileId) || story.id !== fileId) {
    errors.push('文件名与 id 不一致');
  }
  if (seen.has(story.id)) errors.push('id 重复');
  seen.add(story.id);
  if (titles.has(story.title)) errors.push('标题重复');
  titles.add(story.title);
  if (!story.title || !story.summary) errors.push('缺少标题或摘要');
  if (!story.period) errors.push('缺少 period');
  if (!story.date || Number.isNaN(new Date(story.date).getTime())) errors.push('日期无效');
  if (!Number.isInteger(story.chapter) || story.chapter < 1 || story.chapter > 7) errors.push('部编号无效');
  if (!categories.has(story.category)) errors.push('分类无效');
  if (!Array.isArray(story.keywords) || story.keywords.length < 3) errors.push('关键词少于 3 个');
  if (!story.cover || !story.cover.alt || !story.cover.description || !story.cover.prompt)
    errors.push('插画信息不完整（alt/description/prompt）');
  if (story.cover && story.cover.src && !/^images\/stories\/\d{2,3}\.webp$/.test(story.cover.src))
    errors.push('插画 src 格式应为 images/stories/NN.webp');
  if (!Array.isArray(story.body) || story.body.length < 8) errors.push('正文段落过少');
  if (!story.reflection) errors.push('缺少回望');

  const bodyCount = countHan((story.body || []).join(''));
  const reflectionCount = countHan(story.reflection || '');
  if (bodyCount < 900 || bodyCount > 2200) warnings.push(`正文 ${bodyCount} 字（目标 1000—1800）`);
  if (reflectionCount < 60 || reflectionCount > 220) warnings.push(`回望 ${reflectionCount} 字（目标 80—160）`);


  if (errors.length) hasError = true;
  if (warnings.length) hasWarning = true;

  const marks = [errors.length ? 'ERROR' : 'ok', warnings.length ? `warn: ${warnings.join('；')}` : '']
    .filter(Boolean)
    .join(' · ');

  console.log(
    `${where} ${String(story.title).padEnd(16, '　')} 正文 ${String(bodyCount).padStart(4)} 字 · 回望 ${String(
      reflectionCount
    ).padStart(3)} 字 · ${marks}`
  );
}

if (stories.length !== 108) {
  console.log(`\n共 ${stories.length} 篇（目标 108 篇）`);
  hasWarning = true;
}

const lastByChapter = new Map();
for (const story of stories) {
  const previous = lastByChapter.get(story.chapter);
  if (previous && new Date(story.date) < new Date(previous.date)) {
    console.log(`\n时间线警告：第 ${story.id} 篇日期早于同部上一篇第 ${previous.id} 篇`);
    hasWarning = true;
  }
  lastByChapter.set(story.chapter, story);
}

const missingCovers = stories.filter((story) => !story.cover?.src).map((story) => story.id);
if (missingCovers.length) console.log(`待补插图（现为占位渲染）：${missingCovers.join(', ')}`);

console.log(`\n共 ${stories.length} 篇，${errorsSummary(stories)}`);
process.exitCode = hasError ? 1 : 0;

function errorsSummary() {
  if (hasError) return '存在错误';
  if (hasWarning) return '存在警告';
  return '全部通过';
}
