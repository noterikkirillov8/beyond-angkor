import { trip, days, overviewPlaces, prepChecklist } from '../../data/trip.js';
import { places } from '../../data/places.js';
import * as G from '../game/engine.js';
import { gi, L, cardHTML } from '../game/ui.js';
import { t, ui } from '../i18n.js';
import { heroMedia, credit, fmtDate, tripDayNow, mapsLink, esc } from '../util.js';
import { mapBlock, mountMaps, unmountMaps } from '../components/map.js';
import { checklist, bindChecklists } from '../components/checklist.js';
import { footer } from './footer.js';

let timer = null;

function countdownParts() {
  const ms = new Date(trip.arrival) - new Date();
  if (ms <= 0) return null;
  const d = Math.floor(ms / 864e5), h = Math.floor((ms % 864e5) / 36e5), m = Math.floor((ms % 36e5) / 6e4);
  return { d, h, m };
}

function countdownHTML() {
  const now = tripDayNow(days);
  if (now >= 1 && now <= 6) return `<div class="countdown-label">${ui('during_trip')} ${now}</div><a class="btn" href="#/day/${now}">${ui('open_today')}</a>`;
  const c = countdownParts();
  if (!c) return `<div class="countdown-label">${ui('after_trip')}</div>`;
  return `<div class="countdown-label">${ui('countdown_until')}</div>
    <div class="countdown" role="timer" aria-live="off"><div><b>${c.d}</b><small>${ui('days')}</small></div><div><b>${String(c.h).padStart(2, '0')}</b><small>${ui('hours')}</small></div><div><b>${String(c.m).padStart(2, '0')}</b><small>${ui('minutes')}</small></div></div>`;
}

export function render() {
  const now = tripDayNow(days);
  const hotel = places[trip.hotel.place];
  const lines = t(trip.titleLines);
  return `
  <section class="hero">
    ${heroMedia('hero', 'Angkor Wat')}
    ${credit('hero') ? `<p class="hero-credit">${credit('hero')}</p>` : ''}
    <div class="hero-inner">
      <h1>${lines.map((l) => `<span class="line"><span>${l}</span></span>`).join(' ')}</h1>
      <p class="sub">${t(trip.subtitle)}</p>
      <div class="hero-meta">
        <div class="dates">${t(trip.dates)}<br><span class="ui small" style="color:#D8CFBE">Siem Reap, Cambodia</span></div>
        <div class="cd" id="cd">${countdownHTML()}</div>
      </div>
    </div>
  </section>

  <section class="section"><div class="wrap intro-grid">
    <div>
      <p class="kicker">${t({ en: 'A family travel companion', ru: 'Семейный путеводитель' })}</p>
      <div class="prose">${t(trip.intro).map((p, i) => `<p class="${i === 0 ? 'lede' : ''}">${p}</p>`).join('')}</div>
      <h3 style="margin-top:2rem">${ui('family_title')}</h3>
      <ul class="family">${trip.family.map((f) => `<li><span class="initial" aria-hidden="true">${t(f.name)[0]}</span><div><b>${t(f.name)}</b><span>${t(f.note)}</span></div></li>`).join('')}</ul>
    </div>
    <aside class="hotel">
      <p class="kicker" style="color:var(--gold-soft)">${ui('hotel_title')}</p>
      <h3>${esc(hotel.name)}</h3>
      <p>${t(trip.hotel.text)}</p>
      <dl>
        <dt>${t({ en: 'Nights', ru: 'Ночи' })}</dt><dd>${t({ en: '2–7 December (5 nights)', ru: '2–7 декабря (5 ночей)' })}</dd>
        ${hotel.address ? `<dt>${t({ en: 'Address', ru: 'Адрес' })}</dt><dd>${esc(hotel.address)}</dd>` : ''}
        ${hotel.phone ? `<dt>${ui('call')}</dt><dd><a href="tel:${hotel.phone.replace(/\s/g, '')}">${esc(hotel.phone)}</a></dd>` : ''}
      </dl>
      <p style="margin-top:1rem" class="ui"><a href="${mapsLink(hotel)}" target="_blank" rel="noopener">${ui('directions')}</a>${hotel.web ? ` &nbsp; <a href="${hotel.web}" target="_blank" rel="noopener">${ui('website')}</a>` : ''}</p>
    </aside>
  </div></section>

  <section class="section"><div class="wrap">
    <h2>${ui('six_days')}</h2>
    <ol class="dayindex">${days.map((d) => `<li><a href="#/day/${d.n}"><span class="num">${d.n}</span><span><span class="t">${t(d.title)}</span><span class="d">${fmtDate(d.date, { weekday: 'long', day: 'numeric', month: 'long' })}</span></span>${now === d.n ? `<span class="today">${ui('today')}</span>` : ''}</a></li>`).join('')}</ol>
  </div></section>

  <section class="section"><div class="wrap">
    <h2>${ui('overview_map')}</h2>
    <p class="muted ui small">${ui('overview_map_note')}</p>
    ${mapBlock('overview', overviewPlaces)}
  </div></section>

  <section class="section"><div class="wrap split">
    <div>
      <h2>${ui('prep_title')}</h2>
      <p class="muted">${ui('prep_note')}</p>
    </div>
    <div>${checklist('prep', prepChecklist)}</div>
  </div></section>

  <section class="section"><div class="wrap">${gameTeaser()}</div></section>
  ${footer()}`;
}

export function mount(root) {
  mountMaps(root);
  bindChecklists(root, { prep: prepChecklist });
  clearInterval(timer);
  timer = setInterval(() => { const el = document.getElementById('cd'); if (el) el.innerHTML = countdownHTML(); }, 30000);
}

export function unmount() { clearInterval(timer); unmountMaps(); }

function gameTeaser() {
  const s = G.get();
  const r = G.rank(s.trophies);
  const p = G.progress(s);
  const show = G.deck(s).slice(0, 4);
  return `<div class="g-teaser">
    <div>
      <p class="g-kicker">${L('For Erik', 'Для Эрика')}</p>
      <h2>${L('Guardians of Angkor', 'Стражи Ангкора')}</h2>
      <p>${L('A card game that is played at the real temples. Every temple has a mission: find, count, answer. Complete it to open a chest of cards, then use them in two-minute shrine battles.', 'Карточная игра, в которую играют в настоящих храмах. В каждом храме есть миссия: найди, посчитай, ответь. Выполни её, открой сундук с картами и сражайся ими в двухминутных битвах святилищ.')}</p>
      <div class="g-teaser-stats"><span>${gi.trophy}${s.trophies} · ${t(r.current.name)}</span><span>${gi.lotus}${p.lotuses}/${p.total}</span><span>${gi.eye}${p.cards}/${p.allCards} ${L('cards', 'карт')}</span></div>
      <a class="g-btn gold" href="#/game">${gi.sword}${s.trophies ? L('Continue', 'Продолжить') : L('Start playing', 'Начать игру')}</a>
    </div>
    <div class="g-teaser-cards" aria-hidden="true">${show.map((id) => cardHTML(id, { size: 'm', s, button: false })).join('')}</div>
  </div>`;
}
