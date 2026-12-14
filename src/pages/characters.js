import { friends, sidePeople, memoirRules } from '../data/characters.js';
import { site } from '../data/site.js';
import { asset } from '../utils/asset.js';
import { escapeHTML } from '../utils/dom.js';
import { icon } from '../utils/icons.js';

const profile = (person, index) => {
  const reverse = index % 2 === 1;
  return `
    <article class="profile ${reverse ? 'profile--reverse' : ''}" id="${person.id}" style="--profile-color:${person.color};--profile-soft:${person.soft}">
      <figure class="profile__portrait">
        <span class="profile__number">${String(index + 1).padStart(2, '0')}</span>
        <img src="${asset(person.image)}" alt="${escapeHTML(person.alt)}" width="900" height="1200" loading="lazy" />
        <figcaption>${person.name}${person.english ? ` · ${person.english}` : ''}</figcaption>
      </figure>
      <div class="profile__content">
        <div class="profile__topline">
          <span class="tag" style="--tag-color:${person.color};--tag-soft:${person.soft}">${person.badge}</span>
          <span>${person.role}</span>
        </div>
        <h2>${person.name}<small>${person.age}</small></h2>
        <p class="profile__tagline">“${escapeHTML(person.tagline)}”</p>
        <p class="profile__description">${escapeHTML(person.description)}</p>
        <ul class="trait-list" aria-label="${person.name}的关键词">
          ${person.traits.map((trait) => `<li>${trait}</li>`).join('')}
        </ul>
        <div class="profile__details">
          <div><span>喜欢</span><p>${person.likes.join(' · ')}</p></div>
          <div><span>擅长</span><p>${escapeHTML(person.strengths)}</p></div>
          <div><span>还在练习</span><p>${escapeHTML(person.weakness)}</p></div>
        </div>
        <blockquote class="profile__quote"><span class="hero__quote-mark" aria-hidden="true">“</span><p>“${escapeHTML(person.quote)}”</p></blockquote>
        <div class="profile__footer">
          <span class="profile__stories">${index === 0 ? '出现在全部篇章里' : '在后面的篇章里反复出现'}</span>
          <a class="text-link" href="#/stories?q=${encodeURIComponent(person.name.split(' ').at(-1))}">在篇章里找${person.name} ${icon('arrowRight')}</a>
        </div>
      </div>
    </article>
  `;
};

export const charactersPage = {
  title: '人物志',
  description: `认识《${site.title}》里的父亲、母亲、大奶奶、妻子、女儿、领导与师傅，以及那些在作者生命里留下过一笔的人。`,
  render: () => `
    <div class="page page--characters">
      <section class="characters-hero">
        <div class="page-shell characters-hero__inner">
          <div class="characters-hero__text">
            <p class="eyebrow"><span class="eyebrow__line"></span>书里的人</p>
            <h1>人物志</h1>
            <p class="characters-hero__subtitle">他们没有一个人说过什么大道理。可我今天的样子，都是被他们一点一点托起来的。</p>
            <div class="characters-hero__meta">
              <span>${icon('user')} ${friends.length} 位主要人物</span>
              <span>${icon('route')} ${sidePeople.length} 位路上遇到的人</span>
            </div>
            <a class="button button--primary" href="#/stories/1">从第一章开始读 ${icon('arrowRight')}</a>
          </div>
          <div class="characters-hero__collage" aria-label="主要人物插画">
            ${friends
              .slice(0, 4)
              .map(
                (person, index) => `<div class="collage-card collage-card--${index + 1}" style="--collage-color:${person.color};--collage-soft:${person.soft}">
                  <img src="${asset(person.image)}" alt="${escapeHTML(person.alt)}" width="900" height="1200" fetchpriority="${index < 2 ? 'high' : 'auto'}" />
                  <span>${person.name}</span>
                </div>`
              )
              .join('')}
            <span class="characters-hero__badge">${icon('bird')} ${site.title}</span>
          </div>
        </div>
      </section>

      <div class="page-shell page-shell--narrow">
        <section class="characters-intro">
          <p class="characters-intro__lead">这本书里没有完美的人。</p>
          <p>父亲把难处咽下去，母亲把操劳过成“先吃饭”，我自己的犹豫和狼狈也没有藏起来。写他们的时候，我只写动作、习惯和那些反复出现的小事——一个人是什么样，往往就在这些地方。</p>
        </section>

        <section class="profiles" aria-label="主要人物">
          ${friends.map((person, index) => profile(person, index)).join('')}
        </section>

        <section class="grownups-section" aria-labelledby="side-title">
          <div class="section-heading">
            <p class="eyebrow"><span class="eyebrow__line"></span>路上遇到的人</p>
            <h2 id="side-title">有些人只出现了一段，却改了一点方向</h2>
            <p>一位老师、一个玩伴、一任经理、一个师傅、一个牵线的阿姨。名字不一定都写全了，可事情一直在。</p>
          </div>
          <div class="grownups-grid">
            ${sidePeople
              .map(
                (person) => `
              <article class="grownup-card">
                <span class="grownup-card__avatar">${escapeHTML(person.name.slice(0, 1))}</span>
                <div>
                  <span class="grownup-card__role">${escapeHTML(person.role)}</span>
                  <h3>${escapeHTML(person.name)}</h3>
                  <p>${escapeHTML(person.note)}</p>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        </section>

        <section class="clover-rules" aria-labelledby="rules-title">
          <div class="clover-rules__visual">
            <img src="${asset('images/stories/86.webp')}" alt="冬天乡村房屋门口搭起红色婚礼棚子的插画" width="1024" height="768" loading="lazy" />
            <span class="clover-rules__stamp">${icon('quill')} 写作约定</span>
          </div>
          <div class="clover-rules__content">
            <p class="eyebrow"><span class="eyebrow__line"></span>真实与重构</p>
            <h2 id="rules-title">这本书的分寸</h2>
            <p class="clover-rules__note">人名、亲属关系、地点、时间、金额和事件顺序，都按作者的回忆来。其余的，尽力写到可信，而不是写得好看。</p>
            <ol class="rules-list">
              ${memoirRules.map((rule, index) => `<li><span>${String(index + 1).padStart(2, '0')}</span><p>${escapeHTML(rule)}</p></li>`).join('')}
            </ol>
            <a class="text-link" href="#/about">读完整的创作说明 ${icon('arrowRight')}</a>
          </div>
        </section>

        <aside class="characters-cta">
          <span class="characters-cta__icon">${icon('bird')}</span>
          <div>
            <h2>人还在往前走</h2>
            <p>女儿在长大，父母在变老，工作室刚刚开始。人物志里的这些人，还会在后面的日子里出现。</p>
            <div class="characters-cta__actions">
              <a class="button button--primary" href="#/stories">打开篇章书架</a>
              <a class="button button--ghost" href="#/about">了解这本书 ${icon('arrowRight')}</a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  `
};
