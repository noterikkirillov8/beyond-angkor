import { articles, discoverOrder, moreReads } from '../../data/articles.js';
import { t, ui } from '../i18n.js';
import { photo, figure } from '../util.js';
import { blocks, sourcesList } from '../components/blocks.js';
import { bindTimelines } from '../components/timeline.js';
import { bindWatermaps } from '../components/watermap.js';
import { footer } from './footer.js';

function card(a, cls = '') {
  return `<a class="feature ${cls}" href="#/discover/${a.id}">
    <div class="img">${photo(a.photo, { alt: t(a.title), sizes: cls === 'lead' ? '(min-width:900px) 60vw, 100vw' : '(min-width:900px) 30vw, 100vw' })}</div>
    <div><h3>${t(a.title)}</h3><p>${t(a.dek)}</p><span class="meta">${a.mins} ${ui('read_time')}${a.day ? `, ${ui('day')} ${a.day}` : ''}</span></div>
  </a>`;
}

function index() {
  const list = discoverOrder.map((id) => articles[id]).filter(Boolean);
  const more = moreReads.map((id) => articles[id]).filter(Boolean);
  return `<section class="section"><div class="wrap">
    <p class="kicker">${t({ en: 'Read together', ru: 'Читать вместе' })}</p>
    <h1>${t({ en: 'Discover Cambodia', ru: 'Открывая Камбоджу' })}</h1>
    <p class="lede" style="max-width:36rem">${t({ en: 'Stories for curious adults and a curious twelve-year-old: how the empire rose and faded, how its engineers tamed water, and how Cambodians live now.', ru: 'Истории для любознательных взрослых и любознательного двенадцатилетнего: как империя поднялась и угасла, как её инженеры приручили воду и как живут камбоджийцы сегодня.' })}</p>
    <div class="feature-list">
      ${list.map((a, i) => card(a, i === 0 ? 'lead' : (i === 1 || i === 2 ? 'pair' : ''))).join('')}
    </div>
    ${more.length ? `<h2 style="margin-top:4rem">${t({ en: 'More from our days', ru: 'Ещё из наших дней' })}</h2><div class="feature-list">${more.map((a) => card(a)).join('')}</div>` : ''}
  </div></section>${footer()}`;
}

function article(id) {
  const a = articles[id];
  if (!a) return `<div class="wrap section"><p>${ui('notfound')}</p></div>`;
  const order = [...discoverOrder, ...moreReads];
  const next = articles[order[(order.indexOf(id) + 1) % order.length]];
  return `<article class="wrap">
    <header class="article-head col">
      <p class="kicker"><a href="#/discover">${ui('back_discover')}</a></p>
      <h1>${t(a.title)}</h1>
      <p class="lede">${t(a.dek)}</p>
      <p class="ui small muted">${a.mins} ${ui('read_time')}${a.day ? ` — <a href="#/day/${a.day}">${ui('day')} ${a.day}</a>` : ''}</p>
    </header>
    ${figure(a.photo, { bleed: true })}
    <div class="article-body prose col">${blocks(a.body)}${sourcesList(a.sources)}</div>
    <nav class="next-read col"><a href="#/discover">${ui('back_discover')}</a><a href="#/discover/${next.id}">${ui('next_story')}: ${t(next.title)}</a></nav>
  </article>${footer()}`;
}

export function render({ id } = {}) { return id ? article(id) : index(); }
export function mount(root) { bindTimelines(root); bindWatermaps(root); }
