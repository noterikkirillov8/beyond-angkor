// App shell: hash router, navigation, language switch, offline handling.
import { getLang, setLang, onLangChange, ui } from './i18n.js';
import { icon } from './util.js';
import * as home from './views/home.js';
import * as day from './views/day.js';
import * as discover from './views/discover.js';
import * as journal from './views/journal.js';
import * as info from './views/info.js';
import * as game from './views/game.js';
import * as placesView from './views/places.js';
import * as food from './views/food.js';
import { days } from '../data/trip.js';
import { tripDayNow } from './util.js';
import { bus } from './game/registry.js';
import './game/missions.js';
import * as G from './game/engine.js';
import { gi, L } from './game/ui.js';

const main = document.getElementById('main');
const topbar = document.getElementById('topbar');

// Routes: #/ · #/day/2 · #/day/2/taprohm · #/discover · #/discover/<id> · #/food · #/journal · #/info · #/game
const routes = [
  { re: /^\/?$/, view: home, section: 'home', hero: true },
  { re: /^\/day\/(\d)(?:\/([\w-]+))?$/, view: day, section: 'days', hero: true, params: (m) => ({ n: +m[1], anchor: m[2] }) },
  { re: /^\/days$/, view: day, section: 'days', hero: true, params: () => ({ n: Math.min(Math.max(tripDayNow(days), 1), 6) }) },
  { re: /^\/discover$/, view: discover, section: 'discover' },
  { re: /^\/discover\/([\w-]+)$/, view: discover, section: 'discover', params: (m) => ({ id: m[1] }) },
  { re: /^\/places$/, view: placesView, section: 'places' },
  { re: /^\/places\/([\w-]+)$/, view: placesView, section: 'places', params: (m) => ({ id: m[1] }) },
  { re: /^\/food(?:\/([\w-]+))?$/, view: food, section: 'food', params: (m) => ({ anchor: m[1] }) },
  { re: /^\/journal$/, view: journal, section: 'journal' },
  { re: /^\/info$/, view: info, section: 'info' },
  { re: /^\/game$/, view: game, section: 'game' },
];

const NAV = [
  { section: 'home', href: '#/', label: 'nav_home', icon: icon.trip },
  { section: 'days', href: '#/days', label: 'nav_days', icon: icon.days },
  { section: 'places', href: '#/places', label: 'nav_places', icon: icon.places },
  { section: 'food', href: '#/food', label: 'nav_food', icon: icon.food },
  { section: 'discover', href: '#/discover', label: 'nav_discover', icon: icon.discover },
  { section: 'journal', href: '#/journal', label: 'nav_journal', icon: icon.journal },
  { section: 'info', href: '#/info', label: 'nav_info', icon: icon.info },
];

let current = null;

function renderNav(section) {
  const top = NAV.map((n) => `<a href="${n.href}" ${n.section === section ? 'aria-current="page"' : ''}>${ui(n.label)}</a>`).join('')
    + `<a href="#/game" ${section === 'game' ? 'aria-current="page"' : ''}>${ui('nav_game')}</a>`;
  document.getElementById('mainnav').innerHTML = top;
  document.getElementById('tabbar').innerHTML = NAV.map((n) => `<a href="${n.href}" ${n.section === section ? 'aria-current="page"' : ''}>${n.icon}<span>${ui(n.label)}</span></a>`).join('');
  document.querySelector('.skip').textContent = ui('skip');
  document.querySelectorAll('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === getLang())));
  drawHud();
}

// Erik's trophy counter in the top bar; a dot shows unopened chests.
function drawHud(bump = false) {
  const el = document.getElementById('hud');
  if (!el) return;
  const s = G.get();
  el.innerHTML = `${gi.trophy}<b>${s.trophies}</b>${s.chests.length ? `<span class="hud-dot">${s.chests.length}</span>` : ''}`;
  el.setAttribute('aria-label', `${L('Erik’s game', 'Игра Эрика')}: ${s.trophies} ${L('trophies', 'трофеев')}${s.chests.length ? `, ${s.chests.length} ${L('chests to open', 'сундуков ждут')}` : ''}`);
  if (bump) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
}
window.addEventListener('game:change', () => drawHud(true));

function resolve() {
  const path = decodeURIComponent(location.hash.replace(/^#/, '')) || '/';
  for (const r of routes) {
    const m = path.match(r.re);
    if (m) return { ...r, params: r.params ? r.params(m) : {} };
  }
  return null;
}

async function render({ keepScroll = false } = {}) {
  const r = resolve();
  if (current?.view.unmount) current.view.unmount();
  if (!r) {
    main.innerHTML = `<div class="wrap section"><p class="lede">${ui('notfound')}</p><a class="btn" href="#/">${ui('nav_home')}</a></div>`;
    renderNav('');
    return;
  }
  current = r;
  const y = window.scrollY;
  main.innerHTML = `<div class="${keepScroll ? '' : 'page-enter'}">${r.view.render(r.params)}</div>`;
  renderNav(r.section);
  topbar.dataset.hero = r.hero && main.querySelector('.hero, .dayhero') ? '1' : '';
  if (r.view.mount) await r.view.mount(main.firstElementChild, r.params);
  if (keepScroll) window.scrollTo(0, y);
  else if (r.params.anchor) {
    const target = document.getElementById(r.params.anchor);
    const det = target?.querySelector(':scope > div > details');
    if (det) det.open = true;
    target?.scrollIntoView();
  }
  else window.scrollTo(0, 0);
  onScroll();
  bus.dispatchEvent(new CustomEvent('route', { detail: { section: r.section, params: r.params } }));
}

function onScroll() {
  const overHero = topbar.dataset.hero === '1' && window.scrollY < window.innerHeight * 0.5;
  topbar.classList.toggle('on-hero', overHero);
  topbar.classList.toggle('scrolled', window.scrollY > 8 && !overHero);
}

document.querySelectorAll('.lang button').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
onLangChange(() => render({ keepScroll: true }));
window.addEventListener('hashchange', () => render());
window.addEventListener('app:rerender', () => render({ keepScroll: true }));
window.addEventListener('scroll', onScroll, { passive: true });

// Offline indicator
const off = document.getElementById('offline');
function netState() { off.hidden = navigator.onLine; off.textContent = ui('offline'); }
window.addEventListener('online', netState);
window.addEventListener('offline', netState);

document.documentElement.lang = getLang();
netState();
render();

// Service worker: caches the site and photos so it works with poor signal.
// Skipped on localhost during development unless ?sw=1 is in the URL.
const devHost = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && !/[?&]sw=1/.test(location.search);
if ('serviceWorker' in navigator && location.protocol !== 'file:' && !devHost) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
