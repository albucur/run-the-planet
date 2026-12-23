# Run the Planet · Chapter II ROX ASKS Checkride Plan: "The Engine Room"

**Owner:** Alex Bucur · **Status:** AS-BUILT record of the Chapter II checkride bank in `v1.3` (uncommitted, unpublished), for Alex's morning review. Same format as `ch1-checkride-plan.md`.
**Date:** Wednesday, Dec 23, 2026 (ET) · **Companion:** `ch2-script.md`.

> Units are mandatory; formulas are picked from a tools tray in `tools` items. `heavy` / `heavyNote` are data only and never rendered for the player or in Demo mode.

## 1. Tier Structure

| Tier | Name | Pool | Draws | Pass |
|---|---|---|---|---|
| 1 | Local Weather | 8 | 5 | 4 |
| 2 | Ice Age | 8 | 4 | 3 |
| 3 | Supercontinent | 8 | 3 | 2 |
| 4 (CLOAKED) | Snowball Earth | 6 | 3 | 2 |

## 2. Item Plan (30 items)

### Tier 1

| ID | Fmt | From | Title | N/C | Heavy |
|---|---|---|---|---|---|
| T1-01 | mc | II.1 | Which wave stops? | C | 0 |
| T1-02 | tools | II.1 | Shadow ruler | N | 1 |
| T1-03 | tools | II.1 | Chord time | N | 1 |
| T1-04 | commit | II.1 | Lehmann's faint arrivals | C | 0 |
| T1-05 | bug | II.1 | Dusty's drill plan | C | 0 |
| T1-06 | mc | II.1 | Shadow zone | C | 0 |
| T1-07 | commit | II.1 | Inner core size | N | 0 |
| T1-08 | tools | II.1 | Distance from time | N | 0 |

### Tier 2

| ID | Fmt | From | Title | N/C | Heavy |
|---|---|---|---|---|---|
| T2-01 | commit | II.2 | Gilbert's terrella | C | 0 |
| T2-02 | bug | II.2 | A hot permanent magnet? | C | 0 |
| T2-03 | tools | II.2 | Magnetic Reynolds number | N | 1 |
| T2-04 | mc | II.2 | Three ingredients | C | 0 |
| T2-05 | tools | II.2 | Dipole fade | N | 1 |
| T2-06 | commit | II.2 | What does spin do? | C | 0 |
| T2-07 | tools | II.2 | How fast must iron flow? | N | 1 |
| T2-08 | mc | II.2 | Aurora status light | C | 0 |

### Tier 3

| ID | Fmt | From | Title | N/C | Heavy |
|---|---|---|---|---|---|
| T3-01 | commit | II.3 | Locked in lava | C | 0 |
| T3-02 | tools | II.3 | Counting flips | N | 0 |
| T3-03 | bug | II.3 | Reversal panic | C | 0 |
| T3-04 | tools | II.3 | How often does it flip? | N | 1 |
| T3-05 | mc | II.3 | Last reversal | C | 0 |
| T3-06 | commit | II.3 | Brunhes and Matuyama | C | 0 |
| T3-07 | plan | II.3 | Plan the lava survey | C | 0 |
| T3-08 | tools | II.1 | Bent ray | N | 1 |

### Tier 4

| ID | Fmt | From | Title | N/C | Heavy |
|---|---|---|---|---|---|
| T4-01 | tools | II.4 | Cooling speed | N | 0 |
| T4-02 | argue | II.4 | Mars's missing air | C | 0 |
| T4-03 | commit | II.4 | Mars pressure | N | 0 |
| T4-04 | tools | II.1 | Critical angle | N | 1 |
| T4-05 | mc | II.4 | Why Mars cooled | C | 0 |
| T4-06 | tools | II.2 | Double the flow | N | 1 |

## 3. Format Mix

argue 1, bug 3, commit 7, mc 6, plan 1, tools 12 (total 30).

## 4. Heavy-Math Quick Index (for Alex only; never shown to the player)

- T1-02 · Shadow ruler
- T1-03 · Chord time
- T2-03 · Magnetic Reynolds number
- T2-05 · Dipole fade
- T2-07 · How fast must iron flow?
- T3-04 · How often does it flip?
- T3-08 · Bent ray
- T4-04 · Critical angle
- T4-06 · Double the flow

## 5. `tests/verify_answers.py` Coverage (Chapter II)

| Item | Answer re-derived by sympy |
|---|---|
| T1-02 | r_c = R cos(Δ/2) |
| T1-03 | t = 2 R sin(Δ/2) / v |
| T1-07 | inner core radius 1,220 km (fixed) |
| T1-08 | d = v t |
| T2-03 | Rₘ = μ₀ σ U L |
| T2-05 | factor = k³ |
| T2-07 | U = Rₘ / (μ₀ σ L) |
| T3-02 | intervals = f + 1 |
| T3-04 | N = rate × span |
| T3-08 | sin i₂ = sin i₁ · v₂ / v₁ |
| T4-01 | factor = R_Earth / R_p |
| T4-04 | i_c = arcsin(v₁ / v₂) |
| T4-06 | new Rₘ = Rₘ · k |

Also checked: DYNAMO model (drive, threshold, frozen core, reversal dip), survey generators II.1 to II.4 over 200+ seeds, toy bonus targets, 23 manual cards, 6 field notes, 3 archive records.
