import { chapters } from '../data/chapters.js';
import { site } from '../data/site.js';
import { getStoriesByChapter } from '../data/stories/index.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';

const principles = [
  {
    icon: 'quill',
    title: '真实为底，细节为骨',
    text: '所有重大事件、人物关系、时间节点与金额，来自作者的回忆录。天气、光线、气味、对话、动作与心理，依作者授权作文学性重构——不改变发生过什么，只把它还原成有画面、有温度的场景。'
  },
  {
    icon: 'map',
    title: '环境替人说话',
    text: '砖窑的热浪、雪落在行李上的黑点、小吃部夜里洗不完的碗、产房走廊白得发冷的灯。情绪不直接喊出来，藏在场景和动作里，让读者自己走到那个温度里。'
  },
  {
    icon: 'leaf',
    title: '不给人生贴结论',
    text: '不把被骗、进厂、业绩倒数、外包身份写成“励志素材”，也不把转正、创业写成“成功学”。普通人的人生自带重量，平静地写出来就够了。'
  },
  {
    icon: 'bird',
    title: '保留普通人的体面',
    text: '写狼狈，但不卖惨；写喜悦，但不喧哗。书里的每个人都有自己的局限，也都有自己的尊严。写作者不站在高处评价他们。'
  }
];

const catalog = () => `
  <div class="catalog">
    ${chapters
      .map(
        (chapter) => `
      <details class="catalog__chapter" style="--catalog-color:${chapter.color};--catalog-soft:${chapter.soft}">
        <summary>
          <span class="catalog__num">第 ${chapter.id} 部</span>
          <span class="catalog__title">${chapter.title}</span>
          <span class="catalog__range">${chapter.range} · ${getStoriesByChapter(chapter.id).length} 篇</span>
          <span class="catalog__toggle">${icon('chevronDown')}</span>
        </summary>
        <ol class="catalog__list">
          ${getStoriesByChapter(chapter.id)
            .map(
              (story) => `<li><a href="#/stories/${story.id}"><span>${String(story.id).padStart(2, '0')}</span>${escapeHTML(story.title)}</a></li>`
            )
            .join('')}
        </ol>
      </details>
    `
      )
      .join('')}
  </div>
`;

const places = [
  { src: 'images/stories/07.webp', label: '小沈庄', note: '从东往西数第三户，西边隔壁是爷爷家' },
  { src: 'images/stories/33.webp', label: '小于小吃部', note: '杨口乡街面，灯亮到夜里十一二点' },
  { src: 'images/stories/64.webp', label: '农光东里', note: '北京的老小区，六层红砖楼，暖气片' },
  { src: 'images/stories/86.webp', label: '家门口的婚礼', note: '2019 年冬天，杨口乡那套房子的门口' },
  { src: 'images/stories/59.webp', label: '京东仓库', note: '退件、货架和一套 WMS 系统' },
  { src: 'images/stories/74.webp', label: '博世园区', note: '外包工牌戴了三年多的地方' },
  { src: 'images/stories/63.webp', label: '北京南站', note: '二十五岁，第一次去那么远的地方' },
  { src: 'images/stories/97.webp', label: '星鹊', note: '阳台上的书桌，和窗外的一只喜鹊' }
];

const faqs = [
  {
    q: '这本书里哪些是真的？',
    a: '人名、亲属关系、出生地、学校、公司、职业经历、被骗金额、转正时间和家庭大事，都来自作者的回忆录。对话、天气、气味、房间的细节与人物心理，是依据回忆的文学性重构。每篇末尾如有必要会附一句写作校注。'
  },
  {
    q: '为什么有些日期只写到月份？',
    a: '有些事情发生得太久，具体到哪一天已经记不清了。与其编一个精确的日期，不如老老实实写“那年秋天”。页面上的日期字段只用于排序与检索，正文与档案里的时间以“1994 年 7 月”这样的写法为准。'
  },
  {
    q: '为什么写这些普通的小事？',
    a: '因为人生的大部分时间，就是由这些小事组成的：一顿饭、一次迟到、一盏灯、一句没说出口的话。作者并不觉得自己的人生有什么特别，只是想把这些日子记下来，尤其是那些把他托到今天的人。'
  },
  {
    q: '这本书还会继续写吗？',
    a: '会。星鹊软件工作室才刚开始，女儿也才上一年级，后面的日子还在往前走。这本书停在 2026 年的冬天，但它不是终点。'
  },
  {
    q: '网站会收集我的信息吗？',
    a: '不会。这是一个纯静态网站，没有账号、数据库和追踪脚本。收藏、阅读进度和字号偏好只保存在你自己的浏览器里，不会上传到任何服务器。'
  },
  {
    q: '现在的插画是 AI 生成的吗？',
    a: '当前版本使用的是原创纸刻风矢量静物插画，作为阅读体验的占位版本；每一篇都已写好英文 AI 插画提示词，后续会逐张替换为水彩质感的 AI 版本，替换时不需要改动文章本身。'
  }
];

export const aboutPage = {
  title: '关于本书',
  description: `《${site.title}》的创作说明：真实与文学性重构的边界、七部结构、目录、写作原则与作者的话。`,
  render: () => `
    <div class="page page--about">
      <section class="about-hero">
        <div class="page-shell about-hero__inner">
          <div class="about-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>关于本书</p>
            <h1>走过来的人生<br /><span class="about-hero__en">The Life I Walked Through</span></h1>
            <p class="about-hero__lead">这是一本普通人的传记。写它不是为了证明什么，只是想在还记得的时候，把来路记下来。</p>
            <div class="about-hero__meta">
              <span>${icon('user')} 于鑫 著</span>
              <span>${icon('book')} ${site.partsLabel} · ${site.storyCount} 篇</span>
              <span>${icon('route')} 1994 — 2026</span>
            </div>
          </div>
          <figure class="about-hero__image">
            <img src="${asset('images/hero/hero.webp')}" alt="苏北平原上的村庄土路，清晨薄雾中一条路通向远方" width="1792" height="1024" fetchpriority="high" />
            <figcaption>${icon('sun')} 一条并不笔直的路，走了三十二年。</figcaption>
          </figure>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="about-section" id="origin">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>这本书从哪里来</p>
            <h2>先有回忆，才有这本书</h2>
          </div>
          <div class="worldview-grid">
            <article class="worldview-card">
              <span class="worldview-card__icon">${icon('home')}</span>
              <h3>一个村庄的起点</h3>
              <p>1994 年夏天，江苏涟水小沈庄。父母从东北回来，分到一处宅基地和一间破土房，然后自己脱坯、烧窑、砌墙，把家一点点垒起来。</p>
            </article>
            <article class="worldview-card">
              <span class="worldview-card__icon">${icon('map')}</span>
              <h3>一条辗转的路</h3>
              <p>淮安、昆山、上海、苏州、北京，再回昆山。被骗过，进过厂，做过销售，站过仓库，也坐进过写字楼。路不直，但每一步都算数。</p>
            </article>
            <article class="worldview-card">
              <span class="worldview-card__icon">${icon('bird')}</span>
              <h3>一个还在走的现在</h3>
              <p>博世的工位、公元壹号名邸的家、一年级的女儿，还有阳台上那间叫星鹊的工作室。故事停在 2026 年冬天，人还在往前走。</p>
            </article>
          </div>
          <blockquote class="about-quote">
            “人生往往不是在某个宏大的时刻突然改变，而是在一次次普通的犹豫、离开和重新开始里，慢慢转了方向。”
            <cite>—— 于鑫</cite>
          </blockquote>
        </section>

        <section class="about-section" id="places">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>书中反复出现的地方</p>
            <h2>把镜头放在小事发生的地方</h2>
            <p>砖窑、小吃部、仓库、宿舍、产房外的走廊。这些地方很普通，但它们决定了这本书的温度。</p>
          </div>
          <div class="scene-gallery">
            ${places
              .map(
                (place) => `<figure class="scene-card">
                  <img src="${asset(place.src)}" alt="${escapeHTML(place.label)}的插画" width="1024" height="768" loading="lazy" />
                  <figcaption><strong>${escapeHTML(place.label)}</strong><span>${escapeHTML(place.note)}</span></figcaption>
                </figure>`
              )
              .join('')}
          </div>
        </section>

        <section class="about-section" id="principles">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>创作原则</p>
            <h2>认真守住的四件事</h2>
            <p>这些原则决定了这本书写了什么，也决定了什么坚决不写。</p>
          </div>
          <div class="principles-grid">
            ${principles
              .map(
                (item, index) => `<article class="principles-grid__item">
                  <span class="principles-grid__num">0${index + 1}</span>
                  <span class="principles-grid__icon">${icon(item.icon)}</span>
                  <h3>${item.title}</h3>
                  <p>${item.text}</p>
                </article>`
              )
              .join('')}
          </div>
        </section>

        <section class="about-section" id="literary">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>真实与重构</p>
            <h2>哪些是回忆，哪些是补足</h2>
          </div>
          <div class="fact-grid">
            <article class="fact-card fact-card--true">
              <h3>${icon('check')} 来自回忆</h3>
              <ul>
                <li>出生日期、小名与大名的由来</li>
                <li>父母在辽阳的经历、返乡原因与大雪归途</li>
                <li>盖房、砖窑、父亲腿上的烫伤疤</li>
                <li>金庄小学、钱老师、于旺与“海陆空”</li>
                <li>小于小吃部、转学、去淮安读书</li>
                <li>高考、财务管理专业、华道数据与昌硕</li>
                <li>苏州被骗两千七百元、京东仓库与 WMS</li>
                <li>北京学编程、博世外包与 2022 年转正</li>
                <li>与曹沛沛相识、婚礼、买房、女儿出生</li>
              </ul>
            </article>
            <article class="fact-card fact-card--soft">
              <h3>${icon('quill')} 文学性重构</h3>
              <ul>
                <li>具体的天气、光线、气味、声音与环境细节</li>
                <li>人物之间的对话与未说出口的心理活动</li>
                <li>学校、宿舍、工厂、办公室的日常场景</li>
                <li>部分只记得大概月份的日期，按季节与情境落位</li>
                <li>博世内部项目名称与同事称呼的概括化处理</li>
                <li>星鹊软件工作室的名字讨论、首款产品与用户细节</li>
              </ul>
            </article>
          </div>
          <p class="fact-note">书里不会出现真实公司的内部机密、他人的隐私细节与实际薪资数字。涉及婚礼、生育等家庭私事，只写到当事人愿意公开的程度。</p>
        </section>

        <section class="about-section" id="catalog">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>完整目录</p>
            <h2>${site.storyCount} 篇，一次看完</h2>
            <p>${site.partsLabel}，按人生顺序排好。点开任意一部，可以直接进入那一篇。</p>
          </div>
          ${catalog()}
        </section>

        <section class="about-section" id="site">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>关于这个网站</p>
            <h2>一个安静的纯静态小站</h2>
          </div>
          <div class="site-facts">
            <div class="site-facts__item">
              <span>${icon('book')}</span>
              <h3>不依赖后端</h3>
              <p>网站由 Vite 构建，使用原生 HTML、CSS 和 JavaScript。没有账号、数据库、追踪脚本，也不收集任何个人信息。</p>
            </div>
            <div class="site-facts__item">
              <span>${icon('heart')}</span>
              <h3>收藏留在本地</h3>
              <p>收藏、阅读进度和字号偏好只保存在浏览器的 localStorage 里。换一台设备，它们不会跟着走。</p>
            </div>
            <div class="site-facts__item">
              <span>${icon('sun')}</span>
              <h3>所有图片都在本地</h3>
              <p>站内不引用任何外部图片链接。每张插画都以本地 WebP 文件加载，并为图片准备了替代文字与占位图。</p>
            </div>
            <div class="site-facts__item">
              <span>${icon('leaf')}</span>
              <h3>可以安静地读</h3>
              <p>页面照顾手机、平板与桌面，支持键盘操作和减少动效偏好。正文提供多档字号，篇章默认在舒适的行宽里排版。</p>
            </div>
          </div>
        </section>

        <section class="about-section" id="faq">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>常见问题</p>
            <h2>一些被问过的问题</h2>
          </div>
          <div class="faq-list">
            ${faqs
              .map(
                (faq) => `<details class="faq-item">
                  <summary>${escapeHTML(faq.q)}<span>${icon('chevronDown')}</span></summary>
                  <p>${escapeHTML(faq.a)}</p>
                </details>`
              )
              .join('')}
          </div>
        </section>

        <section class="about-section" id="author-note">
          <div class="about-section__head">
            <p class="eyebrow"><span class="eyebrow__line"></span>写这些字的人</p>
            <h2>作者的话</h2>
          </div>
          <div class="dad-note">
            <div class="dad-note__portrait">
              <img src="${asset('images/characters/me.webp')}" alt="于鑫的插画肖像：短发、细框眼镜、深色外套" width="900" height="1200" loading="lazy" />
              <span>于鑫</span>
            </div>
            <div class="dad-note__body">
              <h3>写给以后翻开这本书的人</h3>
              <p>我三十岁那年，有一天在阳台上写代码，忽然想起小沈庄。想起父亲站在梯子上砌墙，母亲在下面递砖；想起金庄小学冬天没开的教室门，和我蹲在墙根等开门的那个早晨。</p>
              <p>我并不是一个从小就知道自己要去哪里的人。相反，很长一段时间里，我都不知道下一步该怎么走。工作换了一份又一份，学业没有达到期待，被骗走过全部积蓄，也曾在工厂和城市之间来回奔波。很多选择并不英明，甚至有些狼狈。</p>
              <p>只是当时的我不知道，人生往往不是在某个宏大的时刻突然改变，而是在一次次看似普通的犹豫、离开和重新开始里，慢慢转了方向。</p>
              <p>所以我把它们写下来。写父亲腿上的疤，写母亲小吃部的灯，写那些帮过我的人，也写我自己的怕和盼。如果有一天我的女儿读到这些字，我希望她知道，她的父亲不是一个从来不犯错、从来不迷茫的人。</p>
              <p>但她的父亲没有停在那些地方。</p>
              <p class="dad-note__sign">—— 于鑫，2026 年冬，昆山</p>
            </div>
          </div>
        </section>

        <aside class="about-footer-card">
          <span class="about-footer-card__mark">${icon('bird')}</span>
          <div>
            <h2>${site.title}</h2>
            <p>${site.english} · ${site.author} 著 · ${site.span}</p>
            <p class="about-footer-card__small">本书为文学化个人传记。部分场景、对话与心理描写为依据作者回忆的文学性重构。若书中人物读到与自己的记忆有所不同，请以当事人的记忆为准。</p>
            <span>© ${site.copyrightYear} ${site.author} · ${site.storyCount} 篇 · ${site.partsLabel}</span>
          </div>
        </aside>
      </div>
    </div>
  `
};
