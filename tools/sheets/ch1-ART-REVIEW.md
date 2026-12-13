# Chapter I Art Review Log (M1)

**Date:** Sunday, Dec 13, 2026 (ET) · **Reviewer:** art executor (box) · Contact sheets inspected once each; targeted zooms only on key/defect panels.
**Generator output:** JPEG 1152×864 (4:3), saved losslessly as PNG in `tools/sheets/ch1-raw/`. Panels cropped with `tools/crop_sheet.py` (gutter/seam detection, 4:3, 576 px, JPEG q80).

## Filename map (no filenames were specified in ch1-script.md, so the default contract is used)
p1–p8 = I.1-P1..P8 · p9–p16 = I.2-P1..P8 · p17–p24 = I.3-P1..P8 · p25–p33 = I.4-P1..P9
a1 = CS1-1 P1 (HIST) · a2 = CS1-1 P2 (LAB) · a3 = CS1-2 P1 (LAB) · a4 = CS1-2 P2 (LAB) · a5 = CS1-3 P1 (HIST) · a6 = CS1-4 P1 (HIST) · a7 = CS1-4 P2 (LAB)
LAB (24): p1 p2 p3 p5 p8 p9 p11 p14 p15 p16 p17 p18 p19 p20 p21 p24 p25 p29 p30 p33 a2 a3 a4 a7
HIST (16): p4 p6 p7 p10 p12 p13 p22 p23 p26 p27 p28 p31 p32 a1 a5 a6

## Sheets → panels
| Sheet | Refs | Panels (UL, UR, LL, LR) |
|---|---|---|
| ch1-lab-1 | swatch, both Avram, Rox default, Dusty | p1, p2*, p3, p5 |
| ch1-lab-2 | same | p8, p9, p11, p14 |
| ch1-lab-3 | same (troublemakers ref dropped: generator refused twice with it; Bolide described in words) | p15, p16, p17, p18 |
| ch1-lab-4 | same | p19, p20*, p21, p24 |
| ch1-lab-5 | same | p25, p29, p30, p33* |
| ch1-lab-6 | same | a2, a3, a4, a7 |
| ch1-hist-1 | model-ch1-historical + swatch ONLY | p4, p6, p7, p10 |
| ch1-hist-2 | same | p12*, p13, p22, p23 |
| ch1-hist-3 | same | p26, p27, p28, p31* |
| ch1-hist-4 | same | p32, a1, a5, a6 |
\* replaced by a single-image reroll (`tools/sheets/ch1-raw/reroll-pNN.png`, prompt `tools/prompts-ch1/reroll-pNN.txt`); the sheet quadrant was discarded.

## Rerolls (5 single images; real defects only)
- **p2 (I.1-P2):** sheet version showed only Dusty (Avram and Rox missing) and scribble marks on sticky notes. Reroll: all three present, blank notes, wax-melt/frost split. KEEP.
- **p20 (I.3-P4, hidden trilobite):** sheet version had a large, obvious trilobite not under the note, and Avram missing. Reroll: all three present; small trilobite at the lower-left slab edge, half under a blank yellow sticky note, only the tail peeking out. KEEP.
- **p33 (I.4-P9, half-smile):** sheet version had Dusty missing and Rox pointing at the globe with no clear half-smile. Reroll: all three present (Dusty cheering, notes flying), Avram leaning back, Rox in the foreground with a subtle closed-mouth half-smile, headset round her neck. KEEP.
- **p12 (I.2-P4, Perry):** sheet version had a readable wall sign ("LONDON"). Reroll: no text. KEEP.
- **p31 (I.4-P7, mass spectrometer):** sheet version had numerals on a large dial face. Reroll: gauges show tick marks only. KEEP.
- Sheet ch1-lab-3 needed two prompt rewords (generator 400 refusals) before it generated; no visual defect.

## Kept minor flaws
- p33: Rox's half-smile is aimed slightly past camera rather than unmistakably at Avram (he sits behind her); expression itself is right.
- p31: tiny illegible marks on a gauge edge and on a loose paper; unreadable at 576 px.
- p20: trilobite is subtle but findable; hotspot for the tap target is lower-left (~x 10–20%, y 75–85%).
- p15: The Bolide is drawn from words (round cratered rock, cartoon eyes, grin, fire trail) instead of the troublemakers sheet; close match to the model sheet look.
- Sticky notes and holograms elsewhere read as blank colour / abstract glow at panel size; a few console screens show abstract squiggle-graphs (no digits).
- HIST figures render slightly more semi-realistic than the LAB anime look (consistent with the historical model sheet).
- p6 Darwin and p10 Pierre Curie are drawn from words (not on the historical model sheet).
- Avram's face is consistent across LAB panels (blue hair, red sweater); no Avram or teen faces appear in any HIST panel.

## Checks
- Zero text/letters/numbers in final panels at review resolution after rerolls; zero modern people or teenagers in HIST panels; teen-safe (no gore, weapons, mobs).
- All 40 panels 576×432, JPEG q80, 20–70 KB.
