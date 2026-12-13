# tools/sheets/ : art working files (not shipped)

- `ch1-raw/`: the raw 1152x864 generator outputs (PNG) for Chapter I: 6 lab sheets, 4 historical sheets, 5 single-image rerolls. Panels in `assets/art/ch1/` were cropped from these with `tools/crop_sheet.py`. Sheet to panel map: `ch1-ART-REVIEW.md`.
- `ch1-contact-hist.jpg`, `m1-cast-contact.jpg`: contact sheets. `m1-cast-ART-REVIEW.md`: cast sheet review.
- **Deliberately omitted (stale, canon violation):** the raw sheet `ch1-lab-2.png` (panels p8, p9, p11, p14) and `ch1-contact-lab.jpg`. Its p9 quadrant drew Rox with BLUE hair; canon is that only Avram has blue hair. Panel p9 (I.2-P1) was regenerated in v1.1: see `art-audit/`. The other three quadrants (p8, p11, p14) are already shipped as final crops in `assets/art/ch1/` and need no source.
- `art-audit/p9-regen-raw.jpg`: the corrected raw image for p9 (Rox with her canonical short dark hair). `art-audit/AUDIT-v1.1.md`: the blue-hair audit.
