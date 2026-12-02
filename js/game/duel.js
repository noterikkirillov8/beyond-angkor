// Guardians of Angkor — the shrine battle.
// Erik plays cards from his deck against a stone guardian: three enemy shrines
// at the top, his three towers at the bottom, energy that refills over time,
// and a temple riddle every 15 seconds that can turn the fight.
// Each card sends its hero onto the field; the guardian answers with stone
// warriors that march down a lane. A hero sent up the same lane intercepts them.

import { cards } from '../../data/erik-cards.js';
import { riddleBank, missions } from '../../data/erik-quests.js';
import { t } from '../i18n.js';
import { esc } from '../util.js';
import * as G from './engine.js';
import { guideRiddles } from '../components/guide.js';
import { L, gi, cardHTML, sfx, overlay, rankUp, chestSVG } from './ui.js';
import { modelSVG, modelOf, shrineSVG, towerSVG, rubbleSVG, DEFS, TREE, LOTUS } from './models.js';
import { musicStart, musicStop, musicLevel, musicPause } from './audio.js';

const TICK = 100;
const LENGTH = 120;          // seconds
const MONSOON = 30;          // last seconds: double energy
const ENERGY_EVERY = 1.3;    // seconds per energy point
const STRIKE_EVERY = 4.5;    // guardian sends a warrior
const RIDDLE_EVERY = 15;
const RIDDLE_TIME = 15;
const INTERCEPT = 0.6;       // a hero who stops a warrior keeps 60% of its power

const FAST = ['garuda', 'heli', 'horse', 'gibbon'];
const HEAVY = ['elephant', 'mountain', 'face', 'ruin', 'dino', 'stilt'];

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

export function startDuel({ onExit } = {}) {
  const s = G.get();
  const rk = G.rank(s.trophies).index;
  const deck = G.deck(s);
  const sideHP = 800 + rk * 160;
  const mainHP = 1500 + rk * 300;
  const guardianHit = 120 + rk * 25;

  const foe = [
    { id: 'l', hp: sideHP, max: sideHP },
    { id: 'c', hp: mainHP, max: mainHP, main: true },
    { id: 'r', hp: sideHP, max: sideHP },
  ];
  const mine = [
    { id: 'l', hp: 1000, max: 1000 },
    { id: 'c', hp: 1800, max: 1800, main: true },
    { id: 'r', hp: 1000, max: 1000 },
  ];

  // riddles: those from missions Erik has started come first
  const started = new Set(missions.filter((m) => [...m.quests, ...(m.bonus || [])].some((q) => s.done[q.id])).map((m) => m.id));
  // mission riddles plus the harder ones from the place guides
  const bank = [...riddleBank(), ...guideRiddles().map((r) => ({ ...r, mission: missions.find((m) => m.place === r.place || m.slot === `place:${r.place}`)?.id }))];
  const riddles = [...shuffle(bank.filter((r) => started.has(r.mission))), ...shuffle(bank.filter((r) => !started.has(r.mission)))];

  let queue = shuffle(deck);
  let hand = queue.splice(0, 4);
  let energy = 5;
  let time = 0;
  let eTimer = 0; let sTimer = 0; let rTimer = 0;
  let shield = 0;
  let boost = false;
  let selected = null;
  let paused = true;           // until the countdown ends
  let riddle = null;
  let played = 0;
  let over = false;
  let monsoonOn = false;
  const units = [];
  const anims = new Set();

  const decor = `<span class="du-tree" style="left:-3%;top:30%">${TREE}</span><span class="du-tree" style="right:-4%;top:58%">${TREE}</span>
    <span class="du-tree sm" style="right:-2%;top:22%">${TREE}</span><span class="du-tree sm" style="left:-2%;top:63%">${TREE}</span>
    <span class="du-lotus" style="left:6%;top:47%">${LOTUS}</span><span class="du-lotus" style="left:66%;top:49.5%">${LOTUS}</span>`;

  const { el, close } = overlay('duel-ov', `<div class="duel" tabindex="-1">
    <header class="du-top">
      <button class="du-quit" type="button" data-quit aria-label="${L('Pause', 'Пауза')}">II</button>
      <div class="du-foe"><b>${L('Shrine guardian', 'Страж святилищ')}</b><small>${t(G.rank(s.trophies).current.name)}</small></div>
      <button class="du-icon" type="button" data-music aria-pressed="${s.music !== false && s.sound}" aria-label="${L('Music', 'Музыка')}">${musicIcon}</button>
      <button class="du-icon" type="button" data-sound aria-pressed="${!!s.sound}" aria-label="${L('Sound', 'Звук')}">${s.sound ? gi.sound : gi.mute}</button>
      <div class="du-time" aria-live="off"><span>2:00</span></div>
    </header>
    <div class="du-arena">
      ${DEFS}
      <div class="du-bg" aria-hidden="true"><i class="lane l"></i><i class="lane c"></i><i class="lane r"></i><i class="moat"></i><i class="bridge l"></i><i class="bridge c"></i><i class="bridge r"></i>${decor}</div>
      <div class="du-row foe">${foe.map((x) => `<button type="button" class="du-b shrine ${x.main ? 'main locked' : ''}" data-foe="${x.id}" aria-label="${x.main ? L('Great shrine', 'Великое святилище') : L('Shrine', 'Святилище')}">
        ${shrineSVG(x.main)}${rubbleSVG()}<span class="du-hp"><i></i></span><span class="du-num">${x.hp}</span>${x.main ? `<span class="du-lock">${gi.lock}</span>` : ''}</button>`).join('')}</div>
      <div class="du-field" aria-live="polite"><p class="du-msg"></p></div>
      <div class="du-row mine">${mine.map((x) => `<div class="du-b tower ${x.main ? 'main' : ''}" data-mine="${x.id}">
        ${towerSVG(x.main)}${rubbleSVG()}<span class="du-hp"><i></i></span><span class="du-num">${x.hp}</span>${x.main ? `<span class="du-shield">${gi.lotus}<b></b></span>` : ''}</div>`).join('')}
        <div class="du-dome" aria-hidden="true"></div></div>
      <div class="du-fx" aria-hidden="true"></div>
    </div>
    <div class="du-dock">
      <div class="du-energy" role="meter" aria-valuemin="0" aria-valuemax="10" aria-label="${L('Energy', 'Энергия')}"><span class="du-e-fill"></span><b class="du-e-num">5</b><span class="du-e-ticks">${'<i></i>'.repeat(10)}</span></div>
      <div class="du-hand"></div>
    </div>
    <div class="du-riddle" hidden></div>
    <div class="du-pause" hidden></div>
    <div class="du-count" aria-live="assertive"><div class="du-count-in"><b></b><p>${L('Stone warriors march down the lanes to your towers. Play a strike card in the same lane and your hero stops them.', 'Каменные воины стража идут по линиям к твоим башням. Сыграй карту удара по той же линии, и твой герой их перехватит.')}</p></div></div>
  </div>`);
  const root = el.querySelector('.duel');
  root.focus();

  // --------------------------------------------------------------- helpers
  const $ = (sel) => root.querySelector(sel);
  const fxEl = $('.du-fx');
  const msg = (text, cls = '') => {
    const m = $('.du-msg'); m.textContent = text; m.className = 'du-msg show ' + cls;
    clearTimeout(msg.t); msg.t = setTimeout(() => { m.className = 'du-msg'; }, 1600);
  };
  const centreOpen = () => foe.some((x) => !x.main && x.hp <= 0);
  const fmt = (sec) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, '0')}`;
  const bEl = (side, id) => root.querySelector(side === 'foe' ? `[data-foe="${id}"]` : `[data-mine="${id}"]`);

  const drop = (u) => { const i = units.indexOf(u); if (i >= 0) units.splice(i, 1); };

  // animations that stop with the game clock
  function track(a) { anims.add(a); a.finished.then(() => anims.delete(a), () => anims.delete(a)); if (paused) a.pause(); return a; }
  function untrack(a) { anims.delete(a); }
  const clock = document.createElement('i'); clock.hidden = true; fxEl.appendChild(clock);
  const wait = (ms) => track(clock.animate([{ opacity: 0 }, { opacity: 0 }], { duration: reduced() ? Math.min(ms, 150) : ms })).finished;
  function setPaused(v) {
    paused = v;
    root.classList.toggle('is-paused', v);
    anims.forEach((a) => (v ? a.pause() : a.play()));
  }

  // points on the field, in px relative to the effects layer
  function point(side, id, where) {
    const a = fxEl.getBoundingClientRect();
    const r = bEl(side, id).getBoundingClientRect();
    const x = r.left + r.width / 2 - a.left;
    const y = (where === 'front' ? (side === 'foe' ? r.bottom - r.height * 0.18 : r.top + r.height * 0.08) : r.top + r.height * 0.45) - a.top;
    return { x, y };
  }
  function fieldMid() { const a = fxEl.getBoundingClientRect(); const f = $('.du-field').getBoundingClientRect(); return { x: a.width / 2, y: f.top + f.height / 2 - a.top }; }

  function makeUnit(html, p, cls = '') {
    const u = document.createElement('div');
    u.className = 'du-unit ' + cls;
    u.style.left = `${p.x}px`; u.style.top = `${p.y}px`;
    u.innerHTML = `<div class="du-u-body">${html}</div>`;
    fxEl.appendChild(u);
    return u;
  }
  function move(u, from, to, ms) {
    return track(u.animate([{ transform: 'translate(0,0)' }, { transform: `translate(${to.x - from.x}px,${to.y - from.y}px)` }], { duration: reduced() ? Math.min(ms, 300) : ms, easing: 'linear', fill: 'forwards' }));
  }
  function vanish(u, cls = 'fade') {
    u.classList.add(cls);
    setTimeout(() => u.remove(), 450);
  }
  function burst(p, kind = 'stone', n = 8) {
    const b = document.createElement('div');
    b.className = `du-burst ${kind}`;
    b.style.left = `${p.x}px`; b.style.top = `${p.y}px`;
    b.innerHTML = Array.from({ length: n }, (_, i) => `<span style="--a:${Math.round((360 / n) * i + Math.random() * 20)}deg;--d:${16 + Math.random() * 14}px"></span>`).join('') + '<em></em>';
    fxEl.appendChild(b);
    setTimeout(() => b.remove(), 700);
  }
  function beam(from, to) {
    const b = document.createElement('div');
    b.className = 'du-beam';
    const dx = to.x - from.x; const dy = to.y - from.y;
    b.style.left = `${from.x}px`; b.style.top = `${from.y}px`;
    b.style.width = `${Math.hypot(dx, dy)}px`; b.style.transform = `rotate(${Math.atan2(dy, dx)}rad)`;
    fxEl.appendChild(b);
    setTimeout(() => b.remove(), 450);
  }

  // --------------------------------------------------------------- drawing
  function drawBuilding(side, x) {
    const b = bEl(side, x.id);
    b.querySelector('.du-hp i').style.width = `${Math.max(0, (x.hp / x.max) * 100)}%`;
    b.querySelector('.du-num').textContent = Math.max(0, Math.round(x.hp));
    b.classList.toggle('down', x.hp <= 0);
    b.classList.toggle('hurt', x.hp > 0 && x.hp / x.max < 0.5);
  }
  function float(side, id, text, cls) {
    const b = bEl(side, id);
    const f = document.createElement('span');
    f.className = 'du-float ' + cls; f.textContent = text;
    b.appendChild(f); setTimeout(() => f.remove(), 1000);
    if (!reduced() && cls === 'dmg') { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); }
  }
  function drawHand() {
    const next = queue[0];
    $('.du-hand').innerHTML = hand.map((id, i) => {
      const c = cards[id];
      const can = energy >= c.cost;
      return `<button type="button" class="du-card ${can ? '' : 'poor'} ${selected === i ? 'sel' : ''}" data-hand="${i}" aria-pressed="${selected === i}" aria-label="${esc(t(c.name))}, ${c.cost} ${L('energy', 'энергии')}">${cardHTML(id, { size: 's', button: false })}</button>`;
    }).join('') + (next ? `<div class="du-next" aria-hidden="true"><small>${L('Next', 'Дальше')}</small>${cardHTML(next, { size: 's', button: false })}</div>` : '');
  }
  function drawEnergy() {
    $('.du-e-fill').style.width = `${(Math.min(10, energy) / 10) * 100}%`;
    $('.du-e-num').textContent = Math.floor(energy);
    $('.du-energy').setAttribute('aria-valuenow', Math.floor(energy));
    root.querySelectorAll('.du-card').forEach((b) => b.classList.toggle('poor', energy < cards[hand[+b.dataset.hand]].cost));
  }
  function drawAll() {
    foe.forEach((x) => drawBuilding('foe', x));
    mine.forEach((x) => drawBuilding('mine', x));
    bEl('foe', 'c').classList.toggle('locked', !centreOpen());
    const sh = root.querySelector('.du-shield');
    if (sh) { sh.classList.toggle('on', shield > 0); sh.querySelector('b').textContent = shield || ''; }
    root.querySelector('.du-row.mine').classList.toggle('shielded', shield > 0);
    root.classList.toggle('boost', boost);
    drawEnergy();
  }
  function drawThreats() {
    mine.forEach((x) => bEl('mine', x.id).classList.toggle('threat', units.some((u) => u.side === 'foe' && u.alive && u.target === x)));
  }

  // --------------------------------------------------------------- rules
  function damageFoe(x, amount) {
    if (x.hp <= 0) return;
    x.hp -= amount;
    float('foe', x.id, `−${amount}`, 'dmg');
    if (x.hp <= 0) {
      x.hp = 0; sfx('crumble');
      burst(point('foe', x.id, 'mid'), 'dust', 12);
      if (!reduced()) { root.classList.remove('quake'); void root.offsetWidth; root.classList.add('quake'); }
      msg(x.main ? L('The Great Shrine has fallen!', 'Великое святилище пало!') : L('Shrine down! The Great Shrine is open.', 'Святилище разрушено! Великое святилище открыто.'), 'good');
    }
  }
  function weakestTower() { return mine.filter((x) => x.hp > 0).sort((a, b) => a.hp / a.max - b.hp / b.max)[0]; }
  function heal(amount) {
    const w = weakestTower(); if (!w) return;
    w.hp = Math.min(w.max, w.hp + amount);
    float('mine', w.id, `+${amount}`, 'heal');
    burst(point('mine', w.id, 'mid'), 'petal', 7);
  }

  const needsTarget = (c) => ['strike', 'pierce', 'king'].includes(c.kind);
  const canTarget = (c, x) => x.hp > 0 && (!x.main || centreOpen() || c.kind === 'pierce');

  function play(i, target) {
    const id = hand[i]; const c = cards[id];
    if (energy < c.cost) { msg(L('Not enough energy yet', 'Пока не хватает энергии')); return false; }
    if (needsTarget(c) && (!target || !canTarget(c, target))) return false;
    const power = Math.round(G.cardPower(id) * (boost ? 2 : 1));
    if (needsTarget(c)) sendHero(id, c, target, power);
    else if (c.kind === 'sweep') castSweep(id, power);
    else if (c.kind === 'heal') castHeal(id, power);
    else if (c.kind === 'shield') castShield(id, c, power);
    else if (c.kind === 'energy') castEnergy(id, c);
    energy -= c.cost;
    boost = false;
    played++;
    queue.push(id);
    hand[i] = queue.shift();
    selected = null;
    root.classList.remove('aiming');
    root.querySelectorAll('[data-foe]').forEach((b) => b.classList.remove('target'));
    if (!$('.du-msg').classList.contains('good')) $('.du-msg').className = 'du-msg';
    drawHand(); drawAll();
    return true;
  }

  // a hero walks up the lane and strikes the shrine
  async function sendHero(id, c, target, power) {
    const lane = target.id;
    const from = point('mine', lane, 'front');
    const to = point('foe', lane, 'front');
    const kind = modelOf(id);
    const speed = FAST.includes(kind) ? 1.5 : HEAVY.includes(kind) ? 0.8 : 1;
    const el2 = makeUnit(modelSVG(id), from, `me r-${c.rarity} k-${kind}${boost ? ' boosted' : ''}`);
    sfx('deploy');
    burst(from, 'spawn', 6);
    const u = { side: 'me', lane, el: el2, from, to, power, alive: true, target, card: c };
    units.push(u);
    u.anim = move(el2, from, to, Math.max(650, Math.abs(to.y - from.y) * 4.6) / speed);
    try { await u.anim.finished; } catch { return; }
    if (over || !u.alive) { el2.remove(); return; }
    el2.classList.add('attack');
    try { await wait(170); } catch { return; }
    let tg = canTarget(c, target) ? target : foe.find((x) => canTarget(c, x) && !x.main) || foe.find((x) => canTarget(c, x));
    if (tg) {
      const p = point('foe', tg.id, 'mid');
      if (c.kind === 'pierce') { beam({ x: to.x, y: to.y - 20 }, p); sfx('beam'); } else sfx('impact');
      burst(p, c.kind === 'pierce' ? 'laser' : 'stone', 9);
      damageFoe(tg, u.power);
      if (c.kind === 'king') heal(u.power);
    }
    u.alive = false;
    drop(u);
    vanish(el2);
    drawAll(); checkEnd();
  }

  async function castSweep(id, power) {
    const mid = fieldMid();
    const el2 = makeUnit(modelSVG(id), { x: mid.x, y: mid.y + 30 }, 'me pop big');
    sfx('deploy');
    try { await wait(380); } catch { return; }
    if (over) return;
    const w = document.createElement('div'); w.className = 'du-wave'; w.style.top = `${mid.y}px`; fxEl.appendChild(w);
    track(w.animate([{ transform: 'translateY(0) scaleY(.6)', opacity: 0.9 }, { transform: `translateY(-${mid.y}px) scaleY(1)`, opacity: 0 }], { duration: 520, easing: 'ease-out', fill: 'forwards' }));
    sfx('play');
    setTimeout(() => w.remove(), 800);
    try { await wait(300); } catch { return; }
    if (over) return;
    const hit = foe.filter((x) => canTarget({ kind: 'sweep' }, x));
    hit.forEach((x, k) => setTimeout(() => { if (over) return; burst(point('foe', x.id, 'mid'), 'water', 8); damageFoe(x, Math.round(power * 0.6)); drawAll(); checkEnd(); }, k * 90));
    sfx('impact');
    vanish(el2);
  }

  function castHeal(id, power) {
    const w = weakestTower(); if (!w) return;
    const p = point('mine', w.id, 'front');
    const el2 = makeUnit(modelSVG(id), { x: p.x, y: p.y + 6 }, 'me pop');
    sfx('heal');
    wait(350).then(() => { if (over) return; heal(power); drawAll(); vanish(el2); }, () => {});
  }

  function castShield(id, c, power) {
    shield += c.n;
    const p = point('mine', 'c', 'front');
    const el2 = makeUnit(modelSVG(id), { x: p.x, y: p.y + 4 }, 'me pop');
    sfx('shield');
    msg(L(`Shield up: blocks ${shield}`, `Щит: блокирует ${shield}`), 'good');
    if (c.power) {
      const x = foe.find((f) => canTarget(c, f));
      if (x) wait(400).then(() => { if (over) return; burst(point('foe', x.id, 'mid'), 'stone', 7); sfx('impact'); damageFoe(x, power); drawAll(); checkEnd(); }, () => {});
    }
    wait(700).then(() => vanish(el2), () => {});
  }

  function castEnergy(id, c) {
    const gain = c.n + (boost ? c.n : 0);
    energy = Math.min(10, energy + gain);
    const m = point('mine', 'c', 'front');
    const el2 = makeUnit(modelSVG(id), { x: m.x, y: m.y + 4 }, 'me pop');
    sfx('energy');
    const bar = $('.du-energy'); bar.classList.remove('gain'); void bar.offsetWidth; bar.classList.add('gain');
    msg(`+${gain} ${L('energy', 'энергии')}`, 'good');
    wait(650).then(() => vanish(el2), () => {});
  }

  // the guardian sends a stone warrior down a lane
  async function sendWarrior(mult = 1) {
    const alive = mine.filter((x) => x.hp > 0);
    if (!alive.length || over) return;
    // aims at a side tower while one stands, then at the main tower
    const sides = alive.filter((x) => !x.main);
    const target = sides.length ? sides[Math.floor(Math.random() * sides.length)] : alive[0];
    const src = foe.find((x) => x.id === target.id && x.hp > 0) || foe.find((x) => x.main);
    const from = point('foe', src.id, 'front');
    const to = point('mine', target.id, 'front');
    const big = mult > 1;
    const el2 = makeUnit(modelSVG(Math.random() < 0.5 ? 'guard' : 'lion', { cls: 'foe' }), from, `foe${big ? ' big' : ''}`);
    sfx('growl');
    const u = { side: 'foe', lane: target.id, el: el2, from, to, alive: true, target, mult };
    units.push(u);
    drawThreats();
    u.anim = move(el2, from, to, Math.max(1500, Math.abs(to.y - from.y) * 6.5));
    try { await u.anim.finished; } catch { return; }
    drop(u);
    drawThreats();
    if (over || !u.alive) return;
    u.alive = false;
    el2.classList.add('attack');
    if (target.hp <= 0) { vanish(el2, 'shatter'); return; }
    const p = point('mine', target.id, 'mid');
    if (shield > 0) {
      shield--; sfx('block');
      burst(p, 'gold', 8);
      float('mine', target.id, L('Blocked', 'Блок'), 'heal');
      vanish(el2, 'shatter');
      drawAll(); return;
    }
    const dmg = Math.round(guardianHit * mult * (0.85 + Math.random() * 0.3));
    target.hp -= dmg; sfx('hit');
    burst(p, 'stone', 8);
    float('mine', target.id, `−${dmg}`, 'dmg');
    if (target.hp <= 0) { target.hp = 0; sfx('crumble'); burst(p, 'dust', 12); msg(L('A tower has fallen!', 'Башня разрушена!'), 'bad'); }
    vanish(el2, 'shatter');
    drawAll(); checkEnd();
  }

  // heroes and warriors that meet in a lane: the warrior is destroyed
  function progressY(u) {
    const p = u.anim?.effect?.getComputedTiming().progress ?? 0;
    return u.from.y + (u.to.y - u.from.y) * p;
  }
  function intercepts() {
    for (const w of units) {
      if (w.side !== 'foe' || !w.alive) continue;
      const wy = progressY(w);
      const hero = units.find((h) => h.side === 'me' && h.alive && h.lane === w.lane && progressY(h) <= wy + 14);
      if (!hero) continue;
      w.alive = false;
      untrack(w.anim); w.anim.pause();
      drop(w);
      const at = { x: w.from.x + (w.to.x - w.from.x) * (w.anim.effect.getComputedTiming().progress ?? 0), y: wy };
      burst(at, 'stone', 10); sfx('impact');
      vanish(w.el, 'shatter');
      hero.power = Math.round(hero.power * INTERCEPT);
      hero.el.classList.add('clash'); setTimeout(() => hero.el.classList.remove('clash'), 300);
      msg(L('Intercepted! The warrior is stopped.', 'Перехват! Каменный воин остановлен.'), 'good');
      drawThreats();
    }
  }

  // --------------------------------------------------------------- riddles
  function askRiddle() {
    const r = riddles.shift(); if (!r) return;
    riddles.push(r);
    setPaused(true);
    const opts = r.type === 'myth' ? [L('Legend', 'Легенда'), L('Fact', 'Факт')] : r.options.map((o) => t(o));
    const answer = r.type === 'myth' ? (r.truth ? 1 : 0) : r.answer;
    let left = RIDDLE_TIME;
    const box = $('.du-riddle');
    box.hidden = false;
    sfx('gong');
    box.innerHTML = `<div class="du-r-card">
      <p class="g-kicker">${r.hard ? L('Hard riddle: +4 energy', 'Сложная загадка: +4 энергии') : L('Temple riddle', 'Храмовая загадка')}<span class="du-r-time">${left}</span></p>
      <p class="du-r-q">${r.type === 'myth' ? `“${t(r.claim)}”` : t(r.q)}</p>
      <div class="du-r-opts">${opts.map((o, i) => `<button type="button" class="q-opt" data-r="${i}">${o}</button>`).join('')}</div>
      <p class="du-r-note">${r.hard ? L('Right: +4 energy and your next card hits twice as hard. Wrong: a giant warrior marches.', 'Верно: +4 энергии, и следующая карта бьёт вдвое сильнее. Ошибка: выйдет каменный великан.') : L('Right: +3 energy and your next card hits twice as hard. Wrong: a giant warrior marches.', 'Верно: +3 энергии, и следующая карта бьёт вдвое сильнее. Ошибка: выйдет каменный великан.')}</p></div>`;
    box.querySelector('button').focus();
    const finish = (i) => {
      clearInterval(riddle.iv);
      riddle = null;
      const right = i === answer;
      box.querySelectorAll('[data-r]').forEach((b) => { b.disabled = true; if (+b.dataset.r === answer) b.classList.add('right'); else if (+b.dataset.r === i) b.classList.add('wrong'); });
      sfx(right ? 'ok' : 'wrong');
      setTimeout(() => {
        if (over) return;
        box.hidden = true; box.innerHTML = ''; setPaused(false); root.focus();
        if (right) { energy = Math.min(10, energy + (r.hard ? 4 : 3)); boost = true; sfx('energy'); msg(L('Correct! Next card: double power', 'Верно! Следующая карта — двойная сила'), 'good'); drawAll(); }
        else { msg(i === -1 ? L('Time is up! A giant marches', 'Время вышло! Идёт великан') : L('Not quite! A giant marches', 'Не совсем! Идёт великан'), 'bad'); sendWarrior(1.5); }
      }, right ? 900 : 1500);
    };
    riddle = {
      finish,
      iv: setInterval(() => {
        if (document.hidden) return;
        left--; const tEl = box.querySelector('.du-r-time'); if (tEl) tEl.textContent = left;
        if (left <= 5 && left > 0) sfx('tick');
        if (left <= 0) finish(-1);
      }, 1000),
    };
  }

  // --------------------------------------------------------------- loop
  function step() {
    if (paused || over || document.hidden) return;
    const dt = TICK / 1000;
    time += dt; eTimer += dt; sTimer += dt; rTimer += dt;
    const monsoon = LENGTH - time <= MONSOON;
    if (monsoon && !monsoonOn) {
      monsoonOn = true;
      root.classList.add('monsoon');
      sfx('thunder'); musicLevel(1);
      msg(L('Monsoon! Energy flows twice as fast', 'Муссон! Энергия идёт вдвое быстрее'), 'good');
    }
    const per = monsoon ? ENERGY_EVERY / 2 : ENERGY_EVERY;
    if (eTimer >= per) { eTimer = 0; if (energy < 10) { energy = Math.min(10, energy + 1); drawEnergy(); } }
    if (sTimer >= STRIKE_EVERY) { sTimer = 0; sendWarrior(); }
    if (rTimer >= RIDDLE_EVERY && !over) { rTimer = 0; askRiddle(); }
    intercepts();
    $('.du-time span').textContent = fmt(Math.max(0, LENGTH - time));
    if (time >= LENGTH) finishBattle();
  }
  const loop = setInterval(step, TICK);

  function stars() { return foe.filter((x) => x.hp <= 0).length; }
  function lost() { return mine.filter((x) => x.hp <= 0).length; }
  function checkEnd() {
    if (over) return;
    if (foe.find((x) => x.main).hp <= 0 || mine.find((x) => x.main).hp <= 0) finishBattle();
  }

  function stopAll() {
    over = true;
    clearInterval(loop);
    if (riddle) { clearInterval(riddle.iv); riddle = null; }
    anims.forEach((a) => a.cancel());
    anims.clear();
    musicStop();
  }

  function finishBattle(surrender = false) {
    if (over) return;
    stopAll();
    $('.du-riddle').hidden = true;
    root.querySelectorAll('.du-unit').forEach((u) => vanish(u, 'shatter'));
    const st = foe.find((x) => x.main).hp <= 0 ? 3 : stars();
    const ls = mine.find((x) => x.main).hp <= 0 ? 3 : lost();
    let outcome = st > ls ? 'win' : st < ls ? 'loss' : 'draw';
    if (outcome === 'draw' && !surrender) {
      // tie-break on remaining health, as a share of the starting health
      const share = (arr) => arr.reduce((a, x) => a + x.hp / x.max, 0);
      const diff = share(mine) - share(foe);
      if (Math.abs(diff) > 0.15) outcome = diff > 0 ? 'win' : 'loss';
    }
    if (surrender) outcome = 'loss';
    const res = G.duelResult(outcome, st);
    sfx(outcome === 'win' ? 'win' : outcome === 'loss' ? 'lose' : 'reveal');
    const title = { win: L('Victory!', 'Победа!'), draw: L('Draw', 'Ничья'), loss: L('Defeat', 'Поражение') }[outcome];
    const box = $('.du-pause');
    box.hidden = false;
    box.className = `du-pause du-result ${outcome}`;
    box.innerHTML = `<div class="du-r-card center">
      <p class="g-kicker">${L('Battle over', 'Бой окончен')}</p>
      <h2 class="g-title">${title}</h2>
      <div class="du-stars" aria-label="${st} ${L('of 3 shrines', 'из 3 святилищ')}">${[0, 1, 2].map((k) => `<span class="${k < st ? 'on' : ''}">${gi.lotus}</span>`).join('')}</div>
      <p class="du-delta ${res.delta < 0 ? 'neg' : ''}">${gi.trophy}<b>${res.delta > 0 ? '+' : ''}${res.delta}</b></p>
      ${res.chest ? `<div class="chest-wrap small">${chestSVG(G.get().chests.find((c) => c.id === res.chest)?.kind || 'wooden')}</div><p>${L('You won a chest! Open it on the Battle tab.', 'Ты выиграл сундук! Открой его на вкладке «Битва».')}</p>`
        : outcome === 'win' ? `<p class="muted">${L('All four chest slots are full. Open a chest to make room.', 'Все четыре места для сундуков заняты. Открой сундук, чтобы освободить место.')}</p>` : ''}
      ${outcome === 'loss' ? `<p class="muted">${L('Tip: send a strike card up the lane where a stone warrior is marching. Riddles double your next card.', 'Совет: отправь карту удара по той линии, где идёт каменный воин. Загадки удваивают следующую карту.')}</p>` : ''}
      <div class="du-actions"><button class="g-btn gold" type="button" data-again>${L('Battle again', 'Ещё бой')}</button><button class="g-btn ghost" type="button" data-exit>${L('Back', 'Назад')}</button></div></div>`;
    box.querySelector('[data-again]').focus();
    (res.reached || []).forEach((k) => setTimeout(() => rankUp(k), 1200));
  }

  function showPause() {
    if (over) return;
    setPaused(true); musicPause(true);
    const box = $('.du-pause'); box.hidden = false; box.className = 'du-pause';
    box.innerHTML = `<div class="du-r-card center"><h2 class="g-title">${L('Paused', 'Пауза')}</h2>
      <div class="du-actions"><button class="g-btn jade" type="button" data-resume>${L('Keep fighting', 'Продолжить бой')}</button>
      <button class="g-btn ghost" type="button" data-surrender>${played ? L('Give up (counts as a loss)', 'Сдаться (засчитается поражение)') : L('Leave without a result', 'Выйти без результата')}</button></div></div>`;
    box.querySelector('[data-resume]').focus();
  }
  function resume() { $('.du-pause').hidden = true; setPaused(!!riddle); musicPause(false); root.focus(); }
  function exit() { stopAll(); clearTimeout(countT); document.removeEventListener('visibilitychange', onVis); close(); onExit?.(); }
  const onVis = () => { if (document.hidden && !over && !riddle && started2) showPause(); };
  document.addEventListener('visibilitychange', onVis);

  // --------------------------------------------------------------- input
  root.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    e.stopPropagation();
    if (over) exit(); else if (!$('.du-pause').hidden) resume(); else if (!riddle && started2) showPause();
  });
  root.addEventListener('click', (e) => {
    if (e.target.closest('[data-sound]')) {
      const on = !G.get().sound; G.setSound(on);
      const b = e.target.closest('[data-sound]'); b.innerHTML = on ? gi.sound : gi.mute; b.setAttribute('aria-pressed', on);
      if (!on) musicStop(); else if (G.get().music !== false && started2 && !over) { musicStart(); if (monsoonOn) musicLevel(1); }
      $('[data-music]').setAttribute('aria-pressed', on && G.get().music !== false);
      return;
    }
    if (e.target.closest('[data-music]')) {
      const on = G.get().music === false; G.setMusic(on);
      $('[data-music]').setAttribute('aria-pressed', on && !!G.get().sound);
      if (on && started2 && !over) { musicStart(); if (monsoonOn) musicLevel(1); } else musicStop();
      return;
    }
    if (e.target.closest('[data-quit]')) { if (over) exit(); else if (!started2) exit(); else if (!riddle) showPause(); return; }
    if (e.target.closest('[data-resume]')) { resume(); return; }
    if (e.target.closest('[data-surrender]')) { if (played) { finishBattle(true); } else exit(); return; }
    if (e.target.closest('[data-exit]')) { exit(); return; }
    if (e.target.closest('[data-again]')) { exit(); startDuel({ onExit }); return; }
    const r = e.target.closest('[data-r]');
    if (r && riddle) { riddle.finish(+r.dataset.r); return; }
    if (paused || over) return;
    const hb = e.target.closest('[data-hand]');
    if (hb) {
      const i = +hb.dataset.hand; const c = cards[hand[i]];
      if (energy < c.cost) { msg(L(`Needs ${c.cost} energy`, `Нужно ${c.cost} энергии`)); sfx('wrong'); return; }
      if (!needsTarget(c)) { play(i); return; }
      selected = selected === i ? null : i;
      root.classList.toggle('aiming', selected !== null);
      root.querySelectorAll('[data-foe]').forEach((b) => b.classList.toggle('target', selected !== null && canTarget(c, foe.find((x) => x.id === b.dataset.foe))));
      if (selected !== null) msg(L('Now tap a shrine', 'Теперь нажми на святилище'));
      drawHand();
      return;
    }
    const fb = e.target.closest('[data-foe]');
    if (fb) {
      const x = foe.find((f) => f.id === fb.dataset.foe);
      if (selected === null) { msg(L('Pick a card first', 'Сначала выбери карту')); return; }
      const c = cards[hand[selected]];
      if (!canTarget(c, x)) {
        msg(x.hp <= 0 ? L('Already destroyed', 'Уже разрушено') : L('The Great Shrine is protected until a side shrine falls. Pierce cards ignore this.', 'Великое святилище защищено, пока стоит хотя бы одно боковое. Карты «Пробой» бьют сквозь защиту.'));
        sfx('wrong'); return;
      }
      play(selected, x);
    }
  });

  // --------------------------------------------------------------- start
  drawHand(); drawAll();
  let started2 = false; let countT = null;
  const count = $('.du-count');
  const steps = reduced() ? [L('Fight!', 'В бой!')] : ['3', '2', '1', L('Fight!', 'В бой!')];
  sfx('start');
  const tickCount = (k) => {
    if (over) return;
    if (k >= steps.length) {
      count.remove(); started2 = true; setPaused(false); musicStart();
      msg(L('Pick a card, then a shrine', 'Выбери карту, потом святилище'));
      return;
    }
    const b = count.querySelector('b'); b.textContent = steps[k]; b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
    countT = setTimeout(() => tickCount(k + 1), k === steps.length - 1 ? 700 : 600);
  };
  tickCount(0);
}

const musicIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18.5V6l10-2.5V16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="6.5" cy="18.5" r="2.6" fill="currentColor"/><circle cx="16.5" cy="16" r="2.6" fill="currentColor"/></svg>';
