// Guardians of Angkor — Erik's mission panels on the day pages.
// Registers one game module per day ('missions:N') and one per temple dossier
// ('place:<temple>'), using the slots the site already reserves.

import { missions, missionById } from '../../data/erik-quests.js';
import { places } from '../../data/places.js';
import { store, photos, downscale } from '../store.js';
import { t } from '../i18n.js';
import { esc } from '../util.js';
import { register, bus } from './registry.js';
import * as G from './engine.js';
import { gi, L, lotusRow, chestSVG, cardHTML, celebrate, sfx, toast, cardModal } from './ui.js';

const TYPE_ICON = { spot: gi.eye, count: gi.hash, quiz: gi.q, myth: gi.scales };
const TYPE_NAME = {
  spot: () => L('Find it', 'Найди'),
  count: () => L('Count it', 'Посчитай'),
  quiz: () => L('Question', 'Вопрос'),
  myth: () => L('Legend or fact?', 'Легенда или факт?'),
};

function questHTML(m, q, s, main) {
  const done = s.done[q.id];
  const head = `<span class="q-ico">${TYPE_ICON[q.type]}</span><span class="q-type">${TYPE_NAME[q.type]()}</span>`;
  let body = '';
  if (q.type === 'spot') {
    body = `<p class="q-text">${t(q.text)}</p>
      ${done ? (q.fact ? `<p class="q-reveal">${t(q.fact)}</p>` : '')
        : `<button class="g-btn jade sm" type="button" data-act="spot">${q.done ? t(q.done) : L('Found it!', 'Нашёл!')}</button>`}
      ${q.photo ? (s.photos[q.id] ? `<p class="q-photo-ok">${gi.camera} ${L('Photo saved in the journal', 'Фото сохранено в дневнике')}</p>`
        : `<label class="g-btn ghost sm q-photo">${gi.camera} ${L('Photo proof', 'Фото-доказательство')} <small>+${G.REWARD.photo}</small><input type="file" accept="image/*" capture="environment" data-act="photo" hidden></label>`) : ''}`;
  } else if (q.type === 'count') {
    body = `<p class="q-text">${t(q.text)}</p>
      ${done ? `<p class="q-answer">${L('Your answer', 'Твой ответ')}: <b>${esc(String(done.value ?? ''))}</b></p>${q.reveal ? `<p class="q-reveal">${t(q.reveal)}</p>` : ''}`
        : `<form class="q-count" data-act="count"><input type="number" inputmode="numeric" min="0" max="99999" required aria-label="${L('Your count', 'Твой ответ')}"><button class="g-btn jade sm" type="submit">${L('Done', 'Готово')}</button></form>`}`;
  } else if (q.type === 'quiz') {
    body = `<p class="q-text">${t(q.q)}</p>
      <div class="q-options">${q.options.map((op, i) => `<button type="button" class="q-opt ${done && i === q.answer ? 'right' : ''}" data-act="quiz" data-i="${i}" ${done ? 'disabled' : ''}>${t(op)}</button>`).join('')}</div>
      <p class="q-msg" aria-live="polite"></p>
      ${done && q.explain ? `<p class="q-reveal">${t(q.explain)}</p>` : ''}`;
  } else if (q.type === 'myth') {
    const verdict = done ? (q.truth ? L('Fact!', 'Факт!') : L('Legend!', 'Легенда!')) : '';
    body = `<p class="q-text q-claim">“${t(q.claim)}”</p>
      ${done ? `<p class="q-verdict ${q.truth ? 'fact' : 'legend'}">${verdict}</p>${q.explain ? `<p class="q-reveal">${t(q.explain)}</p>` : ''}`
        : `<div class="q-options two"><button type="button" class="q-opt" data-act="myth" data-v="0">${L('Legend', 'Легенда')}</button><button type="button" class="q-opt" data-act="myth" data-v="1">${L('Fact', 'Факт')}</button></div>`}`;
  }
  return `<li class="quest q-${q.type} ${done ? 'done' : ''}" data-q="${q.id}" data-main="${main ? 1 : 0}">
    <div class="q-head">${head}${done ? `<span class="q-check">${gi.check}+${done.points}</span>` : ''}</div>${body}</li>`;
}

function rewardHTML(m, s) {
  const n = G.lotus(m.id, s);
  const pending = s.chests.find((c) => c.source?.mission === m.id);
  const opened = s.missionChest[m.id] && !pending;
  const state = pending ? 'ready' : opened ? 'opened' : 'locked';
  const label = {
    locked: L(`${3 - n} more ${3 - n === 1 ? 'lotus' : 'lotuses'} to open the ${t(G.CHESTS[m.chest].name).toLowerCase()}`, `Ещё ${3 - n} ${3 - n === 1 ? 'лотос' : 'лотоса'} — и ${t(G.CHESTS[m.chest].name).toLowerCase()} твой`),
    ready: L('Chest ready! Open it in the game.', 'Сундук готов! Открой его в игре.'),
    opened: L('Chest opened', 'Сундук открыт'),
  }[state];
  return `<div class="ms-reward st-${state}">
    <div class="ms-chest">${chestSVG(m.chest, { open: opened })}</div>
    <div class="ms-reward-txt"><b>${label}</b>${state === 'ready' ? `<a class="g-btn gold sm" href="#/game">${L('Open chest', 'Открыть сундук')}</a>` : ''}
      ${m.cards.length ? `<div class="ms-cards">${m.cards.map((id) => cardHTML(id, { size: 's', s })).join('')}</div>` : `<small>${L('Holds copies of your cards', 'Внутри — копии твоих карт')}</small>`}
    </div></div>`;
}

export function missionHTML(m, s = G.get()) {
  const n = G.lotus(m.id, s);
  const place = places[m.place];
  return `<section class="mission ${n === 3 ? 'complete' : ''}" id="mission-${m.id}" data-mission="${m.id}">
    <header class="ms-head">
      <div><p class="g-kicker">${L('Erik’s mission', 'Миссия Эрика')}${m.who ? ` · ${t(m.who)}` : ''}${m.optional ? ` · ${L('if there is time', 'если будет время')}` : ''}</p>
      <h3>${t(m.title)}</h3></div>
      ${lotusRow(n)}
    </header>
    ${rewardHTML(m, s)}
    <ol class="quests">${m.quests.map((q) => questHTML(m, q, s, true)).join('')}</ol>
    ${m.bonus?.length ? `<details class="ms-bonus"><summary>${L('Bonus quests', 'Бонусные задания')} <small>+${G.REWARD.bonus} ${L('each', 'за каждое')}</small></summary><ol class="quests">${m.bonus.map((q) => questHTML(m, q, s, false)).join('')}</ol></details>` : ''}
    <div class="ms-foot">
      ${place?.coords && !m.anywhere ? (s.checkins[m.id] ? `<span class="q-photo-ok">${gi.pin} ${L('Checked in on site', 'Отметился на месте')}</span>`
        : `<button class="g-btn ghost sm" type="button" data-act="checkin">${gi.pin} ${L('I’m here!', 'Я на месте!')} <small>+${G.REWARD.checkin}</small></button>`) : ''}
      <p class="q-msg ms-msg" aria-live="polite"></p>
    </div>
  </section>`;
}

function distanceKm([a, b], [c, d]) {
  const R = 6371; const r = Math.PI / 180;
  const x = Math.sin(((c - a) * r) / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin(((d - b) * r) / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}

/** Wires up one container that holds one or more mission panels. */
function bindPanels(box, renderAll) {
  const tries = {};
  const refresh = (mid) => {
    const el = box.querySelector(`#mission-${mid}`);
    if (el) el.outerHTML = missionHTML(missionById[mid]);
    renderAll?.();
  };
  box.addEventListener('click', (e) => {
    const cardBtn = e.target.closest('[data-card]');
    if (cardBtn) { cardModal(cardBtn.dataset.card); return; }
    const btn = e.target.closest('[data-act]');
    if (!btn || btn.tagName === 'FORM' || btn.tagName === 'INPUT') return;
    const ms = btn.closest('[data-mission]'); const mid = ms.dataset.mission;
    const li = btn.closest('[data-q]'); const qid = li?.dataset.q;
    const m = missionById[mid];
    const q = qid && [...m.quests, ...(m.bonus || [])].find((x) => x.id === qid);
    const act = btn.dataset.act;
    if (act === 'spot') {
      celebrate(G.complete(mid, qid), L('Well spotted!', 'Отлично, нашёл!')); refresh(mid);
    } else if (act === 'quiz') {
      const i = +btn.dataset.i;
      tries[qid] = (tries[qid] || 0) + 1;
      if (i === q.answer) {
        celebrate(G.complete(mid, qid, { firstTry: tries[qid] === 1 }), tries[qid] === 1 ? L('Right first time!', 'С первой попытки!') : L('Got it!', 'Верно!'));
        refresh(mid);
      } else {
        sfx('wrong'); btn.classList.add('wrong'); btn.disabled = true;
        li.querySelector('.q-msg').textContent = L('Not this one. Try again!', 'Не то. Попробуй ещё!');
      }
    } else if (act === 'myth') {
      const said = btn.dataset.v === '1';
      const right = said === !!q.truth;
      celebrate(G.complete(mid, qid, { correct: right }), right ? L('Myth-buster!', 'Разоблачитель мифов!') : L('Tricky one! Read why.', 'Хитрый вопрос! Прочитай почему.'));
      refresh(mid);
    } else if (act === 'checkin') {
      const msg = ms.querySelector('.ms-msg');
      const place = places[m.place];
      if (!navigator.geolocation) { msg.textContent = L('This phone cannot share its location.', 'Этот телефон не может определить местоположение.'); return; }
      msg.textContent = L('Checking where you are…', 'Проверяю, где ты…');
      navigator.geolocation.getCurrentPosition((pos) => {
        const km = distanceKm([pos.coords.latitude, pos.coords.longitude], place.coords);
        if (km <= 1.5) { celebrate(G.checkin(mid), L('Checked in!', 'Отметился!')); refresh(mid); }
        else msg.textContent = L(`You are about ${km.toFixed(1)} km away. Try again when you get there.`, `До места около ${km.toFixed(1)} км. Попробуй, когда доберёшься.`);
      }, () => { msg.textContent = L('Location is off. Ask a parent to allow it, or skip this bonus.', 'Геолокация выключена. Попроси родителей включить её или пропусти этот бонус.'); }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 });
    }
  });
  box.addEventListener('submit', (e) => {
    const form = e.target.closest('[data-act="count"]');
    if (!form) return;
    e.preventDefault();
    const v = form.querySelector('input').value.trim();
    if (v === '') return;
    const mid = form.closest('[data-mission]').dataset.mission;
    const qid = form.closest('[data-q]').dataset.q;
    celebrate(G.complete(mid, qid, { value: v }), L('Counted!', 'Посчитано!'));
    refresh(mid);
  });
  box.addEventListener('change', async (e) => {
    const input = e.target.closest('[data-act="photo"]');
    if (!input?.files?.[0]) return;
    const mid = input.closest('[data-mission]').dataset.mission;
    const qid = input.closest('[data-q]').dataset.q;
    const day = missionById[mid].day;
    try {
      const blob = await downscale(input.files[0]);
      await photos.add({ id: 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), day, created: Date.now(), blob, quest: qid });
      bus.dispatchEvent(new CustomEvent('journal:photo', { detail: { day } }));
      celebrate(G.photoProof(qid), L('Photo saved to the journal', 'Фото сохранено в дневник'));
      refresh(mid);
    } catch { toast(0, L('That photo could not be saved.', 'Не получилось сохранить это фото.')); }
  });
}

// ---------------------------------------------------------------- day overview
function dayIntro(n, list, s) {
  const got = list.reduce((a, m) => a + G.lotus(m.id, s), 0);
  return `<header class="md-head">
    <div><p class="g-kicker">${L('Guardians of Angkor', 'Стражи Ангкора')}</p>
    <h2>${L('Erik’s missions today', 'Миссии Эрика на сегодня')}</h2>
    <p class="md-sub">${L('Complete quests on site to collect lotuses. Three lotuses open a chest of cards for the battle game.', 'Выполняй задания на месте и собирай лотосы. Три лотоса открывают сундук с картами для битвы.')}</p></div>
    <a class="md-score" href="#/game"><span>${gi.lotus}<b>${got}/${list.length * 3}</b></span><span>${gi.trophy}<b>${s.trophies}</b></span></a>
  </header>`;
}

function renderDay(n, box) {
  const s = G.get();
  const list = G.missionsForDay(n);
  if (!list.length) { box.innerHTML = ''; return; }
  const inline = list.filter((m) => m.slot === `missions:${n}`);
  const elsewhere = list.filter((m) => m.slot !== `missions:${n}`);
  const choice = store.get('day4:choice', null);
  box.innerHTML = `<div class="md">${dayIntro(n, list, s)}
    ${n === 4 && !choice ? `<p class="md-note">${L('Choose a route above and the missions for it will stay; until then you see them all.', 'Выберите маршрут выше, и останутся только его миссии. Пока видны все.')}</p>` : ''}
    ${elsewhere.length ? `<div class="md-jump">${elsewhere.map((m) => `<a href="#/day/${n}/${m.slot.slice(6)}"><span>${t(m.title)}</span>${lotusRow(G.lotus(m.id, s))}</a>`).join('')}</div>
      <p class="md-note">${L('Each temple’s mission is inside its dossier below.', 'Миссия каждого храма — внутри его досье ниже.')}</p>` : ''}
    <div class="md-list">${inline.map((m) => missionHTML(m, s)).join('')}</div></div>`;
}

for (let n = 1; n <= 6; n++) {
  register({
    id: `missions-day-${n}`, chapter: n, kind: 'missions', slots: [`missions:${n}`],
    mount(el) {
      renderDay(n, el);
      bindPanels(el, () => { const head = el.querySelector('.md-head'); if (head) head.outerHTML = dayIntro(n, G.missionsForDay(n), G.get()); });
    },
  });
}

missions.filter((m) => m.slot.startsWith('place:')).forEach((m) => {
  register({
    id: `mission-${m.id}`, chapter: m.day, kind: 'mission', slots: [m.slot],
    mount(el) { el.innerHTML = missionHTML(m); bindPanels(el); },
  });
});
