# Mission File — Rockstar Trivia

A small, self-contained browser game with five modes:

- **Mission files** — identify the Rockstar game behind a real mission title.
- **Radio dial** — identify the GTA V radio station behind a real song (e.g. *Alright* by Jamiroquai → Non Stop Pop FM).
- **Mix it up** — rounds from all four modes at random.
- **Spot the fake** — six mission titles, five real and one invented; click the fake. One pick only.
- **Map routes** — study a red route across a labeled GTA V roadmap and name the story mission that follows it.

## Run it

Open `index.html` in any modern browser. No build step, server, or dependencies required — all images are local.

## How it works

- Five guesses per round in mission, radio, mix and map modes. Type an answer (aliases like `gta 5`, `gta v`, `rdr2`, `canis canem edit`, `non stop pop` and `packman` all work) or tap a tile.
- Mission rounds show a short, neutral briefing that describes what happens without revealing the game, protagonist or city.
- Each miss reveals a clue. Map clues move from the broad region to the protagonist and transport used.
- Zoom the roadmap with the +/− buttons, mouse wheel, pinch gesture, or `+`/`−` keys; drag or use arrow keys to pan. The view resets on each new route.
- First-try solves score 100 points; each miss costs 20. A skip scores zero and breaks your streak. In Spot the fake, a correct pick scores 100 and a wrong pick scores zero.
- Score, streak, best streak, and the last 12 case files are saved in `localStorage` (in browsers that allow it for local files).
- Every new game starts with a random mission and a random song. *Three's Company* → GTA V and *Alright* by Jamiroquai → Non Stop Pop FM are still valid answers, just no longer forced first rounds.
- Rounds are drawn randomly without immediate repeats.
- Mission pool: 8 games (GTA III, Vice City, San Andreas, IV, V; Red Dead Redemption 1 & 2; Bully), 315 verified titles. Radio pool: 15 music stations, 57 verified tracks. Fake pool: 42 invented titles written to blend in with the real mission list. Map pool: 9 hand-plotted GTA V routes over a local labeled roadmap.

## Files

- `index.html` — page structure, mode switcher and GTA V roadmap with route overlay
- `styles.css` — responsive dark poster-style theme, logo tiles, radio equalizer, fake board and map routes
- `app.js` — mission/radio/fake/map data and game logic
- `assets/games/` — game logos
- `assets/radio/` — GTA V radio station logos
- `assets/maps/` — local GTA V roadmap artwork (source: GTABase)

Fan-made trivia project. Not affiliated with Rockstar Games or Take-Two Interactive. Logos, station artwork and roadmap belong to their respective owners.
