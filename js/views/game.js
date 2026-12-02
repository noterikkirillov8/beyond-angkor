// Guardians of Angkor — Erik's game hub: battle, cards, missions, trophy road.
import { cards, RARITY, KIND } from '../../data/erik-cards.js';
import { missions, road } from '../../data/erik-quests.js';
import { days } from '../../data/trip.js';
import { t } from '../i18n.js';
import { store } from '../store.js';
import * as G from '../game/engine.js';
import { L, gi, cardHTML, lotusRow, chestSVG, cardModal, openChestFlow, sfx } from '../game/ui.js';
import { startDuel } from '../game/duel.js';
import { footer } from './footer.js';

const TABS = [
  { id: 'battle', label: () => L('Battle', 'Битва'), icon: gi.sword },
  { id: 'cards', label: () => L('Cards', 'Карты'), icon: gi.lotus },
  { id: 'missions', label: () => L('Missions', 'Миссии'), icon: gi.pin },
  { id: 'road', label: () => L('Trophy road', 'Путь трофеев'), icon: gi.trophy },
];
const ORDER = { legendary: 0, epic: 1, rare: 2, common: 3 };

function rankBar(s) {
  const r = G.rank(s.trophies);
  const pct = r.next ? Math.round(((s.trophies - r.current.at) / (r.next.at - r.current.at)) * 100) : 100;
  return `<div class="gh-rank">
    <div class="rank-badge">${gi.trophy}<b>${s.trophies}</b></div>
    <div class="gh-rank-txt"><small>${L('Rank', 'Ранг')} ${r.index + 1} / ${road.length}</small><b>${t(r.current.name)}</b>
      <span class="gh-bar"><i style="width:${pct}%"></i></span>
      <small>${r.next ? `${r.next.at - s.trophies} ${L('trophies to', 'трофеев до ранга')} «${t(r.next.name)}»` : L('Highest rank reached', 'Высший ранг достигнут')}</small></div>
  </div>`;
}

function battleTab(s) {
  const p = G.progress(s);
  const slots = Array.from({ length: G.MAX_SLOTS }, (_, i) => s.chests[i]);
  const d = s.duels;
  return `<div class="gh-arena">
      <svg class="gh-arena-art" viewBox="0 0 400 140" aria-hidden="true">
        <path d="M200 10l10 20h-20zM186 32h28l5 18h-38zM176 52h48l6 22h-60zM160 76h80l8 30h-96z"/>
        <path d="M60 60l7 14H53zM50 76h20l4 12H46zM42 90h36l5 16H37zM330 60l7 14h-14zM320 76h20l4 12h-28zM312 90h36l5 16h-46z"/>
        <path d="M0 112h400v28H0z" class="moat"/><path d="M0 120c40-8 80 8 120 0s80 8 120 0 80 8 120 0 40 4 40 4" class="wave"/>
      </svg>
      ${rankBar(s)}
      <button class="g-btn gold big gh-play" type="button" data-battle>${gi.sword}<span>${L('Battle', 'В бой')}</span></button>
      <p class="gh-record">${L('Wins', 'Победы')} <b>${d.w}</b> · ${L('Draws', 'Ничьи')} <b>${d.d}</b> · ${L('Losses', 'Поражения')} <b>${d.l}</b>${d.streak > 1 ? ` · ${L('Streak', 'Серия')} <b>${d.streak}</b>` : ''}</p>
    </div>
    <h3 class="gh-h">${L('Chests', 'Сундуки')}</h3>
    <div class="gh-slots">${slots.map((c) => c
      ? `<button class="gh-slot full k-${c.kind}" type="button" data-chest="${c.id}">${chestSVG(c.kind)}<b>${t(G.CHESTS[c.kind].name)}</b><small>${L('Tap to open', 'Нажми, чтобы открыть')}</small></button>`
      : `<div class="gh-slot empty"><span>${L('Empty slot', 'Пустое место')}</span></div>`).join('')}</div>
    <p class="gh-note">${L('Missions at the temples give the best chests and the only way to find new cards. Battle wins give wooden chests while a slot is free.', 'Миссии в храмах дают лучшие сундуки и единственный способ найти новые карты. Победы в бою дают деревянные сундуки, пока есть свободное место.')}</p>
    <div class="gh-stats">
      <div>${gi.lotus}<b>${p.lotuses}</b><small>${L('of', 'из')} ${p.total} ${L('lotuses', 'лотосов')}</small></div>
      <div>${gi.eye}<b>${p.cards}</b><small>${L('of', 'из')} ${p.allCards} ${L('cards', 'карт')}</small></div>
      <div>${gi.trophy}<b>${d.best || s.trophies}</b><small>${L('best', 'рекорд')}</small></div>
    </div>`;
}

function cardsTab(s) {
  const deck = G.deck(s);
  const all = Object.keys(cards).sort((a, b) => {
    const ha = s.cards[a] ? 0 : 1; const hb = s.cards[b] ? 0 : 1;
    return ha - hb || ORDER[cards[a].rarity] - ORDER[cards[b].rarity] || cards[a].cost - cards[b].cost;
  });
  const avg = deck.length ? (deck.reduce((a, id) => a + cards[id].cost, 0) / deck.length).toFixed(1) : '0';
  return `<h3 class="gh-h">${L('Battle deck', 'Боевая колода')} <small>${deck.length}/8 · ${L('average cost', 'средняя стоимость')} ${avg} ${gi.drop}</small></h3>
    <div class="gh-deck">${Array.from({ length: 8 }, (_, i) => deck[i] ? cardHTML(deck[i], { size: 'm', s }) : '<div class="gcard sz-m empty-slot" aria-hidden="true"></div>').join('')}</div>
    <p class="gh-note">${L('Tap a card to read its fact, see its level, or swap it in or out of the deck.', 'Нажми на карту, чтобы прочитать факт, посмотреть уровень или добавить её в колоду.')}</p>
    <h3 class="gh-h">${L('Collection', 'Коллекция')} <small>${G.owned(s).length}/${all.length}</small></h3>
    <div class="gh-coll">${all.map((id) => cardHTML(id, { size: 'm', s, tag: deck.includes(id) ? `<span class="gc-indeck">${gi.check}<span class="sr-only">${L('In deck', 'В колоде')}</span></span>` : '' })).join('')}</div>
    <details class="gh-legend"><summary>${L('What the cards do', 'Что делают карты')}</summary>
      <dl>
        <div><dt>${t(KIND.strike)}</dt><dd>${L('Damage to the shrine you tap.', 'Урон святилищу, на которое нажмёшь.')}</dd></div>
        <div><dt>${t(KIND.sweep)}</dt><dd>${L('Smaller damage to every open shrine.', 'Меньший урон всем открытым святилищам.')}</dd></div>
        <div><dt>${t(KIND.pierce)}</dt><dd>${L('Hits even the protected Great Shrine.', 'Бьёт даже по защищённому Великому святилищу.')}</dd></div>
        <div><dt>${t(KIND.heal)}</dt><dd>${L('Repairs your weakest tower.', 'Чинит твою самую слабую башню.')}</dd></div>
        <div><dt>${t(KIND.shield)}</dt><dd>${L('Blocks the guardian’s next strikes.', 'Блокирует следующие удары стража.')}</dd></div>
        <div><dt>${t(KIND.energy)}</dt><dd>${L('Gives energy back at once.', 'Сразу возвращает энергию.')}</dd></div>
        <div><dt>${t(KIND.king)}</dt><dd>${L('Damage plus the same amount of repair.', 'Урон и столько же ремонта.')}</dd></div>
      </dl>
      <p>${L('Copies from chests level cards up: 2, 4, 8 and 16 copies. Each level adds 10% power.', 'Копии из сундуков повышают уровень карты: 2, 4, 8 и 16 копий. Каждый уровень добавляет 10% силы.')}
      ${Object.entries(RARITY).map(([k, v]) => `<span class="r-chip r-${k}">${t(v)}</span>`).join(' ')}</p>
    </details>`;
}

function missionsTab(s) {
  const choice = store.get('day4:choice', null);
  return days.map((d) => {
    const list = missions.filter((m) => m.day === d.n);
    if (!list.length) return '';
    const got = list.reduce((a, m) => a + G.lotus(m.id, s), 0);
    return `<section class="gh-day">
      <h3 class="gh-h"><a href="#/day/${d.n}">${L('Day', 'День')} ${d.n} · ${t(d.title)}</a> <small>${got}/${list.length * 3} ${gi.lotus}</small></h3>
      ${d.n === 4 ? `<p class="gh-note">${choice ? L(`Route ${choice} is chosen; other routes’ missions stay here in case plans change.`, `Выбран маршрут ${choice}; миссии других маршрутов остаются здесь на случай, если планы изменятся.`) : L('Pick one route for the day. Only its missions can be done on site.', 'В этот день выбирается один маршрут. На месте можно сделать только его миссии.')}</p>` : ''}
      <ul class="gh-mlist">${list.map((m) => {
        const n = G.lotus(m.id, s);
        const href = `#/day/${m.day}/${m.slot.startsWith('place:') ? m.slot.slice(6) : 'mission-' + m.id}`;
        const off = d.n === 4 && choice && m.option && !m.option.includes(choice);
        return `<li class="${n === 3 ? 'done' : ''} ${off ? 'off' : ''}"><a href="${href}">
          <span class="gh-m-chest">${chestSVG(m.chest, { open: !!s.missionChest[m.id] })}</span>
          <span class="gh-m-t"><b>${t(m.title)}</b><small>${m.cards.length ? `${m.cards.length} ${L(m.cards.length === 1 ? 'card to find' : 'cards to find', m.cards.length === 1 ? 'карта' : 'карты')}` : L('copies of your cards', 'копии твоих карт')}${m.optional ? ` · ${L('if there is time', 'если будет время')}` : ''}${m.option ? ` · ${L('route', 'маршрут')} ${m.option.join('/')}` : ''}</small></span>
          ${lotusRow(n)}</a></li>`;
      }).join('')}</ul></section>`;
  }).join('');
}

function roadTab(s) {
  const r = G.rank(s.trophies);
  return `<ol class="gh-road">${road.map((x, k) => `<li class="${k < r.index ? 'past' : k === r.index ? 'now' : ''}">
    <span class="gh-road-at">${gi.trophy}${x.at}</span>
    <span class="gh-road-t"><b>${t(x.name)}</b>${x.chest ? `<small>${t(G.CHESTS[x.chest].name)}</small>` : ''}</span>
    ${x.chest ? `<span class="gh-road-chest">${chestSVG(x.chest, { open: s.road.includes(k) })}</span>` : ''}</li>`).reverse().join('')}</ol>
    <p class="gh-note">${L('Trophies come from quests, check-ins, photo proofs and battles. Once you reach a rank you never drop below it.', 'Трофеи дают задания, отметки на месте, фото-доказательства и бои. Достигнутый ранг не теряется.')}</p>`;
}

function parents(s) {
  return `<details class="gh-parents"><summary>${L('For parents: how the game works', 'Для родителей: как устроена игра')}</summary>
    <div class="prose">
      <p>${L('Every temple and most stops have a mission for Erik with three quests: find something, count something, answer a question or tell a legend from a fact. All answers come from the dossiers and articles on this site and their sources. Count quests accept any honest count. Three quests earn three lotuses and open the mission’s chest, which holds the cards for that place.', 'У каждого храма и почти у каждой остановки есть миссия для Эрика из трёх заданий: найти, посчитать, ответить на вопрос или отличить легенду от факта. Все ответы взяты из досье и статей этого сайта и их источников. В заданиях на счёт принимается любой честный ответ. Три задания — три лотоса и сундук миссии с картами этого места.')}</p>
      <p>${L('The cards power a short shrine battle (two minutes) with a temple riddle every 15 seconds. It needs no internet once the site is saved for offline use.', 'Карты нужны для короткой битвы святилищ (две минуты), где каждые 15 секунд появляется храмовая загадка. После сохранения сайта для офлайна интернет не нужен.')}</p>
      <p>${L('The game is our own design. It borrows familiar mechanics of card battle games (cards, rarity, levels, chests, trophies) but its names, art and rules are original. Progress is stored only on this phone and is included in the journal backup.', 'Игра придумана нами. Она использует знакомые механики карточных боёв (карты, редкость, уровни, сундуки, трофеи), но названия, рисунки и правила — свои. Прогресс хранится только на этом телефоне и входит в резервную копию дневника.')}</p>
      <p>${L('Card pictures are photographs from Wikimedia Commons; each card shows its author and licence. Cards without a suitable licensed photo, and the heroes on the battlefield, are our own drawings.', 'Картинки на картах — фотографии из Викисклада; у каждой карты указаны автор и лицензия. Карты без подходящего свободного фото и герои на поле боя нарисованы нами.')}</p>
    </div>
    <div class="gh-settings">
      <button class="g-btn ghost sm" type="button" data-sound>${s.sound ? gi.sound : gi.mute} ${s.sound ? L('Sound on', 'Звук включён') : L('Sound off', 'Звук выключен')}</button>
      <button class="g-btn ghost sm danger" type="button" data-reset>${L('Reset game progress', 'Сбросить прогресс игры')}</button>
    </div></details>`;
}

function body(tab, s) {
  return { battle: battleTab, cards: cardsTab, missions: missionsTab, road: roadTab }[tab](s);
}

export function render() {
  const s = G.get();
  const tab = store.get('game:tab', 'battle');
  return `<section class="ghub"><div class="wrap">
    <header class="gh-head">
      <p class="g-kicker">${L('Erik’s game', 'Игра Эрика')}</p>
      <h1 class="g-title">${L('Guardians of Angkor', 'Стражи Ангкора')}</h1>
      <p class="gh-sub">${L('Complete missions at the real temples, collect cards and win shrine battles.', 'Выполняй миссии в настоящих храмах, собирай карты и побеждай в битвах святилищ.')}</p>
    </header>
    <nav class="gh-tabs" role="tablist">${TABS.map((x) => `<button type="button" role="tab" data-tab="${x.id}" aria-selected="${x.id === tab}">${x.icon}<span>${x.label()}</span>${x.id === 'battle' && s.chests.length ? `<i class="gh-dot">${s.chests.length}</i>` : ''}${x.id === 'cards' && s.newCards?.length ? `<i class="gh-dot">${s.newCards.length}</i>` : ''}</button>`).join('')}</nav>
    <div class="gh-body" role="tabpanel">${body(tab, s)}</div>
    ${parents(s)}
  </div></section>${footer()}`;
}

export function mount(root) {
  const redraw = () => {
    const y = window.scrollY;
    const fresh = document.createElement('div');
    fresh.innerHTML = render();
    root.querySelector('.ghub').replaceWith(fresh.querySelector('.ghub'));
    window.scrollTo(0, y);
  };
  root.addEventListener('click', (e) => {
    const tab = e.target.closest('[data-tab]');
    if (tab) { store.set('game:tab', tab.dataset.tab); sfx('play'); redraw(); return; }
    if (e.target.closest('[data-battle]')) { startDuel({ onExit: redraw }); return; }
    const ch = e.target.closest('[data-chest]');
    if (ch) { openChestFlow(ch.dataset.chest, { onDone: redraw }); return; }
    const card = e.target.closest('[data-card]');
    if (card) { cardModal(card.dataset.card, { onChange: redraw }); setTimeout(redraw, 50); return; }
    if (e.target.closest('[data-sound]')) { G.setSound(!G.get().sound); redraw(); return; }
    if (e.target.closest('[data-reset]')) {
      if (confirm(L('Erase all of Erik’s game progress on this phone? Journal photos stay.', 'Стереть весь прогресс игры Эрика на этом телефоне? Фото в дневнике останутся.'))) { G.reset(); redraw(); }
    }
  });
}
