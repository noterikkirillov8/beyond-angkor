// Restaurant guide: every place we plan to eat, plus back-ups near the hotel.
// Route: #/food · #/food/<id> scrolls to one restaurant.
import { restaurants, ratingsSeen } from '../../data/restaurants.js';
import { places } from '../../data/places.js';
import { photoData } from '../../data/photos.js';
import { t, ui, getLang } from '../i18n.js';
import { esc, photo, credit, mapsLink } from '../util.js';
import { store } from '../store.js';
import { footer } from './footer.js';

const L = (en, ru) => t({ en, ru });
const txt = (x) => (typeof x === 'string' ? x : t(x));
const num = (n) => n.toLocaleString(getLang() === 'ru' ? 'ru-RU' : 'en-GB');
const dec = (x) => x.toLocaleString(getLang() === 'ru' ? 'ru-RU' : 'en-GB', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

const GROUPS = [
  { id: 'plan', name: { en: 'In our plan', ru: 'В нашем плане' }, note: { en: 'In the order we eat there.', ru: 'В том порядке, в каком мы там едим.' } },
  { id: 'more', name: { en: 'Good to have nearby', ru: 'Про запас' }, note: { en: 'For a light dinner, a coffee or a change of plan.', ru: 'Для лёгкого ужина, кофе или смены планов.' } },
];

/** "260 m, 4 min on foot" or "1.4 km, 5 min by car". */
function distance(r) {
  const d = r.dist;
  if (!d) return '';
  const len = d.m < 950 ? `${Math.round(d.m / 10) * 10} ${L('m', 'м')}` : `${dec(d.m / 1000)} ${L('km', 'км')}`;
  const how = d.mode === 'walk' ? L('on foot', 'пешком') : L('by car', 'на машине');
  return d.min ? `${len}, ${d.min} ${ui('min')} ${how}` : `${len} ${how}`;
}

function ratingMain(r) {
  const a = r.ratings?.[0];
  if (!a) return '';
  return `<p class="rs-score"><b>${dec(a.score)}</b><span>${L('out of 5', 'из 5')}<br>${esc(txt(a.src))}${a.n ? `, ${num(a.n)} ${L('reviews', 'отзывов')}` : ''}</span></p>`;
}

function ratingMore(r) {
  const rest = (r.ratings || []).slice(1);
  if (!rest.length) return '';
  return rest.map((a) => `${esc(txt(a.src))}: ${dec(a.score)}${a.n ? ` (${num(a.n)})` : ''}`).join(' · ');
}

function shots(r) {
  const ids = (r.photos || []).filter((id) => photoData[id]);
  if (!ids.length) return '';
  return `<div class="rs-shots" data-n="${ids.length}">${ids.map((id) => `<figure>
      ${photo(id, { sizes: '(min-width: 900px) 24rem, 70vw' })}
      <figcaption>${esc(t(photoData[id].caption))} <span class="credit">${credit(id)}</span></figcaption>
    </figure>`).join('')}</div>`;
}

function card(r) {
  const p = places[r.place];
  const reviews = r.ratings?.find((a) => a.url);
  return `<article class="rs" id="${r.id}" data-group="${r.group}">
    <header class="rs-head">
      <div>
        <p class="rs-kind ui">${t(r.kind)}</p>
        <h3>${esc(r.name || p.name)}</h3>
        ${r.when ? `<p class="rs-when ui"><a href="#/day/${r.when.day}/ev-${r.when.ev}">${ui('day')} ${r.when.day}: ${t(r.when.label)}</a></p>` : ''}
      </div>
      ${ratingMain(r)}
    </header>
    ${shots(r)}
    <div class="rs-body">
      <div class="rs-text">
        ${t(r.about).map((x) => `<p>${x}</p>`).join('')}
        ${r.order?.length ? `<h4>${r.orderTitle ? t(r.orderTitle) : L('What to order', 'Что заказать')}</h4>
        <ul class="rs-order">${r.order.map((d) => `<li><b>${esc(d.name)}</b>${d.note ? `<span>${t(d.note)}</span>` : ''}</li>`).join('')}</ul>` : ''}
      </div>
      <dl class="rs-facts ui">
        <div><dt>${L('From the hotel', 'От отеля')}</dt><dd>${distance(r)}</dd></div>
        ${r.price ? `<div><dt>${L('Prices', 'Цены')}</dt><dd>${t(r.price)}</dd></div>` : ''}
        ${r.hours || p.hours ? `<div><dt>${L('Hours', 'Часы')}</dt><dd>${t(r.hours || p.hours)}</dd></div>` : ''}
        ${r.know ? `<div><dt>${L('Good to know', 'Полезно знать')}</dt><dd>${t(r.know)}</dd></div>` : ''}
        ${ratingMore(r) || r.awards ? `<div><dt>${L('Also', 'Ещё')}</dt><dd>${[ratingMore(r), r.awards ? t(r.awards) : ''].filter(Boolean).join('. ')}</dd></div>` : ''}
        ${p.address ? `<div><dt>${L('Address', 'Адрес')}</dt><dd>${esc(p.address)}</dd></div>` : ''}
      </dl>
    </div>
    <p class="rs-links ui"><a href="${mapsLink(p)}" target="_blank" rel="noopener">${ui('directions')}</a>${p.web ? `<a href="${p.web}" target="_blank" rel="noopener">${ui('website')}</a>` : ''}${p.phone ? `<a href="tel:${p.phone.replace(/[^\d+]/g, '')}">${esc(p.phone)}</a>` : ''}${reviews ? `<a href="${reviews.url}" target="_blank" rel="noopener">${L('Reviews', 'Отзывы')}</a>` : ''}</p>
  </article>`;
}

const SORTS = [
  { id: 'plan', name: { en: 'By plan', ru: 'По плану' } },
  { id: 'near', name: { en: 'Nearest first', ru: 'Сначала ближние' } },
  { id: 'top', name: { en: 'Top rated first', ru: 'Сначала с высоким рейтингом' } },
];

function sorted(list, mode) {
  const a = [...list];
  if (mode === 'near') a.sort((x, y) => (x.dist?.m ?? 1e9) - (y.dist?.m ?? 1e9));
  if (mode === 'top') a.sort((x, y) => (y.ratings?.[0]?.score ?? 0) - (x.ratings?.[0]?.score ?? 0) || (y.ratings?.[0]?.n ?? 0) - (x.ratings?.[0]?.n ?? 0));
  return a;
}

function listHTML(mode) {
  if (mode !== 'plan') return `<div class="rs-list">${sorted(restaurants, mode).map(card).join('')}</div>`;
  return GROUPS.map((g) => {
    const items = restaurants.filter((r) => r.group === g.id);
    if (!items.length) return '';
    return `<section class="rs-group"><header class="pl-group-head"><h2>${t(g.name)}</h2><p class="muted">${t(g.note)}</p></header>
      <div class="rs-list">${items.map(card).join('')}</div></section>`;
  }).join('');
}

export function render() {
  const mode = store.get('food:sort', 'plan');
  const month = new Date(ratingsSeen + 'T12:00:00').toLocaleDateString(getLang() === 'ru' ? 'ru-RU' : 'en-GB', { month: 'long', year: 'numeric' });
  return `<section class="section food"><div class="wrap">
    <p class="kicker">${L('Where we eat', 'Где мы едим')}</p>
    <h1>${L('Restaurant guide', 'Ресторанный гид')}</h1>
    <p class="lede" style="max-width:38rem">${L(`${restaurants.length} places in Siem Reap: what each one is, what to order, how it is rated and how far it is from Treeline.`, `${restaurants.length} мест в Сиемреапе: что это за место, что заказать, какой у него рейтинг и как далеко оно от Treeline.`)}</p>
    <div class="pl-filters rs-sort" role="group" aria-label="${L('Order', 'Порядок')}">
      ${SORTS.map((s) => `<button type="button" aria-pressed="${s.id === mode}" data-rs-sort="${s.id}">${t(s.name)}</button>`).join('')}
    </div>
    <div id="rs-box">${listHTML(mode)}</div>
    <p class="rs-foot ui small muted">${L(`Ratings as shown on each service in ${month}. Distances follow streets from the hotel gate. The photos show the dishes and ingredients themselves, taken elsewhere, not plates from these restaurants.`, `Рейтинги приведены по данным сервисов на ${month}. Расстояния посчитаны по улицам от входа в отель. На фото сами блюда и продукты, снятые в других местах, а не тарелки этих ресторанов.`)}</p>
  </div></section>${footer()}`;
}

export function mount(root) {
  const box = root.querySelector('#rs-box');
  root.addEventListener('click', (e) => {
    const b = e.target.closest('[data-rs-sort]');
    if (!b) return;
    store.set('food:sort', b.dataset.rsSort);
    root.querySelectorAll('[data-rs-sort]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    box.innerHTML = listHTML(b.dataset.rsSort);
  });
}
