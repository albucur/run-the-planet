# Run the Planet

> **New here (or a new bot)? Start with [README-FIRST.md](README-FIRST.md), then [handover/WORKFLOW-RULES.md](handover/WORKFLOW-RULES.md) (Alex's binding workflow rules).**

Interactive Earth-science, climate and deep-time course for Avram (14). It is a sister app to *Build the Suit* (physics). It is a static site with no build step, it works offline on iPad Safari, and it is hosted on GitHub Pages.

- **Owner / reviewer:** Alex Bucur (GitHub `albucur`)
- **Repo:** https://github.com/albucur/run-the-planet (being made private)
- **Live:** https://albucur.github.io/run-the-planet/index.html
- **Current build:** `v1.1.1`, Milestone 1 (core engine + Chapter I, *How Old, How Hot?*)

## What's in v1.1
- **CONTROL hub** (`index.html`): globe, log-scale deep-time dial, 9 system gauges, 10 chapter tiles (Chapter I open), shortcut buttons (toys, checkrides, PLANET MANUAL, CORE SAMPLES), SAVE / RESTORE, DEMO MODE, build label `build v1.1.1`.
- **Chapter I** (`chapters/ch1/`): four files `f1`..`f4`, each with the STORY, TOY (M1–M3 + M4 STORM MODE, par and stars, Break One Rule), PLANET MANUAL tab, Field Survey and FIRMWARE NOTES tabs.
- **ROX ASKS checkride** (`chapters/ch1/ride.html`): 30 items in 4 tiers (Local Weather → Ice Age → Supercontinent → Snowball Earth), with the deep-time spiral splash.
- **Indexes:** `toys.html`, `checkrides.html`. **PLANET MANUAL:** `deck/`. **CORE SAMPLES:** `archive/`. **Professor console:** `admin/`.

## Run locally
```
python3 -m http.server 8000      # from the repo root
open http://localhost:8000/index.html
```

## Test (all gates run on your own computer, never in the publishing agent)
```
python3 -m venv .venv && . .venv/bin/activate
pip install -r tests/requirements.txt          # sympy, mpmath, playwright, pillow; needs node 18+ on PATH
python3 -m playwright install chromium
bash tools/run_gates.sh                        # serves the site and runs every gate; expect ALL GATES PASSED
```
Individual gates (site served on 127.0.0.1:18931, or set `RTP_BASE`): `python3 tests/verify_answers.py`, `python3 tests/qa_m1.py storyfit sweep flows offline`, `python3 tests/qa_smoke.py`, `python3 tests/qa_flow.py`, `bash tools/greps.sh`. Details: `docs/HANDOVER.md` section 6.

## Repo map
Live site at the root (`index.html`, `assets/`, `chapters/`, `deck/`, `archive/`, `admin/`, `sw.js`). Everything else is development material that the service worker never precaches: `tests/`, `tools/` (scripts, art prompts and sheets), `refs/` (Avram refs; private), `docs/` (handover, rules ledger, M0 concept, Chapter I plans), `handover/` (rules, onboarding prompt, character bible, art pipeline, skills).

See `docs/HANDOVER.md` for architecture, the file map, how to add a chapter, the pack and publish procedure and the roadmap. `STATUS.md` holds the current state and `CHANGES.md` the release notes.

## Layout (v1.1)
- Every page uses the shared header (`assets/js/chrome.js`) and the shared inline-SVG icon set (`assets/js/icons.js`); colours come from the navy CSS variables at the top of `assets/css/rtp.css`.
- Lesson pages follow the Oil and Water pattern: header, five icon tabs, then the tab content. The story tab sizes its art from the viewport height so a whole step fits one iPad screen.
