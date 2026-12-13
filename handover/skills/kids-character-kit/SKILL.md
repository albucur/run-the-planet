---
name: kids-character-kit
description: >-
  Use whenever drawing, generating, or checking a picture of Avram (14, drums, blue hair), the learner in Run the Planet,
  including pose/scene variations that must keep the same face. For Run the Planet the canonical references are in the repo under `refs/`.
---
# Character kit: Avram (adapted for Run the Planet)

Lock Avram's face to Alex's approved pictures. Never invent a likeness from a description.

## Where the files are (in this repo)
- Avram canonical (Alex: "I love these"): `refs/avram-arena-drums.png` and `refs/avram-bunk-stretch.png`. Always pass BOTH as reference images whenever Avram appears in lab art.
- Never pass the Avram refs for historical-only sheets (his face leaks onto the historical figures). Historical sheets use `refs/model-ch1-historical.png` plus the style swatch only.
- Style swatch ("Deep Time Control", approved): `refs/style-swatch.png` (prompt in `refs/style-swatch-prompt.txt`). Cast model sheets: `refs/model-*.png`.
- Alex's other sons' references are not needed for this app and are not in this repo.

## Every new image of Avram
1. Confirm the two canonical files open. If a needed ref is missing or unreadable, stop and tell Alex. Do not generate a stand-in.
2. Pass both canonicals as reference images, plus the style swatch, plus the cast sheets of any other character in the frame (`refs/model-rox-default.png`, `refs/model-dusty-moraine.png`, ...).
3. In the prompt, name the locked traits and the new pose/scene. Say to keep the same face, age, hair and skin as the references. Do not describe a new face.
4. Style: anime and game-cinematic painted illustration, warm painterly graphic-novel brushwork, not photoreal, matching the swatch. A historical flashback may use another period style only when Avram is not in the frame.
5. After generating, LOOK at the face against the canonicals. Check age (nearly 14, treat as a teen), hair, skin, eyes, brows, face shape. If it drifted, regenerate once or twice, then keep the closest or report the miss.
6. **Canon: ONLY Avram has blue hair / blue streaks.** After every generation check that no other character (Rox, Dusty, Marie, background people) has blue hair. Say "dark hair (not blue)" for Rox in the prompt. This rule caught a defect in panel I.2-P1 (Rox drawn with blue hair), fixed in v1.1.

## Locked look
- **Avram:** nearly 14, a teen. Lean face, tan-olive skin, swept dark hair with a bright blue top (short tousled vivid blue in the lab art), dark brows, big grin. Default red sweater or long-sleeve in the canonicals, jeans.

## Hard rules
- No logos, no readable fake text, no burned-in captions in any panel (all screens and notes show abstract glows or blank colour).
- Modest, age-appropriate, non-sexualised clothing and poses; Rox is a peer, never romantic.
- Do not publish, post or send the pictures anywhere unless Alex explicitly asks.
