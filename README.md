# Run the Planet

Interactive Earth-science, climate and deep-time course for Avram (14). It is a sister app to *Build the Suit* (physics). It is a static site with no build step, it works offline on iPad Safari, and it is hosted on GitHub Pages.

- **Owner / reviewer:** Alex Bucur (GitHub `albucur`)
- **Repo (planned):** https://github.com/albucur/run-the-planet (public; created at first publish)
- **Live (planned):** https://albucur.github.io/run-the-planet/index.html
- **Current build:** `v1.1`, Milestone 1 (layout and navigation revision of v1) (core engine + Chapter I, *How Old, How Hot?*)

## What's in v1.1
- **CONTROL hub** (`index.html`): globe, log-scale deep-time dial, 9 system gauges, 10 chapter tiles (Chapter I open), shortcut buttons (toys, checkrides, PLANET MANUAL, CORE SAMPLES), SAVE / RESTORE, DEMO MODE, build label `build v1.1`.
- **Chapter I** (`chapters/ch1/`): four files `f1`..`f4`, each with the STORY, TOY (M1–M3 + M4 STORM MODE, par and stars, Break One Rule), PLANET MANUAL tab, Field Survey and FIRMWARE NOTES tabs.
- **ROX ASKS checkride** (`chapters/ch1/ride.html`): 30 items in 4 tiers (Local Weather → Ice Age → Supercontinent → Snowball Earth), with the deep-time spiral splash.
- **Indexes:** `toys.html`, `checkrides.html`. **PLANET MANUAL:** `deck/`. **CORE SAMPLES:** `archive/`. **Professor console:** `admin/`.

## Run locally
```
python3 -m http.server 8000      # from the repo root
open http://localhost:8000/index.html
```

## Test (all gates run on the box, never in the publishing agent)
```
pip install -r tests/requirements.txt       # sympy, mpmath; needs node on PATH
python3 tests/verify_answers.py              # answer gate: must exit 0
# Playwright gates (pip install playwright; playwright install chromium), with the site served on 127.0.0.1:18931:
python3 tests/qa_smoke.py                    # 4 viewports: errors, overflow, 44 px targets, katex errors
python3 tests/qa_flow.py                     # every toy mission, survey, checkride tier, unlocks
python3 tests/qa_m1.py                       # wider sweep (student/prof/demo), UI flows, save/restore, heavy-flag leak check, offline SW
```

See `docs/HANDOVER.md` for architecture, the file map, the publish procedure and the standing rules. `STATUS.md` holds the current state and `CHANGES.md` the release notes.

## Layout (v1.1)
- Every page uses the shared header (`assets/js/chrome.js`) and the shared inline-SVG icon set (`assets/js/icons.js`); colours come from the navy CSS variables at the top of `assets/css/rtp.css`.
- Lesson pages follow the Oil and Water pattern: header, five icon tabs, then the tab content. The story tab sizes its art from the viewport height so a whole step fits one iPad screen.
