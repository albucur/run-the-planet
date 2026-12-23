# Run the Planet · Chapter V ROX ASKS Checkride Plan: "The Thermostat"

**Owner:** Alex Bucur · **Status:** AS-BUILT record of the Chapter V checkride bank in `v1.6` (uncommitted, unpublished), for Alex's morning review. Same format as `ch4-checkride-plan.md`.
**Date:** Wednesday, Dec 23, 2026 (ET) · **Companion:** `ch5-script.md`.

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
| T1-01 | 1 | mc | V.1 | C |  | The faint young Sun |
| T1-02 | 1 | tools | V.1 | N |  | Brightness of the young Sun |
| T1-03 | 1 | commit | V.1 | C |  | Sagan and Mullen |
| T1-04 | 1 | bug | V.1 | C |  | Dusty on the young Sun |
| T1-05 | 1 | mc | V.1 | C |  | Evidence for water |
| T1-06 | 1 | tools | V.1 | N | heavy | Bare-rock young Earth |
| T1-07 | 1 | commit | V.2 | C |  | Rain and rock |
| T1-08 | 1 | mc | V.2 | C |  | Urey reaction |
| T2-01 | 2 | commit | V.2 | C |  | Ebelmen |
| T2-02 | 2 | bug | V.2 | C |  | Dusty on weathering |
| T2-03 | 2 | tools | V.2 | N |  | CO₂ removed by rivers |
| T2-04 | 2 | mc | V.2 | C |  | Faster weathering |
| T2-05 | 2 | tools | V.3 | N |  | Residence time |
| T2-06 | 2 | commit | V.3 | C |  | Carbon return |
| T2-07 | 2 | tools | V.4 | N | heavy | Warming from CO₂ |
| T2-08 | 2 | mc | V.3 | C |  | The slow loop |
| T3-01 | 3 | commit | V.4 | C |  | Negative feedback |
| T3-02 | 3 | tools | V.1 | N |  | Sunlight then |
| T3-03 | 3 | bug | V.4 | C |  | Dusty on feedbacks |
| T3-04 | 3 | tools | V.4 | N | heavy | Recovery time |
| T3-05 | 3 | mc | V.4 | C |  | Closing the case |
| T3-06 | 3 | commit | V.4 | C |  | Stop the plates |
| T3-07 | 3 | plan | V.3 | C |  | Plan one lap |
| T3-08 | 3 | tools | V.3 | N |  | Flux from residence time |
| T4-01 | 4 | tools | V.4 | N | heavy | Count the doublings |
| T4-02 | 4 | argue | V.4 | C |  | Make the thermostat case |
| T4-03 | 4 | commit | V.4 | C |  | Land at the poles |
| T4-04 | 4 | tools | V.1 | N | heavy | Bare rock 4 billion years ago |
| T4-05 | 4 | mc | V.4 | C |  | Snowball Escape |
| T4-06 | 4 | tools | V.4 | N | heavy | Hothouse recovery |

## 3. Format Mix

- mc: 7
- tools: 11
- commit: 7
- bug: 3
- plan: 1
- argue: 1
- Numeric (N) items: 11; conceptual (C) items: 19.

## 4. Heavy-Math Quick Index (for Alex only; never shown to the player)

- **T1-06 · Bare-rock young Earth:** Stefan-Boltzmann fourth root: Teff = [S(1 − A)/(4σ)]^(1/4) with S reduced for the young Sun.
- **T2-07 · Warming from CO₂:** Logarithm base 2: warming = 8 log2(C/C0) °C.
- **T3-04 · Recovery time:** Exponential decay and natural logarithm: recovery time t = τ ln(E0/E).
- **T4-01 · Count the doublings:** Logarithm base 2: doublings = log2(C/C0).
- **T4-04 · Bare rock 4 billion years ago:** Stefan-Boltzmann fourth root with the young Sun's brightness.
- **T4-06 · Hothouse recovery:** Exponential decay and natural logarithm: recovery time t = τ ln(E0/E).

## 5. `tests/verify_answers.py` Coverage (Chapter V)

- `tests/dump_ch5.cjs` loads the shipped Chapter V JS in node and dumps constants, seeded draws per item, survey generators, THERMOSTAT mission runs, manual cards, notes and records.
- `tests/answer-keys/ch5.json` holds the sympy formulas for the seeded numeric items; every draw is checked against sympy, band and units.
- Structure checks: mc items have 5 options and one right answer; other formats have valid structure and a hint.
- Survey checks: V.1 luminosity, V.2 river loads and CO₂, V.3 residence time, V.4 triggers and recovery time.
- THERMOSTAT checks: normal missions start failing and their Demo solution keeps the oceans liquid; Break One Rule freezes the planet; STORM MODE at the poles leaves the band.
- Counts: 23 manual cards, 6 field notes, 3 CORE SAMPLES records, zero VECTOR badges, all referenced art exists.
