## Project Overview
Static website for Kyiv table tennis community (https://tabletennis.kyiv.ua/).
Contains information about table tennis clubs, spots, and competitions (see `GLOSSARY.md`).
Bilingual: Ukrainian (`index.html`, `schedule.md`) and English (`index_en.html`, `schedule_en.md`).

## Development
No build step required. Open `index.html` or `index_en.html` directly in a browser.

**Local testing:** Use a local server to avoid CORS issues when fetching schedule files:
```bash
python3 -m http.server 8000
```

**Cache busting:** Update `?cacheBuster=XXX` all query parameters in HTML when modifying CSS/JS files.

**Inline scripts:** `_headers` pins each inline `<script>` by hash (CSP). After editing one, run
`python3 scripts/check-csp-hashes.py` and paste the reported hash into `script-src`.

**Icons:** Font Awesome Free 6.7.2 is self-hosted in `assets/fontawesome/` (full CSS, solid font only, so any `fa-solid` icon works).
For `fa-brands` or `fa-regular` icons, also download `fa-brands-400.woff2` / `fa-regular-400.woff2` from cdnjs into `assets/fontawesome/webfonts/`.

## Deployment
Pushes to `main` automatically deploy to Cloudflare Pages.

## Architecture

### Content Flow
1. `schedule.md` / `schedule_en.md` - Weekly competition schedule
2. `home.js:fetchSchedule()` - Fetches and renders the competition schedule and changelog 
3. Schedule displays in `#scheduleContainer` with dynamic club name linking

### Key JavaScript Modules (in `assets/`)
- **home.js** - Main logic: schedule fetching, place cards, place info overlays
- **changelog.js** - Handling the schedule changelog
- **light-or-dark-mode.js** - Theme switching based on system preference

### Places System
Every place (club or spot) is a `<details class="place-card" id="place-...">` in `#t_clubs` (clubs) or `#t_courts` (spots),
grouped by area: Right Bank, Left Bank, and (spots only) Dnipro Islands. The area is simply the section a card sits in.
The summary is the place name; `.detail-body` holds `.place-address` (clubs), `.place-description`, and an empty `.place-schedule`.
- To add a place, copy a card into the right area (alphabetical order) on both pages, and register the id in `assets/places.js`.
- Ids are identical on both pages and are shared with `assets/places.js`.
- JavaScript builds a `places` Map from the cards, and fills each `.place-schedule` at runtime from `schedule*.md`.
- When schedule mentions a place in quotes (e.g., `"Orion"`), it becomes clickable and shows an overlay with a copy of the card body.
- `#place-...` URLs (and picking a result in the place search above the clubs section) expand the card, scroll to it, and flash its summary.
- JavaScript adds a "Copy link" button (copies the `#place-...` URL) to every card body, and so to the overlay copy.
- The optional distance with a direction arrow (a checkbox under each Right Bank and Left Bank heading, independent per section)
  measures from a reference point per Area: Maidan Nezalezhnosti (Right Bank) or Livoberezhna metro (Left Bank);
  see `DISTANCE_REFERENCES` in `assets/home.js` (point, name). The distance is computed from the card's directions link
  (straight line plus 20% overhead); a place that hides its location carries `distanceKm` (measured from its Area's point) in its `assets/places.js` entry instead.
- A place can carry an optional `neighbourhood: {uk, en}` in its `assets/places.js` entry: a "Neighbourhood" line right after the address.
  Use a well-known name; where the place is a short walk from a station, name the station (`метро «...»`) instead of an obscure area.
  Avoid names that recall the Soviet or Russian past. A virtual place has none.
- Each opened card also gets a "Metro: nearest station, ~distance" line, from the open stations listed in `assets/metro.js`
  (Wikidata; add a station there when one opens, with its `lines`: 1, 2, 3 = the colored dots). The distance is the straight line plus 20% overhead.
  A place can list the stations people realistically use as `metro: [{station, km}, ...]` in its `assets/places.js` entry:
  `station` is the English name (required), `km` is the real walking distance (optional, used as given; without it the distance is computed,
  or left out for a place with no coordinates). The first item is the main station and replaces the automatic nearest one;
  the rest are hand-picked extras, usually on another line (hills make distance alone a poor guide).
  A place that hides its location (no coordinates) gets a Metro line only if it has `metro`.
- `index.html` also holds a hidden, unmaintained `<table id="t_clubs">` for the 40+ mobile app (1.5 and older).
  It must stay below the clubs section, because `getElementById('t_clubs')` has to return the section. Delete it after 2027-01-31.

The `#training` section lists which clubs run group or professional training, and each of those clubs repeats it in its own card description.
When a club gains or loses a training type, update both the list and the card (both languages).

### Schedule Format
In `schedule.md`:
- Club names must be in quotes to enable linking: `"ClubName"`
- Rank ranges like `0-25` get auto-highlighted, different colors for unranked and ranked events.

### Theming
CSS variables in `light-or-dark-mode.css` control colors for both themes.
Key variables: `--page-bg-color`, `--ranked-bg`, `--unranked-bg`.

## Agent skills

See `AGENTS.md` for agent skills configuration (issue tracker, triage labels, domain docs).

## Applied Learning
When something fails repeatedly, when human has to re-explain, or when a workaround is found for a platform/tool limitation,
add a one-line bullet here. Keep each bullet under 15 words. No explanations. Only add things that will save time in future sessions.
