# PATCH LIST: open fixes and requests

| # | Item | Status |
|---|---|---|
| 1 | **Passcodes:** `PROF_HASH` and `DEMO_HASH` in `assets/js/admin.js` are placeholder SHA-256 hashes. Alex chooses the real Professor and Demo passcodes; their hashes replace the placeholders (plaintext never written anywhere). Demo is done (v1.1.1); Professor mode cannot be unlocked on the live site until Alex chooses a passcode. | Demo done in v1.1.1; Professor deferred by Alex |
| 2 | **I.4 M4 STORM MODE balance:** with a single measured blank, many lab seeds land within ±1% using few or no clean-up cards. On the default seed (1), no card set within the 5-unit budget lands within 1% on one blank, so the player must average several blank runs or fine-tune the subtraction. Decide whether to tighten M4 in a later pass. | Open (design) |
| 3 | **refs/ in the public repo:** `refs/README.md` (copied from physics-workshop) says the refs stay in the repo. The v1 overlay leaves `refs/` out because it holds Avram's likeness images and the repo is public. Alex to confirm. | Resolved Dec 13, 2026: refs/ is now in the repo (the repo goes private); never precached |
| 4 | The fixed build badge overlapped content mid-scroll. | Closed in v1.1 (the badge lives in the shared header) |
| 5 | Only Avram has blue hair (canon). v1 p9.jpg (panel I.2-P1) drew Rox with blue hair; regenerated in v1.1. The working sheets in tools/sheets (not shipped) still hold the old blue-haired Rox. | Closed for shipped art |
| 6 | **Private repo and GitHub Pages:** Pages on a private repo needs a paid GitHub plan. Confirm Alex's plan before the repo is made private, or the live site goes down. | Open (Alex) |
| 7 | **Chapter I seams to generalize at M2** (store REQ and 'I.' keys, hub open tile, lesson.js reads RTP_CH1_DATA, toys.js spec table, field.js, deck, ride, archive records, QA PAGES lists). See docs/HANDOVER.md section 7. | Open (design, M2) |
| 8 | **Landscape art width cap** (about 58% of width on iPad landscape; spare space under the controls at 1024x768). | Open (cosmetic) |
| 9 | **Real iPad test** of v1.1.1 by Alex (all QA so far is Chromium at iPad sizes). | Waiting on Alex |
| 10 | **Professor passcode** still a placeholder hash (deferred). | Deferred by Alex |
