# Run the Planet · Chapter VII ROX ASKS Checkride Plan: "Spinning Fluids"

**Owner:** Alex Bucur · **Status:** AS-BUILT record of the Chapter VII checkride bank in `v1.9` (committed locally, not pushed or published), for Alex's review. Same format as `ch6-checkride-plan.md`.  
**Date:** Wednesday, Dec 23, 2026 (ET) · **Companion:** `ch7-script.md`.

> Units are mandatory; formulas are picked from a tools tray in `tools` items. `heavy` / `heavyNote` are data only and never rendered for the player or in Demo mode. Seeded generators: each attempt draws new numbers. Multiple-choice items have 5 options with exactly 1 right answer.

## 1. Tier Structure

| Tier | Name | Scale | Pool | Draws | Pass |
|---|---|---|---|---|---|
| 1 | Local Weather | about 10 days | 8 | 5 | 4 |
| 2 | Ice Age | 100,000 years | 8 | 4 | 3 |
| 3 | Supercontinent | 300 million years | 8 | 3 | 2 |
| 4 | Snowball Earth | 700 million years ago | 6 | 3 | 2 (cloaked) |

## 2. Item Plan (30 items)

| Item | Tier | Format | From | Type | Heavy | Title |
|---|---|---|---|---|---|---|
| T1-01 | 1 | mc | VII.1 | C |  | Spinning view |
| T1-02 | 1 | tools | VII.1 | N | heavy | Coriolis parameter |
| T1-03 | 1 | mc | VII.2 | C |  | Dry sinking |
| T1-04 | 1 | mc | VII.1 | C |  | Coriolis year |
| T1-05 | 1 | commit | VII.2 | C |  | Trade winds |
| T1-06 | 1 | tools | VII.3 | N | heavy | Seawater density |
| T1-07 | 1 | mc | VII.3 | C |  | Sinking water |
| T1-08 | 1 | mc | VII.4 | C |  | Weather or climate |
| T2-01 | 2 | tools | VII.1 | N | heavy | Sideways push |
| T2-02 | 2 | tools | VII.2 | N | heavy | Desert latitude |
| T2-03 | 2 | mc | VII.2 | C |  | Hadley |
| T2-04 | 2 | mc | VII.3 | C |  | Two states |
| T2-05 | 2 | commit | VII.3 | C |  | Conveyor name |
| T2-06 | 2 | mc | VII.4 | C |  | Walker |
| T2-07 | 2 | tools | VII.1 | N |  | Equator |
| T2-08 | 2 | mc | VII.4 | C |  | Bjerknes |
| T3-01 | 3 | tools | VII.1 | N | heavy | Pole and middle |
| T3-02 | 3 | mc | VII.2 | C |  | Fast spin |
| T3-03 | 3 | mc | VII.2 | C |  | No spin |
| T3-04 | 3 | tools | VII.3 | N |  | Density difference |
| T3-05 | 3 | mc | VII.3 | C |  | Sudden chill |
| T3-06 | 3 | mc | VII.4 | C |  | El Niño rain |
| T3-07 | 3 | commit | VII.3 | C |  | Conveyor time |
| T3-08 | 3 | mc | VII.1 | C |  | Hemispheres |
| T4-01 | 4 | tools | VII.1 | N | heavy | Alien spin |
| T4-02 | 4 | tools | VII.2 | N | heavy | Unknown planet |
| T4-03 | 4 | tools | VII.3 | N | heavy | Brine |
| T4-04 | 4 | mc | VII.4 | C |  | La Niña |
| T4-05 | 4 | argue | VII.4 | C |  | Make the Pacific case |
| T4-06 | 4 | tools | VII.1 | N |  | Acceleration again |

## 3. Format Mix

- mc: 15
- tools: 11
- commit: 3
- argue: 1
- Numeric (N) items: 11; conceptual (C) items: 19.
- Tier 4 includes an `argue` item (T4-05, "Make the Pacific case"), so tier 4 draws include a reasoning item.

## 4. Heavy-Math Quick Index (for Alex only; never shown to the player)

- **T1-02 · Coriolis parameter:** Trigonometry: f = 2Ω sin φ.
- **T1-06 · Seawater density:** Multi-step arithmetic with signed terms: linearised seawater density.
- **T2-01 · Sideways push:** Trigonometry and multiplication: sideways acceleration a = f v.
- **T2-02 · Desert latitude:** Powers and square roots: desert latitude 30° × H^0.25 / √R.
- **T3-01 · Pole and middle:** Trigonometry: Coriolis parameter at high latitude, and ratio of two latitudes.
- **T4-01 · Alien spin:** Trigonometry: f on a planet with a different rotation rate.
- **T4-02 · Unknown planet:** Powers and square roots: desert latitude on an unknown planet.
- **T4-03 · Brine:** Multi-step signed arithmetic: linearised density of very salty water.

## 5. `tests/verify_answers.py` Coverage (Chapter VII)

- `tests/dump_ch7.cjs` loads the shipped Chapter VII JS in node and dumps constants, seeded draws per item, survey generators, SPIN TABLE mission runs, manual cards, notes and records.
- `tests/answer-keys/ch7.json` holds the sympy formulas for the seeded numeric items; every draw is checked against sympy, band and units.
- Structure checks: mc items have 5 options and one right answer; other formats have valid structure and a hint.
- Survey checks: VII.1 f = 2Ω sin φ; VII.2 desert latitude ≈ 30° × H^0.25 ÷ √R; VII.3 ρ = 1027 − 0.15(T − 10) + 0.78(S − 35); VII.4 El Niño / La Niña state, four coast forecasts and peak month agree with the generated Pacific data.
- Counts: 20 manual cards, 6 field notes, 3 CORE SAMPLES records, zero VECTOR badges, all referenced art exists, bespoke `open.jpg` and `close.jpg` exist.
- Latest answer run: 845 checks, 845 passed, 0 failed; 23,600 seeded draws verified (200 seeds × 20 numeric items), across all seven chapters.
