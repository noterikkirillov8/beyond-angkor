// Guardians of Angkor — game state and rules.
// Everything is saved on this device under 'game:erik' and travels with the
// journal backup (Journal → Export backup).

import { store } from '../store.js';
import { cards, STARTER } from '../../data/erik-cards.js';
import { missions, missionById, road } from '../../data/erik-quests.js';
import { bus } from './registry.js';

const KEY = 'game:erik';

export const REWARD = { spot: 20, count: 20, quiz: 30, quizRetry: 10, myth: 25, mythWrong: 5, checkin: 15, photo: 10, bonus: 15, win: 30, draw: 10, loss: -10 };
export const CHESTS = {
  wooden: { copies: 3, name: { en: 'Wooden chest', ru: 'Деревянный сундук' } },
  silver: { copies: 4, name: { en: 'Silver chest', ru: 'Серебряный сундук' } },
  gold: { copies: 6, name: { en: 'Golden chest', ru: 'Золотой сундук' } },
  naga: { copies: 8, name: { en: 'Naga chest', ru: 'Сундук наги' } },
};
export const MAX_SLOTS = 4;
const LEVELS = [1, 2, 4, 8, 16]; // copies needed for level 1..5

function fresh() {
  return {
    v: 2, trophies: 0, floor: 0,
    done: {}, checkins: {}, photos: {}, missionChest: {},
    chests: [], cards: Object.fromEntries(STARTER.map((id) => [id, { n: 1, at: Date.now() }])),
    deck: [], duels: { w: 0, l: 0, d: 0, streak: 0, best: 0 },
    road: [0], sound: true, newCards: [],
  };
}

export function get() {
  const s = store.get(KEY, null);
  if (!s || s.v !== 2) return fresh();
  return s;
}

function save(s, detail = {}) {
  store.set(KEY, s);
  const ev = new CustomEvent('game:change', { detail: { ...detail, state: s } });
  window.dispatchEvent(ev);
  bus.dispatchEvent(new CustomEvent('game:change', { detail }));
}

export function reset() { store.remove(KEY); save(get(), { reset: true }); }

// ---------------------------------------------------------------- cards
export function level(n = 0) { let l = 0; LEVELS.forEach((need, i) => { if (n >= need) l = i + 1; }); return l; }
export function nextLevelAt(n = 0) { return LEVELS.find((need) => need > n) || null; }
export function prevLevelAt(n = 0) { return [...LEVELS].reverse().find((need) => need <= n) || 0; }
export function owned(s = get()) { return Object.keys(s.cards).filter((id) => cards[id]); }

export function cardPower(id, s = get()) {
  const c = cards[id];
  const l = level(s.cards[id]?.n) || 1;
  return c.power ? Math.round(c.power * (1 + 0.1 * (l - 1))) : 0;
}

export function deck(s = get()) {
  const have = owned(s);
  const chosen = (s.deck || []).filter((id) => have.includes(id));
  if (chosen.length >= Math.min(8, have.length)) return chosen.slice(0, 8);
  const rest = have.filter((id) => !chosen.includes(id))
    .sort((a, b) => (cards[b].cost - cards[a].cost) || (cardPower(b, s) - cardPower(a, s)));
  return [...chosen, ...rest].slice(0, 8);
}

export function toggleDeck(id) {
  const s = get();
  let d = deck(s);
  if (d.includes(id)) { if (d.length <= 4) return { ok: false, reason: 'min' }; d = d.filter((x) => x !== id); }
  else { if (d.length >= 8) return { ok: false, reason: 'full' }; d.push(id); }
  s.deck = d; save(s, { deck: true });
  return { ok: true };
}

// ---------------------------------------------------------------- rank
export function rank(trophies = get().trophies) {
  let i = 0;
  road.forEach((r, k) => { if (trophies >= r.at) i = k; });
  return { index: i, current: road[i], next: road[i + 1] || null };
}

function addTrophies(s, n) {
  const before = rank(s.trophies).index;
  s.trophies = Math.max(s.floor, s.trophies + n);
  const after = rank(s.trophies);
  const reached = [];
  for (let k = before + 1; k <= after.index; k++) {
    if (!s.road.includes(k)) {
      s.road.push(k);
      reached.push(k);
      if (road[k].chest) pushChest(s, road[k].chest, { road: k });
    }
  }
  s.floor = Math.max(s.floor, road[after.index].at);
  return reached;
}

// ---------------------------------------------------------------- chests
function pushChest(s, kind, source) {
  const id = 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  s.chests.push({ id, kind, source, at: Date.now() });
  return id;
}

export function canEarnChest(s = get()) { return s.chests.length < MAX_SLOTS; }

const WEIGHT = { common: 6, rare: 3, epic: 1.5, legendary: 0.6 };
function pick(list) {
  const total = list.reduce((a, id) => a + WEIGHT[cards[id].rarity], 0);
  let r = Math.random() * total;
  for (const id of list) { r -= WEIGHT[cards[id].rarity]; if (r <= 0) return id; }
  return list[list.length - 1];
}

/** Opens a chest and returns what came out, in reveal order. */
export function openChest(chestId) {
  const s = get();
  const i = s.chests.findIndex((c) => c.id === chestId);
  if (i < 0) return null;
  const chest = s.chests[i];
  s.chests.splice(i, 1);
  const gains = {};
  const fresh = [];
  if (chest.source?.mission) {
    for (const id of missionById[chest.source.mission]?.cards || []) {
      if (!s.cards[id]) fresh.push(id);
      gains[id] = (gains[id] || 0) + 1;
    }
  }
  const pool = [...new Set([...owned(s), ...fresh])];
  for (let k = 0; k < CHESTS[chest.kind].copies; k++) { const id = pick(pool); gains[id] = (gains[id] || 0) + 1; }
  const items = Object.entries(gains).map(([id, add]) => {
    const before = s.cards[id]?.n || 0;
    const n = before + add;
    s.cards[id] = { n, at: s.cards[id]?.at || Date.now() };
    return { id, add, n, isNew: before === 0, levelUp: level(n) > level(before) && before > 0, level: level(n) };
  });
  const order = { legendary: 0, epic: 1, rare: 2, common: 3 };
  items.sort((a, b) => (a.isNew - b.isNew) || (order[cards[b.id].rarity] - order[cards[a.id].rarity])); // rarest and newest last
  s.newCards = [...new Set([...(s.newCards || []), ...items.filter((x) => x.isNew).map((x) => x.id)])];
  save(s, { chest: chest.kind });
  return { kind: chest.kind, items };
}

export function seenCard(id) {
  const s = get();
  if (!s.newCards?.includes(id)) return;
  s.newCards = s.newCards.filter((x) => x !== id);
  save(s, { seen: id });
}

// ---------------------------------------------------------------- missions
export function lotus(missionId, s = get()) {
  const m = missionById[missionId];
  return m ? m.quests.filter((q) => s.done[q.id]).length : 0;
}
export function isDone(questId, s = get()) { return !!s.done[questId]; }

/**
 * Marks a quest complete.
 * result: { correct?: boolean, firstTry?: boolean, value?: any }
 * Returns { points, chest?, reached[] } or null if it was already done.
 */
export function complete(missionId, questId, result = {}) {
  const s = get();
  if (s.done[questId]) return null;
  const m = missionById[missionId];
  const main = m.quests.find((q) => q.id === questId);
  const q = main || (m.bonus || []).find((x) => x.id === questId);
  if (!q) return null;
  let points;
  if (q.type === 'quiz') points = result.firstTry ? REWARD.quiz : REWARD.quizRetry;
  else if (q.type === 'myth') points = result.correct ? REWARD.myth : REWARD.mythWrong;
  else points = main ? REWARD[q.type] : REWARD.bonus;
  s.done[questId] = { at: Date.now(), points, value: result.value ?? null };
  const reached = addTrophies(s, points);
  let chest = null;
  if (main && !s.missionChest[missionId] && lotus(missionId, s) === 3) {
    s.missionChest[missionId] = Date.now();
    chest = pushChest(s, m.chest, { mission: missionId });
  }
  save(s, { quest: questId, points, chest });
  return { points, chest, reached };
}

export function checkin(missionId) {
  const s = get();
  if (s.checkins[missionId]) return null;
  s.checkins[missionId] = Date.now();
  const reached = addTrophies(s, REWARD.checkin);
  save(s, { checkin: missionId, points: REWARD.checkin });
  return { points: REWARD.checkin, reached };
}

export function photoProof(questId) {
  const s = get();
  if (s.photos[questId]) return null;
  s.photos[questId] = Date.now();
  const reached = addTrophies(s, REWARD.photo);
  save(s, { photo: questId, points: REWARD.photo });
  return { points: REWARD.photo, reached };
}

export function missionsForDay(n) {
  const choice = store.get('day4:choice', null);
  return missions.filter((m) => m.day === n && (!m.option || !choice || m.option.includes(choice)));
}

export function progress(s = get()) {
  const total = missions.length * 3;
  const lotuses = missions.reduce((a, m) => a + lotus(m.id, s), 0);
  return { lotuses, total, cards: owned(s).length, allCards: Object.keys(cards).length };
}

// ---------------------------------------------------------------- battle
/** outcome: 'win' | 'draw' | 'loss'. Returns trophy change and chest id, if any. */
export function duelResult(outcome, stars) {
  const s = get();
  const before = s.trophies;
  const reached = addTrophies(s, REWARD[outcome] + (outcome === 'win' ? stars * 5 : 0));
  const d = s.duels;
  if (outcome === 'win') { d.w++; d.streak++; } else if (outcome === 'loss') { d.l++; d.streak = 0; } else { d.d++; }
  d.best = Math.max(d.best, s.trophies);
  let chest = null;
  if (outcome === 'win' && s.chests.length < MAX_SLOTS) chest = pushChest(s, d.w % 5 === 0 ? 'silver' : 'wooden', { duel: true });
  save(s, { duel: outcome });
  return { delta: s.trophies - before, chest, reached };
}

export function setSound(on) { const s = get(); s.sound = on; save(s, { sound: on }); }
export function setMusic(on) { const s = get(); s.music = on; save(s, { music: on }); }
