# CHANGES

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
