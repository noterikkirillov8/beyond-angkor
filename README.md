# Cambodia — Beyond Angkor

A bilingual (English / Russian) family travel companion for Siem Reap, 2–7 December 2026.
It is a static website: no build step, no backend, no accounts, no API keys.

## Run it on your computer

```bash
python3 tools/serve.py 8766
```

Then open http://localhost:8766. (Any static server works; `tools/serve.py` only turns off caching so edits show at once.)

## Put it online

Upload the whole folder as it is. Any static host works. Three easy options:

1. **Netlify Drop** (no account needed to try): open https://app.netlify.com/drop and drag this folder onto the page. You get an `https://….netlify.app` link to open on your phones.
2. **Cloudflare Pages**: create a project with "Direct upload" and upload the folder.
3. **GitHub Pages**: push the folder to a repository, then Settings → Pages → deploy from the main branch, root folder.

HTTPS matters: the offline mode (service worker) only works over HTTPS or on localhost.

### Before the trip, on each phone

1. Open the site over Wi-Fi.
2. Visit every day page and scroll through each map once (that saves the map tiles and photos for offline use).
3. Add it to the home screen (Safari: Share → Add to Home Screen; Chrome: menu → Install app).

## Where things are

```
index.html             page shell
css/main.css           the whole visual system (colours and fonts at the top)
js/                    app code (router, views, components)
  game/registry.js     slots and module registry used by the game
  game/engine.js       Erik's game state: trophies, lotuses, chests, cards, ranks
  game/ui.js           card faces, chests, sounds, pop-ups
  game/missions.js     mission panels on the day pages
  game/duel.js         the two-minute shrine battle: heroes walk the lanes, stone warriors answer
  game/models.js       our own drawings: a hero for every card, guardians, shrines, towers
  game/audio.js        all sounds and the battle music, made in the browser (no audio files)
  views/places.js      Places: every sight in one list, and a page for each
  views/food.js        Restaurant guide: ratings, dishes, photos, distance from the hotel
  components/guide.js  place guides (simple history, what to look for, Erik's harder facts)
data/                  ALL CONTENT — edit these to change the plans
  trip.js              days, times, events, notes, checklists
  places.js            names, coordinates, addresses, phone numbers, websites
  temples.js           Day 2 temple dossiers
  articles-*.js        Discover Cambodia stories
  timeline.js          interactive timelines
  expenses.js          planned budget ranges
  info.js              practical info, emergency numbers
  photos.js            photo URLs and credits (Wikimedia Commons)
  game.js              short description of Erik's game
  erik-cards.js        31 cards with facts and photo or emblem art
  erik-quests.js       17 missions, riddles and the trophy road
  guides.js            joins the place guides below and names each place
  restaurants.js       the restaurant guide: descriptions, dishes, ratings, distances
  place-list.js        the Places list: groups, order, one-line summaries, search words
  guide-*.js           24 place guides with sources; their riddles join the battle as hard riddles (+4 energy)
```

Every piece of text is written as `{ en: '…', ru: '…' }`. Place names stay in English in both versions.

### Common edits

- **Change a time:** `data/trip.js`, the event's `time`.
- **Add the flight:** edit the `d6-depart` event in `data/trip.js`.
- **Fix an address:** `data/places.js`.

## What is stored, and where

Everything the family types or ticks (checklists, Day 4 choice and notes, journal, budget) is saved in that phone's browser. Journal photos are resized to 1600 px and kept in the browser's database. Use **Journal → Export backup** to save it all as one file, and **Import backup** to load it on another phone.

## Accuracy

- Historical facts were checked against UNESCO, APSARA, peer-reviewed papers and museum sources (29 November 2026); sources are linked under each story and dossier.
- Opening hours, prices, phone numbers, the race schedule and entry rules were checked against official sites on 29 November 2026 (Angkor Enterprise, evisa.gov.kh, arrival.gov.kh, the restaurants, APOPO, the race organiser). Prices change.
- Travel times are rounded estimates.
- Restaurant ratings, dishes and prices in the restaurant guide were read on 2 December 2026; distances from the hotel follow streets (OpenStreetMap routing).
- Photos come from Wikimedia Commons under CC BY, CC BY-SA, CC0 or public domain, credited on each image. Places without a suitable licensed photo show a labelled placeholder.
