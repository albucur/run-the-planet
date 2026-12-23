# Run the Planet · Chapter VI ROX ASKS Checkride Plan: "The Oxygen Revolution"

**Owner:** Alex Bucur · **Status:** AS-BUILT record of the Chapter VI checkride bank in `v1.8` (uncommitted, unpublished; Chapter VII and publishing still pending), for Alex's review. Same format as `ch5-checkride-plan.md`.  
**Date:** Wednesday, Dec 23, 2026 (ET) · **Companion:** `ch6-script.md`.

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
| T1-01 | 1 | mc | VI.1 | C |  | Stripes in the rock |
| T1-02 | 1 | tools | VI.1 | N |  | Average band thickness |
| T1-03 | 1 | commit | VI.1 | C |  | Cloud's link |
| T1-04 | 1 | bug | VI.1 | C |  | Dusty on rust |
| T1-05 | 1 | mc | VI.2 | C |  | Oxygen makers |
| T1-06 | 1 | tools | VI.2 | N |  | Net oxygen |
| T1-07 | 1 | commit | VI.2 | C |  | Rounded grains |
| T1-08 | 1 | mc | VI.2 | C |  | Why the delay |
| T2-01 | 2 | commit | VI.2 | C |  | Buried carbon |
| T2-02 | 2 | bug | VI.2 | C |  | Dusty on sinks |
| T2-03 | 2 | tools | VI.2 | N |  | Filling today's air |
| T2-04 | 2 | mc | VI.3 | C |  | Oxygen meets methane |
| T2-05 | 2 | tools | VI.3 | N | heavy | Methane left |
| T2-06 | 2 | commit | VI.3 | C |  | The Huronian freeze |
| T2-07 | 2 | tools | VI.3 | N |  | Cooling from methane loss |
| T2-08 | 2 | mc | VI.3 | C |  | Red beds |
| T3-01 | 3 | commit | VI.4 | C |  | Margulis, 1967 |
| T3-02 | 3 | tools | VI.1 | N |  | Count the bands |
| T3-03 | 3 | bug | VI.4 | C |  | Dusty on ozone |
| T3-04 | 3 | tools | VI.2 | N | heavy | Rate from time |
| T3-05 | 3 | mc | VI.3 | C |  | Warming back |
| T3-06 | 3 | commit | VI.4 | C |  | Breathing poison |
| T3-07 | 3 | plan | VI.2 | C |  | Plan the oxygen rise |
| T3-08 | 3 | tools | VI.3 | N | heavy | Cooling at a site |
| T4-01 | 4 | tools | VI.2 | N | heavy | Ledger balance |
| T4-02 | 4 | argue | VI.3 | C |  | Make the oxygen case |
| T4-03 | 4 | commit | VI.1 | C |  | Break One Rule |
| T4-04 | 4 | tools | VI.3 | N | heavy | Methane at higher oxygen |
| T4-05 | 4 | mc | VI.4 | C |  | Snowball Escape reminder |
| T4-06 | 4 | tools | VI.2 | N |  | Time to fill the air |

## 3. Format Mix

- tools: 11
- mc: 7
- commit: 7
- bug: 3
- plan: 1
- argue: 1
- Numeric (N) items: 11; conceptual (C) items: 19.

## 4. Heavy-Math Quick Index (for Alex only; never shown to the player)

- **T2-05 · Methane left:** Power law: methane left f = 1 / (1 + (O / 10^-5)^1.5).
- **T3-04 · Rate from time:** Unit conversion with powers of ten: net rate = 3.7e19 mol / time.
- **T3-08 · Cooling at a site:** Power law: methane left f = 1 / (1 + (O / 10^-5)^1.5); cooling = 20 (1 - f).
- **T4-01 · Ledger balance:** Redox bookkeeping: net oxygen = made - used back - sinks.
- **T4-04 · Methane at higher oxygen:** Power law: methane left f = 1 / (1 + (O / 10^-5)^1.5).

## 5. `tests/verify_answers.py` Coverage (Chapter VI)

- `tests/dump_ch6.cjs` loads the shipped Chapter VI JS in node and dumps constants, seeded draws per item, survey generators, OXYGEN LEDGER mission runs, manual cards, notes and records.
- `tests/answer-keys/ch6.json` holds the sympy formulas for the seeded numeric items; every draw is checked against sympy, band and units.
- Structure checks: mc items have 5 options and one right answer; other formats have valid structure and a hint.
- Survey checks: VI.1 average band = total thickness ÷ bands; VI.2 net = made − used back − sinks; VI.3 methane left f = 1/[1 + (O/10⁻⁵)^1.5] and cooling = 20(1 − f); VI.4 six layers jumbled, depths contiguous, Great Oxidation pinned where the sulfur signal switches off.
- Counts: 23 manual cards, 6 field notes, 3 CORE SAMPLES records, zero VECTOR badges, all referenced art exists, bespoke `open.jpg` and `close.jpg` exist.
