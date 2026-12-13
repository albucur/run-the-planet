# ART PIPELINE: how every image in Run the Planet was made and checked

Dated Sun Dec 13, 2026 (ET). The previous bot used an image tool with reference-image support ("generateImage"). You need an equivalent that accepts reference images and a prompt; if you do not have one, tell Alex before Chapter II art.

## Inputs
- **Style anchor (pass on every sheet):** `refs/style-swatch.png` (prompt: `refs/style-swatch-prompt.txt`).
- **Cast sheets (pass the ones in frame):** `refs/model-rox-default.png`, `model-dusty-moraine.png`, `model-marie-tharp.png`, `model-troublemakers.png`, `model-rox-examiner.png` (ROX ASKS only).
- **Avram:** `refs/avram-arena-drums.png` + `refs/avram-bunk-stretch.png`, BOTH, for every LAB sheet; NEVER for HIST (historical-only) sheets, whose refs are `refs/model-ch1-historical.png` + the swatch only.
- **Prompts:** `tools/prompts-m1-cast/` (cast sheet prompts), `tools/prompts-ch1/` (Chapter I lab/historical sheet prompts and single-image reroll prompts). Copy one as a template for a new chapter: it fixes the recurring-cast paragraph (AVRAM blue hair, ROX short dark hair, DUSTY brown hair) and the "NO text" clauses.

## Steps for a chapter
1. List the panels from the approved script; mark each LAB (cast in frame) or HIST (historical figures only). Chapter I: 33 lesson panels (p1..p33), 7 CORE SAMPLES panels (a1..a7); 24 LAB + 16 HIST.
2. Generate **2x2 four-panel sheets** (4:3, thin plain gutters, each quadrant its own 4:3 scene). LAB sheets with the references above; HIST sheets with the historical sheet + swatch only. The tool returns 1152x864; save the raw PNG (`tools/sheets/ch1-raw/`).
3. Review each sheet ONCE (contact sheet via `python3 tools/crop_sheet.py contact OUT --width 1400 --cols 4 FILE...`). Reject real defects only: readable text or numbers, a missing character, a wrong face, gore, anything teen-unsafe, **any second blue-haired character**.
4. Crop with `python3 tools/crop_sheet.py sheet SHEET OUTDIR NAME1 NAME2 NAME3 NAME4 --width 576 --q 80` (gutter detection, 4:3). Final panels are **576x432 JPEG q80, 20 to 70 KB** in `assets/art/chN/` named `pNN.jpg` / `aN.jpg`; cast portraits 480x360 in `assets/art/cast/`.
5. Reroll defective quadrants as **single-image generations** (`tools/prompts-ch1/reroll-pNN.txt` shows the shape: "Single 4:3 illustration, one scene, no panels"; state that all three characters must be visible and sticky notes are blank). Keep the raw PNG in `tools/sheets/ch1-raw/`.
6. Write a review log (`tools/sheets/ch1-ART-REVIEW.md` is the model): sheet to panel map, rerolls, kept minor flaws.
7. Wire the panel into the chapter data (`img` and a plain-language `alt`), run the gates, and **look at the panel in the real layout** at 1024x768 and 768x1024.

## Rules that cost us time
- Never redraw Avram's face from words; always both refs; never in HIST sheets.
- **Only Avram has blue hair.** In every LAB prompt say Rox has "short practical dark hair (not blue)". The v1 panel I.2-P1 (`p9.jpg`) shipped with a blue-haired Rox; the fix was to regenerate the panel from the Rox sheet (a pixel recolour leaves navy fringes). Audit evidence: `tools/sheets/art-audit/`. Zoom on every character's hair in review.
- No text anywhere in a generated image: the tool loves to write signs, dial numbers and sticky-note scribbles. Say "all sticky notes are blank solid colour", "gauges show tick marks only", "screens show abstract glows".
- The generator sometimes refuses a prompt with a particular reference attached (the troublemakers sheet once); reword or drop that ref and describe in words.
- HIST figures not on the historical sheet (Darwin, Pierre Curie) are drawn from words; they render slightly more semi-realistic than the lab style, which is accepted.
- Hidden trilobite: one per chapter, tappable hotspot defined in `ch1-data.js` (`trilobite: {x,y,w,h}` as fractions of the panel).
- Teen-safe, modest clothing, non-sexualised, no gore, no weapons, no mobs.
- The previous bot's art masters (all raw sheets, final panels) are in this repo: `assets/art/` and `tools/sheets/`.
