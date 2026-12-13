# 走过来的人生 · The Life I Walked Through

于鑫的个人传记网站。第一人称、文学化叙事，七部 61 篇，时间跨度 1994—2026。

## 本地开发

```bash
npm install       # 首次
npm run dev       # 开发预览（http://localhost:5174）
npm run build     # 生成 sitemap + 生产构建到 dist/
npm run preview   # 预览生产构建（http://localhost:4174）
```

## 内容结构

- `docs/`：作者原始资料（回忆录、写作指南、润色稿），作为事实依据，不参与构建。
- `src/data/story-bible/bible.md`：创作圣经。事实时间线、人物表、地点表、文学性重构细节、文风规则、61 篇大纲。
- `src/data/stories/NN.js`：61 篇文章数据。字段：
  - `id/title/period/date/chapter/category/keywords/summary`
  - `cover{src,alt,description,prompt}`（`prompt` 为英文 AI 插画提示词）
  - `body[]`（正文段落）、`reflection`（成年回望）、可选 `note`（写作校注）
- `src/data/chapters.js`：七部结构与封面。
- `src/data/characters.js`：人物志（8 位主要人物 + 12 位路上的人）。
- `src/data/categories.js`：分类与配色。

## 插画

当前插画为原创纸刻风矢量静物（`scripts/generate-illustrations.mjs`），作为占位版本。Qoder 图像生成接口当前返回 403（账户额度/套餐限制），真实 AI 位图暂未生成。

完整的替换提示词（首页、七部封面、八位人物、61 篇故事）已整理在 [`docs/ai-image-prompts.md`](docs/ai-image-prompts.md)，风格参考 `joye-k2s1` 的暖水彩绘本插画。

```bash
node scripts/generate-illustrations.mjs   # 生成 SVG 占位源图（raw-images/generated）
npm run images                            # sharp 转 WebP（public/images）
```

替换为 AI 图时：把 `raw-images/generated/story-NN.png` 放好后直接运行 `npm run images`，管线优先读取 PNG，会自动覆盖同名 SVG 占位图，无需改代码。

## 校验与检查

```bash
npm run validate      # 校验 61 篇的字段、字数、分类、时间线
npm run screenshots   # 需先 npm run preview；桌面与移动端截图巡检
```

## 网站特性

- Vite + 原生 JS 哈希路由，纯静态，无后端。
- 阅读进度、收藏、字号偏好存于 localStorage，不收集个人信息。
- 篇章可搜索、按部/分类/阅读状态筛选。
- 阅读页支持字号切换、朗读（浏览器语音）、打印/导出 PDF。
- 深链与 SEO：动态 title/description、Open Graph、JSON-LD、sitemap。

## 声明

本书为文学化个人传记。姓名、亲属关系、地点、时间、金额与事件顺序来自作者回忆；天气、光线、气味、对话、动作与心理描写为依据回忆的文学性重构。书中的公司项目与同事称呼已作概括化处理，不包含任何内部机密。
