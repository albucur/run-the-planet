# Blue-hair audit (v1.1, Dec 13, 2026, ET)

Canon (Alex): ONLY Avram has blue hair or blue streaks.

Audited by viewing: 40 story panels (`assets/art/ch1/p1..p33, a1..a7`), 7 cast portraits (`assets/art/cast/`), the cast model sheets in `refs/`, and the hub/toy/manual art.
Result: **one offender**, `assets/art/ch1/p9.jpg` (panel I.2-P1): Rox drawn with blue hair. A pixel-mask recolour left dark navy fringes, so the panel was regenerated with the image tool using the Rox default model sheet, the style swatch and both Avram refs as references, keeping composition, style, Avram and Dusty unchanged. Result checked by eye; installed as `assets/art/ch1/p9.jpg`. The raw regenerated image is `p9-regen-raw.jpg` here.

Lesson for new art: in every prompt, state Rox's hair as "short practical DARK hair (not blue)", pass `refs/model-rox-default.png`, and zoom on every character's hair in review.
