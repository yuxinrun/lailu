import { asset } from '../utils/asset.js';
import { icon } from '../utils/icons.js';
import { favoriteCount, fontScaleLabel } from '../utils/storage.js';
import { site } from '../data/site.js';

const links = [
  { href: '#/', label: '首页', path: '/' },
  { href: '#/stories', label: '全部篇章', path: '/stories' },
  { href: '#/characters', label: '人物志', path: '/characters' },
  { href: '#/about', label: '关于本书', path: '/about' }
];

export const isActive = (path, routePath) => {
  if (path === '/') return routePath === '/';
  if (path === '/stories') return routePath === '/stories' || routePath.startsWith('/stories/') || routePath.startsWith('/chapters/');
  return routePath.startsWith(path);
};

export const header = (routePath = '/') => `
  <header class="site-header" data-header>
    <div class="site-header__inner">
      <a class="brand" href="#/" aria-label="${site.title} · 回到首页">
        <span class="brand__mark"><img src="${asset('logo.svg')}" alt="" aria-hidden="true" /></span>
        <span class="brand__text">
          <strong>${site.title}</strong>
          <small>${site.english}</small>
          <small class="brand__subtitle">${site.brand.subtitle}</small>
        </span>
      </a>

      <button class="menu-toggle" type="button" data-menu-toggle aria-expanded="false" aria-controls="site-nav" aria-label="打开导航菜单">
        <span class="menu-toggle__open">${icon('menu')}</span>
        <span class="menu-toggle__close">${icon('close')}</span>
      </button>

      <nav class="site-nav" id="site-nav" aria-label="主导航">
        ${links
          .map(
            (link) => `<a class="site-nav__link ${isActive(link.path, routePath) ? 'is-active' : ''}" href="${link.href}" ${isActive(link.path, routePath) ? 'aria-current="page"' : ''}>${link.label}</a>`
          )
          .join('')}
        <a class="site-nav__link site-nav__favorites" href="#/stories?view=favorites">
          ${icon('heart')}<span>我的收藏</span><span class="count-badge" data-favorite-count>${favoriteCount()}</span>
        </a>
      </nav>

      <div class="site-header__tools">
        <button class="font-cycle" type="button" data-font-cycle title="点击放大正文字号" aria-label="点击放大正文字号">
          ${icon('font')}<span data-font-label>${fontScaleLabel()}</span>
        </button>
        <a class="button button--tiny" href="#/stories/1">从第 1 篇读起</a>
      </div>
    </div>
  </header>
`;

export const footer = () => `
  <footer class="site-footer">
    <div class="site-footer__inner">
      <div class="site-footer__brand">
        <span class="site-footer__mark"><img src="${asset('logo.svg')}" alt="" aria-hidden="true" /></span>
        <div>
          <strong>${site.title}</strong>
          <p>${site.english} · ${site.author} 著</p>
          <p class="site-footer__subtitle">${site.brand.subtitle}</p>
        </div>
      </div>

      <div class="site-footer__dad-note">
        <img src="${asset('images/characters/father.webp')}" alt="父亲于长宝的插画肖像" width="900" height="1200" loading="lazy" />
        <div>
          <strong>父亲的一万块钱</strong>
          <p>2018 年，父亲拿出一万元让我去北京学技术。他说，学门手艺，饿不着。</p>
        </div>
      </div>

      <div class="site-footer__links">
        <div>
          <h2>翻开这本书</h2>
          <a href="#/stories">全部 ${site.storyCount} 篇</a>
          <a href="#/chapters/1">从第一部读起</a>
          <a href="#/stories?view=favorites">我的收藏</a>
        </div>
        <div>
          <h2>认识他们</h2>
          <a href="#/characters">人物志</a>
          <a href="#/about">关于本书</a>
          <a href="#/about#literary">真实与重构</a>
        </div>
        <div>
          <h2>这一本</h2>
          <span>${site.partsLabel} · ${site.storyCount} 篇</span>
          <span>${site.span}</span>
          <span>${site.author} 著</span>
        </div>
      </div>

      <div class="site-footer__bottom">
        <p>© ${site.copyrightYear} ${site.author}。本书为文学化个人传记，部分场景、对话与心理描写为依据回忆的文学性重构。</p>
        <p class="site-footer__note">${icon('leaf')} ${site.motto}</p>
      </div>
    </div>
  </footer>
`;
