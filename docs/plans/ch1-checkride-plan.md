# Run the Planet · Chapter I ROX ASKS Checkride Plan: "How Old, How Hot?"

**Owner:** Alex Bucur · **Learner:** Avram (14) · **Status:** PLAN for Alex's approval (Brief Section 4.2). Item prose is written only after Alex approves this plan.
**Date:** Sunday, Dec 13, 2026 (ET) · **Companion:** `ch1-script.md` (all formulas and cards referenced here are defined there).

> **Ground rules (from M0 and the ledger).** Rox in her Examiner look. Units mandatory: a right number with a missing or wrong unit is wrong, with Rox's dry "Units, Avram." Formulas are never handed over in Tiers 1 to 3; Avram picks them (tools tray with decoys) or builds them. Pools are about 1.5 to 2 times the draw; numbers come from a seeded generator, so every retry is a fresh draw. Fuel bar: a hint costs fuel and halves credit. Heavy math is flagged in data only (`heavy: 1` plus `heavyNote`), never on screen. `BONUS:` is not used on any checkride item (nothing BONUS gates progress).

## 1. Tier Structure

| Tier | Name | Timescale on dial | Pool | Draws | Pass | Character of items | Outcome |
|---|---|---|---|---|---|---|---|
| 1 | Local Weather | about 10 days | 8 | 5 | 4 | Single principle, applied with units; formula never handed over | Unlocks Tier 2 |
| 2 | Ice Age | 100,000 years | 8 | 4 | 3 | Combine two principles, or iterate half-lives and heat budgets | Unlocks Tier 3 |
| 3 | Supercontinent | 300 million years | 8 | 3 | 2 | Creativity, constructed reference cases, hidden assumptions (open vs. closed system, initial daughter lead, lab blank) | Pass stamps `HABITABILITY CERTIFIED` on Clock & interior heat |
| 4 | Snowball Earth (CLOAKED) | 700 million years ago | 6 | 3 | 2 | Limits of the laws; `argue` debates where Rox pushes back once; deep synthesis | Unlocked only by a perfect Tier 3 (3 of 3) |
| **Total** | | | **30** | | | | |

## 2. Item Plan (30 items)

Columns: ID · format · lesson source · what is tested · N (numeric) or C (conceptual) · seeded ranges · answer unit · heavy flag.

### Tier 1 · Local Weather (8 items; draws 5, pass 4)

| ID | Fmt | From | What Avram must do | N/C | Seeded ranges | Unit | Heavy |
|---|---|---|---|---|---|---|---|
| T1-01 | tools | I.3 | Mass of a parent isotope left after a whole number of half-lives. Tray: half-life rule plus decoys (linear subtraction, Kelvin's formula). | N | m₀ 10 to 200 mg; n 1 to 5 (integer) | mg | 0 (borderline) |
| T1-02 | commit | I.1 | Kelvin's cooled skin is 30 km at age t. Commit its depth at k·t, then the toy runs. | N | δ₀ 20 to 80 km; k ∈ {4, 9, 16, 25} | km | 0 (borderline) |
| T1-03 | bug | I.1 | Dusty's dial log: he converts 4.55 billion years to seconds and is out by 10³. Find the line and fix it. | N | age 4.4 to 4.6 Gyr; prefixes rotate (Myr/Gyr) | s | 1 |
| T1-04 | plan | I.3 | Order the steps to date one zircon (pick grain, clean, dissolve, measure U and Pb, compute), leave out two decoys (weigh the whole rock; measure lead in tap water); then the numeric part: equal daughter and parent means how old? | N | t½ chosen from ²³⁸U, ²³⁵U, ⁴⁰K; D/P ∈ {1, 3, 7} | yr | 0 (borderline) |
| T1-05 | tools | I.2 | Earth's total heat flow from an average heat flux and the surface area. Tray: Q = q·A, plus decoys (P = m·h; Kelvin). | N | q 0.06 to 0.10 W/m²; A = 5.10 × 10¹⁴ m² | TW | 1 |
| T1-06 | mc | I.1 | Why was Kelvin's age far too short? Five options: answer plus four traps (see Section 4). | C | Option order shuffled per seed | none | 0 |
| T1-07 | commit | I.3 | Commit which of two crystals makes a trustworthy clock (one that shuts lead out when it grows vs. one that grabs lead), and the one-line reason. Then the toy runs both. | C | Mineral pair rotates from 3 pairs | none | 0 |
| T1-08 | tools | I.2 | Heat flow from a granite layer: q = H·d. Tray with decoys. | N | H 1.0 to 4.0 µW/m³; d 5 to 20 km | mW/m² | 0 (borderline) |

### Tier 2 · Ice Age (8 items; draws 4, pass 3)

| ID | Fmt | From | What Avram must do | N/C | Seeded ranges | Unit | Heavy |
|---|---|---|---|---|---|---|---|
| T2-01 | tools | I.3 | Fraction of parent left after a time that is not a whole number of half-lives. | N | t/t½ 0.3 to 4.7 (non-integer) | % | 1 |
| T2-02 | plan | I.3 | Order a uranium-lead dating run (with decoys), then compute the age from a measured D/P and a half-life Avram must convert to λ. | N | D/P 0.05 to 1.5; isotope ²³⁸U or ²³⁵U | Myr or Gyr | 1 |
| T2-03 | commit | I.1 | Commit how Kelvin's age changes when the gradient halves (×4), then compute the age from ΔT, κ and G. | N | ΔT 1,000 to 4,000 K; κ 0.8 to 1.5 × 10⁻⁶ m²/s; G 20 to 40 K/km | Myr | 1 |
| T2-04 | bug | I.3 | Dusty subtracts half the original amount every half-life (linear). Find the bad step and give the correct amount after n half-lives. | N | m₀ 64 to 512 g; n 3 to 4 | g | 0 (borderline) |
| T2-05 | tools | I.2 | Radioactive heat of the bulk Earth from U, Th, K abundances and heat per kilogram; then the share of 47 TW. | N | U 17 to 23 ppb; Th 70 to 90 ppb; K 200 to 280 ppm; M = 4.0 × 10²⁴ kg | TW and % | 1 |
| T2-06 | tools | I.2 | How many times more heat did ²³⁵U and ²³⁸U make τ years ago? Iterate two half-lives and combine. | N | τ 1.0 to 4.5 Gyr | ratio (none) | 1 |
| T2-07 | commit | I.3 | The two uranium clocks in one grain disagree. Commit what happened (lead loss) and which way the apparent age moves. | C | Discordance 5 to 40% | none | 0 |
| T2-08 | bug | I.2 | Dusty's reasoning chain: "Radioactivity proves Kelvin's heat equation was wrong." Find the false step (the equation was right; two assumptions were wrong). | C | Chain order shuffled | none | 0 |

### Tier 3 · Supercontinent (8 items; draws 3, pass 2; certifies `HABITABILITY CERTIFIED`)

| ID | Fmt | From | What Avram must do | N/C | Seeded ranges | Unit | Heavy |
|---|---|---|---|---|---|---|---|
| T3-01 | tools | I.3, I.4 | Hidden assumption: initial daughter lead. Correct ²⁰⁶Pb using ²⁰⁴Pb and a starting ratio, then date the grain. | N | Generated backward from a true age 0.2 to 4.5 Gyr; ²³⁸U/²⁰⁴Pb 8 to 40; starting ratio 9.307 to 18; measured ²⁰⁶Pb/²⁰⁴Pb derived | Gyr | 1 |
| T3-02 | commit | I.3 | Open system: a grain lost a fraction f of its radiogenic lead. Commit "too young" or "too old", then compute apparent and true ages. | N | f 0.1 to 0.5; true age 1 to 4 Gyr | Gyr | 1 |
| T3-03 | plan | I.4 | Plan Patterson's clean measurement (order clean-up steps, leave out decoys), then correct a measurement for a stated blank and give the shift in age. | N | sample Pb 50 to 500 ng; blank 1 to 40 ng; ratios set per seed | Myr | 1 |
| T3-04 | tools | I.4 | Turn a lead-lead isochron slope into an age with the slope-age tool (no neat formula; iterate). | N | slope 0.40 to 0.63 | Gyr | 1 |
| T3-05 | bug | I.3 | Constructed reference case: Dusty dates ²³⁵U data with the ²³⁸U half-life. Find the step and give the corrected age and the size of the error. | N | D/P 0.2 to 50 | Gyr | 1 |
| T3-06 | tools | I.1, I.2 | Re-run Kelvin with a flowing interior: how long would Earth's stored heat last at today's net loss (Q − H_rad)? Compare with 4.54 Gyr. | N | M c ΔT with ΔT 1,500 to 3,000 K; c 900 to 1,200 J/(kg·K); Q 44 to 47 TW; H_rad 15 to 25 TW | Gyr | 1 |
| T3-07 | mc | I.3, I.4 | Which hidden assumption, if false, makes a uranium-lead age too old? Five options: answer (lead was already in the grain at the start) plus four traps. | C | Option order shuffled | none | 0 |
| T3-08 | commit | I.1, I.2 | Constructed planet: convecting interior but zero radioactivity. Commit whether its surface gradient today would look like Earth's, and what that does to Kelvin's argument. | C | Planet size 0.5 to 1.5 Earth radii (qualitative) | none | 0 |

### Tier 4 · Snowball Earth, CLOAKED (6 items; draws 3, pass 2; unlocked on a perfect Tier 3)

| ID | Fmt | From | What Avram must do | N/C | Seeded ranges | Unit | Heavy |
|---|---|---|---|---|---|---|---|
| T4-01 | argue | I.1, I.2 | "Kelvin's physics was right." Avram defends or concedes; Rox pushes back once ("Then why was the answer wrong by a factor of 100?"). Graded on the causal chain: equation correct, inputs wrong. | C | Rox's pushback rotates from 2 scripts | none | 0 |
| T4-02 | argue | I.4 | "4.55 billion years is the age of meteorites, not Earth." Defend Patterson's same-line argument; Rox pushes back once (Earth took tens of millions of years to assemble, and the Moon-forming hit). Concede the limit honestly. | C | Pushback rotates | none | 0 |
| T4-03 | tools | I.2 | Early Earth's total radioactive heat τ years ago from all four heat-makers (²³⁸U, ²³⁵U, ²³²Th, ⁴⁰K), and the ratio to today. | N | τ 3.0 to 4.5 Gyr; present shares per seed within ±10% | TW and ratio | 1 |
| T4-04 | argue | I.4 | From an ice-core lead record, argue that the modern rise came from gasoline lead. Rox pushes back once ("Correlation?"); Avram answers with mechanism and evidence (timing, isotope fingerprint, the drop after phase-out). Facts and agency. | C | Record shape varies within realistic bounds | none | 0 |
| T4-05 | commit | I.3 | Limits of a clock: a 1% error in the ²³⁸U decay constant. Commit whether a 4.4 Gyr zircon age moves by about 1%, 10% or 0.1%, then compute the shift. | N | age 3.8 to 4.4 Gyr; Δλ/λ 0.2 to 1.5% | Myr | 1 |
| T4-06 | bug | I.3 | Dusty wants to date Earth with a short-lived clock (half-life 5,730 years). Find the flaw: after 4.5 billion years nothing measurable is left; a clock works over roughly 0.1 to 10 half-lives. | C | Short half-life from 3 options | none | 0 |

## 3. Format Mix

| Format | Name | T1 | T2 | T3 | T4 | Total | Rule check |
|---|---|---|---|---|---|---|---|
| tools | PICK YOUR TOOLS | 3 | 3 | 3 | 1 | 10 | present |
| commit | COMMIT THEN SEE | 2 | 2 | 2 | 1 | 7 | present |
| bug | FIND THE BUG | 1 | 2 | 1 | 1 | 5 | present |
| plan | PLAN THE SURVEY | 1 | 1 | 1 | 0 | 3 | at least 2: yes |
| mc | MULTIPLE CHOICE (rare) | 1 | 0 | 1 | 0 | 2 | rare (about 7%): yes |
| argue | ROX ARGUES BACK | 0 | 0 | 0 | 3 | 3 | Tier 4 only: yes |
| **Total** | | **8** | **8** | **8** | **6** | **30** | every format represented |

## 4. Multiple-Choice Trap Structure (exactly five options: answer plus four traps)

| Trap | T1-06 (Why Kelvin's age was too short) | T3-07 (What makes a U-Pb age too old) |
|---|---|---|
| Answer | He assumed a solid planet that only conducts heat and has no heat source inside. | Lead was already in the grain when it formed (initial daughter). |
| Close but no cigar | He used the wrong melting temperature for rock. (It matters, but only by a factor of a few, not 100.) | The grain lost lead later. (A real problem, but it makes ages too young.) |
| True but irrelevant | Earth's interior is hotter than its surface. | Uranium-235 decays faster than uranium-238. |
| Special case passed off as general | Radioactive heat alone accounts for all of the missing time. | Every mineral rejects lead when it crystallises. |
| Goofy (Rox dismisses dryly) | He forgot to count leap years. Rox: "Bold theory. Wrong." | The rock was nervous in the lab. Rox: "Rocks don't do nerves." |

## 5. Calibration Matrix

| Tier | Items | Numeric | Conceptual | Numeric % | Conceptual % | Target | Status |
|---|---|---|---|---|---|---|---|
| 1 · Local Weather | 8 | 6 | 2 | 75% | 25% | about 75 to 82% numeric | on target |
| 2 · Ice Age | 8 | 6 | 2 | 75% | 25% | about 75 to 82% numeric | on target |
| 3 · Supercontinent | 8 | 6 | 2 | 75% | 25% | about 75 to 82% numeric | on target |
| Tiers 1 to 3 combined | 24 | 18 | 6 | 75% | 25% | about 75 to 82% numeric | on target |
| 4 · Snowball Earth | 6 | 2 | 4 | 33% | 67% | about 67% conceptual | on target |
| **Chapter total** | **30** | **20** | **10** | **67%** | **33%** | | |

With 8-item pools the only options near the band are 6 of 8 (75%) and 7 of 8 (87.5%); 6 of 8 is used so no tier overshoots. Draw guard: each Tier 1 to 3 draw includes at least one conceptual item and at least one numeric item; each Tier 4 draw includes at least one `argue` item.

## 6. Heavy-Math Quick Index (for Alex only; never shown to Avram)

**Flagged `heavy: 1`: 15 items (all 20 numeric items checked).**

| ID | heavyNote (one line, as it will appear in data) |
|---|---|
| T1-03 | Powers-of-ten notation: 4.55 × 10⁹ yr × 3.156 × 10⁷ s/yr, with a factor-of-10³ prefix check. |
| T1-05 | Powers-of-ten notation: q × 5.10 × 10¹⁴ m², answer converted to terawatts (10¹²). |
| T2-01 | Non-integer exponent: N/N₀ = (1/2)^(t/t½), or e^(−λt). |
| T2-02 | Logarithm: t = (1/λ) ln(1 + D/P) with λ = ln 2 / t½. |
| T2-03 | Multi-step algebra with squares and powers of ten: t = ΔT² / (π κ G²), then seconds to Myr. |
| T2-05 | Powers-of-ten notation across three products (mass fraction × mass × W/kg), then a percentage. |
| T2-06 | Exponentials with two half-lives: 2^(τ/t½) for each isotope, weighted and summed. |
| T3-01 | Multi-step algebra plus logarithm: subtract initial lead, form D/P, then t = (1/λ) ln(1 + D/P). |
| T3-02 | Logarithms twice: apparent age from (1 − f)·D/P vs. true age from D/P. |
| T3-03 | Multi-step algebra: blank subtraction in mass, ratio recomputation, then an age difference. |
| T3-04 | Transcendental equation: slope = (1/137.88)(e^(λ₂₃₅t) − 1)/(e^(λ₂₃₈t) − 1), solved iteratively with the tool. |
| T3-05 | Logarithms with two decay constants; ratio of the wrong to the right age. |
| T3-06 | Powers-of-ten notation: M c ΔT / (Q − H_rad), seconds to billions of years. |
| T4-03 | Four exponentials (2^(τ/t½) per isotope) weighted by present heat shares and summed. |
| T4-05 | Sensitivity of t = (1/λ) ln(1 + D/P) to λ, with D/P held fixed: Δt/t = −Δλ/λ. |

**Borderline but unflagged (6), with reason:**

| ID | Why it stays unflagged |
|---|---|
| T1-01 | Whole numbers of halvings only: (1/2)ⁿ with n from 1 to 5. |
| T1-02 | Square roots of perfect squares only (k ∈ {4, 9, 16, 25}). |
| T1-04 | D/P ∈ {1, 3, 7}: one, two or three half-lives by counting doublings. |
| T1-08 | One multiplication with a prefix rule (µW/m³ × km = mW/m²). |
| T2-04 | Repeated halving of a power-of-two mass; no logarithm needed. |
| T4-06 | Order-of-magnitude reasoning; graded conceptually, no computed answer. |

**Totals:** 15 of 30 items heavy (50% of the pool; 75% of numeric items). By tier: T1 2, T2 5, T3 6, T4 2.

## 7. `tests/verify_answers.py` (sympy) Coverage Plan

`python3 tests/verify_answers.py` must exit 0 before any Chapter I milestone is saved or shipped. It re-derives every numeric answer symbolically, then runs 200 seeds per numeric item.

### 7.1 Formulas re-derived symbolically

| Key | Formula | Used by |
|---|---|---|
| F1 half-life | N = N₀ (1/2)^(t/t½) ≡ N₀ e^(−λt), λ = ln 2 / t½ | T1-01, T2-01, T2-04 |
| F2 ratio clock | t = (1/λ) ln(1 + D/P) ≡ t½ log₂(1 + D/P) | T1-04, T2-02, T3-01, T3-02, T3-05, T4-05 |
| F3 initial-lead correction | D = (²⁰⁶Pb/²⁰⁴Pb)ₘ − (²⁰⁶Pb/²⁰⁴Pb)₀; D/P = D / (²³⁸U/²⁰⁴Pb) | T3-01 |
| F4 lead loss | (D/P)ₐₚₚ = (1 − f)(D/P) | T3-02 |
| F5 blank correction | m_true = m_meas − m_blank, ratios recomputed by isotope mass balance | T3-03 |
| F6 isochron slope | S = (1/137.88)(e^(λ₂₃₅t) − 1)/(e^(λ₂₃₈t) − 1); inverse by `sympy.nsolve` | T3-04, toy I.4 |
| F7 skin depth | δ ∝ √t | T1-02 |
| F8 Kelvin age | t = ΔT² / (π κ G²) | T2-03, toy I.1 |
| F9 heat flow | Q = q · 4πR² (or q·A) | T1-05 |
| F10 crustal heat | q = H d | T1-08, toy I.2 M4, Survey I.2 |
| F11 radiogenic power | P = Σ mᵢ hᵢ, mᵢ = (mass fraction)ᵢ × M_BSE | T2-05 |
| F12 past heat | H(τ) = Σ Hᵢ,now 2^(τ/t½,ᵢ) | T2-06, T4-03 |
| F13 stored-heat lifetime | t = M c ΔT / (Q − H_rad) | T3-06 |
| F14 decay-constant sensitivity | Δt/t = −Δλ/λ (exact form re-evaluated, not just the linear rule) | T4-05 |
| F15 accretion energy | E = 3GM²/(5R); ΔT = E/(M c) | Manual check, toy I.2 |
| F16 two-clock (concordia) | r₂₀₆ = e^(λ₂₃₈t) − 1, r₂₀₇ = e^(λ₂₃₅t) − 1 | Toy I.3, Survey I.3 |

### 7.2 `tests/constants.json` (Chapter I block)

| Key | Value | Unit | Note |
|---|---|---|---|
| year_s | 3.15576e7 | s | Julian year |
| G | 6.674e-11 | N·m²/kg² | |
| M_earth | 5.972e24 | kg | |
| R_earth | 6.371e6 | m | |
| A_earth | 5.10e14 | m² | |
| M_BSE | 4.0e24 | kg | bulk silicate Earth |
| Q_earth | 47e12 | W | total surface heat flow (range 44e12 to 47e12) |
| q_mean / q_cont / q_ocean | 0.092 / 0.065 / 0.101 | W/m² | |
| H_rad_earth | 20e12 | W | radiogenic (range 15e12 to 25e12) |
| kappa_rock | 1.0e-6 | m²/s | range 0.8e-6 to 1.5e-6 |
| kappa_kelvin | 1.18e-6 | m²/s | Kelvin 1862 |
| k_rock / rho_rock / c_rock | 3.0 / 3300 / 1000 | W/(m·K) / kg/m³ / J/(kg·K) | |
| kelvin_T0_F / kelvin_G_F_per_ft | 7000 / 1/50 | °F / °F per ft | gives about 96 Myr |
| thalf_U238 / lambda_U238 | 4.468e9 / 1.55125e-10 | yr / 1/yr | |
| thalf_U235 / lambda_U235 | 7.038e8 / 9.8485e-10 | yr / 1/yr | |
| thalf_Th232 | 1.405e10 | yr | |
| thalf_K40 | 1.248e9 | yr | |
| U238_U235 | 137.88 | none | present-day |
| h_U / h_Th / h_K | 9.8e-5 / 2.6e-5 / 3.5e-9 | W/kg | natural element mixes |
| BSE_U / BSE_Th / BSE_K | 20e-9 / 80e-9 / 240e-6 | mass fraction | |
| H_granite | 2.5e-6 | W/m³ | range 1e-6 to 5e-6 |
| CDT_206_204 / CDT_207_204 | 9.307 / 10.294 | none | Canyon Diablo troilite |
| age_earth / age_earth_err | 4.54e9 / 0.05e9 | yr | |
| age_patterson / err | 4.55e9 / 0.07e9 | yr | 1956 |
| age_CAI | 4.567e9 | yr | oldest Solar System solids |
| age_jack_hills | 4.404e9 | yr | oldest zircon grain |
| age_acasta | 4.03e9 | yr | oldest rock |
| thalf_C14 | 5730 | yr | T4-06 only |

Reference outputs asserted to 3 significant figures: Kelvin 1862 age 96.4 Myr; conductive gradient at 4.54 Gyr 5.31 K/km; required ΔT factor 6.86; cooled skin at 100 Myr 61 km; E_bind 2.24 × 10³² J (ΔT 3.75 × 10⁴ K); bulk radiogenic power 19.5 TW; ²³⁵U heat 4.5 Gyr ago ×84.1; ²³⁸U ×2.01; isochron slope 0.6176 at 4.55 Gyr and 0.6134 at 4.54 Gyr; stored-heat lifetime at 47 TW about 12 Gyr; granite layer for 65 mW/m² at 2.5 µW/m³: 26 km.

### 7.3 Unit conversions tested

°F → °C (and K); ft → m; °F/ft → K/km; yr ↔ s; Myr ↔ Gyr ↔ yr; ppm and ppb → mass fraction; µW/m³ × km → mW/m²; W → TW; ng blank vs. ng sample; percent ↔ fraction. Each item's declared answer unit is checked against the dimension sympy derives (`sympy.physics.units`); a mismatch fails the gate.

### 7.4 200-seed generator ranges and sanity rules

Every numeric item is run for seeds 1 to 200 with the ranges in Section 2. Each seed must be finite, positive where physical, inside a believable magnitude band, and dimensionally consistent:

| Item | Band asserted on the answer |
|---|---|
| T1-01 | 0.3 to 100 mg |
| T1-02 | 40 to 400 km |
| T1-03 | 1.38e17 to 1.46e17 s |
| T1-04 | 0.70 to 13.5 Gyr (one to three half-lives of the chosen isotope) |
| T1-05 | 30 to 52 TW |
| T1-08 | 5 to 80 mW/m² |
| T2-01 | 3.8 to 81% |
| T2-02 | 0.04 to 6.0 Gyr |
| T2-03 | 1 to 2,000 Myr |
| T2-04 | 4 to 64 g |
| T2-05 | 14 to 26 TW; 30 to 60% |
| T2-06 | 1.2 to 90 (ratio) |
| T3-01 | 0.2 to 4.6 Gyr; measured ratio always above the starting ratio |
| T3-02 | apparent < true for every seed |
| T3-03 | 0.1 to 500 Myr shift |
| T3-04 | 3.8 to 4.6 Gyr |
| T3-05 | wrong age / right age = λ₂₃₅/λ₂₃₈ ≈ 6.35 for every seed |
| T3-06 | 4 to 40 Gyr |
| T4-03 | 2 to 6 (ratio to today; 2.35 at 3.0 Gyr, 4.84 at 4.5 Gyr with central shares) |
| T4-05 | 7 to 66 Myr |

The generator never produces a draw that needs a heavy step on an item flagged `heavy: 0` (asserted per seed, for example T1-02 only ever draws perfect squares).

## 8. Animated Tier Splash (Chapter I)

| Element | Spec |
|---|---|
| Length and tech | About 2.5 s, pure HTML plus Canvas; zero video files, zero external libraries, zero network calls. |
| Motion | A deep-time spiral zooms out logarithmically from "now" to the tier's timescale, one turn per factor of ten. Chapter I skin: the globe at the centre cools from glowing magma-orange to a dark crust as the spiral widens, with faint zircon-crystal glints along the arm. Local Weather: clouds race over the cooled crust. Ice Age: ice sheets pulse at the poles. Supercontinent: continents merge. Snowball Earth (CLOAKED reveal): the globe freezes white and Rox's Examiner silhouette appears. |
| Timing | 0 to 0.3 s fade in; 0.3 to 2.1 s logarithmic zoom (easing in-out); 2.1 to 2.5 s tier name card in HTML text over the canvas (never baked into art). |
| Skip | Visible `SKIP →` button from the first frame, plus tap, Space, Enter or Esc. |
| Reduced motion | Under `prefers-reduced-motion: reduce`, one still frame of the tier's globe with the tier name, then straight into the checkride. |
| Test hook | `window.RTP_SPLASH = { play(tier), skip(), state() }`; Playwright asserts skip works at frame 0 and that reduced motion renders exactly one frame. |

## 9. Open Questions for the Checkride (defaults used)

1. **Numeric share.** Default 6 of 8 numeric per Tier 1 to 3 pool (75%, low end of band). Alternative: raise Tier 1 to 7 of 8 (87.5%) for more practice.
2. **mc count.** Default 2 items (T1-06, T3-07). Alternative: drop T3-07 to 1 mc in the whole pool.
3. **Ice-core argue item (T4-04).** Default keep, framed as measurement and evidence only. Alternative: move to the Chapter IX pool to avoid overlap.
4. **Heavy-math load.** 15 of 30 flagged. Default keep (never dumb down). Alternative: move T3-04 (iterative isochron) to a toy-only exercise.
