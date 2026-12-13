# PATCH LIST: open fixes and requests

| # | Item | Status |
|---|---|---|
| 1 | **Passcodes:** `PROF_HASH` and `DEMO_HASH` in `assets/js/admin.js` are placeholder SHA-256 hashes. Alex chooses the real Professor and Demo passcodes; their hashes replace the placeholders (plaintext never written anywhere). Until then, Professor/Demo mode cannot be unlocked on the live site. | Demo done in v1.1.1; Professor deferred by Alex |
| 2 | **I.4 M4 STORM MODE balance:** with a single measured blank, many lab seeds land within ±1% using few or no clean-up cards. On the default seed (1), no card set within the 5-unit budget lands within 1% on one blank, so the player must average several blank runs or fine-tune the subtraction. Decide whether to tighten M4 in a later pass. | Open (design) |
| 3 | **refs/ in the public repo:** `refs/README.md` (copied from physics-workshop) says the refs stay in the repo. The v1 overlay leaves `refs/` out because it holds Avram's likeness images and the repo is public. Alex to confirm. | Alex OK keeping refs out for now |
| 4 | The fixed build badge overlapped content mid-scroll. | Closed in v1.1 (the badge lives in the shared header) |
| 5 | Only Avram has blue hair (canon). v1 p9.jpg (panel I.2-P1) drew Rox with blue hair; regenerated in v1.1. The working sheets in tools/sheets (not shipped) still hold the old blue-haired Rox. | Closed for shipped art |
