import { asset } from './asset.js';
import { escapeHTML } from './dom.js';

const FALLBACK_COVER = 'images/hero/hero.webp';

export const storyImagePath = (story) => story?.cover?.src || FALLBACK_COVER;

export const coverMarkup = (story, { loading = 'lazy', fetchpriority = '' } = {}) => {
  const { src, alt } = story?.cover ?? {};

  if (!src) {
    return `<span class="cover-pending" role="img" aria-label="${escapeHTML(alt || '插图待补')}">
      <span class="cover-pending__mark">插图待补</span>
    </span>`;
  }

  return `<img src="${asset(src)}" alt="${escapeHTML(alt || '')}" width="1024" height="768" loading="${loading}" decoding="async"${
    fetchpriority ? ` fetchpriority="${fetchpriority}"` : ''
  } />`;
};
