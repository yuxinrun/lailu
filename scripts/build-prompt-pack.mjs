import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const dir = path.resolve('src/data/stories');
const files = (await fs.readdir(dir)).filter((f) => /^\d{2,3}\.js$/.test(f)).sort();

const newPrefix = (subject) =>
  `Warm watercolor and gouache illustration with fine pencil linework, ${subject} nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, gentle expressive faces, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood,`;

for (const file of files) {
  const full = path.join(dir, file);
  let text = await fs.readFile(full, 'utf8');
  text = text.replace(
    /Muted gouache and watercolor memoir illustration on textured paper, (Chinese [^,]+), soft desaturated palette of paper cream, brick red, ink blue and wheat, quiet nostalgic mood, gentle grain,/g,
    (_, subject) => newPrefix(subject)
  );
  text = text.replace(/figures often small or seen from behind/g, 'figures naturally placed');
  text = text.replace(/figures often small and mostly seen from behind/g, 'figures naturally placed');
  text = text.replace(/faces indistinct/g, 'faces gentle and softly detailed');
  await fs.writeFile(full, text, 'utf8');
}

const stories = [];
for (const file of files) {
  const mod = await import(pathToFileURL(path.join(dir, file)).href);
  stories.push(mod.default);
}

stories.sort((a, b) => a.id - b.id);

const styleBlock = `## 统一风格

\`\`\`
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style,
soft golden natural light, richly detailed lived-in environment, gentle expressive faces,
restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood,
no text, no letters, no watermark.
\`\`\`

参考风格：\`joye-k2s1\` 的暖水彩绘本插画（真实的 AI 生成位图）。不复制其人物与场景，只借鉴媒介、光线与质感。
输出统一为 4:3（故事卡）或对应比例；文件命名与存放位置见每节末尾。

## 人物外观锁定

- **于鑫**：三十出头，中国男性，短发，细框眼镜，清瘦，深色外套；童年圆脸平头；少年清瘦。
- **父亲于长宝**：五十多岁，短寸头，皮肤偏黑，深色旧夹克，裤腿常卷起，右小腿有烫伤疤（多数画面不露）。
- **母亲刘国琴**：五十多岁，低马尾夹杂灰发，深色外套，系围裙，手背有皲裂。
- **大奶奶杨兰云**：八十岁上下，灰白发髻，蓝布围裙，温和。
- **曹沛沛**：三十出头，及肩黑发，浅色开衫/连衣裙，笑眼。
- **佳宜**：六岁，黑色齐肩发，黄色星星发卡，鹅黄色背带裙/棉袄，圆脸。
- **欧阳希**：五十多岁，短发，眼镜，衬衫，常端一只玻璃茶杯。
- **李恒君**：六十岁上下，蓝色工装，手背粗糙，站在机床旁。
- **爷爷于士亮**：七十多岁，旧解放帽，深色旧棉袄，心软、爱逗孩子的小卖部老人。
- **奶奶**：五十多岁，灰白头发，蓝头巾，信耶稣、会纳鞋底、唱赞美诗。
`;

const hero = `## 首页大图 · hero

文件名：\`raw-images/generated/hero-home.png\` → \`public/images/hero/hero.webp\`（1792×1024）

\`\`\`
Warm watercolor and gouache illustration with fine pencil linework, nostalgic Chinese picture-book memoir style, soft golden natural light, richly detailed lived-in environment, restrained earthy palette of cream, brick red, ink blue and wheat, quiet cinematic mood, no text, no letters, no watermark. A wide 16:9 panorama at dawn: a dirt road begins in a small northern Jiangsu village in the 1990s (red-brick houses, a smoking brick kiln, a canal with reeds, poplars, power lines), winds through rice fields, and reaches a faint modern city skyline on the right horizon. A young man with a suitcase walks away down the road, small in the landscape; magpies cross the pale morning sky. Cinematic, quiet, restrained.
\`\`\`
`;

const chapters = `## 七部封面

尺寸 1536×1024。每张提示词前缀使用“统一风格”段落，随后追加下列场景描述。

### 第 1 部 · 小沈庄的孩子
\`\`\`
A young Chinese couple in their early twenties outside a half-built red-brick house in a northern Jiangsu village, 1998, hot summer; the father on a wooden ladder laying bricks, trousers rolled up, the mother in an apron passing two bricks up with both hands; a brick kiln smoking behind them, a four-year-old boy playing with loose bricks, a red enamel basin in the yard, golden afternoon light, warm watercolor, gentle faces, lived-in rural details, no text.
\`\`\`

### 第 2 部 · 教室与小吃部
\`\`\`
Dawn at a small township breakfast shop in northern Jiangsu, 2003: steam rising from a pan of tofu pudding and fried pancakes, the mother in an apron at the stove, the father carrying a tray of bowls, a schoolboy in a corner doing homework under a warm bare bulb, bicycles passing on the blue early-morning street, oil-stained walls, stacked bowls, warm watercolor, gentle faces, no text.
\`\`\`

### 第 3 部 · 眼镜后的青春
\`\`\`
An evening study classroom in a Chinese high school around 2011: rows of students bent over desks, stacks of exam papers, a thin teenage boy with thin-rimmed glasses looking up toward the dark blue window, white fluorescent lights, chalk dust in the air, quiet pressure, warm watercolor with cool light, gentle faces, no text.
\`\`\`

### 第 4 部 · 在迷路中寻找方向
\`\`\`
Night in a Kunshan industrial district around 2017: a young Chinese man in a work jacket pulling a suitcase under a streetlight, factory buildings and a pale moon behind, cold blue shadows and one warm lamp, a bus stop and power lines, quiet loneliness, warm watercolor, gentle faces, no text.
\`\`\`

### 第 5 部 · 北上的列车
\`\`\`
Winter night in Beijing, 2018: a six-story red-brick old residential building, one window glowing with the light of a computer screen, a bicycle and a breakfast cart below, bare trees and thin snow, a young man's silhouette at the window, warm interior against cold blue night, warm watercolor, quiet and restrained, no text.
\`\`\`

### 第 6 部 · 从外包工位到正式员工
\`\`\`
Autumn dusk at a Suzhou industrial park in 2022: a young Chinese man in a dark jacket holding a white employee badge, phone at his ear, osmanthus trees dropping tiny pale blossoms, streams of commuters walking home, warm streetlights coming on, glass office buildings behind, warm watercolor, gentle faces, quietly hopeful, no text.
\`\`\`

### 第 7 部 · 家门口的婚礼
\`\`\`
A winter village wedding in northern Jiangsu, 2019: a red canopy set up at the gate of a two-story house, round tables with steam rising, red couplets on the door, confetti and firecracker paper on the ground, the bride and groom in the crowd, parents busy serving guests, warm winter light, warm watercolor, gentle faces, no text.
\`\`\`
`;

const portraits = `## 十位人物肖像

尺寸 900×1200，半身，暖水彩，背景保留其标志性环境元素，面部温和具体但不追求照片写实。

### 于鑫
\`\`\`
A half-body portrait of a Chinese man in his early thirties, short black hair, thin-rimmed glasses, calm eyes, dark jacket, standing before a night desk with a glowing laptop and city lights beyond the window, warm watercolor and gouache with fine pencil linework, gentle expressive face, restrained earthy palette, quiet memoir mood, no text.
\`\`\`

### 父亲 于长宝
\`\`\`
A half-body portrait of a Chinese father in his fifties, short crew cut, weathered sun-darkened face, deep quiet eyes, dark old jacket, standing before a red-brick wall with a straw hat, trowel, enamel mug and work gloves on a wooden stool beside him, warm watercolor, gentle expressive face, restrained earthy palette, no text.
\`\`\`

### 母亲 刘国琴
\`\`\`
A half-body portrait of a Chinese mother in her fifties, low ponytail with strands of gray, kind tired eyes, dark sweater and apron, standing beside a bamboo steamer with rising steam, a tin money box and dumplings on a wooden board, warm watercolor, gentle expressive face, no text.
\`\`\`

### 大奶奶 杨兰云
\`\`\`
A half-body portrait of a Chinese grandmother in her eighties, gray hair in a bun, blue cotton apron, deeply lined gentle face, standing in a rural courtyard beside a large red enamel wash basin, a few wrapped candies in her apron pocket, date tree behind, warm watercolor, soft afternoon light, no text.
\`\`\`

### 曹沛沛
\`\`\`
A half-body portrait of a Chinese woman in her early thirties, shoulder-length black hair, light cardigan, smiling eyes, two cups of tea and a sprig of osmanthus on the table beside her, warm home interior, warm watercolor, gentle expressive face, quiet happiness, no text.
\`\`\`

### 佳宜
\`\`\`
A half-body portrait of a six-year-old Chinese girl, shoulder-length black hair with a small yellow star hairpin, round face, bright eyes, yellow pinafore over a white shirt, holding a picture book, soft morning light, warm watercolor, gentle expressive face, no text.
\`\`\`

### 欧阳希
\`\`\`
A half-body portrait of a Chinese man in his fifties, short hair, glasses, calm slow-speaking expression, light shirt, holding a glass tea cup with green tea, a pencil and notebook on the desk, office window with soft daylight behind, warm watercolor, gentle expressive face, no text.
\`\`\`

### 李恒君
\`\`\`
A half-body portrait of a Chinese machinist in his sixties, short graying hair, weathered hands, blue work uniform, standing beside a CNC machine, calipers and worn work gloves on the bench, cool workshop light with one warm lamp, warm watercolor, gentle expressive face, no text.
\`\`\`

### 爷爷 于士亮
\`\`\`
A half-body portrait of a Chinese grandfather in his seventies, wearing an old liberation cap and a dark padded jacket, kind mischievous eyes, standing behind the glass counter of a tiny village shop, a jar of wrapped fruit candies and an abacus beside him, warm afternoon light, warm watercolor, gentle expressive face, no text.
\`\`\`

### 奶奶
\`\`\`
A half-body portrait of a Chinese grandmother in her late fifties, gray-streaked hair under a blue headscarf, gentle tired eyes, sitting by a kang bed with a shoe sole and needle in her hands, a small hymn book beside her, soft window light, warm watercolor, gentle expressive face, no text.
\`\`\`
`;

let body = `# 《来路》AI 插画提示词包

> 说明：当前站点使用的是原创纸刻风矢量静物插画（占位版本）。Qoder 图像生成接口返回 403（账户额度/套餐限制），暂时无法生成真实 AI 位图。本文件保存了全部替换用提示词，额度恢复后按此清单生成，即可逐张替换。

## 替换方法

1. 生成图片，保存为 \`raw-images/generated/<name>.png\`（例如 \`story-01.png\`、\`chapter-1.png\`、\`hero-home.png\`、\`character-father.png\`）。
2. 运行 \`npm run images\`，自动转为 WebP 并写入 \`public/images/\`。
3. 运行 \`npm run build\` 并预览检查。

图片管线优先使用 PNG，因此新增 PNG 会覆盖同名 SVG 占位图，不需要改代码。

${styleBlock}

${hero}

${chapters}

${portraits}

## ${stories.length} 篇故事插画

`;

for (const story of stories) {
  const name = String(story.id).padStart(2, '0');
  body += `### ${name}｜${story.title}（${story.period}）\n\n`;
  body += `- 文件：\`story-${name}.png\` → \`public/images/stories/${name}.webp\`\n`;
  body += `- 画面：${story.cover.description}\n`;
  body += `- ALT：${story.cover.alt}\n\n`;
  body += '```\n' + story.cover.prompt + '\n```\n\n';
}

await fs.writeFile('docs/ai-image-prompts.md', body, 'utf8');
console.log('prompt pack written:', stories.length, 'stories');
