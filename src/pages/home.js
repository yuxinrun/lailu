import { chapters } from '../data/chapters.js';
import { friends } from '../data/characters.js';
import { categories } from '../data/categories.js';
import { siteBrand, site } from '../data/site.js';
import { stories, getStoryOfDay, storyMap } from '../data/stories/index.js';
import { miniStoryCard, storyCard } from '../components/story-card.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';
import { readCount } from '../utils/storage.js';

const hero = () => `
  <section class="hero">
    <div class="hero__text">
      <p class="eyebrow"><span class="eyebrow__line"></span>${site.author} 著 · ${site.partsLabel} ${site.storyCount} 篇 · ${site.span}</p>
      <div class="hero__brand">
        <h1 class="hero__title">${siteBrand.name}</h1>
        <p class="hero__brand-en">${siteBrand.englishName}</p>
        <p class="hero__subtitle hero__subtitle--brand">${siteBrand.subtitle}</p>
        <p class="hero__brand-en hero__brand-en--sub">${siteBrand.englishSubtitle}</p>
        <p class="hero__slogan">${siteBrand.slogan}</p>
      </div>
      <div class="hero__actions">
        <a class="button button--primary" href="#/stories/1">${icon('book')} 从第 1 篇读起</a>
        <button class="button button--ghost" type="button" data-random-story>${icon('shuffle')} 随手翻一篇</button>
      </div>
      <div class="hero__stats" aria-label="全书数据">
        <div><strong>${site.storyCount}</strong><span>篇回忆</span></div>
        <div><strong>${site.chapterCount}</strong><span>个人生阶段</span></div>
        <div><strong>32</strong><span>年，1994—2026</span></div>
      </div>
      <div class="hero__progress">
        <div class="hero__progress-head">
          <span>我的阅读足迹</span>
          <span><strong data-read-count>${readCount()}</strong> / ${stories.length}</span>
        </div>
        <div class="progress-track"><span class="progress-bar" data-read-bar style="width:${(readCount() / stories.length) * 100}%"></span></div>
      </div>
    </div>

    <div class="hero__visual">
      <div class="hero__image-wrap">
        <img src="${asset('images/hero/hero.webp')}" alt="苏北平原上的村庄土路，清晨薄雾中一条路通向远处的城市天际线" width="1792" height="1024" fetchpriority="high" />
        <span class="hero__sticker hero__sticker--top">${icon('sun')} 小沈庄的夏天</span>
        <span class="hero__sticker hero__sticker--bottom">${icon('bird')} 路还没有走完</span>
      </div>
      <div class="hero__quote">
        <span class="hero__quote-mark" aria-hidden="true">“</span>
        <p>“人生往往不是在某个宏大的时刻突然改变，而是在一次次普通的犹豫、离开和重新开始里，慢慢转了方向。”</p>
        <span>—— 于鑫</span>
      </div>
    </div>
  </section>
`;

const authorIntro = () => {
  const author = friends[0];
  return `
    <section class="section intro" id="author">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>写这些字的人</p>
        <h2>一个不怎么聪明，但肯磨的人</h2>
        <p>他怕迟到，怕被落下，怕选错行。很多年里他都不知道下一步该怎么走，只是一直在走。</p>
      </div>
      <div class="intro__grid">
        <figure class="intro__portrait">
          <img src="${asset(author.image)}" alt="${escapeHTML(author.alt)}" width="900" height="1200" loading="lazy" />
          <figcaption>于鑫 · 1994 年生于江苏涟水</figcaption>
        </figure>
        <div class="intro__copy">
          <span class="tag" style="--tag-color:${author.color};--tag-soft:${author.soft}">${author.badge}</span>
          <h3>${escapeHTML(author.tagline)}</h3>
          <p>${escapeHTML(author.description)}</p>
          <blockquote class="intro__quote">
            ${icon('quote')}
            <p>“${escapeHTML(author.quote)}”</p>
          </blockquote>
          <ul class="trait-list" aria-label="于鑫的性格关键词">
            ${author.traits.map((trait) => `<li>${trait}</li>`).join('')}
          </ul>
          <div class="intro__facts">
            <div><span>擅长</span><p>${escapeHTML(author.strengths)}</p></div>
            <div><span>还在练习</span><p>${escapeHTML(author.weakness)}</p></div>
          </div>
          <a class="text-link" href="#/characters">认识书里的人 ${icon('arrowRight')}</a>
        </div>
      </div>
    </section>
  `;
};

const characterCards = () => `
  <section class="section characters-preview">
    <div class="section-heading section-heading--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__line"></span>书里的人</p>
        <h2>他们把我托到了今天</h2>
        <p>父亲的疤、母亲的围裙、大奶奶的糖、妻子的那句“你踏实”。</p>
      </div>
      <a class="text-link" href="#/characters">读完整的人物志 ${icon('arrowRight')}</a>
    </div>
    <div class="character-grid">
      ${friends
        .slice(1, 5)
        .map(
          (friend) => `
        <a class="character-card" href="#/characters#${friend.id}" style="--character-color:${friend.color};--character-soft:${friend.soft}">
          <div class="character-card__image">
            <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" loading="lazy" />
            <span class="character-card__badge">${friend.badge}</span>
          </div>
          <div class="character-card__body">
            <h3>${friend.name}<small>${friend.age}</small></h3>
            <p>${escapeHTML(friend.tagline)}</p>
            <span class="character-card__more">${icon('arrowRight')}</span>
          </div>
        </a>
      `
        )
        .join('')}
    </div>
  </section>
`;

const storyEntrance = () => `
  <section class="section story-entrance" id="stories">
    <div class="section-heading section-heading--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__line"></span>${site.storyCount} 篇回忆</p>
        <h2>一条路，全部铺开</h2>
        <p>从 1994 年七月的那个夜晚，到 2026 年的冬天。每一个小格子，都是一段日子。</p>
      </div>
      <a class="text-link" href="#/stories">进入全部篇章 ${icon('arrowRight')}</a>
    </div>
    <div class="story-wall" aria-label="${site.storyCount} 篇回忆快速导航">
      ${stories.map((story) => miniStoryCard(story)).join('')}
    </div>
    <div class="story-entrance__bottom">
      <div>
        <strong>如果不知道从哪里读起</strong>
        <p>可以按顺序从第一篇开始，也可以从三部人生的“转弯处”各挑一篇。</p>
      </div>
      <div class="story-entrance__actions">
        <a class="button button--primary" href="#/stories/1">从第 1 篇开始</a>
        <button class="button button--ghost" type="button" data-random-story>${icon('shuffle')} 随手翻一篇</button>
      </div>
    </div>
    <div class="latest-stories">
      <div class="latest-stories__head">
        <h3>三个转弯处</h3>
        <span>离家、转行、成家</span>
      </div>
      <div class="story-grid story-grid--three">
        ${[63, 61, 81].map((id) => storyMap.get(id)).filter(Boolean).map((story) => storyCard(story)).join('')}
      </div>
    </div>
  </section>
`;

const chapterNav = () => `
  <section class="section chapters-preview" id="chapters">
    <div class="section-heading">
      <p class="eyebrow"><span class="eyebrow__line"></span>${site.partsLabel}</p>
      <h2>人生被分成七段路</h2>
      <p>每一段有自己的天气、难题，和长大一点点的地方。</p>
    </div>
    <div class="chapter-grid">
      ${chapters
        .map(
          (chapter) => `
        <a class="chapter-card" href="#/chapters/${chapter.id}" style="--chapter-color:${chapter.color};--chapter-soft:${chapter.soft}">
          <div class="chapter-card__cover">
            <img src="${asset(chapter.cover)}" alt="${escapeHTML(chapter.alt)}" width="1536" height="1024" loading="lazy" />
            <span class="chapter-card__range">${chapter.range}</span>
          </div>
          <div class="chapter-card__body">
            <div class="chapter-card__meta"><span>第 ${chapter.id} 部</span><span>${chapter.dateRange}</span></div>
            <h3>${chapter.title}</h3>
            <p>${escapeHTML(chapter.intro)}</p>
            <span class="chapter-card__theme">${chapter.theme}</span>
          </div>
        </a>
      `
        )
        .join('')}
    </div>
  </section>
`;

const recommendation = () => {
  const story = getStoryOfDay();
  const category = categories[story.category] ?? { label: '篇章', color: '#8D735D', soft: '#F2EBDD' };
  return `
    <section class="section recommendation">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>今天翻到这一页</p>
          <h2>今日推荐</h2>
          <p>如果今天只读一篇，就读这一篇吧。</p>
        </div>
        <button class="button button--ghost button--small" type="button" data-random-story>${icon('shuffle')} 换一篇</button>
      </div>
      <article class="recommend-card" style="--recommend-color:${category.color};--recommend-soft:${category.soft}">
        <a class="recommend-card__image" href="#/stories/${story.id}">
          <img src="${asset(story.cover.src)}" alt="${escapeHTML(story.cover.alt)}" width="1024" height="768" loading="lazy" />
        </a>
        <div class="recommend-card__body">
          <div class="recommend-card__meta">
            <span class="tag" style="--tag-color:${category.color};--tag-soft:${category.soft}">${category.label}</span>
            <span>第 ${String(story.id).padStart(2, '0')} 篇</span>
            <span>${escapeHTML(story.period || '')}</span>
          </div>
          <h3><a href="#/stories/${story.id}">${escapeHTML(story.title)}</a></h3>
          <p>${escapeHTML(story.summary)}</p>
          <div class="recommend-card__actions">
            <a class="button button--primary" href="#/stories/${story.id}">${icon('book')} 读这一篇</a>
            <a class="text-link" href="#/stories">看看全部 ${icon('arrowRight')}</a>
          </div>
        </div>
      </article>
    </section>
  `;
};

const timeline = () => `
  <section class="section timeline-section">
    <div class="section-heading">
      <p class="eyebrow"><span class="eyebrow__line"></span>时间线</p>
      <h2>从 1994 年，到 2026 年</h2>
      <p>不是一个成功故事，是一个人把日子一点点搭起来的过程。</p>
    </div>
    <ol class="timeline">
      ${chapters
        .map(
          (chapter) => `
        <li class="timeline__item" style="--timeline-color:${chapter.color}">
          <span class="timeline__dot">${String(chapter.id).padStart(2, '0')}</span>
          <div class="timeline__content">
            <span class="timeline__date">${chapter.dateRange}</span>
            <h3><a href="#/chapters/${chapter.id}">${chapter.title}</a></h3>
            <p>${chapter.theme}</p>
            <span class="timeline__range">第 ${chapter.range} 篇</span>
          </div>
        </li>
      `
        )
        .join('')}
    </ol>
  </section>
`;

const twoLines = () => `
  <section class="section two-worlds">
    <div class="section-heading">
      <p class="eyebrow"><span class="eyebrow__line"></span>两条线</p>
      <h2>一条留在村里，一条越走越远</h2>
      <p>我走得再远，身后始终站着父母和那个村庄。</p>
    </div>
    <div class="world-grid">
      <article class="world-card">
        <div class="world-card__image">
          <img src="${asset('images/stories/11.webp')}" alt="父母当年烧砖砌墙盖房的插画" width="1024" height="768" loading="lazy" />
        </div>
        <div class="world-card__body">
          <span class="tag" style="--tag-color:#8A6E4B;--tag-soft:#EFE8DA">在村里</span>
          <h3>砖窑、灶台、小吃部的灯</h3>
          <p>父亲在梯子上砌墙，母亲在下面递砖。他们用最笨的办法，把一间破土房变成三间瓦房，把一家人的日子往上垒。</p>
          <a class="text-link" href="#/stories/11">读《砖窑与梯子》 ${icon('arrowRight')}</a>
        </div>
      </article>
      <article class="world-card">
        <div class="world-card__image">
          <img src="${asset('images/stories/76.webp')}" alt="博世办公室里加班的插画" width="1024" height="768" loading="lazy" />
        </div>
        <div class="world-card__body">
          <span class="tag" style="--tag-color:#52667A;--tag-soft:#E4E8EE">在外面</span>
          <h3>工位、屏幕、夜里的代码</h3>
          <p>从京东仓库里对一套系统的好奇，到北京机房里的 Hello World，再到博世的工位和阳台上的工作室。我用了很多年，才把“想学”变成“会做”。</p>
          <a class="text-link" href="#/stories/66">读《第一次运行成功》 ${icon('arrowRight')}</a>
        </div>
      </article>
    </div>
  </section>
`;

const philosophy = () => `
  <section class="section philosophy">
    <div class="philosophy__intro">
      <p class="eyebrow"><span class="eyebrow__line"></span>关于这本书</p>
      <h2>不写传奇，只写一个普通人怎么过来的</h2>
      <p>所有重大的事件、人物关系和时间来自作者回忆；天气、光线、气味、对话与心理，是依据回忆的文学性重构。不编造成功，也不夸大苦难。</p>
      <a class="text-link" href="#/about">读完整的创作说明 ${icon('arrowRight')}</a>
    </div>
    <div class="principles">
      <article class="principle-card">
        <span class="principle-card__icon">${icon('quill')}</span>
        <h3>真实为底，细节为骨</h3>
        <p>不改姓名、地点、金额和事件顺序。只补足那些记忆里本来就有、却容易被时间磨掉的细节：天气、气味、动作和一句话。</p>
      </article>
      <article class="principle-card">
        <span class="principle-card__icon">${icon('map')}</span>
        <h3>让环境替人说话</h3>
        <p>砖窑的热、雪落在行李上的黑点、小吃部夜里洗不完的碗。情绪藏在场景里，不直接喊出来。</p>
      </article>
      <article class="principle-card">
        <span class="principle-card__icon">${icon('bird')}</span>
        <h3>普通人的体面</h3>
        <p>被骗、进厂、业绩倒数、外包身份，都写得平静。不卖惨，也不把自己写成英雄。</p>
      </article>
    </div>
    <div class="series-strip">
      <div class="series-strip__text">
        <strong>${site.partsLabel} ${site.storyCount} 篇，从 1994 到 2026</strong>
        <p>星鹊软件工作室的故事还在继续，这本书也还会往后长。</p>
      </div>
      <div class="series-strip__pills">
        ${chapters.map((chapter) => `<span class="series-pill is-done">第 ${chapter.id} 部 · ${chapter.title}</span>`).join('')}
      </div>
    </div>
  </section>
`;

export const homePage = {
  title: '',
  description: site.description,
  render: () => `
    <div class="page page--home">
      ${hero()}
      <div class="page-shell">
        ${authorIntro()}
        ${characterCards()}
        ${storyEntrance()}
        ${chapterNav()}
        ${recommendation()}
        ${timeline()}
        ${twoLines()}
        ${philosophy()}
      </div>
    </div>
  `
};
