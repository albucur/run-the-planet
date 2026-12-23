# Run the Planet · Chapter III ROX ASKS Checkride Plan: "Moving Plates"

**Owner:** Alex Bucur · **Status:** AS-BUILT record of the Chapter III checkride bank in `v1.4` (uncommitted, unpublished), for Alex's morning review. Same format as `ch1-checkride-plan.md` and `ch2-checkride-plan.md`.
**Date:** Wednesday, Dec 23, 2026 (ET) · **Companion:** `ch3-script.md`.

> Units are mandatory; formulas are picked from a tools tray in `tools` items. `heavy` / `heavyNote` are data only and never rendered for the player or in Demo mode.

## 1. Tier Structure

| Tier | Name | Scale | Pool | Draws | Pass |
|---|---|---|---|---|---|
| 1 | Local Weather | about 10 days | 8 | 5 | 4 |
| 2 | Ice Age | 100,000 years | 8 | 4 | 3 |
| 3 | Supercontinent | 300 million years | 8 | 3 | 2 |
| 4 (CLOAKED) | Snowball Earth | 700 million years ago | 6 | 3 | 2 |

## 2. Item Plan (30 items)

### Tier 1

| ID | Fmt | From | Title | N/C | Heavy |
|---|---|---|---|---|---|
| T1-01 | mc | III.1 | The puzzle fit | C | 0 |
| T1-02 | tools | III.2 | Echo depth | N | 0 |
| T1-03 | commit | III.1 | Mesosaurus | C | 0 |
| T1-04 | bug | III.1 | Dusty's drift theory | C | 0 |
| T1-05 | mc | III.1 | Missing mechanism | C | 0 |
| T1-06 | tools | III.3 | Stripe speedometer | N | 1 |
| T1-07 | commit | III.2 | Rift valley | C | 0 |
| T1-08 | tools | III.2 | Echo time | N | 0 |

### Tier 2

| ID | Fmt | From | Title | N/C | Heavy |
|---|---|---|---|---|---|
| T2-01 | commit | III.3 | Mirror stripes | C | 0 |
| T2-02 | bug | III.3 | Dusty reads a stripe | C | 0 |
| T2-03 | tools | III.3 | Full rate | N | 1 |
| T2-04 | mc | III.2 | Tharp's rift | C | 0 |
| T2-05 | tools | III.3 | Distance from rate | N | 0 |
| T2-06 | commit | III.3 | Atlantic rate | N | 0 |
| T2-07 | tools | III.4 | Mountain roots | N | 1 |
| T2-08 | mc | III.3 | Hess's idea | C | 0 |

### Tier 3

| ID | Fmt | From | Title | N/C | Heavy |
|---|---|---|---|---|---|
| T3-01 | commit | III.4 | Deep quakes | C | 0 |
| T3-02 | tools | III.4 | Slab dip | N | 0 |
| T3-03 | bug | III.4 | Dusty and the growing Earth | C | 0 |
| T3-04 | tools | III.4 | Crust thickness | N | 1 |
| T3-05 | mc | III.4 | Strongest driver | C | 0 |
| T3-06 | commit | III.4 | Volcano arcs | C | 0 |
| T3-07 | plan | III.3 | Plan the stripe survey | C | 0 |
| T3-08 | tools | III.3 | Age of the floor | N | 1 |

### Tier 4

| ID | Fmt | From | Title | N/C | Heavy |
|---|---|---|---|---|---|
| T4-01 | tools | III.4 | Floating crust | N | 1 |
| T4-02 | argue | III.3 | Make Wegener's case | C | 0 |
| T4-03 | commit | III.4 | Deepest trench | N | 0 |
| T4-04 | tools | III.3 | Pacific stripes | N | 1 |
| T4-05 | mc | III.4 | Kelvin closed | C | 0 |
| T4-06 | tools | III.2 | Deep echo | N | 0 |

## 3. Format Mix

argue 1, bug 3, commit 7, mc 6, plan 1, tools 12 (total 30).

## 4. Heavy-Math Quick Index (for Alex only; never shown to the player)

- T1-06 · Stripe speedometer · Spreading rate from stripe width and reversal age: half-rate = width / duration.
- T2-03 · Full rate · Full spreading rate = 2 x distance from ridge / age.
- T2-07 · Mountain roots · Isostasy: floating crust as a density balance, Airy root b = h rho_c / (rho_m - rho_c).
- T3-04 · Crust thickness · Isostasy: crust thickness from elevation, total crust = h + b.
- T3-08 · Age of the floor · Spreading rate from stripe width and reversal age: age = distance / half-rate.
- T4-01 · Floating crust · Isostasy density balance for continental crust floating in mantle.
- T4-04 · Pacific stripes · Spreading rate from stripe width and reversal age.

## 5. `tests/verify_answers.py` Coverage (Chapter III)

| Item | Answer re-derived by sympy |
|---|---|
| T1-02 | `sound_water_m_s*t/2` |
| T1-06 | `d/t/cm_per_yr_to_km_per_Myr` |
| T1-08 | `2*d/sound_water_m_s` |
| T2-03 | `2*d/t/cm_per_yr_to_km_per_Myr` |
| T2-05 | `v*t*cm_per_yr_to_km_per_Myr` |
| T2-07 | `h*rho_cont/(rho_mantle-rho_cont)` |
| T3-02 | `atan(depth/dist)*180/pi` |
| T3-04 | `h + h*rho_cont/(rho_mantle-rho_cont)` |
| T3-08 | `d/(v*cm_per_yr_to_km_per_Myr)` |
| T4-01 | `h*rho_cont/(rho_mantle-rho_cont)` |
| T4-04 | `d/t/cm_per_yr_to_km_per_Myr` |
| T4-06 | `sound_water_m_s*t/2/1000` |
| T2-06 | fixed 2.5 cm/yr (= `spread_atlantic_cm_yr`) |
| T4-03 | fixed 10.9 km (= `trench_max_km`) |

Also checked: sympy re-derivations of echo sounding (d = v t / 2), spreading rates and ages, Airy isostasy (root and total crust, root/height = 4.5), slab dip, and the 1 cm/yr = 10 km/Myr conversion; survey generators III.1 to III.4 over 200+ seeds; PLATE DRIVER solver speeds, target fit, locked-plate CO₂ (1.9 × today) and STORM MODE opening (2,400 km); 23 manual cards, 6 field notes, 3 archive records (10 total); unused art not referenced.
