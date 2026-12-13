# CHANGES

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
