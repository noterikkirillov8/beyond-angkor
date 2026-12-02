import { days } from '../../data/trip.js';
import { places } from '../../data/places.js';
import { temples } from '../../data/temples.js';
import { articles } from '../../data/articles.js';
import { t, ui } from '../i18n.js';
import { esc, icon, heroMedia, credit, figure, paras, fmtDate, mapsLink, tripDayNow } from '../util.js';
import { checklist, bindChecklists } from '../components/checklist.js';
import { mapBlock, mountMaps, unmountMaps } from '../components/map.js';
import { blocks, sourcesList } from '../components/blocks.js';
import { bindTimelines } from '../components/timeline.js';
import { bindWatermaps } from '../components/watermap.js';
import { store } from '../store.js';
import { mountSlots } from '../game/registry.js';
import { footer } from './footer.js';
import { guideHTML, guideDetails, hasGuide } from '../components/guide.js';
import { restaurants } from '../../data/restaurants.js';

// The restaurant guide entry for an event, if we eat there.
const foodFor = (ev) => restaurants.find((r) => r.when?.ev === ev.id);

// Extra place guides shown inside an event, beyond the event's own place.
const EVENT_GUIDES = { 'd1-walk': ['siemreap', 'kandal', 'madeincambodia', 'oldmarket'] };
// Each guide appears once in the whole trip: at the first event that visits the place.
const FIRST = {};
for (const d of days) for (const ev of d.events) {
  for (const id of [...(EVENT_GUIDES[ev.id] || []), ...(ev.place && !ev.temples ? [ev.place] : [])]) if (!FIRST[id]) FIRST[id] = ev.id;
}
function eventGuides(ev) {
  return guideDetails(Object.keys(FIRST).filter((id) => FIRST[id] === ev.id && !temples[id] && hasGuide(id)));
}

const MODE_ICON = { drive: icon.car, walk: icon.walk, boat: icon.boat };

function travelLine(tr) {
  if (!tr) return '';
  const [a, b] = tr.mins;
  return `<div class="travel">${MODE_ICON[tr.mode] || icon.car}<span>${ui(tr.mode)} ≈ ${a}–${b} ${ui('min')} ${t(tr.from)}</span></div>`;
}

function placeLinks(p) {
  if (!p) return '';
  return `<div class="row">${esc(p.name)}
    <a href="${mapsLink(p)}" target="_blank" rel="noopener">${ui('directions')}</a>
    ${p.web ? `<a href="${p.web}" target="_blank" rel="noopener">${ui('website')}</a>` : ''}
    ${p.phone ? `<a href="tel:${p.phone.replace(/\s/g, '')}">${ui('call')}</a>` : ''}</div>`;
}

function eventHTML(ev, day) {
  const p = places[ev.place];
  const food = foodFor(ev);
  return `<li class="ev" id="ev-${ev.id}">
    <div class="time">${t(ev.time)}</div>
    <div>
      ${ev.travel ? travelLine(ev.travel).replace('class="travel"', 'class="travel" style="margin-left:0"') : ''}
      <details>
        <summary>
          <span class="title">${t(ev.title)}</span>${icon.chev}
          ${ev.who ? `<span class="who">${t(ev.who)}</span>` : ''}
        </summary>
        <div class="body">
          ${placeLinks(p)}
          ${paras(ev.text)}
          ${p?.hours ? `<p class="ui small muted">${t(p.hours)}</p>` : ''}
          ${ev.note ? `<p class="tip">${t(ev.note)}</p>` : ''}
          ${food ? `<p class="ui"><a href="#/food/${food.id}">${t({ en: 'Restaurant guide: what to order, rating, prices', ru: 'Ресторанный гид: что заказать, рейтинг, цены' })}</a></p>` : ''}
          ${eventGuides(ev)}
          ${ev.temples ? `<p class="ui">${ev.temples.map((id) => `<a href="#/day/${day.n}/${id}">${ui('read_more')}: ${temples[id].name}</a>`).join('<br>')}</p>` : ''}
          <div class="game-slot" data-slot="event:${ev.id}"></div>
        </div>
      </details>
    </div>
  </li>`;
}

function dossier(id, dayN) {
  const d = temples[id];
  return `<article class="dossier" id="${id}">
    <div class="dossier-head"><p class="kicker">${t(d.built)}</p><h3>${d.name}</h3><p class="lede">${t(d.lede)}</p></div>
    ${figure(d.photo, { bleed: true })}
    <dl class="facts-bar">
      <div><dt>${ui('built')}</dt><dd>${t(d.built)}</dd></div>
      <div><dt>${ui('builder')}</dt><dd>${t(d.builder)}</dd></div>
      <div><dt>${ui('religion')}</dt><dd>${t(d.religion)}</dd></div>
      <div><dt>${ui('purpose')}</dt><dd>${t(d.purpose)}</dd></div>
    </dl>
    <div class="dossier-grid">
      <div class="prose">${paras(d.background)}
        <div class="lookfor"><h4>${ui('look_for')}</h4><ol>${t(d.lookFor).map((x) => `<li>${x}</li>`).join('')}</ol></div>
      </div>
      <aside class="erik"><h4>${ui('for_erik')}</h4>${paras(d.erik)}</aside>
    </div>
    ${guideHTML(id)}
    <div class="versus">${d.versus.map((v) => `<div><div class="legend"><span class="tag">${ui('legend')}</span>${t(v.legend)}</div><div class="fact"><span class="tag">${ui('fact')}</span>${t(v.fact)}</div></div>`).join('')}</div>
    <details class="more">
      <summary>${t({ en: 'Architecture and surprising facts', ru: 'Архитектура и удивительные факты' })}</summary>
      <div class="prose">
        <h4>${ui('architecture')}</h4><ul>${t(d.architecture).map((x) => `<li>${x}</li>`).join('')}</ul>
        <h4>${ui('fascinating')}</h4><ul>${t(d.facts).map((x) => `<li>${x}</li>`).join('')}</ul>
        ${d.photo2 ? figure(d.photo2) : ''}
        ${sourcesList(d.sources)}
      </div>
    </details>
    <div class="game-slot" data-slot="place:${id}"></div>
  </article>`;
}

function optionsHTML(day) {
  const choice = store.get('day4:choice', null);
  const active = store.get('day4:tab', choice || day.options[0].id);
  return `<section class="section" id="routes"><div class="wrap">
    <h2>${t({ en: 'Three ways to spend the day', ru: 'Три варианта этого дня' })}</h2>
    <p class="muted">${ui('options_note')}</p>
    ${guideDetails(['lidarlab'], { label: t({ en: 'Before you go: the lost city on Kulen and the laser scan that found it', ru: 'Перед поездкой: затерянный город на Кулене и лазерная съёмка, которая его нашла' }) })}
    <div class="options-tabs" role="tablist">${day.options.map((o) => `<button type="button" role="tab" aria-selected="${o.id === active}" aria-controls="opt-${o.id}" data-opt="${o.id}">${t({ en: 'Option', ru: 'Вариант' })} ${o.id}${choice === o.id ? ` — ${ui('chosen')}` : ''}</button>`).join('')}</div>
    ${day.options.map((o) => `<div class="option-panel" role="tabpanel" id="opt-${o.id}" ${o.id === active ? '' : 'hidden'}>
      <h3>${t(o.title)}</h3>
      <p class="lede" style="font-size:1.1rem">${t(o.summary)}</p>
      <ol class="stops">${o.stops.map((s, i) => `<li><div><span>${t(s.text)}</span>${o.stops.findIndex((x) => x.place === s.place) === i ? guideDetails([s.place], { uid: `-${o.id}` }) : ''}</div></li>`).join('')}</ol>
      <p class="ui small"><strong>${t({ en: 'Timing', ru: 'Время' })}:</strong> ${t(o.timing)}</p>
      <p class="tip">${t(o.note)}</p>
      <div class="option-actions">
        ${choice === o.id ? `<span class="chosen-note">${ui('chosen')}</span><button type="button" class="btn ghost small" data-unchoose>${t({ en: 'Undo choice', ru: 'Отменить выбор' })}</button>` : `<button type="button" class="btn" data-choose="${o.id}">${ui('choose_option')}</button>`}
      </div>
    </div>`).join('')}
    <h4 style="margin-top:1.6rem">${ui('our_notes')}<span class="saved" id="notes-saved">${ui('saved')}</span></h4>
    <textarea class="note-field" id="day4-notes" placeholder="${t({ en: 'Pros, cons, what the guide said…', ru: 'Плюсы, минусы, что сказал гид…' })}">${esc(store.get('notes:day4', ''))}</textarea>
  </div></section>`;
}

function dayMapPlaces(day) {
  if (!day.options) return day.map;
  const choice = store.get('day4:choice', null);
  const o = day.options.find((x) => x.id === choice);
  if (!o) return day.map;
  return [...new Set(['treeline', ...o.stops.map((s) => s.place), 'watdamnak'])];
}

export function render({ n }) {
  const day = days.find((d) => d.n === n);
  if (!day) return `<div class="wrap section"><p>${ui('notfound')}</p></div>`;
  const prev = days.find((d) => d.n === n - 1);
  const next = days.find((d) => d.n === n + 1);
  const templeIds = day.events.flatMap((e) => e.temples || []);
  const weekdayDate = fmtDate(day.date, { weekday: 'long', day: 'numeric', month: 'long' });
  return `
  <section class="dayhero">
    ${heroMedia(day.photo, t(day.title))}
    ${credit(day.photo) ? `<p class="hero-credit">${credit(day.photo)}</p>` : ''}
    <div class="hero-inner">
      <p class="when">${ui('day')} ${day.n}, ${weekdayDate}</p>
      <h1>${t(day.title)}</h1>
      <p class="sub">${t(day.sub)}</p>
    </div>
  </section>
  <div class="wrap">
    <nav class="daystrip" aria-label="${ui('nav_days')}">${days.map((d) => `<a href="#/day/${d.n}" ${d.n === n ? 'aria-current="page"' : ''}>${ui('day')} ${d.n}</a>`).join('')}</nav>
  </div>

  ${day.options ? optionsHTML(day) : ''}

  <section class="section"><div class="wrap">
    <div class="split" style="align-items:start">
      <div>
        <h2>${t({ en: 'The plan', ru: 'План' })}</h2>
        ${day.guide ? `<p class="lede" style="font-size:1.1rem">${t(day.guide)}</p>` : ''}
        <ol class="spine">${day.events.map((e) => eventHTML(e, day)).join('')}</ol>
      </div>
      <div>
        <h2>${ui('day_map')}</h2>
        ${mapBlock('day' + n, dayMapPlaces(day), { numbered: !!day.numbered })}
        <div class="aside-box" style="margin-top:2rem">
          <h3>${ui('checklist_day')}</h3>
          ${checklist('day' + n, day.checklist)}
        </div>
      </div>
    </div>
  </div></section>

  <div class="game-slot" data-slot="missions:${n}"></div>

  ${templeIds.length ? `<section class="section"><div class="wrap">
    <h2>${t({ en: 'The temple dossiers', ru: 'Досье храмов' })}</h2>
    <p class="muted">${t({ en: 'Read one the evening before, and the “For Erik” box on site.', ru: 'Читайте досье накануне вечером, а блок «Для Эрика» — на месте.' })}</p>
    ${templeIds.map((id) => dossier(id, n)).join('')}
  </div></section>` : ''}

  ${day.reads?.length ? `<section class="section"><div class="wrap">
    <h2>${t({ en: 'Reading for today', ru: 'Почитать сегодня' })}</h2>
    ${day.reads.filter((id) => articles[id]).map((id) => {
      const a = articles[id];
      return `<details class="read"><summary><span class="t">${t(a.title)}</span><span class="d">${t(a.dek)}</span>${icon.chev}</summary>
        <div class="prose read-body">${blocks(a.body)}${sourcesList(a.sources)}<p class="ui"><a href="#/discover/${a.id}">${t({ en: 'Open as a full page', ru: 'Открыть отдельной страницей' })}</a></p></div></details>`;
    }).join('')}
  </div></section>` : ''}

  <div class="wrap"><div class="game-slot" data-slot="day:${n}"></div>
    <nav class="pager" aria-label="${t({ en: 'Day navigation', ru: 'Навигация по дням' })}">
      ${prev ? `<a href="#/day/${prev.n}"><small>${ui('prev_day')}</small><span>${t(prev.title)}</span></a>` : '<span></span>'}
      ${next ? `<a class="next" href="#/day/${next.n}"><small>${ui('next_day')}</small><span>${t(next.title)}</span></a>` : `<a class="next" href="#/journal"><small>${ui('nav_journal')}</small><span>${ui('journal_title')}</span></a>`}
    </nav>
  </div>
  ${footer()}`;
}

export function mount(root, { n }) {
  const day = days.find((d) => d.n === n);
  if (!day) return;
  bindChecklists(root, { ['day' + n]: day.checklist });
  mountMaps(root);
  bindTimelines(root);
  bindWatermaps(root);
  mountSlots(root);
  root.querySelector('.daystrip [aria-current]')?.scrollIntoView({ inline: 'center', block: 'nearest' });

  if (day.options) {
    root.addEventListener('click', (e) => {
      const tab = e.target.closest('[data-opt]');
      if (tab) {
        store.set('day4:tab', tab.dataset.opt);
        root.querySelectorAll('[data-opt]').forEach((b) => b.setAttribute('aria-selected', String(b === tab)));
        root.querySelectorAll('.option-panel').forEach((p) => { p.hidden = p.id !== 'opt-' + tab.dataset.opt; });
      }
      const ch = e.target.closest('[data-choose]');
      if (ch) { store.set('day4:choice', ch.dataset.choose); store.set('day4:tab', ch.dataset.choose); rerender(); }
      if (e.target.closest('[data-unchoose]')) { store.remove('day4:choice'); rerender(); }
    });
    const ta = root.querySelector('#day4-notes');
    let tmr;
    ta?.addEventListener('input', () => {
      clearTimeout(tmr);
      tmr = setTimeout(() => {
        store.set('notes:day4', ta.value);
        const s = root.querySelector('#notes-saved'); s.classList.add('show'); setTimeout(() => s.classList.remove('show'), 1200);
      }, 400);
    });
  }
}

function rerender() { window.dispatchEvent(new Event('app:rerender')); }

export function unmount() { unmountMaps(); }
