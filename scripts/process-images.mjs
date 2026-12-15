import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const sourceDir = path.join(root, 'raw-images', 'generated');
const outputRoot = path.join(root, 'public', 'images');

const storyFiles = (await fs.readdir(path.join(root, 'src', 'data', 'stories'))).filter((file) => /^\d+\.js$/.test(file));
const storyIds = storyFiles.map((file) => file.replace(/\.js$/, '')).sort((a, b) => Number(a) - Number(b));
const portraits = ['me', 'father', 'mother', 'grandpa', 'grandma', 'great-grandma', 'wife', 'daughter', 'ouyang', 'lihengjun'];

const targets = [
  { source: 'hero-home', output: 'hero/hero.webp', width: 1792, height: 1024 },
  ...portraits.map((id) => ({
    source: `character-${id}`,
    output: `characters/${id}.webp`,
    width: 900,
    height: 1200
  })),
  ...Array.from({ length: 7 }, (_, index) => ({
    source: `chapter-${index + 1}`,
    output: `chapters/chapter-${index + 1}.webp`,
    width: 1536,
    height: 1024
  })),
  ...storyIds.map((id) => ({
    source: `story-${id}`,
    output: `stories/${id}.webp`,
    width: 1024,
    height: 768
  }))
];

const findSource = async (name) => {
  for (const extension of ['png', 'jpg', 'jpeg', 'webp', 'svg']) {
    const candidate = path.join(sourceDir, `${name}.${extension}`);
    try {
      await fs.access(candidate);
      return candidate;
    } catch {
      // try next extension
    }
  }
  return null;
};

await fs.mkdir(outputRoot, { recursive: true });

const missing = [];
const converted = [];

for (const target of targets) {
  const source = await findSource(target.source);
  if (!source) {
    missing.push(target.source);
    continue;
  }
  const output = path.join(outputRoot, target.output);
  await fs.mkdir(path.dirname(output), { recursive: true });
  await sharp(source)
    .resize(target.width, target.height, { fit: 'cover', position: 'attention' })
    .webp({ quality: 82, effort: 5 })
    .toFile(output);
  const stat = await fs.stat(output);
  converted.push({ output: target.output, kb: Math.round(stat.size / 1024) });
}

console.log(`已转换 ${converted.length} / ${targets.length} 张插画为 WebP。`);
for (const item of converted) {
  console.log(`  ${item.output.padEnd(36, ' ')} ${String(item.kb).padStart(5, ' ')} KB`);
}
if (missing.length) {
  console.log(`\n缺少原始图片 ${missing.length} 张：`);
  for (const item of missing) console.log(`  ${item}`);
  process.exitCode = 1;
}
