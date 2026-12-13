# STATUS: Run the Planet

**Updated:** Sun Dec 13, 2026 (ET) · **Build:** v1.1.1 live (handover files added; site unchanged) · **Owner:** Alex Bucur

## What's live
- **v1.1.1 is live** on GitHub Pages (main root): https://albucur.github.io/run-the-planet/index.html . Cache key `rtp-v1.1.1`, label `build v1.1.1`. Publish details are in the publish sections at the bottom of this file.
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
