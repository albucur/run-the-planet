# STATUS: Run the Planet

**Updated:** Thu Dec 24, 2026 (ET) · **Build:** v1.13 (Chapter X · Finale) published live, Thu Dec 24, 2026 ET · **Live:** v1.13 (Chapter X · Finale) on https://albucur.github.io/run-the-planet/index.html · **Owner:** Alex Bucur

## v1.13 Chapter X · Finale (published live, Thu Dec 24, 2026 ET)
- **Status:** **Published live** on Thu Dec 24, 2026 (ET) to GitHub Pages (main root): https://albucur.github.io/run-the-planet/index.html . Build label build v1.13; service worker cache rtp-v1.13 (552 precache entries; refs/ and dev folders excluded). **All 10 of 10 chapters open: the course is complete.**
- **What changed in v1.13:**
  - Chapter X *Finale* (run the whole planet, Hub gauge 10): four files X.1 *One Coupled Engine*, X.2 *Kill One System*, X.3 *Cascades & Thresholds*, X.4 *Unfinished Blueprints*, each with BRIEFING, CONSOLE, MANUAL, SURVEY and FIRMWARE tabs (chapters/ch10/).
  - 36 bespoke Chapter X artworks in assets/art/ch10/ (30 story panels, 4 Core Sample panels a1–a4, bespoke open.jpg and close.jpg); landing-page story cards show each file's thumbnail art.
  - Signature console **KILL ONE SYSTEM** (chapters/ch10/killone.js, model assets/js/ch10lib.js): pull one of Earth's nine systems out of the coupled engine and watch the cascade through the other eight, with status meters for each system.
  - Six interactive in-room exhibits (assets/js/ch10-charts.js: coupling, budget, cascade, ice, times, open questions), reached from story panels with the ART | LIVE CHART toggle.
  - Four Field Surveys (chapters/ch10/surveys.js: *Match the Links*, *Trace the Cascade*, *Order the Clocks*, *Settled or Still Open*), the capstone Chapter X ROX ASKS checkride (30 items across Chapters I–X, 4 tiers), 26 Chapter X PLANET MANUAL cards, 7 field-note entries and 4 CORE SAMPLES records.
  - Extended the answer gate (tests/answer-keys/ch10.json, tests/dump_ch10.cjs), the flow, smoke and Playwright gates, and tools/greps.sh to cover Chapter X; assets/js/indexes.js updated so Chapter X appears in the site indexes.
- **Final full-site gate suite (all 10 chapters):** ALL GATES PASSED. Answers 1095/1095 (28,600 seeded draws); sweep 936 page loads, 0 issues, 0 external requests; storyfit 0 failures (266 story steps per landscape viewport); UI checks 3509 loads, 0 failures (0 small-font hits, 0 banned-word hits); Demo passcode 5/5; offline 193/193 pages from rtp-v1.13; smoke ALL CLEAN; flow and intro checks PASS; greps all PASS (including Chapter IX and Chapter X precache checks).
- Release archive rtp-v1.13.tar.gz kept in persistent storage (excludes .git, .venv, handover/teaser/, tools/sheets/ch9-raw/, tools/sheets/ch10-raw/).
- Next: Alex's review of Chapter X (patch list #32) and the earlier waiting items; voiceover and trailer specs.

## v1.12 Chapter IX · Open Planet (published live, Thu Dec 24, 2026 ET)
- **Status:** **Published live** on Thu Dec 24, 2026 (ET) to GitHub Pages (main root): https://albucur.github.io/run-the-planet/index.html . Build label build v1.12; service worker cache rtp-v1.12 (502 precache entries; refs/ and dev folders excluded). 9 of 10 chapters open.
- **What changed in v1.12:**
  - Chapter IX *Open Planet* (open systems & human footprint, Hub gauge 9): four files IX.1 *Always Part of the Planet*, IX.2 *The Restless Holocene*, IX.3 *Clean Measurements, Open Systems*, IX.4 *Error Bars vs. Creed*, each with BRIEFING, CONSOLE, MANUAL, SURVEY and FIRMWARE tabs (chapters/ch9/). Script: docs/plans/ch9-script.md.
  - Editorial stance (Alex, Dec 23–24, 2026): Chapter IX is the first chapter to touch human-era climate topics. It argues neither way: the visiting guest **Soren** (Planetary Auditor) brings textbook convictions, and Rox, the learner, Marie Tharp and Dusty test them against records, so both sides are steelmanned and the player is left to think. Canonical Soren reference: refs/soren-ref.png.
  - 35 bespoke Chapter IX artworks in assets/art/ch9/ (29 story panels p1–p29, 4 Core Sample panels a1–a4, bespoke open.jpg and close.jpg); landing-page story cards show each file's thumbnail art.
  - Six interactive in-room charts (assets/js/ch9-charts.js: Holocene swings, Greenland lead, Keeling curve, Antarctic ice-core temperature and CO₂, deep-time CO₂ and temperature, forecast cone), reached from story panels with an ART | LIVE CHART toggle.
  - Signature console toy **ENSEMBLE LAB** (chapters/ch9/ensemble.js, model assets/js/ch9lib.js) with one mode per file (Footprint, Natural Swings, Coupled Earth, Forecast Fan), M1 to M3 and M4 STORM MODE.
  - Four Field Surveys (chapters/ch9/surveys.js: *Who Changed the Land*, *Read the Old Winters*, *Lead, Bubbles and Lags*, *Size the Error Bar*), the Chapter IX ROX ASKS checkride (30 items, 4 tiers), 27 Chapter IX PLANET MANUAL cards, 3 FIELD NOTES anomalies and 4 takeaways, and CORE SAMPLES records.
  - Extended the answer gate (tests/answer-keys/ch9.json, tests/dump_ch9.cjs), the flow, smoke and Playwright gates, and tools/greps.sh to cover Chapter IX.
- **Final full-site gate suite (all 9 chapters):** ALL GATES PASSED. Answers 1027/1027 (27,800 seeded draws); sweep 848 page loads, 0 issues, 0 external requests; storyfit 0 failures; UI checks 3113 loads, 0 failures; Demo passcode 5/5; offline 171/171 pages from rtp-v1.12; smoke ALL CLEAN; flow and intro checks PASS; greps all PASS.
- Patch list #25 (human-era climate topics held for later) closed by Chapter IX.
- Release archive rtp-v1.12.tar.gz kept in persistent storage (excludes .git, .venv, handover/teaser/, tools/sheets/ch9-raw/).
- Next: Chapter X (finale), built around KILL ONE SYSTEM, the nine-systems tie-up and UNFINISHED BLUEPRINTS. Done in v1.13.

## v1.11.1 Hub intro splash (built locally, not pushed, Wed Dec 23, 2026 ET)
- Six 960×540 intro panels in `assets/art/intro/`: Beats 1, 2 and 6 from the audited swatches; Beat 3 (evidence bay) and Beat 5 (Earth split by a calibration line, amber override breaker) newly generated; Beat 4 (anomalies holo-table) regenerated so the granite erratic boulder rests on top of the striped bedrock with no strata on the boulder.
- `assets/js/intro.js` adds the full-screen 6-beat intro: auto-opens on a first visit to the Hub (unless `?nointro=1`; `?intro=1` forces it), SKIP and Escape leave for the Hub, PREV/NEXT plus arrow, Space and Enter keys and six clickable beat dots navigate, and REPLAY INTRO in the Hub's bottom board reopens it from Beat 1. Beat 4 has three tappable anomaly pills; Beat 6 is the Operator Callsign check-in (prefilled with the learner name, default Avi) whose TAKE THE CONSOLE saves the name globally. The seen flag `introSeen` lives inside the existing `rtp.v1` save.
- Checks: `greps.sh` all PASS, `verify_answers.py` 944/944, `qa_smoke.py` ALL CLEAN, `qa_flow.py` clean with new INTRO checks PASS (first visit, arrows, SKIP, reload, REPLAY INTRO, Escape, anomaly hook, callsign persistence, `?nointro=1`). Build label `build v1.11.1`; `sw.js` regenerated as `rtp-v1.11.1.1` (intro art and `intro.js` precached). Local commit and verified archive `rtp-v1.11.1.1.tar.gz`; not pushed.
- Next: Alex's review of the intro; then voiceover and trailer specs from Alex.

## v1.10 Chapter VIII · Wobbles and Ice (published live, Wed Dec 23, 2026 ET)
- Milestones 8A/8B: art and character-consistency audit committed.
- Milestone 8C: Chapter VIII code, ORBIT DIALS console, 4 Field Surveys, 30-item checkride, 23 manual cards, 6 field notes, 3 core samples; hub opens Chapter VIII and gauge 9 reads "Opening soon"; build v1.10; service worker cache rtp-v1.10. `verify_answers.py` 944/944, `greps.sh` all PASS, `qa_smoke.py` ALL CLEAN. Not pushed.
- Milestone 8D: polish, full 8-chapter gate suite, docs, local commit and verified `rtp-v1.10` archive. Polish: Chapter VIII Survey 4 *Build the Record* tightened (shift control on one line, result line moved full width under both columns, spacing trimmed) so SUBMIT SURVEY and the result line clear the bottom bar at 1024×768, before and after scoring, with 44 px buttons and 16 px fonts kept; ORBIT DIALS STORM MODE puts CHECK/RESET and the pacing answer box on one row so both clear the bottom bar; Survey 1 *Erratic Detective* boulders now spread evenly along the ice-flow direction instead of bunching at the bottom. `tests/qa_flow.py` now covers Chapter VIII. Editorial cleanup from 8A (modern-trend clause removed in Chapter VII, Chapter V CO₂ labels as × 280 ppm, Hub gauge 9 "Opening soon", scientific-inquiry rule recorded) is included. Full gate suite: ALL GATES PASSED. Not pushed; ready to publish after Alex's go-ahead.

## v1.9 Chapter VII · Spinning Fluids (published live with v1.8, Wed Dec 23, 2026 ET)
- **Status:** **Published live** on Wed Dec 23, 2026 (ET) to GitHub Pages (`main` root), together with Chapter VI (`v1.8`), per Alex's instruction to publish only after Chapter VII was complete: https://albucur.github.io/run-the-planet/index.html . Build label `build v1.9`; service worker cache `rtp-v1.9` (403 precache entries; `refs/` and dev folders excluded). 7 of 10 chapters open.
- **What changed in `v1.9`:**
  - Chapter VII *Spinning Fluids* (ocean & air circulation, Hub gauge 7): four files VII.1 *Why Winds Bend*, VII.2 *Trade Winds and the 30° Deserts*, VII.3 *The Ocean Conveyor*, VII.4 *When the Pacific Sloshes*, each with BRIEFING, CONSOLE, MANUAL, SURVEY and FIRMWARE tabs (`chapters/ch7/`).
  - Signature console toy **SPIN TABLE** (`chapters/ch7/spintable.js`, model in `assets/js/ch7lib.js`): one mode per file (Coriolis, Hadley Cells, Conveyor, Pacific Slosh); rotation-rate and equator-to-pole-heating dials; desert latitude ≈ 30° × H^0.25 ÷ √R; map missions pass within 3° with the matching cell count; BREAK ONE RULE (BONUS, VII.1 to VII.3 M4: rotation stops, one giant cell); STORM MODE (BONUS, VII.4 M4: giant planet with at least 10 bands).
  - Four Chapter VII Field Surveys (`chapters/ch7/surveys.js`): *Bend the Wind*, *Find the Desert Belt*, *Weigh the Seawater*, *Forecast an El Niño Year* (flagship).
  - Chapter VII ROX ASKS checkride (`chapters/ch7/ride.html`, `ride-data.js`): 30 items, 4 tiers (8/8/8/6), 8 heavy items (data only). 20 Chapter VII PLANET MANUAL cards (`assets/js/deck-data-ch7.js`); 6 FIELD NOTES and 3 CORE SAMPLES records (`assets/js/ch7-extras.js`): *Hadley's Overlooked Paper*, *Why London Is Milder Than Labrador*, *The Sudden Chill* (Cold Case, opens in VII.3). Chapter VII art in `assets/art/ch7/`: 29 panels plus bespoke opening `open.jpg` and closing `close.jpg`. Chapter landing page uses the v1.7 layout.
  - Finish-pass polish: removed the doubled "BONUS:" in the STORM MODE brief; compacted *Forecast an El Niño Year* so the whole survey, including the scored result, sits above the footer at 1180×820 with all text at 16 px or larger; fixed a leftover write to the removed readout cards ("ro is not defined") that stopped that survey from loading.
  - Answer gate extended with `tests/answer-keys/ch7.json` and `tests/dump_ch7.cjs`; Playwright/flow gates extended to Chapter VII. Hub, archive, indexes and chapter pages wired for Chapter VII.
- **Gate suite (final files, port 18975, `RTP_DEMO_PASS` via env; 7 chapters):** ALL GATES PASSED (exit 0):
  - `answers`: exit 0 · 845/845 checks passed, 23,600 seeded draws verified (200 seeds x 20 numeric items).
  - `qa_m1` (storyfit sweep flows offline uichecks demopass): exit 0.
    - `sweep`: 760 page loads, 0 issues, 0 external requests.
    - `storyfit`: 135 story steps per landscape viewport (student & Professor), 0 failures in all 16 viewport runs; portrait rotate prompt OK.
    - `uichecks`: 2717 loads, 0 failures, 0 small-font hits, 0 banned-word hits, rotate prompt hidden in landscape.
    - `demopass`: 5/5 passed.
    - `flows`: Chapters II to VII files all close with 3-star toy missions and 3-star surveys; 0 page errors; Chapter VII: 8 heavy notes in data, 32 ride runs checked, 0 student/Demo-visible leaks.
    - `offline`: 149/149 pages offline from `rtp-v1.9` (6743/6743 responses from SW; 403 precache entries, none missing), old caches deleted, 0 external requests.
  - `smoke`: exit 0 · ALL CLEAN.
  - `flow`: exit 0 · Chapters I to VII certified; Chapter VII guard violations over 300 seeds x 4 tiers: 0; archive 22 open / 0 sealed after Chapter VII; errors [].
  - `greps`: exit 0 · all 9 PASS.
- **Visual inspection (1180×820):** `/tmp/rtp-v19-*.png` screenshots (Hub, Chapter VII landing, briefing/story, SPIN TABLE, surveys, checkride). *Forecast an El Niño Year* fits above the footer before and after submitting at 1180×820; on smaller landscape screens (1024×768, 1180×740) the scored result can run under the footer and is reachable by scrolling.
- **Release archive:** `rtp-v1.9.tar.gz` (+ `.sha256`, `.manifest.txt`) in the persistent store `releases/` folder; verified on a fresh extraction (`tools/verify_archive.sh --no-gates`, since the full gate suite had just passed on this exact tree): checksum OK, 574 manifest files, 0 mismatches.
- As-built records: `docs/plans/ch7-script.md`, `docs/plans/ch7-checkride-plan.md`.

## v1.8 Chapter VI · The Oxygen Revolution (published live with v1.9, Wed Dec 23, 2026 ET)
- **Status:** **Published live** on Wed Dec 23, 2026 (ET) to GitHub Pages, together with Chapter VII (`v1.9`), per Alex's instruction (queue Chapter VII and publish only after it is complete; keep version control and backups). Build label `build v1.8`; service worker cache `rtp-v1.8` (359 precache entries; `refs/` and dev folders excluded).
- **What changed in `v1.8`:**
  - Chapter VI *The Oxygen Revolution* (oxygen & ozone, Hub gauge 6): four files VI.1 *Rust in the Rocks*, VI.2 *The First Polluters*, VI.3 *The Methane Crash*, VI.4 *Learning to Breathe Poison*, each with BRIEFING, CONSOLE, MANUAL, SURVEY and FIRMWARE tabs (`chapters/ch6/`).
  - Signature console toy **OXYGEN LEDGER** (`chapters/ch6/oxygenledger.js`, model in `assets/js/ch6lib.js`): one mode per file (Iron Bands, Sources & Sinks, Methane, Ozone); oxygen-source, iron-sink and volcanic-gas-sink dials; RUN 1 BILLION YEARS draws oxygen (log scale) and surface temperature from 2.8 to 1.8 billion years ago with the 0.2% to 5% of today goal band; M1 to M3 + M4 BONUS; BREAK ONE RULE: REMOVE ALL IRON FROM THE OCEAN (BONUS, VI.1 to VI.3 M4); STORM MODE (BONUS, VI.4 M4: oxygen ends at or above 50% of today, ozone shield in place).
  - Four Chapter VI Field Surveys (`chapters/ch6/surveys.js`): *Bands in the Core*, *Oxygen Budget*, *Methane Thermometer*, *Read the Rock Core* (flagship: order six core layers oldest at the bottom and pin the Great Oxidation where the odd sulfur signal switches off).
  - Chapter VI ROX ASKS checkride (`chapters/ch6/ride.html`, `ride-data.js`): 30 items, 4 tiers (8/8/8/6), 5 heavy items (data only). 23 Chapter VI PLANET MANUAL cards (`assets/js/deck-data-ch6.js`); 6 FIELD NOTES and 3 CORE SAMPLES records (`assets/js/ch6-extras.js`): *The Sulfur Signal*, *Margulis's Rejections*, *Snowball Escape* (stays open). Chapter VI art in `assets/art/ch6/`: 28 panels plus bespoke opening `open.jpg` and closing `close.jpg`; polished `p3.jpg` (VI.1-P5) and `p7.jpg` (VI.2-P5) so each shows only Avi, Rox and Dusty. Chapter landing page uses the v1.7 layout (opening hero, story cards with titles and thumbnails, Checkride card with the closing vista).
  - Finish-pass fixes: the Hub marked Chapter VI CLOSED / STABLE before any play (chapter requirements list stopped at Chapter V; fixed in `assets/js/store.js`); the hidden Tier 4 name on every Checkride showed as empty boxes (now "• • • • • •" on all chapters); *Read the Rock Core* long layer notes were cut at the right edge (now wrap).
  - Answer gate extended with `tests/answer-keys/ch6.json` and `tests/dump_ch6.cjs`; Playwright/flow gates extended to Chapter VI.
- **Gate suite (final files, `RTP_DEMO_PASS` via env; first attempt stalled because a stale local server already held port 18931, re-run on port 18961, started 14:27 ET, finished 15:04 ET):** ALL GATES PASSED (exit 0):
  - `answers`: exit 0 · 751/751 checks passed, 20,600 seeded draws verified.
  - `qa_m1` (storyfit sweep flows offline uichecks demopass): exit 0.
    - `sweep`: 676 page loads, 0 issues, 0 external requests.
    - `storyfit`: 135 story steps per landscape viewport (student & Professor), 0 failures; portrait rotate prompt OK.
    - `uichecks`: 2339 loads, 0 failures, 0 small-font hits, 0 banned-word hits, rotate prompt hidden in landscape.
    - `demopass`: 5/5 passed.
    - `flows`: Chapters II to VI files all close with 3-star toy missions and 3-star surveys; 0 page errors; Chapter VI: 5 heavy notes in data, 32 ride runs checked, 0 student/Demo-visible leaks.
    - `offline`: 128/128 pages offline from `rtp-v1.8` (5504/5504 responses from SW), old caches deleted, 0 external requests.
  - `smoke`: exit 0 · ALL CLEAN.
  - `flow`: exit 0 · Chapters I to VI certified; all Chapter VI files close with 3-star toy missions and 3-star surveys; Chapter VI guard violations over 300 seeds x 4 tiers: 0; archive 19 open / 0 sealed after Chapter VI; errors [].
  - `greps`: exit 0 · all 9 PASS.
- **Visual inspection (1180×820):** 38 `/tmp/rtp-v18-*.png` screenshots (Hub, Chapter VI landing, briefing/story, toy, survey, checkride and per-file tabs). Lower parts of the VI.4 survey and the landing-page closing card sit below the fold at 1180×820 until scrolled, as in earlier chapters.
- **Release archive:** `rtp-v1.8.tar.gz` (+ `.sha256`, `.manifest.txt`) in the persistent store `releases/` folder, verified on a fresh extraction: 515 manifest files, 0 mismatches.
- As-built records: `docs/plans/ch6-script.md`, `docs/plans/ch6-checkride-plan.md`.

## v1.7 Character Art Audit, Chapter Eye-Candy & Story Thumbnails (Wed Dec 23, 2026 ET)
- **Status:** **Published live** on Wed Dec 23, 2026 (ET) to GitHub Pages (`main` root): https://albucur.github.io/run-the-planet/index.html . Build label `build v1.7`; service worker cache `rtp-v1.7` (316 precache entries; `refs/` and dev folders excluded).
- **What changed in `v1.7`:**
  - **Full character art audit & 23 redraws across Chapters I–V**: Audited all 159 shipped art panels against `handover/CHARACTER-BIBLE.md` and `refs/`. Redrew all 23 off-model or defective panels so Avi is ALWAYS the 14-year-old boy with vivid straight blue hair and red sweater, Rox is ALWAYS the 17-year-old girl with short dark bob hair (never blue, never drawn as a boy), and Dusty is ALWAYS the lanky brown-haired intern in a white lab coat (no headset, no duplicates):
    - Chapter I (4): `ch1/p8.jpg` (replaced duplicate Dusty with Rox), `ch1/p9.jpg`, `ch1/p11.jpg`, `ch1/p14.jpg` (redrew boyish Rox on-model).
    - Chapter II (4): `ch2/p6.jpg`, `ch2/p29.jpg` (redrew boyish Rox), `ch2/p12.jpg` (replaced duplicate Dusty with Avi), `ch2/p24.jpg` (fixed duplicate Avi).
    - Chapter III (4): `ch3/p10.jpg`, `ch3/p14.jpg` (removed Avi's blue hair from Rox), `ch3/p12.jpg` (fixed duplicate Rox), `ch3/p26.jpg` (removed garbled text on ship hull).
    - Chapter IV (5): `ch4/p1.jpg` (fixed Avi/Rox outfit & gender mashup; Avi now points at sunlit Earth), `ch4/a2.jpg` (redrew historian as adult woman instead of teen boy), `ch4/a4.jpg`, `ch4/p5.jpg`, `ch4/p8.jpg` (redrew boyish Rox).
    - Chapter V (6): `ch5/p2.jpg` (restored Avi's red sweater, removed headset from Dusty), `ch5/p6.jpg`, `ch5/p10.jpg`, `ch5/p11.jpg` (redrew boyish Rox), `ch5/p9.jpg` (removed headset from Dusty), `ch5/p12.jpg` (removed glowing `?` symbol and blue hair from Rox; updated alt text in `assets/js/ch5-extras.js`).
  - **Opening & Closing Eye-Candy Art for Chapters I–V**: Added distinct 16:9 `open.jpg` and `close.jpg` planetary vistas for all five chapters (`assets/art/ch1..ch5/{open,close}.jpg`), wired as cinematic hero headers on each chapter landing page (`assets/js/chapter.js`), closing vistas on each chapter checkride card & Tier 3/4 certification result (`assets/js/ride.js`), and closing vistas on each chapter's File 4 `SYSTEM STABLE` card (`assets/js/lesson.js`).
  - **Chapter Landing-Page Story Thumbnails**: Upgraded `chapters/ch1/index.html`..`ch5/index.html` via `assets/js/chapter.js` and `assets/css/rtp.css` so every story card displays its **story title** alongside crisp **panel thumbnail art** (≥16px text throughout, zero school words).
  - **Hub Deep-Time Dial Polish**: Fixed `"1year ago"` spacing and left-edge padding in `assets/js/hub.js` and `assets/css/rtp.css` so `"1 year ago · near: today"` reads cleanly.
- **Gate suite (`v1.7`, `RTP_DEMO_PASS` via env):** ALL GATES PASSED (exit 0):
  - `answers`: exit 0 · 653/653 checks passed, 17,600 seeded draws verified.
  - `qa_m1` (`storyfit sweep flows offline uichecks demopass`): exit 0 · 564 page loads, 0 sweep issues, 0 external requests, 107/107 pages verified offline from `rtp-v1.7` (4,321/4,321 responses from SW; 316 precache entries), 5/5 Demo passcode checks, 0 student-visible leaks.
  - `smoke`: exit 0 · ALL CLEAN.
  - `flow`: exit 0 · Chapters I–V certified, archive 16 open / 0 sealed, errors `[]`.
  - `greps`: exit 0 · all 9 PASS.

## v1.6 Chapter V · The Thermostat (published live, Wed Dec 23, 2026 ET)
- **Status:** **Published live** on Wed Dec 23, 2026 (ET) to GitHub Pages (`main` root): https://albucur.github.io/run-the-planet/index.html . `v1.6` includes the Deep Time Control UI rebuild (`v1.2`) and Chapters II, III, IV and V, and supersedes `v1.1.1`. Build label `build v1.6`; service worker cache `rtp-v1.6` (306 precache entries; `refs/` and dev folders excluded).
- **What changed in `v1.6`:**
  - Chapter V *The Thermostat* (carbon-silicate cycle, Hub gauge 5): four files V.1 *The Faint Young Sun*, V.2 *Rocks That Breathe In*, V.3 *The Slow Loop*, V.4 *Closing the Faint Sun Case*, each with BRIEFING, CONSOLE, MANUAL, SURVEY and FIRMWARE tabs (`chapters/ch5/`).
  - Signature console toy **THERMOSTAT** (`chapters/ch5/thermostat.js`, model in `assets/js/ch5lib.js`): four modes (Faint Sun, Weathering, Slow Loop, Feedback); volcanism, land-area and continent-position controls; RUN 4 BILLION YEARS draws the surface temperature across 4 Gyr with the 0 to 35 °C liquid band and Big Burp's CO₂ pulses; M1 to M3 + M4 BONUS; BREAK ONE RULE: STOP PLATE TECTONICS (CO₂ drains, about −38 °C today); STORM MODE (BONUS, V.4 M4: all land at the poles, warmest about 48.7 °C).
  - Four Chapter V Field Surveys (`chapters/ch5/surveys.js`): *The Dim Sun Test*, *Weathering Budget*, *One Lap of the Loop*, *Diagnose a Hothouse* (flagship: trigger, recovery time, feedback).
  - Chapter V ROX ASKS checkride (`chapters/ch5/ride.html`, `ride-data.js`): 30 items, 4 tiers (Local Weather / Ice Age / Supercontinent / Snowball Earth, 8/8/8/6), 6 heavy items (data only). 23 Chapter V PLANET MANUAL cards (`assets/js/deck-data-ch5.js`); 6 FIELD NOTES and 3 CORE SAMPLES records (`assets/js/ch5-extras.js`): *Ebelmen's Notebook*, *A Dimmer Sun* (closes), *Snowball Escape* (opens). Chapter V art in `assets/art/ch5/` (24 panels).
  - Hub shows *5 OF 10 OPEN* with Chapters I to V open and gauge 5 *Carbon-silicate cycle* calibrating; PLANET MANUAL 122 cards, CORE SAMPLES 16.
  - Chapter list bottom board now names the current chapter (was always "CHAPTER I · PICK A FILE TO OPEN"); THERMOSTAT "LIQUID BAND" label moved inside the band so it no longer sits on the trace.
  - Answer gate extended with `tests/answer-keys/ch5.json` and `tests/dump_ch5.cjs`; Playwright/flow gates extended to Chapter V.
- **Gate suite (final files, started 07:44 ET, finished 08:15 ET, `RTP_DEMO_PASS` via env):** ALL GATES PASSED (exit 0):
  - `answers`: exit 0 · 653/653 checks passed, 17600 seeded draws verified.
  - `qa_m1` (storyfit sweep flows offline uichecks demopass): exit 0.
    - `sweep`: 564 page loads, 0 issues, 0 external requests.
    - `storyfit`: 135 story steps per landscape viewport (student & Professor), 0 failures; portrait rotate prompt OK.
    - `uichecks`: 1961 loads, 0 failures, 0 small-font hits, 0 banned-word hits, rotate prompt hidden in landscape.
    - `demopass`: 5/5 passed.
    - `flows`: 0 page errors; Chapter V: 6 heavy notes in data, 32 ride runs checked, 0 student/Demo-visible leaks.
    - `offline`: 107/107 pages offline from `rtp-v1.6` (4291/4291 responses from SW), old caches deleted, 0 external requests.
  - `smoke`: exit 0 · ALL CLEAN.
  - `flow`: exit 0 · Chapters I to V certified; all Chapter V files close with 3-star toy missions and 3-star surveys; Chapter V guard violations over 300 seeds x 4 tiers: 0; archive 16 open / 0 sealed after Chapter V; errors [].
  - `greps`: exit 0 · all 9 PASS.
- **Visual inspection (1180×820):** `/tmp/rtp-v16-hub.png`, `/tmp/rtp-v16-ch5.png`, `/tmp/rtp-v16-briefing.png`, `/tmp/rtp-v16-thermostat.png`, `/tmp/rtp-v16-hothouse.png`, `/tmp/rtp-v16-ride.png`. All clean after the two fixes above; THERMOSTAT readouts and STORM MODE explanation choices, and the Hothouse chart's time axis, sit below the fold at 1180×820 and are reachable by scrolling. The Hub deep-time dial's left label is clipped as in earlier builds.
- **Release archive:** `rtp-v1.6.tar.gz` (+ `.sha256`, `.manifest.txt`) in the persistent store `releases/` folder. Verified on a fresh extraction (`tools/verify_archive.sh`, finished about 09:04 ET): archive OK, 446 manifest files, 0 mismatches, ALL GATES PASSED (answers 653/653, qa_m1, smoke, flow, greps), verify exit 0.
- As-built records: `docs/plans/ch5-script.md`, `docs/plans/ch5-checkride-plan.md`.

## v1.5 Chapter IV · The Blanket (complete and gate-verified on box, Wed Dec 23, 2026 ET)
- **Status:** Completed and gate-verified on the box overnight, then **published live with `v1.6`** on Wed Dec 23, 2026 (ET) at https://albucur.github.io/run-the-planet/index.html (`v1.6` supersedes `v1.1.1`). Build label `build v1.5`; service worker cache `rtp-v1.5` (269 precache entries; `refs/` and dev folders excluded).
- **What changed in `v1.5`:**
  - Chapter IV *The Blanket* (atmosphere & radiation balance, Hub gauge 4): four files IV.1 *Why Isn't Earth Minus 18?*, IV.2 *Foote's Jars*, IV.3 *Tyndall's Tube*, IV.4 *Hell and the Deep Freeze*, each with BRIEFING story panels, CONSOLE, MANUAL, SURVEY and FIRMWARE tabs (`chapters/ch4/`).
  - Signature console toy **ENERGY BALANCE** (`chapters/ch4/energybalance.js`, model in `assets/js/ch4lib.js`): four modes (Balance, Jars, Tube, Three Worlds); Venus / Earth / Mars; albedo and greenhouse-strength sliders; animated sunlight-in and infrared arrows; effective and surface temperature readouts; M1 to M3 + M4 BONUS (STORM MODE runaway greenhouse on IV.3 and IV.4); BREAK ONE RULE: TRANSPARENT TO INFRARED (every planet falls to its bare-rock effective temperature, Earth 255 K).
  - Four Chapter IV Field Surveys (`chapters/ch4/surveys.js`): *Balance the Budget*, *Read Foote's Jars*, *Read Tyndall's Tube*, *Mystery Planet* (flagship: deduce albedo and greenhouse layers, decide whether liquid water is possible).
  - Chapter IV ROX ASKS checkride (`chapters/ch4/ride.html`, `ride-data.js`): 30 items, 4 tiers (8/8/8/6), 7 heavy items (data only). 23 Chapter IV PLANET MANUAL cards (`assets/js/deck-data-ch4.js`); 6 FIELD NOTES and 3 CORE SAMPLES records (`assets/js/ch4-extras.js`): *Eunice Foote's Paper*, *Mars's Missing Air* (closes in IV.4), *A Dimmer Sun* (opens in IV.4). Chapter IV art in `assets/art/ch4/` (24 panels).
  - Hub now shows *4 OF 10 OPEN* with Chapters I to IV open and gauge 4 *Atmosphere & radiation* flickering; PLANET MANUAL 99 cards, CORE SAMPLES 13, FIELD NOTES 26.
  - Answer gate extended with `tests/answer-keys/ch4.json` and `tests/dump_ch4.cjs`; Playwright/flow gates extended to Chapter IV.
  - Polish: ENERGY BALANCE CHECK/RESET and Mystery Planet SUBMIT moved above the fold at 1180×820; IV.2 M2 feedback now shows the warming to one decimal; Chapter IV multiple-choice items use 5 options like earlier chapters.
- **Gate suite (started 05:49 ET, `RTP_DEMO_PASS` via env):** ALL GATES PASSED (exit 0):
  - `answers`: exit 0 · 555/555 checks passed, 14600 seeded draws verified.
  - `qa_m1` (storyfit sweep flows offline uichecks demopass): exit 0.
    - `sweep`: 452 page loads, 0 issues, 0 external requests.
    - `storyfit`: 111 story steps per landscape viewport (student & Professor), 0 failures; portrait rotate prompt OK.
    - `uichecks`: 1583 loads, 0 failures, 0 small-font hits, 0 banned-word hits, rotate prompt hidden in landscape.
    - `demopass`: 5/5 passed.
    - `flows`: Chapters II, III and IV files all close with 3-star toy missions and 3-star surveys; 0 page errors; 0 `heavyNote` leaks (Chapter IV: 7 heavy notes in data, 32 ride runs checked, 0 leaks).
    - `offline`: 86/86 pages offline from `rtp-v1.5` (3240/3240 responses from SW), old caches deleted, 0 external requests.
  - `smoke`: exit 0 · ALL CLEAN.
  - `flow`: exit 0 · Chapters I, II, III and IV certified, Chapter IV guard violations over 300 seeds x 4 tiers: 0, archive 13 open / 0 sealed after Chapter IV, errors [].
  - `greps`: exit 0 · all 9 PASS.
- **Visual inspection (1180×820):** `/tmp/rtp-v15-hub.png`, `/tmp/rtp-v15-ch4-f2.png`, `/tmp/rtp-v15-energy.png`, `/tmp/rtp-v15-mystery.png`, `/tmp/rtp-v15-ch4-ride.png`. Hub, IV.2 briefing and Chapter IV checkride are clean. ENERGY BALANCE shows CHECK and RESET, but the three target cards and some readouts are cut at the bottom footer (reachable by scrolling). Mystery Planet shows SUBMIT and all answer inputs, but the readout tiles under the canvas are cut at the footer.
- **Release archive:** `rtp-v1.5.tar.gz` (+ `.sha256`, `.manifest.txt`) in the persistent store `releases/` folder, verified on a fresh extraction.

## v1.4 Chapter III · Moving Plates (complete and gate-verified on box, Wed Dec 23, 2026 ET)
- **Status:** Completed and gate-verified on the box overnight, then **published live with `v1.6`** on Wed Dec 23, 2026 (ET) at https://albucur.github.io/run-the-planet/index.html (`v1.6` supersedes `v1.1.1`). Build label `build v1.4`; service worker cache `rtp-v1.4` (232 precache entries; `refs/` and dev folders excluded).
- **What changed in `v1.4`:**
  - Chapter III *Moving Plates* (plate tectonics, Hub gauge 3): four files III.1 *The Puzzle That Fit Too Well*, III.2 *Mapping the Dark Floor*, III.3 *Stripes on the Seafloor*, III.4 *Where Plates Go to Die*, each with BRIEFING story panels, CONSOLE, MANUAL, SURVEY and FIRMWARE tabs (`chapters/ch3/`).
  - Signature console toy **PLATE DRIVER** (`chapters/ch3/platedriver.js`, model in `assets/js/ch3lib.js`): four modes (Drift, Rift, Stripes, Subduction), M1 to M3 + M4 STORM MODE BONUS, BREAK ONE RULE: LOCK THE PLATES.
  - Four Chapter III Field Surveys (`chapters/ch3/surveys.js`): *Rebuild Pangaea* (flagship: five continents, four kinds of clue), *Read the Echo*, *Measure the Stripes*, *Trace the Slab*.
  - Chapter III ROX ASKS checkride (`chapters/ch3/ride.html`, `ride-data.js`): 30 items, 4 tiers; Chapter III PLANET MANUAL cards (`assets/js/deck-data-ch3.js`), FIELD NOTES and CORE SAMPLES records (`assets/js/ch3-extras.js`); Chapter III art in `assets/art/ch3/`.
  - Hub now shows *3 OF 10 OPEN* with Chapters I to III open.
  - Answer gate extended with `tests/answer-keys/ch3.json` and `tests/dump_ch3.cjs`; Playwright/flow gates extended to Chapter III.
  - Visual polish pass after the first green run: PLATE DRIVER map (plates, targets and legend fully drawn), *Rebuild Pangaea* map (all five continents and labels placed), and `rtp.css` clipping fixes.
- **Gate suite (re-run after the polish pass, started 04:45 ET, `RTP_DEMO_PASS` via env):** ALL GATES PASSED (exit 0):
  - `answers`: exit 0 · 458/458 checks passed, 11200 seeded draws verified.
  - `qa_m1` (storyfit sweep flows offline uichecks demopass): exit 0.
    - `sweep`: 340 page loads, 0 issues, 0 external requests.
    - `storyfit`: 87 story steps per landscape viewport (student & Professor), 0 failures; portrait rotate prompt OK.
    - `uichecks`: 1205 loads, 0 failures, 0 small-font hits, 0 banned-word hits, rotate prompt hidden in landscape.
    - `demopass`: 5/5 passed.
    - `flows`: Chapter III files III.1 to III.4 all close with 3-star toy missions and 3-star surveys; 0 page errors; 0 `heavyNote` leaks.
    - `offline`: 65/65 pages offline from `rtp-v1.4` (2280/2280 responses from SW), old caches deleted, 0 external requests.
  - `smoke`: exit 0 · ALL CLEAN.
  - `flow`: exit 0 · Chapters I, II and III certified, Chapter III guard violations over 300 seeds x 4 tiers: 0, archive 10 open / 0 sealed after Chapter III, errors [].
  - `greps`: exit 0 · all 9 PASS.
- **Visual inspection (1180×820):** `/tmp/rtp-v14-hub.png`, `/tmp/rtp-v14-ch3-f2.png`, `/tmp/rtp-v14-platedriver.png`, `/tmp/rtp-v14-pangaea.png`, `/tmp/rtp-v14-ch3-ride.png`. Hub, III.2 briefing and Chapter III checkride are clean. PLATE DRIVER and *Rebuild Pangaea* maps render fully, but both panes are taller than the 1180×820 viewport: the lesson pane scrolls, so on first view the PLATE DRIVER slab-pull slider of plate A is cut at the bottom board and the plates B/C sliders, RUN, CHECK and RESET sit below the fold; in *Rebuild Pangaea* the four live clue panels (Matching fossils, Rock belts, Glacial scratches, Magnetic latitude) sit below the fold. Everything is reachable by scrolling.
- **Release archive:** `rtp-v1.4.tar.gz` (+ `.sha256`, `.manifest.txt`) in the persistent store `releases/` folder, verified on a fresh extraction.

## v1.3 Chapter II · The Engine Room (complete and gate-verified on box, Wed Dec 23, 2026 ET)
- **Status:** Completed and gate-verified on the box overnight, then **published live with `v1.6`** on Wed Dec 23, 2026 (ET) at https://albucur.github.io/run-the-planet/index.html (`v1.6` supersedes `v1.1.1`). Build label `build v1.3`; service worker cache `rtp-v1.3` (187 precache entries; `refs/` and dev folders excluded).
- **What changed in `v1.3`:**
  - Chapter II *The Engine Room* (core & dynamo, Hub gauge 2): four files II.1 *Listening Through the Planet*, II.2 *The Self-Winding Dynamo*, II.3 *Flipped Compass*, II.4 *What Happened to Mars?*, each with BRIEFING story panels, CONSOLE, MANUAL, SURVEY and FIRMWARE tabs (`chapters/ch2/`).
  - Signature console toy **DYNAMO** (`chapters/ch2/dynamo.js`, model in `assets/js/ch2lib.js`): four modes (Listening, Self-winding, Reversal, Mars), M1 to M3 + M4 BONUS, FREEZE THE CORE "Break One Rule", PLANET: EARTH / MARS toggle in II.4, BOOST in II.3.
  - Four Chapter II Field Surveys (`chapters/ch2/surveys.js`): *Find the Core* (shadow-zone seismometers), *Wind the Dynamo*, *Read the Lava Stack*, *Mars or Earth?*.
  - Chapter II ROX ASKS checkride (`chapters/ch2/ride.html`, `ride-data.js`): 30 items, 4 tiers; Chapter II PLANET MANUAL cards (`assets/js/deck-data-ch2.js`), FIELD NOTES and CORE SAMPLES records (`assets/js/ch2-extras.js`); Chapter II art in `assets/art/ch2/`.
  - Hub now shows *2 OF 10 OPEN* with Chapters I and II open; `AVI'S FIELD NOTES` logbook 14 notes; CORE SAMPLES 7 case files.
  - Chapter I seams generalized for multi-chapter play (store, hub tiles, lesson/toys/field/deck/ride/archive, QA page lists); answer gate extended with `tests/answer-keys/ch2.json` and `tests/dump_ch2.cjs`.
  - Fixed 126 sub-16 px subscript hits in Chapter II Field Surveys found by the earlier `uichecks` run (now 0).
- **Gate suite (02:58 run, finished 03:11 ET, `RTP_DEMO_PASS` via env):** ALL GATES PASSED:
  - `answers`: exit 0 · 361/361 checks passed, 7600 seeded draws verified.
  - `qa_m1` (storyfit sweep flows offline uichecks demopass): exit 0.
    - `sweep`: 236 page loads, 0 issues, 0 external requests.
    - `storyfit`: 60 story steps per landscape viewport (student & Professor), 0 failures; portrait rotate prompt OK.
    - `uichecks`: 845 loads, 0 failures, 0 small-font hits, 0 banned-word hits, rotate prompt hidden in landscape.
    - `demopass`: 5/5 passed.
    - `flows`: Chapter II files II.1 to II.4 all close with 3-star toy missions and surveys; 0 page errors; 0 `heavyNote` leaks (Chapter I 15 notes, Chapter II 9 notes).
    - `offline`: 45/45 pages offline from `rtp-v1.3` (1433/1433 responses from SW), old caches deleted, 0 external requests.
  - `smoke`: exit 0 · ALL CLEAN.
  - `flow`: exit 0 · Chapter I and II certified, archive 7 open / 0 sealed after Chapter II, errors [].
  - `greps`: exit 0 · all 9 PASS.
- **Visual inspection:** Hub 1180×820 (`/tmp/rtp-v13-hub.png`), II.1 briefing, DYNAMO console, *Find the Core* survey, Chapter II checkride. Hub deep-time dial leftmost label `1 y` measured and inspected at 3× zoom: fully rendered, not clipped (text starts 12 px inside the panel; no clipping ancestor), so no CSS change was needed.
- **Release archive:** `rtp-v1.3.tar.gz` (+ `.sha256`, `.manifest.txt`) in the persistent store `releases/` folder, verified on a fresh extraction (see archive verification below).

## v1.2 Deep Time Control UI Rebuild (published live with v1.6, Wed Dec 23, 2026 ET)
- **Status:** Completed on the box overnight, then **published live with `v1.6`** on Wed Dec 23, 2026 (ET) to GitHub Pages (`main` root) under Alex's Dec 22 direct-publish rule. `v1.6` supersedes `v1.1.1`.
- **What changed in `v1.2`:**
  - Deep Time Control navy UI rebuild: shared 64 px top bar (`BACK` session trail + `CONTROL`) and bottom instructions board, vendored OFL fonts (`assets/fonts/`), sleek orbital Earth telemetry canvas (`globe.js`), `AVI'S FIELD NOTES` logbook (`notes.js`), and `BRIEFING / CONSOLE / MANUAL / SURVEY / FIRMWARE` tabs.
  - Global learner-name parameter (`RTP_LEARNER` / `RTPStore.setLearner()`) defaulted to `"Avi"` while keeping `localStorage` save key `rtp.v1` unchanged.
  - Landscape-first layout with in-world `ROTATE TO LANDSCAPE` prompt on portrait viewports; **16 px** minimum font floor enforced across all visible text (including KaTeX glyphs); zero school words or hardcoded "Avram" in player-facing copy; audio skipped for now.
  - Tappable inline units (`<abbr class="unit-tap">`) opening an in-world Unit Glossary modal (`>= 16 px`) with exact SI unit casing.
  - Demo/Professor `SHOW ANSWER / PLUG IN` helper wired on Console, Field Survey, and Checkride (`ride.js` + `prof-answers.js`), with 0 `heavyNote` leaks.
  - `sw.js` precache regenerated for `rtp-v1.2` (142 entries; `refs/` and dev folders excluded).
- **Gate suite (Wed Dec 23, 2026 ET, `RTP_DEMO_PASS` via env):** ALL GATES PASSED (exit 0):
  - `answers`: 260/260 checks passed, 4000 seeded draws verified.
  - `sweep`: 132 page loads, 0 issues, 0 external requests.
  - `storyfit`: 0 failures across landscape viewports (student & Professor) and portrait rotate prompt verified.
  - `uichecks`: 485 loads, 0 failures, 0 small-font (<16 px) hits, 0 banned-word hits, rotate prompt hidden in landscape.
  - `demopass`: 5/5 passed.
  - `flows`: 0 page errors, 0 student-visible `heavyNote` leaks across 32 ride runs.
  - `offline`: 25/25 pages loaded offline from `rtp-v1.2` (674/674 responses from SW), old caches deleted, 0 external requests.
  - `smoke`: ALL CLEAN · `flow`: 0 errors · `greps`: all PASS.
- **Visual inspection:** Reviewed Hub (1180×820 and reduced-height 1180×740), File I.1 briefing (`AVI` speaker), `AVI'S FIELD NOTES`, tappable Unit Glossary modal, Demo mode on Console & Checkride (`SHOW ANSWER / PLUG IN`), and portrait 768×1024 `ROTATE TO LANDSCAPE` prompt.
- **Please test on the iPad:**
  1. Open Hub in iPad landscape: check orbital Earth, Chapters rail, Planetary Systems, and `AVI'S FIELD NOTES`.
  2. Rotate to portrait: confirm `ROTATE TO LANDSCAPE` prompt appears cleanly; rotate back to landscape.
  3. Open File I.1 briefing, tap through panels, and tap an underlined inline unit (e.g. `°C`, `TW`, `m²/s`) to open the Unit Glossary modal.
  4. Unlock Demo mode and test `SHOW ANSWER / PLUG IN` on Console, Field Survey, and Checkride, plus the `BACK` session trail across hub → chapter → file → checkride.

## What's live
- **v1.6 is live** on GitHub Pages (main root): https://albucur.github.io/run-the-planet/index.html (published Wed Dec 23, 2026 ET). Cache key `rtp-v1.6`, label `build v1.6`. It includes the Deep Time Control UI rebuild and Chapters I–V. Publish details are in the publish sections at the bottom of this file.
- Previous live build: **v1.1.1** (cache key `rtp-v1.1.1`, label `build v1.1.1`), live from Dec 13, 2026 until the v1.6 publish.
- **Handover added (Dec 13, 2026, ET):** the repo now carries everything a bot on a different account needs to continue with no other access: `README-FIRST.md`, `handover/` (rules, onboarding prompt, character bible, art pipeline, skills), `docs/HANDOVER.md`, `docs/m0/`, `refs/` (Avram likeness refs; the repo is going private), `tools/` and `tests/`. Site files are unchanged by the handover (still `v1.1.1`); a docs/tools-only publish.
- Pre-publish history of v1 (kept for reference): as of 10:45 AM ET Dec 13, 2026 the repo and Pages returned 404; v1 was packed and verified on the box, then published; v1.1 and v1.1.1 followed the same day.

## Handover verification (box, Sun Dec 13, 2026 ET)
- Handover clean-clone result (Sun Dec 13, 2026 ET): the handover archive was extracted into an empty folder and docs/HANDOVER.md section 5 was followed literally (python3 -m venv, pip install -r tests/requirements.txt, playwright install chromium, bash tools/run_gates.sh; node v24, Python 3.13). ALL GATES PASSED: 260/260 answer checks (4000 seeded draws); sweep 132 page loads, 0 issues, 0 external requests; storyfit, flows, offline (25 pages, 0 failures, 515/515 responses from the service worker); Demo passcode check 5/5 (run with the word supplied through the environment only); smoke and flow clean; 9/9 greps PASS. The clean-clone run caught one bug (greps.sh scanned the .venv), fixed in tools/greps.sh. Not tested on a real iPad.
- Privacy/secrets greps: no plaintext passcodes, tokens or keys; zero external URLs in shipped code; no `refs/` entry in `sw.js`.
- Files over 50 MB: none.

## v1.1.1 release archive (persistent store)
- `/cursor/stores/store-f63de6c8-3f6d-436c-a7a7-76cf1e6a5278/backups/run-the-planet/v1.1.1/site-v1.1.1-overlay.tar.gz` (+ `.sha256`, `.manifest.txt`). Overlay on top of v1.1 on main.
- Same include/exclude rules (no `refs/`). Deleted v1.1 files: none.

## v1.1.1 changes
- Demo passcode: placeholder hash replaced by the SHA-256 of the passcode Alex chose. Only the hex hash is stored. Input is hashed exactly as typed (no trimming or case folding), so it must be typed in lowercase with no spaces. Capitalized or space-padded input is rejected.
- Professor passcode stays a placeholder (deferred by Alex).
- Build label `build v1.1.1`; service worker `rtp-v1.1.1` (old `rtp-*` caches deleted on activate).
- New Playwright check `python3 tests/qa_m1.py demopass` (passcode supplied via `RTP_DEMO_PASS`, never written in the test).

## v1.1.1 verification (box, Sun Dec 13, 2026 ET)
| Gate | Result |
|---|---|
| Answer gate | 260 checks, 260 passed, 0 failed; EXIT 0 |
| Story-fit | 33 steps x 7 viewports x student/Professor: 0 failures |
| Sweep | 132 page loads: 0 issues, 0 external requests |
| smoke / flow | ALL CLEAN; flows pass, 0 page errors |
| Demo passcode check | 5/5 passed: the chosen passcode unlocks Demo (button and `?demo=` link); wrong and empty passcodes do not; admin locked for a student |
| Offline | `rtp-v1.1.1` controls the page; 135/135 precached; 25/25 views offline; old `rtp-v1` and `rtp-v1.1` caches deleted |

## v1.1 release archive (persistent store)
- `/cursor/stores/store-f63de6c8-3f6d-436c-a7a7-76cf1e6a5278/backups/run-the-planet/v1.1/site-v1.1-overlay.tar.gz` (+ `.sha256`, `.manifest.txt`). Overlay on top of v1 on main: extract over the repo root.
- Source snapshot beside it: `rtp-v1.1-build-src-*.tar.gz` + `.sha256`.
- Same include/exclude rules as v1 (no `refs/`). Deleted v1 files: none.

## v1.1 verification (box, Sun Dec 13, 2026 ET)
| Gate | Result |
|---|---|
| Answer gate `python3 tests/verify_answers.py` | 260 checks, 260 passed, 0 failed; 4,000 seeded draws; EXIT 0 |
| NEW story-fit check (`tests/qa_m1.py storyfit`) | 33 story steps (I.1 to I.4) x 7 viewports (768x1024, 1024x768, 1180x820, 1440x900, 1024x690, 1180x740, 768x920) x student and Professor mode: header, tab row, art bottom edge, every dialogue line, back/next and counter all inside the viewport, no page scroll, 0 failures |
| Sweep (`tests/qa_m1.py sweep`), 4 viewports | 132 page loads: 0 console/page errors, 0 failed requests, 0 horizontal overflow, 0 targets under 44 px, 0 clipped headings/buttons, 0 katex-error |
| `qa_smoke.py` / `qa_flow.py` | ALL CLEAN; all 16 toy missions and 4 Field Surveys pass; checkride tiers 1 to 4; 0 page errors |
| Offline | `rtp-v1.1` controls the page; 135/135 precache entries cached; 25/25 views load offline; old `rtp-v1` cache deleted on activate |
| External requests | 0 |
| Greps | 0 forbidden phrasing, 0 VECTOR badges in Chapter I, 0 secrets, 0 student-visible heavy notes, owner name only in docs and the Professor-only console |
| Contrast | Body text at least 6.3:1 on every surface (AA is 4.5:1) |

## v1 release archive (persistent store)
- `/cursor/stores/store-f63de6c8-3f6d-436c-a7a7-76cf1e6a5278/backups/run-the-planet/v1/site-v1-overlay.tar.gz`
- SHA-256: in `site-v1-overlay.tar.gz.sha256` beside it (this file is inside the archive, so it cannot hold its own hash). File list: `site-v1-overlay.tar.gz.manifest.txt`.
- Full source snapshot (box working copy, incl. refs/tools/art sheets): `backups/run-the-planet/v1/rtp-v1-build-src-*.tar.gz` + `.sha256`.
- Earlier pause snapshot: `backups/run-the-planet/v1-wip-20261213-0222/v1-wip-20261213-0222.tar.gz`.

## Verification (run on the box, Dec 13, 2026)
| Gate | Result |
|---|---|
| Answer gate `python3 tests/verify_answers.py` | 260 checks, 260 passed, 0 failed; 4,000 seeded draws (200 seeds × 20 numeric items); EXIT 0 |
| Playwright sweep (`tests/qa_m1.py`), 768×1024 (touch), 1024×768, 1180×820, 1440×900 | 132 page loads (25 student views + 5 Professor + 3 Demo, × 4 viewports): 0 console/page errors, 0 failed requests, 0 horizontal overflow, 0 targets under 44 px, 0 clipped headings/buttons, 0 `.katex-error` |
| `tests/qa_smoke.py` (4 viewports, 20 views) | ALL CLEAN |
| `tests/qa_flow.py` | All 16 toy missions (I.1–I.4 × M1–M4) and all 4 Field Surveys pass; files close; checkride tiers 1–4 pass on seeds 11–13; draw guard 0 violations over 300 seeds × 4 tiers; HABITABILITY CERTIFIED + Tier 4 unlock; splash skip works; 0 page errors |
| UI flows | Hub (9 gauges, 10 tiles, globe, dial, `build v1`, DEMO MODE, SAVE / RESTORE); story → toy; HINT / CHECK; Break One Rule; Field Survey submit; PLANET MANUAL (25 cards); checkride tile → splash → skip → question; save code → restore on a fresh device (merge) → undo; bad code rejected; Professor console + SHOW ANSWERS; Demo prompt |
| Offline (v1) | Service worker `rtp-v1` controls the page; 134/134 precache entries cached; all 25 views load with the network off (479/479 responses from the SW); KaTeX fonts load and mhchem renders offline |
| External / CDN requests | 0 (online sweep, flows and offline run) |
| Heavy flag | 15 items carry `heavy: 1` + `heavyNote`; 0 leaks to student views (all pages + every tier over 8 seeds); shown only in the Professor Heavy-Math Quick Index |
| Copy greps (shipped files) | 0 forbidden book-labelling phrasings (Ledger BONUS: rule); 0 doom-word hits; 0 partisan/policy hits; 0 VECTOR badges in Chapter I (answer gate) |
| Secrets | Passcodes are SHA-256 hashes only; 0 plaintext passcode/token/key patterns |
| Owner name | Docs name Alex Bucur only |
| Visual review (v1) | Screenshots of the hub, Chapter I, lessons, toys, Field Survey, manual, checkride, archive, admin and indexes at 768×1024 and 1180×820 reviewed once; no layout or art defects needing a fix |

## Waiting on Alex
1. **Passcodes:** the Demo passcode is set in v1.1.1 (only its SHA-256 hash is stored). The Professor passcode is still a placeholder: Alex deferred it because there are no saved games or scores to review yet, so Professor mode can't be unlocked live.
2. **refs/:** now IN the repo (Alex, Dec 13, 2026: the repo will go private, so the Avram likeness refs travel with it; no private zip needed). Never precached. **Check that Alex's GitHub plan supports Pages on a private repo before switching it private** (see docs/HANDOVER.md section 8).
3. **Publish go-ahead** per Standing Rule 2 for the handover files (a docs/tools-only publish; the site does not change).

## Open questions / patch list
See `docs/PATCH-LIST.md` (I.4 M4 STORM MODE balance, badge overlap, and the items above).

## Please test on the iPad
- [ ] CONTROL hub: drag the deep-time dial; open SAVE / RESTORE and copy the code
- [ ] Chapter I → File I.1: read the story, then play TOY M1 (Kelvin's Desk) to a star, then try HINT
- [ ] File I.3 TOY: M3 (drag grain chips onto the two-clock plot) and M4 STORM MODE (LUMPED switch)
- [ ] File I.4 TOY: drag clean-up cards, RUN BLANK, fit the line
- [ ] File I.3 Field Survey "Date the Zircon"
- [ ] PLANET MANUAL (`deck/`): LITE / DEEP toggle, tap a symbol, open ƒ math tools
- [ ] ROX ASKS checkride Tier 1: watch the deep-time spiral splash, answer with units
- [ ] CORE SAMPLES archive, ALL TOYS, ALL CHECKRIDES
- [ ] Airplane mode after one visit: reload the hub and a lesson

## v1.1 publish
- **Date:** Sun Dec 13, 2026 2:00 PM ET
- **Backup branch:** `backup/main-5dbb208` (pre-publish HEAD `5dbb2085bb067e86ce17c4c93e94d7ddff15950c`)
- **Publish commit:** `2674988aa3c6fa719a63e24cd287acedaa176e1e` on `origin/main`
- **Archive SHA-256:** `1c242f13437879c030f1c473dad7ff9ca71ba84dc2135186c9a27111a131558d` (`site-v1.1-overlay.tar.gz`, 154 files)

## v1.1.1 publish
- **Date:** Sun Dec 13, 2026 2:36 PM ET
- **Backup branch:** `backup/main-c10c2dc` (pre-publish HEAD `c10c2dcbaa32a412e12a579de71cbf7de8564a9d`)
- **Publish commit:** `1b59d065bdefe4813874f38ed388dbcc46ad4453` on `origin/main`
- **Archive SHA-256:** `2a68cfdf208e5313ce722b9326fe6eec72ea6815a61b185bf7dc66760cc85407` (`site-v1.1.1-overlay.tar.gz`, 154 files)
- **Live:** https://albucur.github.io/run-the-planet/index.html HTTP 200; https://albucur.github.io/run-the-planet/sw.js HTTP 200
- **Cache key:** `rtp-v1.1.1`

## Handover publish
- **Date:** Sun Dec 13, 2026 3:24 PM ET
- **Backup branch:** `backup/main-ecd177b` (pre-publish HEAD `ecd177b3dc9ba8aa33056b960e75a3cbce6ac5d6`)
- **Publish commit:** `2d2c848653d333670e80ec2f0261ff2dcfdeed3a` on `origin/main`
- **Archive SHA-256:** `0cc0ae20dfa9f60b036c4d530afa600e48d3c4c9f4e5bf6ed16f1ad97dfe538d` (`repo-handover-20261213-overlay.tar.gz`, 231 files; every manifest hash matched after extract)
- **Live:** https://albucur.github.io/run-the-planet/index.html HTTP 200; https://albucur.github.io/run-the-planet/README-FIRST.md HTTP 200; https://albucur.github.io/run-the-planet/sw.js HTTP 200, cache key `rtp-v1.1.1`. GitHub Pages build of `2d2c848` status `built` at 2026-12-13 20:24:10 UTC.

## v1.6 publish
- **Date:** Wed Dec 23, 2026, about 9:07 AM ET (Pages build `built` 9:08 AM ET)
- **Backup branch:** `backup/main-2026-12-23-pre-v1.6` (pre-publish HEAD `92eee5d26d8637a7aeae963b2bbf650a7fff2944`). Backup branches kept on `origin`: the 2 most recent (`backup/main-2026-12-23-pre-v1.6`, `backup/main-581a5cb`); older `backup/main-ecd177b` deleted.
- **Publish commit:** `1954d05457d71d05030d7b36e303c3df41aba649` on `origin/main` ("Release v1.6: Deep Time Control UI rebuild + Chapters II-V", 260 files changed)
- **Archive SHA-256:** `a89b1700bce13ea37d05d36f9795e513b2e094772edbc58697e81f0a9b9f325b` (`rtp-v1.6.tar.gz`, 446 files; `verify_archive.sh` exit 0). Docs-only status lines were updated after packing.
- **Live:** https://albucur.github.io/run-the-planet/index.html HTTP 200; `assets/js/store.js` build `v1.6`; `sw.js` cache key `rtp-v1.6`. Chapter II–V entry pages and `assets/art/ch2..ch5/p1.jpg` HTTP 200, byte-identical to the repo.
