// Places: every sight on one page, and a page for each with its history,
// what to look out for and Erik's harder facts. Routes: #/places · #/places/<id>
import { days } from '../../data/trip.js';
import { places } from '../../data/places.js';
import { temples } from '../../data/temples.js';
import { guides } from '../../data/guides.js';
import { placeGroups, placePhoto, placeLine, placeKeys } from '../../data/place-list.js';
import { t, ui } from '../i18n.js';
import { esc, photo, figure, paras, mapsLink } from '../util.js';
import { photoData } from '../../data/photos.js';
import { sourcesList } from '../components/blocks.js';
import { guideHTML } from '../components/guide.js';
import { store } from '../store.js';
import { footer } from './footer.js';

const L = (en, ru) => t({ en, ru });
const ORDER = placeGroups.flatMap((g) => g.ids);
const groupOf = (id) => placeGroups.find((g) => g.ids.includes(id));
const photoId = (id) => placePhoto[id] || (temples[id]?.photo) || id;
const nameOf = (id) => t(guides[id]?.name) || temples[id]?.name || id;
const signName = (id) => guides[id]?.name?.en || temples[id]?.name || '';
const lineOf = (id) => (temples[id] ? t(temples[id].lede) : t(placeLine[id]));

// Extra stops an event covers beyond its own place (kept in step with day.js).
const EVENT_EXTRA = { 'd1-walk': ['siemreap', 'kandal', 'madeincambodia', 'oldmarket'], 'd2-thom': ['angkorthom', 'bayon'] };

/** Where the trip visits a place: [{ n, href, label }]. */
function visits(id) {
  const out = [];
  const add = (n, href, label) => { if (!out.some((v) => v.n === n && v.label === label)) out.push({ n, href, label }); };
  for (const d of days) {
    for (const ev of d.events) {
      const hit = ev.place === id || ev.temples?.includes(id) || EVENT_EXTRA[ev.id]?.includes(id);
      if (!hit) continue;
      if (ev.temples?.includes(id)) add(d.n, `#/day/${d.n}/${id}`, t(ev.title));
      else add(d.n, `#/day/${d.n}/ev-${ev.id}`, t(ev.title));
    }
    for (const opt of d.options || []) {
      if (opt.stops.some((s) => s.place === id)) add(d.n, `#/day/${d.n}/routes`, `${L('Option', 'Вариант')} ${opt.id}`);
    }
  }
  if (id === 'lidarlab') add(4, '#/day/4/routes', L('Before Kulen', 'Перед Куленом'));
  return out;
}

function dayChips(id) {
  const v = visits(id);
  const nums = [...new Set(v.map((x) => x.n))];
  return nums.map((n) => `<span class="pl-day">${ui('day')} ${n}</span>`).join('');
}

function cardHTML(id) {
  const seen = store.get(`place:seen:${id}`, false);
  return `<li><a class="pl-card" href="#/places/${id}" data-name="${esc(`${guides[id]?.name?.en || ''} ${guides[id]?.name?.ru || ''} ${temples[id]?.name || ''} ${placeKeys[id] || ''}`.toLowerCase())}">
    <div class="pl-img">${photo(photoId(id), { alt: nameOf(id), sizes: '(min-width:900px) 22rem, 40vw' })}</div>
    <div class="pl-text">
      <h3>${esc(nameOf(id))}</h3>
      ${signName(id) !== nameOf(id) && temples[id] ? `<span class="pl-sign">${esc(signName(id))}</span>` : ''}
      <p>${lineOf(id)}</p>
      <div class="pl-meta">${dayChips(id)}${seen ? `<span class="pl-seen">${L('Read', 'Прочитано')}</span>` : ''}</div>
    </div>
  </a></li>`;
}

function index() {
  const total = ORDER.length;
  return `<section class="section places"><div class="wrap">
    <p class="kicker">${L('Every sight on the trip', 'Все достопримечательности поездки')}</p>
    <h1>${L('Places', 'Места')}</h1>
    <p class="lede" style="max-width:38rem">${L(`${total} places, each with its story in simple words, what to look out for on the spot, and harder facts for Erik.`, `${total} мест. У каждого своя история простыми словами, что искать на месте и факты посложнее для Эрика.`)}</p>
    <div class="pl-tools">
      <label class="pl-search"><span class="visually-hidden">${L('Find a place', 'Найти место')}</span>
        <input type="search" placeholder="${L('Find a place: Bayon, market, rats…', 'Найти место: Байон, рынок, крысы…')}" autocomplete="off" data-pl-search></label>
      <div class="pl-filters" role="group" aria-label="${L('Area', 'Район')}">
        <button type="button" aria-pressed="true" data-pl-group="">${L('All', 'Все')}</button>
        ${placeGroups.map((g) => `<button type="button" aria-pressed="false" data-pl-group="${g.id}">${t(g.name)}</button>`).join('')}
      </div>
    </div>
    ${placeGroups.map((g) => `<section class="pl-group" data-group="${g.id}">
      <header class="pl-group-head"><h2>${t(g.name)}</h2><p class="muted">${t(g.note)}</p></header>
      <ul class="pl-grid">${g.ids.map(cardHTML).join('')}</ul>
    </section>`).join('')}
    <p class="pl-empty muted" hidden>${L('Nothing found. Try another word, or clear the search.', 'Ничего не нашлось. Попробуйте другое слово или очистите поиск.')}</p>
  </div></section>${footer()}`;
}

function practical(id) {
  const p = places[id] || (id === 'angkorthom' ? places.southgate : null);
  if (!p) return '';
  return `<div class="pl-practical ui">
    ${p.hours ? `<span>${t(p.hours)}</span>` : ''}
    ${p.address ? `<span>${esc(p.address)}</span>` : ''}
    <span class="pl-links"><a href="${mapsLink(p)}" target="_blank" rel="noopener">${ui('directions')}</a>${p.web ? `<a href="${p.web}" target="_blank" rel="noopener">${ui('website')}</a>` : ''}${p.phone ? `<a href="tel:${p.phone.replace(/\s/g, '')}">${ui('call')}</a>` : ''}</span>
  </div>`;
}

function templeExtra(id) {
  const d = temples[id];
  if (!d) return '';
  return `<section class="pl-section">
      <h2>${L('The full story', 'История подробнее')}</h2>
      <div class="prose col">${paras(d.background)}</div>
    </section>
    <section class="pl-section pl-two">
      <div class="lookfor"><h4>${ui('look_for')}</h4><ol>${t(d.lookFor).map((x) => `<li>${x}</li>`).join('')}</ol></div>
      <aside class="erik"><h4>${ui('for_erik')}</h4>${paras(d.erik)}</aside>
    </section>
    <section class="pl-section">
      <h2>${L('Legend and fact', 'Легенда и факт')}</h2>
      <div class="versus">${d.versus.map((v) => `<div><div class="legend"><span class="tag">${ui('legend')}</span>${t(v.legend)}</div><div class="fact"><span class="tag">${ui('fact')}</span>${t(v.fact)}</div></div>`).join('')}</div>
    </section>
    <section class="pl-section pl-two">
      <div><h4>${ui('architecture')}</h4><ul class="prose">${t(d.architecture).map((x) => `<li>${x}</li>`).join('')}</ul></div>
      <div><h4>${ui('fascinating')}</h4><ul class="prose">${t(d.facts).map((x) => `<li>${x}</li>`).join('')}</ul></div>
    </section>
    ${d.photo2 ? figure(d.photo2) : ''}
    <div class="col">${sourcesList(d.sources)}</div>`;
}

function detail(id) {
  if (!guides[id] && !temples[id]) return `<div class="wrap section"><p>${ui('notfound')}</p><a href="#/places">${L('All places', 'Все места')}</a></div>`;
  const i = ORDER.indexOf(id);
  const prev = ORDER[(i - 1 + ORDER.length) % ORDER.length];
  const next = ORDER[(i + 1) % ORDER.length];
  const d = temples[id];
  const v = visits(id);
  return `<article class="wrap place-page">
    <header class="article-head col">
      <p class="kicker"><a href="#/places">${L('All places', 'Все места')}</a> / ${t(groupOf(id)?.name)}</p>
      <h1>${esc(nameOf(id))}</h1>
      ${signName(id) !== nameOf(id) ? `<p class="pl-sign ui">${L('On signs', 'На указателях')}: ${esc(signName(id))}</p>` : ''}
      <p class="lede">${lineOf(id)}</p>
      ${v.length ? `<p class="pl-when ui">${L('When we go', 'Когда мы там')}: ${v.map((x) => `<a href="${x.href}">${ui('day')} ${x.n}, ${esc(x.label)}</a>`).join('')}</p>` : ''}
    </header>
    ${figure(photoId(id), { bleed: true, caption: photoData[photoId(id)] ? undefined : { en: nameOf(id), ru: nameOf(id) } })}
    ${practical(id)}
    ${d ? `<dl class="facts-bar">
      <div><dt>${ui('built')}</dt><dd>${t(d.built)}</dd></div>
      <div><dt>${ui('builder')}</dt><dd>${t(d.builder)}</dd></div>
      <div><dt>${ui('religion')}</dt><dd>${t(d.religion)}</dd></div>
      <div><dt>${ui('purpose')}</dt><dd>${t(d.purpose)}</dd></div>
    </dl>` : ''}
    ${guideHTML(id, { uid: '-page', page: true })}
    ${templeExtra(id)}
    <nav class="next-read pl-next"><a href="#/places/${prev}">${L('Previous', 'Назад')}: ${esc(nameOf(prev))}</a><a href="#/places/${next}">${L('Next', 'Дальше')}: ${esc(nameOf(next))}</a></nav>
  </article>${footer()}`;
}

export function render({ id } = {}) { return id ? detail(id) : index(); }

export function mount(root, { id } = {}) {
  if (id) { store.set(`place:seen:${id}`, true); return; }
  const input = root.querySelector('[data-pl-search]');
  const buttons = [...root.querySelectorAll('[data-pl-group]')];
  let group = store.get('places:group', '');
  const apply = () => {
    const q = input.value.trim().toLowerCase();
    let shown = 0;
    root.querySelectorAll('.pl-group').forEach((sec) => {
      const inGroup = !group || sec.dataset.group === group;
      let n = 0;
      sec.querySelectorAll('.pl-card').forEach((a) => {
        const ok = inGroup && (!q || a.dataset.name.includes(q) || a.textContent.toLowerCase().includes(q));
        a.parentElement.hidden = !ok;
        if (ok) n += 1;
      });
      sec.hidden = n === 0;
      shown += n;
    });
    root.querySelector('.pl-empty').hidden = shown > 0;
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.plGroup === group)));
  };
  buttons.forEach((b) => b.addEventListener('click', () => { group = b.dataset.plGroup; store.set('places:group', group); apply(); }));
  input.addEventListener('input', apply);
  apply();
}
