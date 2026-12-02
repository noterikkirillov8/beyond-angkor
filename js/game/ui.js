// Guardians of Angkor — shared visuals: icons, card faces, chests, pop-ups, sound.
import { cards, RARITY, KIND } from '../../data/erik-cards.js';
import { missions } from '../../data/erik-quests.js';
import { photoData } from '../../data/photos.js';
import { t } from '../i18n.js';
import { esc, credit } from '../util.js';
import * as G from './engine.js';
import { modelSVG } from './models.js';

export const L = (en, ru) => t({ en, ru });

// ---------------------------------------------------------------- icons
export const gi = {
  trophy: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h10v4.5a5 5 0 01-10 0z" fill="currentColor"/><path d="M7 6H4.5a2.5 2.5 0 002.8 3.5M17 6h2.5a2.5 2.5 0 01-2.8 3.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M10.5 13.2h3l.6 3.3h-4.2zM8 19.5h8l-.8-3H8.8z" fill="currentColor"/></svg>',
  lotus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4c2 2.4 2.6 5.2 0 9.5C9.4 9.2 10 6.4 12 4z"/><path d="M12 13.5c-1.4-3.3-4-5-7-5 .2 3.8 2.6 6.3 7 6.6"/><path d="M12 13.5c1.4-3.3 4-5 7-5-.2 3.8-2.6 6.3-7 6.6"/><path d="M4 16.5c2.4 2.3 13.6 2.3 16 0" fill="none" stroke-width="1.5"/></svg>',
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0113 0c0 4.8-6.5 11-6.5 11z" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="10" r="2.3" fill="currentColor"/></svg>',
  camera: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l1.5-2h7L17 8h3v11H4z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="12" cy="13.2" r="3.3" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>',
  eye: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',
  hash: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4L7 20M17 4l-2 16M4.5 9h16M3.5 15h16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  q: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M9.5 9.3a2.6 2.6 0 115 1c0 1.8-2.5 2-2.5 3.7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="17" r="1.1" fill="currentColor"/></svg>',
  scales: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M6 20h12M5 7h14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M5 7l-2.5 6h5zM19 7l-2.5 6h5z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
  drop: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c3.5 4.5 6 7.7 6 10.7a6 6 0 01-12 0C6 10.7 8.5 7.5 12 3z"/></svg>',
  sword: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 3.5H20v5.5L10 19l-5.5-5.5z" fill="currentColor"/><path d="M3 21l3.5-3.5M5 15.5L8.5 19" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  sound: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h4l5-4v13l-5-4H4z" fill="currentColor"/><path d="M16 9a4 4 0 010 6M18.5 6.5a7.5 7.5 0 010 11" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  mute: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h4l5-4v13l-5-4H4z" fill="currentColor"/><path d="M16.5 9.5l5 5m0-5l-5 5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2" fill="currentColor"/><path d="M8 10.5V8a4 4 0 018 0v2.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
};

const KIND_ICON = { strike: gi.sword, sweep: gi.sword, pierce: gi.sword, king: gi.trophy, heal: gi.drop, shield: gi.lotus, energy: gi.drop };

// ---------------------------------------------------------------- emblems
// Original line-art emblems for cards that have no licensed photograph.
const G_ = (body) => `<svg class="emblem" viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
const EMBLEM = {
  erik: G_('<path d="M22 44c8-4 48-4 56 0M30 43c0-12 8-20 20-20s20 8 20 20"/><path d="M38 31c6 2 18 2 24 0"/><circle cx="50" cy="68" r="17"/><path d="M50 55l5 13-5 13-5-13z" fill="currentColor"/><path d="M50 49v4M50 83v4M31 68h4M65 68h4"/>'),
  naga: G_('<path d="M50 88V58"/><path d="M50 58c-14-2-26-12-28-28M50 58c14-2 26-12 28-28M50 58c-6-8-10-20-9-32M50 58c6-8 10-20 9-32M50 58V22"/><circle cx="22" cy="28" r="6" fill="currentColor"/><circle cx="78" cy="28" r="6" fill="currentColor"/><circle cx="41" cy="23" r="6" fill="currentColor"/><circle cx="59" cy="23" r="6" fill="currentColor"/><circle cx="50" cy="16" r="7" fill="currentColor"/><path d="M40 88c0-8 20-8 20 0"/>'),
  krama: G_('<path d="M18 22h64v56H18z"/><path d="M18 36h64M18 50h64M18 64h64M32 22v56M46 22v56M60 22v56M74 22v56" stroke-width="2"/><path d="M24 78v10M34 78v10M44 78v10M54 78v10M64 78v10M74 78v10" stroke-width="2"/>'),
  brush: G_('<path d="M70 14L40 58"/><path d="M40 58c-6 2-10 8-10 14 6 0 12-4 14-10z" fill="currentColor"/><path d="M24 26h14M22 36h18M26 46h10M60 70h16M58 80h20M62 88h12" stroke-width="2.5"/><path d="M84 30v44" stroke-width="2"/>'),
  roundel: G_('<circle cx="50" cy="50" r="34"/><circle cx="50" cy="50" r="40" stroke-width="1.5"/><path d="M28 58c4-10 14-14 26-14 8 0 14 4 18 10l-4 8H32z"/><path d="M36 44l4-8 4 7 4-9 4 9 4-7 4 8" stroke-width="2.5"/><path d="M34 62v8M44 62v8M58 62v8M66 62v8M72 54l6-2"/>'),
  scroll: G_('<path d="M28 20h44v60H28z"/><path d="M22 20h56M22 80h56" stroke-width="5"/><path d="M38 32v38M48 32v30M58 32v38M66 32v22" stroke-width="2.5"/>'),
  apsara: G_('<path d="M50 14l-8 14h16z" fill="currentColor"/><circle cx="50" cy="34" r="6"/><path d="M50 40v22M50 62l-10 22M50 62l12 18 8-4"/><path d="M50 46c-8-6-16-4-22 4M50 46c8-2 14-10 14-18"/><path d="M28 50l-4-6M64 28l4-6"/>'),
  garuda: G_('<circle cx="50" cy="30" r="8"/><path d="M50 26l10 6-10 2" fill="currentColor"/><path d="M50 38v30M50 68l-10 18M50 68l10 18"/><path d="M50 44c-10-6-26-6-38-20 4 16 16 26 38 28M50 44c10-6 26-6 38-20-4 16-16 26-38 28"/>'),
  lidar: G_('<path d="M36 16h28l-4 8H40z" fill="currentColor"/><path d="M44 24L22 70M50 24v46M56 24l22 46M47 24L34 70M53 24l13 46" stroke-width="1.8" stroke-dasharray="3 4"/><path d="M14 84h72"/><path d="M30 84l8-10h24l8 10M40 74l5-7h10l5 7"/>'),
};

const thumb500 = (u) => u.replace(/\/(960|1920)px-/, '/500px-');

// Cards without a licensed photo show their hero on a painted scene; photo
// cards carry a small token of the hero that walks onto the battlefield.
export function artHTML(id) {
  const c = cards[id];
  const p = c.art.startsWith('e:') ? null : photoData[c.art];
  if (!p) return `<span class="gc-art scene">${modelSVG(id)}</span>`;
  return `<span class="gc-art"><img src="${thumb500(p.thumb800)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer"></span><span class="gc-hero">${modelSVG(id)}</span>`;
}
export { EMBLEM };

export function missionForCard(id) { return missions.find((m) => m.cards.includes(id)); }

/** A card face. opts: { size: 's'|'m'|'l', locked, s (state), tag } */
export function cardHTML(id, { size = 'm', s = G.get(), button = true, tag = '' } = {}) {
  const c = cards[id];
  const have = s.cards[id];
  const lvl = have ? G.level(have.n) : 0;
  const isNew = s.newCards?.includes(id);
  const el = button ? 'button' : 'div';
  const attrs = button ? `type="button" data-card="${id}" aria-label="${esc(t(c.name))}${have ? '' : ' — ' + L('not found yet', 'ещё не найдена')}"` : '';
  if (!have) {
    return `<${el} class="gcard sz-${size} r-${c.rarity} locked" ${attrs}><span class="gc-cost">?</span><span class="gc-art em">${gi.lock}</span><span class="gc-name">${L('Not found yet', 'Ещё не найдена')}</span></${el}>`;
  }
  return `<${el} class="gcard sz-${size} r-${c.rarity}${isNew ? ' is-new' : ''}" ${attrs}>
    <span class="gc-cost" title="${L('Energy cost', 'Стоимость энергии')}">${c.cost}</span>
    ${artHTML(id)}
    <span class="gc-kind" title="${esc(t(KIND[c.kind]))}">${KIND_ICON[c.kind]}</span>
    <span class="gc-gem" title="${esc(t(RARITY[c.rarity]))}"></span>
    ${size !== 's' ? `<span class="gc-pips" title="${L('Level', 'Уровень')} ${lvl}">${[1, 2, 3, 4, 5].map((k) => `<i class="${k <= lvl ? 'on' : ''}"></i>`).join('')}</span>` : ''}
    <span class="gc-name">${esc(t(c.name))}</span>
    ${isNew ? `<span class="gc-new">${L('New', 'Новая')}</span>` : ''}${tag}
  </${el}>`;
}

export function lotusRow(n, total = 3) {
  return `<span class="lotus-row" aria-label="${n} / ${total}">${Array.from({ length: total }, (_, i) => `<span class="lotus ${i < n ? 'on' : ''}">${gi.lotus}</span>`).join('')}</span>`;
}

export function chestSVG(kind, { open = false } = {}) {
  const C = { wooden: ['#8A5A32', '#5E3A1E', '#C9A25A'], silver: ['#A9B2B8', '#6F7A82', '#E8EDF0'], gold: ['#D9A934', '#9C6F14', '#FFE59A'], naga: ['#2E7D62', '#174C3A', '#E8C766'] }[kind];
  return `<svg class="chest ${open ? 'open' : ''}" viewBox="0 0 120 100" aria-hidden="true">
    <ellipse cx="60" cy="93" rx="44" ry="5" fill="rgba(0,0,0,.25)"/>
    <rect x="16" y="46" width="88" height="44" rx="6" fill="${C[0]}" stroke="${C[1]}" stroke-width="3"/>
    <rect x="16" y="62" width="88" height="6" fill="${C[1]}" opacity=".5"/>
    <g class="lid"><path d="M16 48V36c0-12 10-20 22-20h44c12 0 22 8 22 20v12z" fill="${C[0]}" stroke="${C[1]}" stroke-width="3"/>
    <path d="M30 18v30M90 18v30" stroke="${C[2]}" stroke-width="5"/></g>
    <path d="M30 46v44M90 46v44" stroke="${C[2]}" stroke-width="5"/>
    <rect x="51" y="44" width="18" height="20" rx="3" fill="${C[2]}" stroke="${C[1]}" stroke-width="2"/>
    <circle cx="60" cy="54" r="3" fill="${C[1]}"/>
    ${kind === 'naga' ? `<path d="M22 84c10-10 22 2 34-6s24 4 42-4" fill="none" stroke="${C[2]}" stroke-width="3" stroke-linecap="round"/>` : ''}
  </svg>`;
}

// ---------------------------------------------------------------- sound (js/game/audio.js)
import { sfx } from './audio.js';
export { sfx };

// ---------------------------------------------------------------- toasts
let toastBox = null;
export function toast(points, text = '') {
  if (!toastBox) { toastBox = document.createElement('div'); toastBox.className = 'g-toasts'; toastBox.setAttribute('aria-live', 'polite'); document.body.appendChild(toastBox); }
  const el = document.createElement('div');
  el.className = 'g-toast' + (points < 0 ? ' neg' : '');
  el.innerHTML = `${points ? `<b>${gi.trophy}${points > 0 ? '+' : ''}${points}</b>` : ''}<span>${text}</span>`;
  toastBox.appendChild(el);
  setTimeout(() => el.classList.add('out'), 2600);
  setTimeout(() => el.remove(), 3100);
}

export function celebrate(res, text) {
  if (!res) return;
  sfx(res.points > 0 ? 'ok' : 'wrong');
  toast(res.points, text || '');
  (res.reached || []).forEach((k) => setTimeout(() => rankUp(k), 900));
  if (res.chest) setTimeout(() => toast(0, L('Chest earned! Open it in the game.', 'Ты заработал сундук! Открой его в игре.')), 700);
}

// ---------------------------------------------------------------- overlays
export function overlay(cls, inner) {
  const el = document.createElement('div');
  el.className = 'g-overlay ' + cls;
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.innerHTML = inner;
  document.body.appendChild(el);
  document.body.classList.add('g-lock');
  const close = () => { el.classList.add('closing'); setTimeout(() => { el.remove(); if (!document.querySelector('.g-overlay')) document.body.classList.remove('g-lock'); }, 200); };
  el.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  setTimeout(() => el.querySelector('button')?.focus(), 30);
  return { el, close };
}

import { road } from '../../data/erik-quests.js';
export function rankUp(k) {
  sfx('legendary');
  const r = road[k];
  const { el, close } = overlay('rankup', `<div class="g-sheet center">
    <div class="rank-badge big">${gi.trophy}<b>${r.at}</b></div>
    <p class="g-kicker">${L('New rank!', 'Новый ранг!')}</p>
    <h2 class="g-title">${t(r.name)}</h2>
    ${r.chest ? `<p>${L('Reward:', 'Награда:')} ${t(G.CHESTS[r.chest].name)}</p><div class="chest-wrap small">${chestSVG(r.chest)}</div>` : ''}
    <button class="g-btn gold" type="button" data-close>${L('Great!', 'Отлично!')}</button></div>`);
  el.addEventListener('click', (e) => { if (e.target.closest('[data-close]') || e.target === el) close(); });
}

export function cardModal(id, { onChange } = {}) {
  G.seenCard(id);
  const s = G.get();
  const c = cards[id];
  const have = s.cards[id];
  const m = missionForCard(id);
  const n = have?.n || 0;
  const lvl = G.level(n);
  const next = G.nextLevelAt(n);
  const prev = G.prevLevelAt(n);
  const inDeck = G.deck(s).includes(id);
  const stat = (label, val) => `<div><dt>${label}</dt><dd>${val}</dd></div>`;
  const effect = {
    strike: () => `${G.cardPower(id, s)} ${L('damage to one shrine', 'урона одному святилищу')}`,
    sweep: () => `${Math.round(G.cardPower(id, s) * 0.6)} ${L('damage to every shrine', 'урона каждому святилищу')}`,
    pierce: () => `${G.cardPower(id, s)} ${L('damage, even to the protected Great Shrine', 'урона, даже защищённому Великому святилищу')}`,
    heal: () => `${G.cardPower(id, s)} ${L('health back to your weakest tower', 'здоровья твоей самой слабой башне')}`,
    shield: () => `${L('Blocks the next', 'Блокирует следующие')} ${c.n} ${L(c.n === 1 ? 'guardian strike' : 'guardian strikes', c.n === 1 ? 'удар стража' : 'удара стража')}${c.power ? ` + ${G.cardPower(id, s)} ${L('damage', 'урона')}` : ''}`,
    energy: () => `+${c.n} ${L('energy', 'энергии')}`,
    king: () => `${G.cardPower(id, s)} ${L('damage and the same amount of healing', 'урона и столько же лечения')}`,
  }[c.kind]();
  const photo = c.art.startsWith('e:') ? '' : credit(c.art);
  const { el, close } = overlay('cardview', `<div class="g-sheet">
    <button class="g-x" type="button" data-close aria-label="${L('Close', 'Закрыть')}">×</button>
    <div class="cv-grid">
      <div class="cv-card">${cardHTML(id, { size: 'l', s, button: false })}</div>
      <div>
        <p class="g-kicker r-text-${c.rarity}">${t(RARITY[c.rarity])} · ${t(KIND[c.kind])}</p>
        <h2 class="g-title">${have ? esc(t(c.name)) : L('A card still hidden', 'Ещё скрытая карта')}</h2>
        ${have ? `<p class="cv-fact">${t(c.fact)}</p>
        <dl class="cv-stats">${stat(L('Cost', 'Стоимость'), `${c.cost} ${gi.drop}`)}${stat(L('Effect', 'Действие'), effect)}${stat(L('Level', 'Уровень'), lvl)}</dl>
        <div class="cv-progress"><span style="width:${next ? Math.round(((n - prev) / (next - prev)) * 100) : 100}%"></span><b>${next ? `${n} / ${next} ${L('copies to the next level', 'копий до следующего уровня')}` : L('Maximum level', 'Максимальный уровень')}</b></div>
        <button class="g-btn ${inDeck ? 'ghost' : 'jade'}" type="button" data-deck>${inDeck ? L('Remove from battle deck', 'Убрать из боевой колоды') : L('Add to battle deck', 'Добавить в боевую колоду')}</button>
        <p class="g-msg" hidden></p>
        ${photo ? `<p class="cv-credit">${photo}</p>` : ''}`
        : `<p class="cv-fact">${m ? `${L('Find it on', 'Найди её в день')} ${m.day}: <a href="#/day/${m.day}${m.slot.startsWith('place:') ? '/' + m.slot.slice(6) : ''}" data-close>${t(m.title)}</a>. ${L('Complete all three lotuses of that mission to open its chest.', 'Собери все три лотоса этой миссии, чтобы открыть её сундук.')}` : ''}</p>`}
      </div>
    </div></div>`);
  el.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]') || e.target === el) { close(); return; }
    if (e.target.closest('[data-deck]')) {
      const r = G.toggleDeck(id);
      if (!r.ok) {
        const msg = el.querySelector('.g-msg'); msg.hidden = false;
        msg.textContent = r.reason === 'full' ? L('The deck already has 8 cards. Remove one first.', 'В колоде уже 8 карт. Сначала убери одну.') : L('A deck needs at least 4 cards.', 'В колоде должно быть не меньше 4 карт.');
        return;
      }
      sfx('play'); close(); onChange?.();
    }
  });
}

export function openChestFlow(chestId, { onDone } = {}) {
  const s = G.get();
  const chest = s.chests.find((c) => c.id === chestId);
  if (!chest) return;
  const { el, close } = overlay('chestopen', `<div class="co-stage">
    <p class="g-kicker">${t(G.CHESTS[chest.kind].name)}</p>
    <button class="co-chest" type="button" aria-label="${L('Open the chest', 'Открыть сундук')}">${chestSVG(chest.kind)}</button>
    <p class="co-hint">${L('Tap to open', 'Нажми, чтобы открыть')}</p>
    <div class="co-reveal" hidden></div>
  </div>`);
  const stage = el.querySelector('.co-stage');
  let items = null; let i = 0;
  const showNext = () => {
    const box = el.querySelector('.co-reveal');
    if (i >= items.length) {
      box.innerHTML = `<p class="g-kicker">${L('You got', 'Ты получил')}</p><div class="co-summary">${items.map((x) => `<div class="co-mini">${cardHTML(x.id, { size: 's', button: false })}<b>+${x.add}</b></div>`).join('')}</div>
        <button class="g-btn gold" type="button" data-done>${L('Collect', 'Забрать')}</button>`;
      box.querySelector('[data-done]').focus();
      return;
    }
    const x = items[i++];
    const c = cards[x.id];
    sfx(c.rarity === 'legendary' || c.rarity === 'epic' ? 'legendary' : 'reveal');
    box.innerHTML = `<div class="co-card flip r-glow-${c.rarity}">${cardHTML(x.id, { size: 'l', button: false })}</div>
      <p class="co-label">${x.isNew ? `<span class="tag-new">${L('New card!', 'Новая карта!')}</span>` : x.levelUp ? `<span class="tag-up">${L('Level up!', 'Новый уровень!')} ${x.level}</span>` : `+${x.add} ${L(x.add === 1 ? 'copy' : 'copies', x.add === 1 ? 'копия' : 'копии')}`}</p>
      <p class="co-fact">${x.isNew ? t(c.fact) : ''}</p>
      <p class="co-count">${items.length - i} ${L('left', 'осталось')}</p>`;
  };
  el.addEventListener('click', (e) => {
    if (e.target.closest('[data-done]')) { close(); onDone?.(); return; }
    if (!items) {
      if (!e.target.closest('.co-chest')) return;
      sfx('chest');
      stage.classList.add('opening');
      setTimeout(() => {
        items = G.openChest(chestId)?.items || [];
        stage.classList.add('opened');
        el.querySelector('.co-hint').textContent = L('Tap for the next card', 'Нажми, чтобы открыть следующую карту');
        el.querySelector('.co-reveal').hidden = false;
        showNext();
      }, 650);
      return;
    }
    if (el.querySelector('[data-done]')) return;
    showNext();
  });
}
