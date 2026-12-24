# HANDOVER: Run the Planet (zero-start guide)

**Dated:** Thu Dec 24, 2026 (ET) · **Owner:** Alex Bucur (GitHub `albucur`) · **Current build:** `v1.13` (Chapter X · Finale), published live Thu Dec 24, 2026 ET; live site is `v1.13` (all 10 chapters open)
**Audience:** a Grok Bot on a DIFFERENT account that knows nothing about this app, has no access to the previous bot's computer or store, and has only this repo.

Read in this order: `README-FIRST.md` → `handover/WORKFLOW-RULES.md` (the rules, binding) → this file → `STATUS.md` → `docs/PATCH-LIST.md` → `handover/CHARACTER-BIBLE.md` and `handover/ART-PIPELINE.md` (before any art) → `docs/m0/Run-the-Planet-M0-Proposal.md` (the approved concept and all nine chapters) → `docs/plans/` (the approved Chapter I script and checkride plan).

## 1. What this is
An interactive Earth-science, climate and deep-time course for **Avram (14, 8th grade, IB program)**, in the same family as three sister apps by Alex: *Build the Suit* (physics, `albucur/physics-workshop`), *Matter Kitchen* (chemistry), *Keep It Alive* (biology, source of the lesson layout). Avram is a very computer-literate reader and drummer who likes hockey and video games; the course never makes him memorize lists, it makes him derive. The framing: Avram runs a planet from "Deep Time Control" with Rox (17, the dry examiner) and Dusty Moraine (19, the lovable intern). Nine chapters plus a Finale; each chapter unlocks one of nine planetary systems on the CONTROL hub.
- **Live:** https://albucur.github.io/run-the-planet/index.html (GitHub Pages, `main` root).
- **Repo:** https://github.com/albucur/run-the-planet (being made **private**).
- Static site, no framework, no build step, works offline on iPad Safari.

## 2. Architecture
- Each page is a thin HTML shell loading plain ES5 IIFE scripts from `assets/js/`; each script attaches one `window.RTP*` global. `window.RTP_BASE` (inline in each page) is the relative path to the site root, so the site works under `/run-the-planet/` on Pages and on localhost.
- **Header and icons:** `assets/js/chrome.js` (`RTPChrome.set({back,kicker,title,home})` builds the app bar with the build label) and `assets/js/icons.js` (`RTPIcons.i(name)`, the ONLY icon source). Styles: `assets/css/rtp.css` with the navy palette as CSS variables.
- **Lesson shell:** `assets/js/lesson.js` builds the icon tab row (story, toy, code=PLANET MANUAL, field=FIELD SURVEY, log=FIRMWARE NOTES) and routes `#story` `#toy` `#code` `#field` `#log`. `story.js` draws one panel per step; `RTPStory.fit()` sets `--dlg-h` in portrait.
- **Progress:** `localStorage` key `rtp.v1` (never rename; saves depend on it) via `assets/js/store.js`. Other keys: `rtp.ui.v1` (UI), `rtp.scmode` (LITE/DEEP manual), `rtp.undo`, `rtp.lock` (passcode back-off). Professor/Demo mode is in `sessionStorage` `rtp.mode` and is read-only. **Save codes:** `RTP1.<base64url JSON>.<crc6>` (`save.js`, `savepanel.js`); restore merges the best of both saves and can be undone.
- **Passcodes:** `assets/js/admin.js` holds `PROF_HASH` and `DEMO_HASH` (SHA-256, checked with `crypto.subtle` which needs https or localhost; exponential back-off). The Demo hash is the real one (**Alex has the word**); the Professor hash is a placeholder (deferred). Input is hashed exactly as typed: no trim, no case folding. To set one: `printf '%s' 'THEWORD' | sha256sum` and paste only the hex. **Never write the word anywhere.** Long-press (3 s) the build label opens the Professor prompt; the DEMO MODE button on the hub opens the Demo prompt; `?demo=<word>` also works.
- **Math:** KaTeX 0.19.1 + mhchem vendored in `assets/vendor/katex/` (version in `VERSION`; re-vendor with `npm pack katex@0.19.1`, copy `dist/katex.min.js`, `katex.min.css`, `fonts/`, `contrib/auto-render.min.js`, `contrib/mhchem.min.js`). Zero CDN calls.
- **Offline:** `sw.js` = `const CACHE='rtp-vX'` + a full precache list (`PRE`) + stale-while-revalidate; media under `/video/` and `/audio/` is never cached; old `rtp-*` caches are deleted on activate. Regenerate the list with `python3 tools/gen_sw.py rtp-vX` (it lists `admin/ archive/ assets/ chapters/ deck/` and the top-level `index.html toys.html checkrides.html`; add new top-level pages in the script). Dev folders (`refs/ tools/ tests/ docs/ handover/`) are never precached.
- **Determinism:** all toy, survey and checkride randomness is seeded mulberry32 (`RTP_CH1.rng`).
- **Heavy math:** `heavy: 1` + `heavyNote` live in data (`chapters/ch1/ride-data.js`) and are shown only in the Professor console (`admin/`, Heavy-Math Quick Index: 15 items in Chapter I).
- **Test hooks** (used by QA and Professor SHOW ANSWERS): `RTP_TOY_COOLING`, `RTP_TOY_HALFLIFE`, `RTP_SURVEY_I1..I4`, `RTP_RIDE`, `RTP_SPLASH`, `RTPStore`, `RTPSave`, `RTP_QZ` (test registry). Keep the DOM hooks `data-next`, `data-prev`, `data-done`, `.story-nav .dots i`, `data-tier`, `data-demo-btn`, `data-save`.

## 3. File map
| Path | What |
|---|---|
| `index.html` + `assets/js/hub.js` | CONTROL hub: globe, deep-time dial, 9 gauges, chapter tiles, shortcuts, SAVE / RESTORE, DEMO MODE |
| `toys.html`, `checkrides.html` + `indexes.js` | All toys and Field Surveys; all checkrides |
| `chapters/ch1/index.html` + `chapter.js` | Chapter I file list |
| `chapters/ch1/f1..f4/index.html` | The four lessons (I.1 Kelvin's Cooling Ball, I.2 The Hidden Furnace, I.3 Clocks in Crystals, I.4 Patterson's Clean Room) |
| `chapters/ch1/ch1-data.js` | Chapter I copy: `lessons`, `story` (panels with `id img alt lines`), `firmware` (FIRMWARE NOTES), `stable` (SYSTEM STABLE card) |
| `chapters/ch1/ride.html` + `ride-data.js`, `ride.js`, `ride-config.js`, `ride-splash.js` | ROX ASKS checkride: 30 items, 4 tiers, deep-time spiral splash |
| `chapters/ch2/` + `dynamo.js`, `surveys.js`, `ch2-data.js`, `ride-data.js`; `assets/js/ch2lib.js`, `ch2-extras.js`, `deck-data-ch2.js`; `assets/art/ch2/` | Chapter II *The Engine Room* (v1.3): pages, DYNAMO toy, surveys, data, checkride, manual cards, art |
| `chapters/ch3/` + `platedriver.js`, `surveys.js`, `ch3-data.js`, `ride-data.js`; `assets/js/ch3lib.js`, `ch3-extras.js`, `deck-data-ch3.js`; `assets/art/ch3/` | Chapter III *Moving Plates* (v1.4): pages, PLATE DRIVER toy, surveys, data, checkride, manual cards, art |
| `chapters/ch4/` + `energybalance.js`, `surveys.js`, `ch4-data.js`, `ride-data.js`; `assets/js/ch4lib.js`, `ch4-extras.js`, `deck-data-ch4.js`; `assets/art/ch4/` | Chapter IV *The Blanket* (v1.5) |
| `chapters/ch5/` + `thermostat.js`, `surveys.js`, `ch5-data.js`, `ride-data.js`; `assets/js/ch5lib.js`, `ch5-extras.js`, `deck-data-ch5.js`; `assets/art/ch5/` | Chapter V *The Thermostat* (v1.6) |
| `chapters/ch6/` + `oxygenledger.js`, `surveys.js`, `ch6-data.js`, `ride-data.js`; `assets/js/ch6lib.js`, `ch6-extras.js`, `deck-data-ch6.js`; `assets/art/ch6/` | Chapter VI *The Oxygen Revolution* (v1.8) |
| `chapters/ch7/` + `spintable.js`, `surveys.js`, `ch7-data.js`, `ride-data.js`; `assets/js/ch7lib.js`, `ch7-extras.js`, `deck-data-ch7.js`; `assets/art/ch7/` | Chapter VII *Spinning Fluids* (v1.9) |
| `chapters/ch8/` + `orbit.js`, `surveys.js`, `ch8-data.js`, `ride-data.js`; `assets/js/ch8lib.js` and Chapter VIII extras/manual data; `assets/art/ch8/` | Chapter VIII *Wobbles and Ice* (v1.10) |
| `assets/js/intro.js`, `assets/art/intro/b1.jpg`..`b6.jpg` | v1.11.1 Hub intro splash (6 beats) |
| `assets/js/ch1lib.js` | Physics constants, models, targets (`RTP_CH1`), test registry (`RTP_QZ`) |
| `assets/js/toys.js` | The two toys (COOLING BALL, HALF-LIFE CLOCK), 4 modes, M1 to M4 STORM MODE each |
| `assets/js/field.js` | The four Field Surveys |
| `deck/` + `deck.js`, `deck-data.js`, `deckpage.js`, `decktab.js` | PLANET MANUAL (30 cards, LITE / DEEP) |
| `archive/` + `archive.js`, `records.js` | CORE SAMPLES case files (4 records, 7 panels) |
| `admin/` + `admin.js`, `admin-console.js`, `prof-answers.js` | Professor / Demo mode, console, SHOW ANSWERS |
| `assets/art/ch1/` (p1..p33, a1..a7), `assets/art/cast/` | Shipped art (576x432 JPEG panels; cast portraits) |
| `tests/` | `verify_answers.py` (+`constants.json`, `answer-keys/ch1.json`, `dump_js.cjs`), `qa_smoke.py`, `qa_flow.py`, `qa_m1.py`, `requirements.txt` |
| `tools/` | `run_gates.sh`, `greps.sh`, `pack_release.py`, `verify_archive.sh`, `shots.py`, `gen_sw.py`, `crop_sheet.py`, `prompts-m1-cast/`, `prompts-ch1/`, `sheets/` (art working files) |
| `refs/` | Avram likeness refs, style swatch, cast model sheets (PRIVATE; see `refs/README.md`) |
| `docs/` | this file, `OWNER-RULES-LEDGER.md`, `PATCH-LIST.md`, `m0/` (approved concept), `plans/` (Chapter I script, checkride plan) |
| `handover/` | rules, onboarding prompt, character bible, art pipeline, skills |

## 4. Content model: what a chapter is
Per chapter: 4 lessons (files), each with STORY (8 to 9 comic panels), TOY (4 missions M1 to M3 + M4 STORM MODE as BONUS; par and stars; a "Break One Rule" switch), PLANET MANUAL cards (30 per chapter; encrypted until the file closes), FIELD SURVEY (3 to 5 minute synthesis, scored in stars), FIRMWARE NOTES; plus a chapter ROX ASKS checkride (30 items, 4 tiers), CORE SAMPLES records and a hub system unlock. A file closes when: the story is logged, toy M1 to M3 are passed and the Field Survey earns at least one star.

## 5. How to set up a fresh computer (do these literally)
Needs: Linux or macOS shell, Python 3.10+, Node 18+, git, network for pip and the Chromium download.
```
git clone https://github.com/albucur/run-the-planet.git    # private repo: Alex must give your account access (never paste tokens into files)
cd run-the-planet
python3 -m venv .venv && . .venv/bin/activate
pip install -r tests/requirements.txt
python3 -m playwright install chromium                    # on a bare Linux image use: python3 -m playwright install --with-deps chromium
node --version                                            # must print v18 or newer (tests/dump_js.cjs uses node)
bash tools/run_gates.sh                                   # serves the site on 127.0.0.1:18931, runs every gate
```
Expected end of output: `ALL GATES PASSED`. Run the site locally for hands-on work: `python3 -m http.server 8000` from the repo root, then open http://localhost:8000/index.html (service workers need localhost or https).
**Do this first and report the baseline to Alex before changing anything** (see `handover/ONBOARDING-PROMPT.md`).

## 6. The gates (what `tools/run_gates.sh` runs)
| Gate | Command | Passes when |
|---|---|---|
| Answer gate | `python3 tests/verify_answers.py` | exit 0 (Chapter I: 260 checks; 4,000 seeded draws) |
| Story fit | `python3 tests/qa_m1.py storyfit` | all 33 story steps x 7 viewports x student/Professor: header, tabs, art, dialogue, next button inside the viewport, no scroll |
| Sweep | `python3 tests/qa_m1.py sweep` | 132 page loads at 4 viewports: 0 errors, 0 overflow, 0 targets under 44 px, 0 external requests |
| Flows | `python3 tests/qa_m1.py flows` | hub, story to toy, hints, Break One Rule, survey, manual, checkride, save/restore/undo, Professor, heavy-note leak check (0) |
| Offline | `python3 tests/qa_m1.py offline` | SW controls the page, N/N precache entries cached, every view loads offline, old caches deleted |
| Demo passcode | `RTP_DEMO_PASS=<word from Alex> python3 tests/qa_m1.py demopass` | right word unlocks Demo, wrong/empty do not (skipped when the env var is not set) |
| Smoke / Flow | `python3 tests/qa_smoke.py`, `python3 tests/qa_flow.py` | ALL CLEAN; all 16 toy missions, 4 surveys, 4 ride tiers pass |
| Greps | `bash tools/greps.sh` | all PASS |
All QA scripts read `RTP_BASE` (default `http://127.0.0.1:18931/`) and `RTP_SHOTS`. After the gates, **look at screenshots** (`python3 tools/shots.py /tmp/shots`, with the site served) at 1024x768 and 768x1024.

## 7. How to build a new chapter (the M2+ recipe)
Work in conservative milestones: **one chapter per milestone**, published only on Alex's word.
1. **Plan first, get Alex's approval.** Write `docs/plans/chN-script.md` (lesson stories, panel lines, hooks, toys, surveys, firmware notes) and `docs/plans/chN-checkride-plan.md` (30 items, 4 tiers) in the same shape as the Chapter I files; the chapter's concept and lesson table are in `docs/m0/` section 3. Tone: Socratic, derive then name (`handover/skills/alex-mentor-voice`); hockey/video-game analogies first.
2. **Answer keys before code.** Add `tests/answer-keys/chN.json` (fixed worked examples, toy targets and PLANET MANUAL numbers with givens, formula, expected, unit, tolerance, plus one entry per numeric checkride part) and extend `tests/verify_answers.py` + `tests/constants.json` so sympy re-derives each formula and checks the shipped JS over 200 seeds. Gate must exit 0.
3. **Art.** Follow `handover/ART-PIPELINE.md`: cast sheets exist; make 2x2 lab and historical sheets from prompts (`tools/prompts-ch1/` are templates), crop with `tools/crop_sheet.py` to 576x432 JPEG q80 into `assets/art/chN/`, review each once, reroll real defects, and check the blue-hair rule.
4. **Data and pages.** Create `chapters/chN/` with `index.html`, `f1..f4/index.html` (copy a Chapter I page; set `RTP_LESSON = { ch: N, sub: k }` and the data script), `chN-data.js` (same keys as `ch1-data.js`), `ride-data.js` (items with `id tier fmt from nc heavy heavyNote` and seeded generators) and the toy and survey code. **Chapter I code has chapter-specific seams that must be generalized at M2** (do this deliberately, keep Chapter I green): `store.js` `REQ` (files per chapter) and the `'I.'+sub` keys; `hub.js` (`open = i === 0`, gauge status, the tile link); `lesson.js` (reads `RTP_CH1_DATA`); `toys.js` (`spec` table, per-chapter toys: COOLING BALL, HALF-LIFE CLOCK; chapter II adds DYNAMO); `field.js`; `deck-data.js`, `decktab.js`; `ride.js`; `archive/records.js`; `indexes.js`; the QA scripts' PAGES lists.
5. **Never in student UI:** `heavy` / `heavyNote`. `VECTOR` badge only on genuine vectors. No "not in book" phrasing (`BONUS:` only).
6. **Release:** bump `RTP_BUILD` and `CACHE`, `python3 tools/gen_sw.py rtp-vX`, run every gate, look at the screenshots, update `STATUS.md` `CHANGES.md` `README.md` `docs/HANDOVER.md` `docs/PATCH-LIST.md`, pack (below), verify on a clean extraction, report to Alex, and WAIT for his go-ahead before any publish.

## 8. Pack, verify and publish
- **Pack:** `python3 tools/pack_release.py site-vX-overlay <store-dir>/vX [--site-only]` writes the archive, `.sha256` and `.manifest.txt`. The default packs the whole repo (right for the private repo); `--site-only` drops `refs/ tools/ handover/` and `*.docx` (how v1 to v1.1.1 were packed).
- **Verify:** `bash tools/verify_archive.sh <store-dir>/vX/site-vX-overlay.tar.gz` checks the SHA-256, the manifest hashes and then runs all gates on the fresh extraction.
- **Store:** keep every numbered archive in your persistent storage; keep the last 1 to 2 backups (rule 8).
- **Publish** (only on Alex's word; a cloud agent runs it, see rule 5): backup branch `backup/main-<sha>` → verify SHA-256 → extract over main → push → append a `## vX publish` section to `STATUS.md` → check HTTP 200 and the cache key. Tell the cloud agent which files, if any, must be deleted from main (compare the new manifest with the previous one). Never put credentials in a job text that is stored in a file.
- **Important if the repo is private:** GitHub Pages on a private repo needs a paid GitHub plan (Pro/Team/Enterprise). If Alex is on a free plan, making the repo private takes the live site down. Check with Alex before the repo is switched.

## 9. Version history
| Version | Date (ET) | What | Archive SHA-256 |
|---|---|---|---|
| M0 | Dec 13, 2026 | Concept proposal approved with all 12 defaults (`docs/m0/`) | n/a |
| M1 step 1 | Dec 13 | Style swatch and cast model sheets approved (`refs/`, `tools/sheets/m1-cast-ART-REVIEW.md`) | n/a |
| v1 | Dec 13 (packed 10:57 AM, then published) | Milestone 1: core engine + Chapter I (hub, 4 lessons, 2 toys, 4 surveys, checkride, manual, archive, offline) | `ae804015ab738f1c9d712ef41bea81a8f6ca2f9283028fba9325bd7ed7e423a2` |
| v1.1 | Dec 13, published 2:00 PM | Alex's iPad review: one-screen story panels, Oil and Water navigation on dark navy, shared icon set, navy palette, blue-hair fix (panel I.2-P1) | `1c242f13437879c030f1c473dad7ff9ca71ba84dc2135186c9a27111a131558d` |
| v1.1.1 | Dec 13, published 2:36 PM | Real Demo passcode hash; Professor stays placeholder; Playwright demo-passcode check | `2a68cfdf208e5313ce722b9326fe6eec72ea6815a61b185bf7dc66760cc85407` |
| handover | Dec 13 | Zero-start handover added (docs, tools, tests, refs, skills); site files unchanged, still `v1.1.1` | see `STATUS.md` |
| v1.2 | Dec 23, published live with v1.6 | Deep Time Control UI rebuild: orbital Earth, `AVI'S FIELD NOTES`, landscape-first + rotate prompt, 16 px floor, learner-name parameter | see `STATUS.md` |
| v1.3 | Dec 23, published live with v1.6 | M2: Chapter II *The Engine Room* (4 files, DYNAMO toy, 4 surveys, checkride, manual cards, records); multi-chapter seams generalized | see `STATUS.md` |
| v1.4 | Dec 23, published live with v1.6 | M3: Chapter III *Moving Plates* (4 files, PLATE DRIVER toy, 4 surveys incl. *Rebuild Pangaea*, checkride, manual cards, records) | see `STATUS.md` |
| v1.5 | Dec 23, published live with v1.6 | M4: Chapter IV *The Blanket* (4 files, ENERGY BALANCE toy, 4 surveys incl. *Mystery Planet*, checkride, manual cards, records) | see `STATUS.md` |
| v1.6 | Dec 23, published live | M5: Chapter V *The Thermostat* (4 files, THERMOSTAT toy, 4 surveys incl. *Diagnose a Hothouse*, checkride, manual cards, records) | see `STATUS.md` |
| v1.7 | Dec 23, published live | Character art audit & 23 redraws, chapter opening/closing eye-candy, story landing thumbnails, Hub dial spacing | see `STATUS.md` |
| v1.8 | Dec 23, published live with v1.9 | M6: Chapter VI *The Oxygen Revolution* (4 files, OXYGEN LEDGER toy, 4 surveys incl. *Read the Rock Core*, checkride, manual cards, records) | see `STATUS.md` |
| v1.9 | Dec 23, published live with v1.8 | M7: Chapter VII *Spinning Fluids* (4 files, SPIN TABLE toy, 4 surveys incl. *Forecast an El Niño Year*, checkride, manual cards, records) | see `STATUS.md` |
| v1.10 | Dec 23, published live, Wed Dec 23, 2026 ET | M8: Chapter VIII *Wobbles and Ice* (4 files, ORBIT DIALS toy, 4 surveys incl. *Build the Record*, checkride, manual cards, records), editorial cleanup, 8D polish | see `STATUS.md` |
| v1.11.1 | Dec 23, published live, Wed Dec 23, 2026 ET | 6-beat skippable/replayable Hub intro splash, REPLAY INTRO in the Hub board, Operator Callsign check-in, `introSeen` in `rtp.v1` | see `STATUS.md` |
| v1.12 | Dec 24, published live, Thu Dec 24, 2026 ET | M9: Chapter IX *Open Planet* (4 files, ENSEMBLE LAB toy, 6 interactive in-room charts, 4 surveys incl. *Size the Error Bar*, checkride, manual cards, records; first chapter on human-era climate topics, argued both ways); patch #25 closed | see STATUS.md |
| v1.13 | Dec 24, published live, Thu Dec 24, 2026 ET | M10: Chapter X *Finale* (4 files, KILL ONE SYSTEM nine-system cascade console, 6 interactive in-room exhibits, 4 surveys, capstone checkride across Chapters I–X, manual cards, records, UNFINISHED BLUEPRINTS); all 10 chapters complete | see STATUS.md |
Commits and backup branches for each publish are in `STATUS.md` (publish sections at the bottom).

## 10. Roadmap
**M2 = Chapter II, *The Engine Room*: built in `v1.3`; M3 = Chapter III, *Moving Plates*: built in `v1.4`; M4 = Chapter IV, *The Blanket*: built in `v1.5` (all published live with `v1.6` on Dec 23).** M5 = Chapter V, *The Thermostat*: built in `v1.6` (published live Dec 23). M6 = Chapter VI, *The Oxygen Revolution*: built in `v1.8` (published live with `v1.9` on Dec 23). M7 = Chapter VII, *Spinning Fluids*: built in `v1.9` (published live with `v1.8` on Dec 23). Next: M8 = Chapter VIII, *Wobbles and Ice*. M2 scope was Chapter II (core and dynamo; lessons II.1 Listening Through the Planet, II.2 The Self-Winding Dynamo, II.3 Flipped Compass, II.4 What Happened to Mars?; toy DYNAMO; Field Survey "Find the Core"; unlocks gauge 2). Then III Moving Plates (Marie Tharp joins; Wegener), IV The Blanket, V The Thermostat, VI The Oxygen Revolution, VII Spinning Fluids, VIII Wobbles and Ice, IX The Human Era (facts and agency, no doom), and X Finale (run the whole planet; ALL-UP TEST). Full table: `docs/m0/` section 3. Also on the M0 list: the DEEP CORE booster shelf, the hidden-trilobite running gag (10 across the course), Hazen's *The Story of Earth* as optional spine.

## 11. Known open items (also in `docs/PATCH-LIST.md`)
1. **Professor passcode deferred** (placeholder hash; Alex: no saved games or scores to watch yet). Demo passcode is set; Alex has it. Typing is exact: no case folding or trimming.
2. **Private repo and Pages:** see section 8 (paid plan needed).
3. **Landscape art width cap:** the story art is capped near 58% of the width on iPad landscape; there is some empty space under the controls at 1024x768. Kept so the dialogue column stays readable.
4. **I.4 M4 STORM MODE** (single-blank difficulty): with one measured blank, many seeds land within 1% using few cards; on the default seed no card set within the 5-unit budget hits 1% on one blank, so the player averages blank runs. Decide whether to tighten in a later pass.
5. **Not yet tested on a real iPad** (all QA is in Chromium at iPad sizes). Alex plays it; use the "please test" checklist in `STATUS.md`.
6. **Service worker is stale-while-revalidate:** after a publish, the first load may show the previous build once.
7. **Chapter I seams** to generalize at M2 (section 7 step 4).
8. **Professor-only strings** in `admin-console.js` mention "Alex only" (not student-visible).
9. `tools/sheets` deliberately omits the raw sheet with the old blue-haired Rox (`ch1-lab-2.png`); do not recreate it.

## 12. What Alex supplies (nothing is needed to start)
- **Access:** a GitHub connection or collaborator access for your account to `albucur/run-the-planet` when it is time to publish (a cloud agent does the push). Credentials never go in files.
- **Passcodes:** the Demo word only if you need to run the demopass check (ask Alex in chat; never write it down). The Professor passcode when Alex decides.
- **Avram refs:** already in `refs/` (no private zip needed).
- **Approval:** the go-ahead for every chapter plan, art look and publish.
- **Image generation:** you need an image tool that accepts reference images (the previous bot used one called generateImage). If yours cannot, tell Alex before starting Chapter II art.

## 13. Persistent storage of the previous bot (not available to you)
The previous bot kept numbered archives (v1, v1.1, v1.1.1 and source snapshots) and art masters in its own store. You cannot read it. Everything needed to continue is in this repo; git history holds every shipped release; `tools/sheets/` holds the raw art sheets (minus the omitted stale one).
