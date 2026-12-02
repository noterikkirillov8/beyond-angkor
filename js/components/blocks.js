// Renders article/essay content blocks.
// { p } paragraph · { h } subheading · { fact } pull-fact · { q } question to discuss
// { erik } note for Erik · { img: 'photoId', caption? } · { compare: {title,a,b} }
// { timeline: 'khmer' } · { watermap: true } · { list: [..] }
import { t, ui } from '../i18n.js';
import { figure } from '../util.js';
import { timelineBlock } from './timeline.js';
import { watermapBlock } from './watermap.js';

export function blocks(list = []) {
  return list.map((b) => {
    if (b.p) return `<p>${t(b.p)}</p>`;
    if (b.h) return `<h3>${t(b.h)}</h3>`;
    if (b.fact) return `<aside class="fact-callout"><p>${t(b.fact)}</p></aside>`;
    if (b.q) return `<aside class="question"><h4>${t({ en: 'A question to talk about', ru: 'Вопрос для разговора' })}</h4><p>${t(b.q)}</p></aside>`;
    if (b.erik) return `<aside class="erik"><h4>${ui('for_erik')}</h4><p>${t(b.erik)}</p></aside>`;
    if (b.img) return figure(b.img, { caption: b.caption });
    if (b.compare) return `<div class="compare"><h4>${t(b.compare.title)}</h4><div><b>${t(b.compare.a.label)}</b><span>${t(b.compare.a.text)}</span></div><div><b>${t(b.compare.b.label)}</b><span>${t(b.compare.b.text)}</span></div></div>`;
    if (b.timeline) return timelineBlock(b.timeline);
    if (b.watermap) return watermapBlock();
    if (b.list) return `<ul>${b.list.map((li) => `<li>${t(li)}</li>`).join('')}</ul>`;
    return '';
  }).join('');
}

export function sourcesList(sources = []) {
  if (!sources.length) return '';
  return `<div class="sources"><h4>${ui('sources')}</h4><ol>${sources.map((s) => `<li><a href="${s.url}" target="_blank" rel="noopener">${t(s.label)}</a></li>`).join('')}</ol></div>`;
}
