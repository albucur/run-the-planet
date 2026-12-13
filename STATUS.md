# STATUS: Run the Planet

**Updated:** Sun Dec 13, 2026 12:45 PM ET · **Build:** v1 (Milestone 1: core engine + Chapter I) · **Owner:** Alex Bucur

## What's live
- **PUBLISH_SHA:** `e54450e1cafa0448c7fd141759fa72a60d46a296` on `origin/main` (commit: Publish Run the Planet Milestone 1 (v1)).
- **Backup branch:** `backup/main-52ff068` (pre-publish HEAD `52ff0684b93392e43368fbb09bf8776ae6433f10`).
- **Archive SHA-256:** `ae804015ab738f1c9d712ef41bea81a8f6ca2f9283028fba9325bd7ed7e423a2` (`site-v1-overlay.tar.gz`, 153 files).
- GitHub Pages source requested: branch `main`, path `/`. Site: https://albucur.github.io/run-the-planet/

## Release archive (persistent store)
- `/cursor/stores/store-f63de6c8-3f6d-436c-a7a7-76cf1e6a5278/backups/run-the-planet/v1/site-v1-overlay.tar.gz`
- SHA-256: `ae804015ab738f1c9d712ef41bea81a8f6ca2f9283028fba9325bd7ed7e423a2` (recorded by the publish follow-up; the archive cannot hold its own hash). File list: `site-v1-overlay.tar.gz.manifest.txt`.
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
| Offline | Service worker `rtp-v1` controls the page; 134/134 precache entries cached; all 25 views load with the network off (479/479 responses from the SW); KaTeX fonts load and mhchem renders offline |
| External / CDN requests | 0 (online sweep, flows and offline run) |
| Heavy flag | 15 items carry `heavy: 1` + `heavyNote`; 0 leaks to student views (all pages + every tier over 8 seeds); shown only in the Professor Heavy-Math Quick Index |
| Copy greps (shipped files) | 0 forbidden book-labelling phrasings (Ledger BONUS: rule); 0 doom-word hits; 0 partisan/policy hits; 0 VECTOR badges in Chapter I (answer gate) |
| Secrets | Passcodes are SHA-256 hashes only; 0 plaintext passcode/token/key patterns |
| Owner name | Docs name Alex Bucur only |
| Visual review | Screenshots of the hub, Chapter I, lessons, toys, Field Survey, manual, checkride, archive, admin and indexes at 768×1024 and 1180×820 reviewed once; no layout or art defects needing a fix |

## Waiting on Alex
1. **Passcodes:** choose the Professor and Demo passcodes. Their SHA-256 hashes replace the placeholders in `assets/js/admin.js`. Until then, Professor/Demo mode can't be unlocked live.
2. **refs/:** confirm that Avram's likeness refs stay out of the public repo (the v1 overlay omits `refs/`).
3. **Publish go-ahead:** done. v1 is on `origin/main` as PUBLISH_SHA `e54450e1cafa0448c7fd141759fa72a60d46a296`, with backup branch `backup/main-52ff068`.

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
