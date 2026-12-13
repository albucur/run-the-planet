# HANDOVER: Run the Planet

Read this first if you are picking up the project with no prior context. Then read `docs/OWNER-RULES-LEDGER.md`, which holds Alex's standing rules and approved decisions and overrides anything here.

## 1. Project
- Interactive Earth-science, climate and deep-time course for **Avram (14)**, an 8th-grade IB student. The owner and reviewer is **Alex Bucur** (GitHub `albucur`).
- Sister apps: *Build the Suit* (physics, `albucur/physics-workshop`), *Matter Kitchen*, *Keep It Alive*.
- Plan: nine chapters plus the Chapter X Finale. **v1 = Milestone 1: core engine + Chapter I** (*How Old, How Hot?*).
- Approved script and checkride plan: `docs/plans/ch1-script.md` and `docs/plans/ch1-checkride-plan.md`.

## 2. Links
- Repo: https://github.com/albucur/run-the-planet (public; created at first publish)
- Pages: https://albucur.github.io/run-the-planet/index.html
- Persistent backups (Grok Bot store): `/cursor/stores/store-f63de6c8-3f6d-436c-a7a7-76cf1e6a5278/backups/run-the-planet/`
  - `v1/site-v1-overlay.tar.gz` (+ `.sha256`, `.manifest.txt`): the release overlay to publish
  - `v1/rtp-v1-build-src-*.tar.gz`: full source snapshot of the box working copy (includes refs, tools, art sheets)
  - `v1-wip-20261213-0222/`: the 2:22 AM ET pause snapshot
  - `art/`, `ch1-plan/`, `docs/`, `m0/`: art masters, plan sources and the M0 proposal
- v1.1 archive: `v1.1/site-v1.1-overlay.tar.gz` (+ sha256, manifest) and `v1.1/rtp-v1.1-build-src-*.tar.gz`
- Box working copy: `/workspace/rtp-v1-build/`

## 3. Architecture
- A static site with no framework and no build step. Each page is a thin HTML shell that loads plain ES5 IIFE scripts from `assets/js/`, and each script attaches one `window.RTP*` global.
- `window.RTP_BASE` (set inline in each page) is the relative path to the site root, so pages work under `/run-the-planet/` on GitHub Pages and on localhost.
- **Progress** lives only in `localStorage` under `rtp.v1` (`assets/js/store.js`). Other keys: `rtp.ui.v1` (UI prefs), `rtp.scmode` (LITE/DEEP), `rtp.undo` (last restore), `rtp.lock` (passcode back-off). Professor/Demo mode is held in `sessionStorage` `rtp.mode` and is read-only.
- **Save codes** (`save.js`, `savepanel.js`) take the form `RTP1.<base64url JSON>.<crc6>`. Restore merges the best of both saves and can be undone.
- **Passcodes** (`admin.js`): stored only as SHA-256 hashes (`PROF_HASH`, `DEMO_HASH`) and checked with `crypto.subtle`, which needs https or localhost, with exponential back-off. To change a passcode, hash it locally (`printf '%s' 'NEWCODE' | sha256sum`) and replace the hash. **Never write the plaintext into any file, commit or chat.**
- **Math typesetting:** KaTeX **0.19.1** + mhchem, vendored in `assets/vendor/katex/` (pinned version in `VERSION`). There are zero CDN calls.
- **Offline:** `sw.js` uses `const CACHE = 'rtp-v1.1.1'`, a full precache of every shipped runtime file (135 entries; regenerate with python3 tools/gen_sw.py rtp-v1.x), and stale-while-revalidate. Media under `/video/` and `/audio/` is never cached. **Bump CACHE and regenerate the PRE list for every release.**
- **Determinism:** all toy, survey and checkride randomness comes from seeded mulberry32 (`RTP_CH1.rng`).
- **Heavy math:** checkride items needing logs, exponentials, powers of ten or multi-step algebra carry `heavy: 1` and a `heavyNote` in `chapters/ch1/ride-data.js`. These are never rendered to Avram. They appear only in the Professor console's Heavy-Math Quick Index (15 items in Chapter I).
- **Test hooks** (used by the QA scripts and Professor SHOW ANSWERS): `RTP_TOY_COOLING`, `RTP_TOY_HALFLIFE` (mission, solve, read, set...), `RTP_SURVEY_I1..I4`, `RTP_RIDE` (draw, start, solveCurrent, next, state), `RTP_SPLASH`, `RTPStore`, `RTPSave`.

## 4. File map (shipped)
| Path | What |
|---|---|
| `index.html` + `assets/js/hub.js` | CONTROL hub |
| `toys.html`, `checkrides.html` + `indexes.js` | All toys & Field Surveys; all checkrides |
| `chapters/ch1/index.html` + `chapter.js` | Chapter I file list |
| `chapters/ch1/f1..f4/index.html` + `lesson.js`, `story.js`, `toys.js`, `field.js`, `decktab.js` | Lessons (tabs: story, toy, code = PLANET MANUAL, field, log = FIRMWARE NOTES) |
| `chapters/ch1/ch1-data.js` | Chapter I copy (story panels, headers, FIRMWARE NOTES, SYSTEM STABLE card) |
| `chapters/ch1/ride.html` + `ride-data.js`, `ride.js`, `ride-config.js`, `ride-splash.js` | ROX ASKS checkride (30 items, 4 tiers) |
| `assets/js/ch1lib.js` | Physics constants, models, targets (`RTP_CH1`), test registry (`RTP_QZ`) |
| `deck/` + `deck.js`, `deck-data.js`, `deckpage.js` | PLANET MANUAL (LITE / DEEP) |
| `archive/` + `archive.js`, `records.js` | CORE SAMPLES case files |
| `admin/` + `admin.js`, `admin-console.js`, `prof-answers.js` | Professor / Demo mode, console |
| `assets/art/ch1/` (p1–p33 panels, a1–a7), `assets/art/cast/` | Chapter I art, cast portraits |
| `assets/css/rtp.css` | All styles |
| `sw.js`, `assets/js/sw-reg.js` | Service worker |
| `tests/` | Answer gate (`verify_answers.py`, `constants.json`, `answer-keys/ch1.json`, `dump_js.cjs`) and Playwright QA (`qa_smoke.py`, `qa_flow.py`, `qa_m1.py`) |
| `docs/` | This handover, the owner ledger, the patch list, the approved Chapter I plans (.md) |

Kept on the box and in the store but **not shipped**: `refs/` (Avram likeness refs, style swatch), `tools/` (art prompts, contact sheets, raw sheets, crop script), `docs/plans/*.docx` and its build script, and QA screenshots (`/workspace/rtp-qa-m1/`).

## 5. Build / test / publish procedure
1. Work in `/workspace/rtp-v1-build/` on the box.
2. Gates, all on the box:
   - `python3 tests/verify_answers.py` must exit 0.
   - Serve the site on `127.0.0.1:18931` and run `tests/qa_smoke.py`, `tests/qa_flow.py` and `tests/qa_m1.py`. These check 4 viewports (768×1024, 1024×768, 1180×820, 1440×900), console errors, overflow, 44 px targets, the flows, heavy-flag leaks, offline use and external requests.
   - Look at each new screen once.
   - Run the greps: no plaintext secrets; no forbidden book-labelling phrasing (Ledger BONUS: rule); no doom or partisan copy; 0 VECTOR badges in Chapter I.
3. Pack the release overlay (`site-vNN-overlay.tar.gz`, shipped files only), write `.sha256` and `.manifest.txt`, and save them in the store. Extract to a fresh folder and re-run the answer gate and a smoke load from it.
4. Publish **only** per Ledger Standing Rule 2. Run a fresh, short publishing job: create `backup/main-<sha>`, verify the archive SHA-256, replace main with the archive, push, make a follow-up commit updating STATUS.md with the new sha, then run live checks (URLs return 200; `build vNN` shows). Keep only the last 1–2 backups.

## 6. Standing rules (summary; the ledger is authoritative)
Build and QA only on the box. The publishing agent only publishes verified archives. Work in conservative milestones, each saved as a numbered archive with its SHA-256. Keep STATUS, HANDOVER and README current. No credentials anywhere. Toys must be challenging. Heavy math is flagged in data only. Typesetting is offline (zero CDN). Use the BONUS: cue only, never phrasing that labels material as off-syllabus (see the ledger). Facts and agency, no doom, no partisan policy. For analogies, ice hockey and video games come first.

## 7. Current state and roadmap
- **v1 (M1)** is published. **v1.1** (layout and navigation revision) is packed and verified on the box (see STATUS.md) and not yet published.
- Next: M2, Chapter II *The Engine Room* (core & dynamo), with the same pattern: script and checkride plan approval, art, toys, Field Surveys, checkride, gates, archive.
- Open items: `docs/PATCH-LIST.md`.

## v1.1 layout notes
- `assets/js/chrome.js` builds the header on every page (`RTPChrome.set({back,kicker,title,home})`); `assets/js/icons.js` is the only icon source (`RTPIcons.i(name)`).
- Story fit: `.lessonwrap.is-story` + `--story-h` (svh based) in `rtp.css`; `RTPStory.fit()` sets `--dlg-h` in portrait. Test hooks kept: `data-next`, `data-prev`, `data-done`, `.story-nav .dots i`.
- New gate: `python3 tests/qa_m1.py storyfit`.
