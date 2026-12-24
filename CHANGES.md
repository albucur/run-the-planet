# CHANGES

## v1.13 — Thu Dec 24, 2026 (ET) · Chapter X · Finale (published live, Thu Dec 24, 2026 ET)
- Added Chapter X *Finale* (run the whole planet, Hub gauge 10): files X.1 *One Coupled Engine*, X.2 *Kill One System*, X.3 *Cascades & Thresholds*, X.4 *Unfinished Blueprints* (chapters/ch10/), each with briefing story, console, manual, survey and firmware tabs. All 10 chapters are now open.
- Added 36 bespoke Chapter X artworks (assets/art/ch10/, including open.jpg and close.jpg).
- Added the KILL ONE SYSTEM nine-system cascade console (chapters/ch10/killone.js, model assets/js/ch10lib.js); toys.html now loads the Chapter X data.
- Added six interactive in-room exhibits (assets/js/ch10-charts.js) with an ART | LIVE CHART toggle on story panels.
- Added four Field Surveys (*Match the Links*, *Trace the Cascade*, *Order the Clocks*, *Settled or Still Open*), the capstone Chapter X ROX ASKS checkride (30 items spanning Chapters I–X, 4 tiers), 26 PLANET MANUAL cards, 7 field-note entries and CORE SAMPLES records.
- Extended the answer gate (tests/answer-keys/ch10.json, tests/dump_ch10.cjs), flow, smoke and Playwright gates and tools/greps.sh to cover Chapter X; updated assets/js/indexes.js for Chapter X.
- Build label build v1.13; sw.js regenerated as rtp-v1.13 (552 precache entries).
- Final full-site gate suite: ALL GATES PASSED. Answers 1095/1095 (28,600 seeded draws); sweep 936 page loads, 0 issues, 0 external requests; storyfit 0 failures (266 story steps per landscape viewport); UI checks 3509 loads, 0 failures (0 small-font hits, 0 banned-word hits); Demo passcode 5/5; offline 193/193 pages from rtp-v1.13; smoke ALL CLEAN; flow and intro checks PASS; greps all PASS (including Chapter IX and Chapter X precache checks).
- Published to GitHub Pages with a fresh backup branch first and only the 2 most recent backups kept.

## v1.12 — Thu Dec 24, 2026 (ET) · Chapter IX · Open Planet (published live, Thu Dec 24, 2026 ET)
- Added Chapter IX *Open Planet* (open systems & human footprint, Hub gauge 9): files IX.1 *Always Part of the Planet*, IX.2 *The Restless Holocene*, IX.3 *Clean Measurements, Open Systems*, IX.4 *Error Bars vs. Creed* (chapters/ch9/), each with briefing story, console, manual, survey and firmware tabs. Human-era climate topics are presented as an argued exchange (guest Soren vs. the crew), steelmanning both sides, per Alex's Dec 23–24 editorial direction.
- Added 35 bespoke Chapter IX artworks (assets/art/ch9/, including open.jpg and close.jpg) and the Soren character reference (refs/soren-ref.png).
- Added six interactive in-room charts (assets/js/ch9-charts.js) with an ART | LIVE CHART toggle on story panels.
- Added the ENSEMBLE LAB console toy (chapters/ch9/ensemble.js, model assets/js/ch9lib.js), four Field Surveys, the Chapter IX ROX ASKS checkride (30 items, 4 tiers), 27 PLANET MANUAL cards, 7 field-note entries and CORE SAMPLES records.
- Extended the answer gate (tests/answer-keys/ch9.json, tests/dump_ch9.cjs), flow, smoke and Playwright gates and tools/greps.sh to cover Chapter IX.
- Build label build v1.12; sw.js regenerated as rtp-v1.12 (502 precache entries).
- Final full-site gate suite: ALL GATES PASSED (answers 1027/1027, 27,800 seeded draws; sweep 848 page loads, 0 issues; storyfit 0 failures; UI checks 3113 loads, 0 failures; offline 171/171; smoke ALL CLEAN; greps all PASS).
- Patch list #25 closed. Published to GitHub Pages with a fresh backup branch first and only the 2 most recent backups kept.

## v1.11.1 — 2026-12-23
- **Intro splash framing fix**: Switched the 6-beat Hub intro to a 3-row uncropped grid stage (`intro-top` / `intro-art` with `object-fit: contain` / `intro-deck`) so Earth, the 10 amber gauge pips, and all 6 widescreen frames render with zero cropping or deck overlap across iPad 4:3, iPad Air, and Desktop.
- **Desktop stale-cache fix**: Switched `sw.js` (`rtp-v1.11.1`) to network-first with offline cache fallback for HTML, CSS, and JS assets, and added self-contained fallback intro styles inside `assets/js/intro.js` so returning browsers never render an unstyled intro against an older cached stylesheet.

## v1.11 — Wed Dec 23, 2026 (ET) · 6-beat skippable/replayable Hub intro splash & live Operator Callsign check-in (built locally, not pushed)
- Six 960×540 intro panels in `assets/art/intro/`: Beats 1, 2 and 6 from the audited swatches; Beat 3 (evidence bay) and Beat 5 (Earth split by a calibration line, amber override breaker) newly generated; Beat 4 (anomalies holo-table) regenerated so the granite erratic boulder rests on top of the striped bedrock with no strata on the boulder.
- `assets/js/intro.js` adds the full-screen 6-beat intro: auto-opens on a first visit to the Hub (unless `?nointro=1`; `?intro=1` forces it), SKIP and Escape leave for the Hub, PREV/NEXT plus arrow, Space and Enter keys and six clickable beat dots navigate, and REPLAY INTRO in the Hub's bottom board reopens it from Beat 1. Beat 4 has three tappable anomaly pills; Beat 6 is the Operator Callsign check-in (prefilled with the learner name, default Avi) whose TAKE THE CONSOLE saves the name globally. The seen flag `introSeen` lives inside the existing `rtp.v1` save.
- Hub board keeps the REPLAY INTRO control across board updates (`assets/js/hub.js`); intro styling in `assets/css/rtp.css` (16 px font floor, 44 px tap targets, fits 1180×820 and 1024×768; portrait still shows the rotate-to-landscape prompt on top).
- Checks: `greps.sh` all PASS, `verify_answers.py` 944/944, `qa_smoke.py` ALL CLEAN, `qa_flow.py` clean with new INTRO checks PASS (first visit, arrows, SKIP, reload, REPLAY INTRO, Escape, anomaly hook, callsign persistence, `?nointro=1`). Build label `build v1.11`; `sw.js` regenerated as `rtp-v1.11` (intro art and `intro.js` precached). Local commit and verified archive `rtp-v1.11.tar.gz`; not pushed.

## v1.10 — Wed Dec 23, 2026 (ET) · Chapter VIII · Wobbles and Ice (published live, Wed Dec 23, 2026 ET)
- Added Chapter VIII *Wobbles and Ice* (Hub gauge 8; 8 of 10 chapters open): four files, each with briefing story, console, manual, survey and firmware tabs (`chapters/ch8/`), with opening and closing art.
- Added the ORBIT DIALS console toy (`chapters/ch8/orbit.js`, model `assets/js/ch8lib.js`) with M1 to M3, M4 BREAK ONE RULE and M4 STORM MODE (the Mid-Pleistocene Transition), four Field Surveys (*Erratic Detective*, *Three-Track Rhythm*, *Bubble & Isotope Log*, *Build the Record*), the Chapter VIII checkride (30 items, 4 tiers), 23 PLANET MANUAL cards, 6 FIELD NOTES and 3 CORE SAMPLES.
- Editorial cleanup: removed the modern-trend clause in Chapter VII, changed Chapter V CO₂ labels to `× 280 ppm`, set Hub gauge 9 to "Opening soon", and recorded the scientific-inquiry rule (human-era climate topics held for the final chapters).
- Milestone 8D polish: Survey 4 *Build the Record* and ORBIT DIALS STORM MODE tightened so submit buttons and answer/result boxes clear the bottom bar at 1024×768 (16 px font floor and 44 px buttons kept); Survey 1 *Erratic Detective* boulders spread along the ice-flow direction.
- Extended the answer gate (`tests/answer-keys/ch8.json`, `tests/dump_ch8.cjs`) and the flow gate (`tests/qa_flow.py`) to cover Chapter VIII.
- Build label `build v1.10`; `sw.js` regenerated as `rtp-v1.10`.
- Final 8-chapter gate suite: ALL GATES PASSED (see `STATUS.md`). Local commit and verified release archive `rtp-v1.10.tar.gz` ready; not pushed.

## v1.9 — Wed Dec 23, 2026 (ET) · Chapter VII · Spinning Fluids (published live with Chapter VI v1.8)
- Added Chapter VII *Spinning Fluids* (ocean & air circulation, Hub gauge 7): files VII.1 *Why Winds Bend*, VII.2 *Trade Winds and the 30° Deserts*, VII.3 *The Ocean Conveyor*, VII.4 *When the Pacific Sloshes* (`chapters/ch7/`), each with briefing story, console, manual, survey and firmware tabs.
- Added the SPIN TABLE console toy (`chapters/ch7/spintable.js`, model `assets/js/ch7lib.js`) with four modes (Coriolis, Hadley Cells, Conveyor, Pacific Slosh), rotation and heating dials, desert and rain belts on a planet map, M1 to M3 + M4 BONUS, BREAK ONE RULE (rotation stops), and STORM MODE (giant planet, at least 10 bands, VII.4).
- Added four Chapter VII Field Surveys (`chapters/ch7/surveys.js`: *Bend the Wind*, *Find the Desert Belt*, *Weigh the Seawater*, *Forecast an El Niño Year*), the Chapter VII ROX ASKS checkride (30 items, 4 tiers), 20 Chapter VII PLANET MANUAL cards, 6 FIELD NOTES and 3 CORE SAMPLES records, and Chapter VII art (`assets/art/ch7/`: 29 panels, bespoke `open.jpg` and `close.jpg`).
- Finish pass: removed the doubled "BONUS:" in the STORM MODE brief; compacted *Forecast an El Niño Year* to fit one 1180×820 landscape screen (16 px font floor kept); fixed "ro is not defined", which stopped that survey from loading.
- Extended the answer gate (`tests/answer-keys/ch7.json`, `tests/dump_ch7.cjs`) and the Playwright/flow gates to cover Chapter VII.
- Bumped build label to `build v1.9`; regenerated `sw.js` as `rtp-v1.9`.
- Final 7-chapter gate suite: ALL GATES PASSED (answers 845/845, 23,600 seeded draws; sweep 760 page loads, 0 issues, 0 external requests; storyfit 0 failures; uichecks 2717 loads, 0 failures; Demo passcode 5/5; offline 149/149 pages from `rtp-v1.9`; smoke ALL CLEAN; flow Chapters I to VII certified; greps all 9 PASS).
- Published Chapters VI (`v1.8`) and VII (`v1.9`) together to GitHub Pages, with a fresh backup branch first and only the 2 most recent backups kept.
- As-built records for Alex's review: `docs/plans/ch7-script.md`, `docs/plans/ch7-checkride-plan.md`.

## v1.8 — Wed Dec 23, 2026 (ET) · Chapter VI · The Oxygen Revolution (published live with Chapter VII v1.9)
- Added Chapter VI *The Oxygen Revolution* (oxygen & ozone, Hub gauge 6): files VI.1 *Rust in the Rocks*, VI.2 *The First Polluters*, VI.3 *The Methane Crash*, VI.4 *Learning to Breathe Poison* (`chapters/ch6/`), each with briefing story, console, manual, survey and firmware tabs.
- Added the OXYGEN LEDGER console toy (`chapters/ch6/oxygenledger.js`, model `assets/js/ch6lib.js`) with four modes (Iron Bands, Sources & Sinks, Methane, Ozone), oxygen-source, iron-sink and volcanic-gas-sink dials, a 1-billion-year oxygen and temperature chart with the goal band, M1 to M3 + M4 BONUS, BREAK ONE RULE: REMOVE ALL IRON FROM THE OCEAN, and STORM MODE (ozone shield, VI.4).
- Added four Chapter VI Field Surveys (`chapters/ch6/surveys.js`: *Bands in the Core*, *Oxygen Budget*, *Methane Thermometer*, *Read the Rock Core*), the Chapter VI ROX ASKS checkride (30 items, 4 tiers), 23 Chapter VI PLANET MANUAL cards (`assets/js/deck-data-ch6.js`), 6 FIELD NOTES and 3 CORE SAMPLES records (`assets/js/ch6-extras.js`), and Chapter VI art (`assets/art/ch6/`: 28 panels, bespoke `open.jpg` / `close.jpg`).
- Polished `assets/art/ch6/p3.jpg` (removed a second blue-haired boy) and `p7.jpg` (removed a second Rox).
- Fixed the Hub showing Chapter VI CLOSED / STABLE before play (`assets/js/store.js`); fixed the hidden Tier 4 Checkride name showing as empty boxes; made long *Read the Rock Core* layer notes wrap.
- Extended the answer gate (`tests/answer-keys/ch6.json`, `tests/dump_ch6.cjs`) and the Playwright/flow gates to cover Chapter VI.
- Bumped build label to `build v1.8`; regenerated `sw.js` as `rtp-v1.8` (359 precached entries).
- All gates passed (answers 751/751; sweep 676 loads, 0 issues; storyfit 135 steps, 0 failures; uichecks 2339 loads, 0 failures; demopass 5/5; offline 128/128; smoke, flow, greps all exit 0). Not published: held until Chapter VII (`v1.9`) is complete, per Alex.
- As-built records for Alex's review: `docs/plans/ch6-script.md`, `docs/plans/ch6-checkride-plan.md`.

## v1.7 — Wed Dec 23, 2026 (ET) · Character Art Audit & Redraws, Chapter Eye-Candy, Story Thumbnails
- Audited all 159 shipped art panels across `cast/` and Chapters I–V; redrew 23 off-model or defective panels (`ch1/p8,p9,p11,p14`; `ch2/p6,p12,p24,p29`; `ch3/p10,p12,p14,p26`; `ch4/a2,a4,p1,p5,p8`; `ch5/p2,p6,p9,p10,p11,p12`) with strict character-bible consistency (Avi = blue hair + red sweater; Rox = girl with short dark bob + olive shirt + headset; Dusty = messy brown hair + white lab coat, no headset).
- Added 10 distinct 16:9 opening & closing eye-candy artworks (`assets/art/ch1..ch5/{open,close}.jpg`) wired into chapter landing heroes, Checkride cards & Tier 3/4 certification results, and File 4 `SYSTEM STABLE` cards.
- Upgraded all five chapter landing pages (`assets/js/chapter.js`, `assets/css/rtp.css`) so every story displays its story title alongside crisp panel thumbnail art.
- Fixed Hub deep-time dial `"1 year ago"` spacing and padding (`assets/js/hub.js`, `assets/css/rtp.css`).
- Updated alt texts in `chapters/ch4/ch4-data.js` (`p1.jpg`) and `assets/js/ch5-extras.js` (`p12.jpg`).
- Bumped `RTP_BUILD = 'v1.7'` and `sw.js` cache `rtp-v1.7` (316 precache entries); all release gates passed (exit 0).

## v1.6: Chapter V · The Thermostat (published live), Wed Dec 23, 2026 (America/New_York)
- Added Chapter V *The Thermostat* (carbon-silicate cycle, Hub gauge 5): files V.1 *The Faint Young Sun*, V.2 *Rocks That Breathe In*, V.3 *The Slow Loop*, V.4 *Closing the Faint Sun Case* (`chapters/ch5/`), each with briefing story, console, manual, survey and firmware tabs.
- Added the THERMOSTAT console toy (`chapters/ch5/thermostat.js`, model `assets/js/ch5lib.js`) with four modes (Faint Sun, Weathering, Slow Loop, Feedback), volcanism, land-area and continent-position controls, a 4-billion-year temperature chart with the liquid band, M1 to M3 + M4 BONUS, BREAK ONE RULE: STOP PLATE TECTONICS, and STORM MODE (land at the poles).
- Added four Chapter V Field Surveys (`chapters/ch5/surveys.js`: *The Dim Sun Test*, *Weathering Budget*, *One Lap of the Loop*, *Diagnose a Hothouse*), the Chapter V ROX ASKS checkride (30 items, 4 tiers), 23 Chapter V PLANET MANUAL cards (`assets/js/deck-data-ch5.js`), 6 FIELD NOTES and 3 CORE SAMPLES records (`assets/js/ch5-extras.js`), and Chapter V art (`assets/art/ch5/`).
- Fixed the chapter list bottom board to name the current chapter; moved the THERMOSTAT liquid-band label clear of the temperature trace.
- Extended the answer gate (`tests/answer-keys/ch5.json`, `tests/dump_ch5.cjs`) and the Playwright/flow gates to cover Chapter V.
- Bumped build label to `build v1.6`; regenerated `sw.js` as `rtp-v1.6` (306 precached entries).
- As-built records for Alex's review: `docs/plans/ch5-script.md`, `docs/plans/ch5-checkride-plan.md`.

## v1.5: Chapter IV · The Blanket (published live), Wed Dec 23, 2026 (America/New_York)
- Added Chapter IV *The Blanket* (atmosphere & radiation balance, Hub gauge 4): files IV.1 *Why Isn't Earth Minus 18?*, IV.2 *Foote's Jars*, IV.3 *Tyndall's Tube*, IV.4 *Hell and the Deep Freeze* (`chapters/ch4/`), each with briefing story, console, manual, survey and firmware tabs.
- Added the ENERGY BALANCE console toy (`chapters/ch4/energybalance.js`, model `assets/js/ch4lib.js`) with four modes (Balance, Jars, Tube, Three Worlds), Venus / Earth / Mars, albedo and greenhouse-strength sliders, M1 to M3 + M4 BONUS (STORM MODE runaway on IV.3 and IV.4), and BREAK ONE RULE: TRANSPARENT TO INFRARED.
- Added four Chapter IV Field Surveys (`chapters/ch4/surveys.js`: *Balance the Budget*, *Read Foote's Jars*, *Read Tyndall's Tube*, *Mystery Planet*), the Chapter IV ROX ASKS checkride (30 items, 4 tiers), 23 Chapter IV PLANET MANUAL cards (`assets/js/deck-data-ch4.js`), 6 FIELD NOTES and 3 CORE SAMPLES records (`assets/js/ch4-extras.js`), and Chapter IV art (`assets/art/ch4/`).
- Extended the answer gate (`tests/answer-keys/ch4.json`, `tests/dump_ch4.cjs`) and the Playwright/flow gates to cover Chapter IV.
- Bumped build label to `build v1.5`; regenerated `sw.js` as `rtp-v1.5` (269 precached entries).
- All gates passed (answers 555/555; sweep 452 loads, 0 issues; storyfit 111 steps, 0 failures; uichecks 1583 loads, 0 failures; demopass 5/5; flows, offline 86/86, smoke, flow, greps all exit 0).
- As-built records for Alex's review: `docs/plans/ch4-script.md`, `docs/plans/ch4-checkride-plan.md`.

## v1.4: Chapter III · Moving Plates (published live), Wed Dec 23, 2026 (America/New_York)
- Added Chapter III *Moving Plates* (plate tectonics, Hub gauge 3): files III.1 *The Puzzle That Fit Too Well*, III.2 *Mapping the Dark Floor*, III.3 *Stripes on the Seafloor*, III.4 *Where Plates Go to Die* (`chapters/ch3/`), each with briefing story, console, manual, survey and firmware tabs.
- Added the PLATE DRIVER console toy (`chapters/ch3/platedriver.js`, model `assets/js/ch3lib.js`) with four modes (Drift, Rift, Stripes, Subduction), M1 to M3 + M4 STORM MODE BONUS, and BREAK ONE RULE: LOCK THE PLATES.
- Added four Chapter III Field Surveys (`chapters/ch3/surveys.js`: *Rebuild Pangaea*, *Read the Echo*, *Measure the Stripes*, *Trace the Slab*), the Chapter III ROX ASKS checkride (30 items, 4 tiers), Chapter III PLANET MANUAL cards (`assets/js/deck-data-ch3.js`), FIELD NOTES and CORE SAMPLES records (`assets/js/ch3-extras.js`), and Chapter III art (`assets/art/ch3/`).
- Extended the answer gate (`tests/answer-keys/ch3.json`, `tests/dump_ch3.cjs`) and the Playwright/flow gates to cover Chapter III.
- Visual polish after the first green run: PLATE DRIVER map, *Rebuild Pangaea* map and `rtp.css` clipping fixes.
- Bumped build label to `build v1.4`; regenerated `sw.js` as `rtp-v1.4` (232 precached entries).
- All gates re-run after the polish pass and passed (answers 458/458; sweep 340 loads, 0 issues; storyfit 87 steps, 0 failures; uichecks 1205 loads, 0 failures; demopass 5/5; flows, offline 65/65, smoke, flow, greps all exit 0).
- As-built records for Alex's review: `docs/plans/ch3-script.md`, `docs/plans/ch3-checkride-plan.md`.

## v1.3: Chapter II · The Engine Room (published live), Wed Dec 23, 2026 (America/New_York)
- Added Chapter II *The Engine Room* (core & dynamo, Hub gauge 2): files II.1 *Listening Through the Planet*, II.2 *The Self-Winding Dynamo*, II.3 *Flipped Compass*, II.4 *What Happened to Mars?* (`chapters/ch2/`), each with briefing story, console, manual, survey and firmware tabs.
- Added the DYNAMO console toy (`chapters/ch2/dynamo.js`, model `assets/js/ch2lib.js`) with four modes, M1 to M3 + M4 BONUS, FREEZE THE CORE, the EARTH / MARS planet toggle (II.4) and BOOST (II.3).
- Added four Chapter II Field Surveys (`chapters/ch2/surveys.js`), the Chapter II ROX ASKS checkride (30 items, 4 tiers), Chapter II PLANET MANUAL cards (`assets/js/deck-data-ch2.js`), FIELD NOTES and CORE SAMPLES records (`assets/js/ch2-extras.js`), and Chapter II art (`assets/art/ch2/`).
- Generalized Chapter I seams for multi-chapter play; extended the answer gate (`tests/answer-keys/ch2.json`, `tests/dump_ch2.cjs`) and the Playwright/flow gates to cover Chapter II.
- Raised Chapter II Field Survey subscripts to the 16 px floor (126 small-font hits cleared).
- Bumped build label to `build v1.3`; regenerated `sw.js` as `rtp-v1.3` (187 precached entries).
- All gates passed (answers 361/361; sweep 236 loads, 0 issues; storyfit, uichecks, demopass 5/5, flows, offline 45/45, smoke, flow, greps all exit 0).
- As-built records for Alex's review: `docs/plans/ch2-script.md`, `docs/plans/ch2-checkride-plan.md`.

## v1.2: Deep Time Control UI rebuild (published live with v1.6), Wed Dec 23, 2026 (America/New_York)
- Rebuilt the UI in the Deep Time Control navy palette: shared 64 px top bar (`BACK` session trail + `CONTROL`) and bottom instructions board, vendored OFL fonts (`assets/fonts/`), orbital Earth telemetry canvas (`assets/js/globe.js`), `AVI'S FIELD NOTES` logbook (`assets/js/notes.js`), and `BRIEFING / CONSOLE / MANUAL / SURVEY / FIRMWARE` tabs.
- Added global learner-name substitution (`RTP_LEARNER` / `RTPStore.setLearner()`, default `"Avi"`); `localStorage` save key `rtp.v1` unchanged.
- Added landscape-first layout with in-world `ROTATE TO LANDSCAPE` prompt on portrait viewports, enforced 16 px minimum font across all visible text (including KaTeX glyphs), removed school words and hardcoded "Avram" from player-facing copy, and skipped audio for now.
- Added tappable inline units (`<abbr class="unit-tap">`) opening an in-world Unit Glossary modal with exact SI casing.
- Extended Demo/Professor `SHOW ANSWER / PLUG IN` helper to Checkride (`ride.js`, `ride.html`, `prof-answers.js`), matching Console and Field Survey, with zero `heavyNote` leaks.
- Added `uichecks` to `tests/qa_m1.py` (16 px font floor, zero school words / "Avram", portrait rotate prompt) and regenerated `sw.js` as `rtp-v1.2` (142 precached entries; `refs/` excluded).
- Updated `handover/WORKFLOW-RULES.md` with Alex's Dec 22–23, 2026 overrides.

## Handover (docs and tools only), Sun Dec 13, 2026 (America/New_York)
No site file changed: the live build stays `v1.1.1` (cache `rtp-v1.1.1`). Added a zero-start handover so a bot on another account can continue from the repo alone:
- `README-FIRST.md` (first file to read, with the boxed WORKFLOW RULES), `handover/WORKFLOW-RULES.md` (23 numbered standing rules, mirrored in `OWNER-RULES-LEDGER.md` at the root and in `docs/`), `handover/ONBOARDING-PROMPT.md`, `handover/CHARACTER-BIBLE.md`, `handover/ART-PIPELINE.md`, `handover/skills/` (kids-character-kit, alex-mentor-voice, sanitized).
- `docs/HANDOVER.md` rewritten as the full zero-start guide; `docs/m0/` (approved M0 proposal as Markdown, owner name corrected, and ORIGIN.md).
- `refs/` (Avram likeness refs, style swatch, cast sheets) now in the repo because the repo is going private; never precached. `tools/` now holds the art prompts, raw art sheets (the stale blue-haired Rox sheet is omitted), crop script, `run_gates.sh`, `greps.sh`, `pack_release.py`, `verify_archive.sh`, `shots.py`, `gen_sw.py`.
- `tests/`: the QA scripts read `RTP_BASE` and `RTP_SHOTS` (default shots folder `/tmp/rtp-qa-shots`); `requirements.txt` now lists playwright and pillow.
- `.gitignore` added.

## v1.1.1: Demo passcode, Sun Dec 13, 2026 (America/New_York)
- Demo passcode set to the one Alex chose; only its SHA-256 hash is stored in `assets/js/admin.js`. Input is hashed exactly as typed.
- Professor passcode stays a placeholder (deferred by Alex).
- Build label `build v1.1.1`; service worker `rtp-v1.1.1`.
- New check `tests/qa_m1.py demopass`.

## v1.1: layout and navigation revision, Sun Dec 13, 2026 (America/New_York)

Alex's iPad review of v1 asked for two things: every story panel and its text must fit on one iPad screen with the heading and buttons visible, and the navigation must match the Keep It Alive "Oil and Water" lesson (on a dark background, not white).

**Changed**
- **Story fits one screen, no scrolling.** The art is now sized from the visible viewport height (`100svh` with a `100vh` fallback), not a fixed width. On every step the app bar, the five-tab row, the full art panel, the dialogue and the back / next buttons are inside the viewport at 768x1024, 1024x768, 1180x820, 1440x900 and the reduced heights 1024x690, 1180x740, 768x920 (checked on all 33 story steps, student and Professor mode).
- **Oil-and-Water navigation on every lesson page.** Dark navy header with a "← CHAPTER I" back link, a teal monospace kicker ("I.1 · CHAPTER I · HOW OLD, HOW HOT?"), a large white uppercase title and "build v1.1" in teal at the right. Under it a full-width row of five icon tabs (STORY, TOY, PLANET MANUAL, FIELD SURVEY, FIRMWARE NOTES); the active tab is a filled dark rounded pill. The story is art on the left (about 58%, rounded, panel tag at top-left) with a monospace caption card and rounded dialogue cards (small coloured speaker name over the line) on the right; in portrait the dialogue sits under the art. Under the art: a square back button, a dots row, a dark square next button and a "1 / N" counter.
- **One shared header on every page** (hub, chapter, indexes, planet manual, core samples, checkride, Professor console), so the build label no longer floats over content (v1 patch-list item 4 is closed).
- **One shared inline-SVG icon set** (`assets/js/icons.js`, same stroke style and size everywhere, no external requests): the same icon for the same concept in the lesson tabs, hub shortcuts, toys and checkrides indexes, planet manual, core samples, save/restore and the Professor console.
- **Navy palette as app-wide CSS variables** (`--bg --bg2 --card --card2 --ink --dim --gold --blue ...`, from the Lyceum navy). Body text contrast is at least 6.3:1 on every surface (WCAG AA needs 4.5:1). Dark mode is kept; the existing art is unchanged apart from the item below.
- Service worker `rtp-v1.1`: full precache (135 entries, adds `assets/js/chrome.js`), old `rtp-*` caches deleted on activate (tested: a seeded `rtp-v1` cache is gone after activation).

**Art audit (canon: only Avram has blue hair)**
- All 40 story panels, 7 cast portraits and the hub/toy/manual art were viewed. One offender: **assets/art/ch1/p9.jpg (panel I.2-P1)**, where Rox was drawn with blue hair. Regenerated from the Rox cast sheet with her canonical dark hair, same composition and style, Avram and Dusty unchanged. Before/after: `/workspace/rtp-v1-build-shots-v1.1/art-audit/`.
- Not shipped: the working sheets in `tools/sheets` still contain the old blue-haired Rox; do not reuse them.

**Unchanged:** all content, toys, checkrides, answer keys, save codes (storage key `rtp.v1` kept so v1 saves restore), Professor/Demo logic.

**Deleted v1 files:** none (see the release manifest diff in STATUS.md).

## v1: Milestone 1 (core engine + Chapter I), packed Sun Dec 13, 2026 10:57 AM EST

**New**
- Core engine: local-only progress store (`rtp.v1`), save codes (`RTP1.<base64url>.<crc>`) with best-of-both restore and undo, Professor / DEMO MODE (read-only, SHA-256 passcode hashes only), and the service worker `rtp-v1` with a full precache (134 entries, including all KaTeX 0.19.1 + mhchem files and Chapter I art).
- CONTROL hub: globe, deep-time dial, 9 gauges, chapter tiles, shortcuts, SAVE / RESTORE, DEMO MODE, `build v1` label (a 3-second long-press opens the Professor console).
- Chapter I *How Old, How Hot?*: I.1 Kelvin's Cooling Ball, I.2 The Hidden Furnace, I.3 Clocks in Crystals, I.4 Patterson's Clean Room. 40 story panels and 7 cast portraits, the COOLING BALL and HALF-LIFE CLOCK toys (4 modes, M1–M4 STORM MODE each, Break One Rule), four Field Surveys, PLANET MANUAL cards (LITE / DEEP), FIRMWARE NOTES and the SYSTEM STABLE card.
- ROX ASKS Chapter I checkride: 30 items, 4 tiers, deep-time spiral splash (skippable, reduced-motion aware), HABITABILITY CERTIFIED stamp.
- CORE SAMPLES archive (4 records), toys/checkrides indexes, and the Professor console (save-code decoder, Heavy-Math Quick Index for Alex only).
- Answer gate `tests/verify_answers.py` (sympy, with 200-seed sanity checks) and the Playwright QA scripts.

**Fixed during the final M1 pass (Dec 13, after the 2:22 AM pause)**
- I.3 HALF-LIFE CLOCK, M4 (Holmes's handicap): the LUMPED switch's "Biased by" and "Direction" radio rows never rendered. The page builder kept only the first element of a multi-element snippet. Without those rows, M4 could not be passed and the solver threw an error. They now render, and M4 passes.
- I.4 Clean Room, M4 (STORM MODE): the Professor solver and SHOW ANSWERS gave a fixed 5-unit answer that scored only 1 star. They now compute the cheapest card set that lands within ±1% for the current lab run, and they still name the safe 5-unit set.
- `tests/qa_flow.py`: the splash check awaited the splash promise, so the Skip button had already gone when the test clicked it. It now starts the splash without waiting.
- Added `tests/qa_m1.py`, the release QA: wider sweep, UI flows, heavy-flag leak check and offline service-worker test.
