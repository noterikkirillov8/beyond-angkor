# Guardians of Angkor — Erik's game

An original card game played at the real places of the trip. It borrows familiar
mechanics of card battle games (cards with energy costs, rarity, levels, chests,
trophies and ranks) but every name, picture and rule here is our own.

## How it plays

1. **Missions.** Every temple on day 2 and most stops on the other days have a
   mission panel (17 in all). Each has three quests:
   - *Find it* — spot something on site. Optional photo proof (+10) goes straight
     into the journal for that day.
   - *Count it* — any honest count is accepted; the reveal explains what to expect.
   - *Question* — multiple choice; 30 trophies first time, 10 after a retry.
   - *Legend or fact?* — 25 if right, 5 for trying.
   Bonus quests sit under a fold (+15 each). "I'm here!" checks the phone's
   location within 1.5 km of the place (+15) and is optional.
2. **Lotuses and chests.** Three main quests give three lotuses and put the
   mission's chest into one of four chest slots. A mission chest always holds the
   cards of that place plus random copies of owned cards.
3. **Cards.** 31 cards (common, rare, epic, legendary). Each shows one fact taken
   from the site's dossiers and articles. Copies level a card up at 2, 4, 8 and 16
   copies (+10% power per level). Art is a Wikimedia Commons photo with credit or
   a drawn emblem.
4. **Shrine battle.** Two minutes against a stone guardian: three enemy shrines,
   three towers of Erik's. Energy refills every 1.3 s (twice as fast in the last
   30 s, "monsoon"). Tap a card, then a shrine. The Great Shrine is protected
   until a side shrine falls (pierce cards ignore this). Every 15 s the battle
   pauses for a temple riddle: right gives +3 energy and double power for the
   next card; wrong makes the guardian strike harder. Shrine and guardian
   strength grow with rank.
5. **Trophies and ranks.** Six ranks from Novice Explorer (0) to Lord of Angkor
   (1000); reaching a rank gives a chest and you never fall below it.

## Files

- `data/erik-cards.js` — cards, rarity and kinds.
- `data/erik-quests.js` — missions, quests, riddles and the trophy road.
- `js/game/engine.js` — all state and rules; saved under `beyond-angkor:game:erik`.
- `js/game/ui.js` — card faces, chests, sounds, toasts and dialogs.
- `js/game/missions.js` — registers the mission panels into the day pages'
  `missions:N` and `place:<temple>` slots via `js/game/registry.js`.
- `js/game/duel.js` — the battle.
- `js/views/game.js` — the hub page (`#/game`): battle, cards, missions, trophy road.
- `css/game.css` — the game's own visual layer.

## Accuracy rules

Quiz answers, "legend or fact" verdicts and card facts are taken only from the
temple dossiers and articles on this site, which cite their sources. Count quests
never claim an exact number unless a source gives one. Nothing in the game adds
new history; the guardian and the battle are clearly a game.

## Resetting

Hub page → "For parents" → "Reset game progress". Journal photos are not touched.
