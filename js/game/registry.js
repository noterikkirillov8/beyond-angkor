// The Secrets of the Khmer Empire — game architecture (no game yet).
//
// The site exposes three things the future game will plug into:
//   1. `bus`      – an event bus. The site already emits events the game can
//                   listen to: 'route', 'checklist:toggle', 'journal:photo'.
//   2. slots      – empty <div class="game-slot" data-slot="..."> elements on
//                   day pages, next to each place (data-slot="place:<placeId>")
//                   and at the end of each day (data-slot="day:<n>").
//   3. `register` – a game module registers itself with an id, where it
//                   appears (slots) and a mount() function.
//
// A module looks like:
// {
//   id: 'bayon-faces',
//   chapter: 2,                         // which day/chapter (see data/game.js)
//   kind: 'observation',                // mystery | observation | logic | wildlife | competition | finale
//   slots: ['place:bayon'],             // where it renders
//   points: 30,
//   artifact: 'face-of-lokeshvara',     // collectible id from data/game.js
//   requires: ['angkorwat-sunrise'],    // ids of modules that must be solved first
//   mount(el, ctx) { ... },             // ctx = { lang, state, solve(), t() }
// }
//
// Game progress is kept in its own storage namespace ('game:*') so it never
// mixes with the itinerary, checklists or journal.

import { store } from '../store.js';
import { getLang, t } from '../i18n.js';

export const bus = new EventTarget();

const modules = new Map();

export function register(mod) {
  if (!mod?.id || typeof mod.mount !== 'function') throw new Error('Game module needs id and mount()');
  modules.set(mod.id, mod);
}

export function modulesForSlot(slot) {
  return [...modules.values()].filter((m) => m.slots?.includes(slot));
}

export const gameState = {
  get: () => store.get('game:state', { solved: {}, points: 0, artifacts: [] }),
  save: (s) => store.set('game:state', s),
};

function context(mod) {
  return {
    lang: getLang(),
    t,
    state: gameState.get(),
    isUnlocked: () => (mod.requires || []).every((id) => gameState.get().solved[id]),
    solve() {
      const s = gameState.get();
      if (s.solved[mod.id]) return;
      s.solved[mod.id] = Date.now();
      s.points += mod.points || 0;
      if (mod.artifact && !s.artifacts.includes(mod.artifact)) s.artifacts.push(mod.artifact);
      gameState.save(s);
      bus.dispatchEvent(new CustomEvent('game:solved', { detail: { id: mod.id, state: s } }));
    },
  };
}

/** Called by views after render. Does nothing until modules are registered. */
export function mountSlots(root) {
  if (!modules.size) return;
  root.querySelectorAll('.game-slot[data-slot]').forEach((el) => {
    modulesForSlot(el.dataset.slot).forEach((mod) => {
      const box = document.createElement('div');
      box.className = 'game-module';
      el.appendChild(box);
      mod.mount(box, context(mod));
    });
  });
}

// Future: import './modules/index.js' here, which calls register() for each puzzle.
