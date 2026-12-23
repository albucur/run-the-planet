# Run the Planet · Chapter IV ROX ASKS Checkride Plan: "The Blanket"

**Owner:** Alex Bucur · **Status:** AS-BUILT record of the Chapter IV checkride bank in `v1.5` (uncommitted, unpublished), for Alex's morning review. Same format as `ch2-checkride-plan.md` and `ch3-checkride-plan.md`.
**Date:** Wednesday, Dec 23, 2026 (ET) · **Companion:** `ch4-script.md`.

> Units are mandatory; formulas are picked from a tools tray in `tools` items. `heavy` / `heavyNote` are data only and never rendered for the player or in Demo mode. Seeded generators: each attempt draws new numbers.

## 1. Tier Structure

| Tier | Name | Scale | Pool | Draws | Pass |
|---|---|---|---|---|---|
| 1 | Local Weather | about 10 days | 8 | 5 | 4 |
| 2 | Ice Age | 100,000 years | 8 | 4 | 3 |
| 3 | Supercontinent | 300 million years | 8 | 3 | 2 |
| 4 (CLOAKED) | Snowball Earth | 700 million years ago | 6 | 3 | 2 |

Tier names, draws and pass marks follow the shared ROX ASKS configuration (`assets/js/ride-config.js`), as in Chapters I to III.

## 2. Item Plan (30 items)

| ID | Tier | From | Format | Kind | Title | Sample prompt (seed 1) | Answer (seed 1) | Heavy |
|---|---|---|---|---|---|---|---|---|
| T1-01 | 1 | IV.1 | mc | C | Minus 18 | Balancing sunlight in with infrared out for bare rock gives Earth about −18 °C. Earth's surface averages about 15 °C. What does the gap point to? | Something in the atmosphere slows heat from escaping. |  |
| T1-02 | 1 | IV.1 | tools | N | Absorbed sunlight | Sunlight of 1452 W/m² reaches a planet with albedo 0.43. Find the sunlight absorbed per square metre of surface. | 206.9 W/m² |  |
| T1-03 | 1 | IV.1 | commit | C | Fourier's puzzle | In the 1820s Fourier compared the warmth Earth should get from the Sun with the warmth it has. Commit what he concluded. | Earth is warmer than its distance from the Sun predicts |  |
| T1-04 | 1 | IV.1 | bug | C | Dusty's blanket | Dusty explains the blanket. Tap the step where his explanation breaks. |  |  |
| T1-05 | 1 | IV.2 | mc | C | Two jars | Foote put two jars in the same sunlight, one with ordinary air and one with CO₂. Why must any temperature difference come from the gas? | Both jars received the same sunlight, so only the contents differed. |  |
| T1-06 | 1 | IV.1 | tools | N | Effective temperature | A bare planet receives 1492 W/m² of sunlight and has albedo 0.47. Find its effective temperature. σ = 5.67 × 10⁻⁸ W/m²/K⁴. | 243.0 K | heavy |
| T1-07 | 1 | IV.2 | commit | C | Foote's result | In Foote's 1856 experiment the CO₂ cylinder reached 125 °F and the ordinary-air cylinder 108 °F in the sun. Commit how many °F warmer the CO₂ cylinder was. | 17.00 °F |  |
| T1-08 | 1 | IV.2 | mc | C | Read aloud | Why did Joseph Henry read Eunice Foote's paper to the 1856 meeting? | Women were not allowed to present papers there. |  |
| T2-01 | 2 | IV.3 | commit | C | Transparent air | Tyndall sent heat through a tube of gas. Commit which gases let almost all the infrared pass. | nitrogen and oxygen |  |
| T2-02 | 2 | IV.3 | bug | C | Dusty's gases | Dusty explains Tyndall's results. Tap the step where his explanation breaks. |  |  |
| T2-03 | 2 | IV.3 | tools | N | Absorbed share | Tyndall's detector reads 94 with an empty tube and 71 with a gas inside. Find the share of heat the gas absorbed, in %. | 24.47 % |  |
| T2-04 | 2 | IV.3 | mc | C | Why molecules catch infrared | Why can CO₂ and water vapour absorb infrared while N₂ and O₂ barely do? | Their different atoms shift charge as they vibrate, so they interact with infrared. |  |
| T2-05 | 2 | IV.1 | tools | N | Glow from temperature | A surface at 284 K radiates as a blackbody. Find the power it gives off per square metre. σ = 5.67 × 10⁻⁸ W/m²/K⁴. | 368.9 W/m² |  |
| T2-06 | 2 | IV.1 | commit | C | Earth's bare-rock temperature | Commit Earth's effective (bare-rock) temperature. | 255.0 K |  |
| T2-07 | 2 | IV.4 | tools | N | One-layer blanket | A planet has effective temperature 270 K. In the one-layer greenhouse model, find its surface temperature. | 321.1 K | heavy |
| T2-08 | 2 | IV.2 | mc | C | Rediscovered | What happened to Foote's 1856 paper for more than a century? | It was largely forgotten, then rediscovered around 2010 and 2011. |  |
| T3-01 | 3 | IV.4 | commit | C | Hotter than Mercury | Mercury is closer to the Sun than Venus, yet Venus is hotter. Commit why. | Venus has a very thick CO₂ atmosphere that traps heat |  |
| T3-02 | 3 | IV.4 | tools | N | Sunlight at a planet | A planet orbits the Sun at 1.38 AU. The solar constant at 1 AU is 1,361 W/m². Find the sunlight reaching the planet. | 714.7 W/m² |  |
| T3-03 | 3 | IV.4 | bug | C | Dusty on Mars | Dusty explains Mars. Tap the step where his explanation breaks. |  |  |
| T3-04 | 3 | IV.4 | tools | N | CO₂ forcing | CO₂ rises to 3.18 times its starting level. Find the radiative forcing ΔF = 5.35 ln(C/C₀). | 6.189 W/m² | heavy |
| T3-05 | 3 | IV.4 | mc | C | Runaway | How can a runaway greenhouse start on a wet planet? | Warming evaporates more water, water vapour thickens the blanket, and it warms more. |  |
| T3-06 | 3 | IV.4 | commit | C | Mars's missing air | Mars shows dry river channels but has very thin air. Commit the best explanation from this chapter and Chapter II. | it lost its magnetic shield and much of its air, leaving a thin blanket |  |
| T3-07 | 3 | IV.1 | plan | C | Plan the budget | Put the steps of finding a planet's effective temperature in order. Leave out the step that does not belong. |  |  |
| T3-08 | 3 | IV.4 | tools | N | Temperature from the glow | A planet glows to space with 268 W/m² of infrared. Find its effective temperature. σ = 5.67 × 10⁻⁸ W/m²/K⁴. | 262.2 K | heavy |
| T4-01 | 4 | IV.4 | tools | N | Albedo from the glow | A planet receives 1866 W/m² of sunlight and sends 163.3 W/m² of infrared to space (per square metre of surface). Find its albedo. | 0.6499 none (0 to 1) | heavy |
| T4-02 | 4 | IV.4 | argue | C | Make the blanket case | Rox: "Make the case that greenhouse gases warm a planet." |  |  |
| T4-03 | 4 | IV.4 | commit | C | A dimmer Sun | The young Sun was 25 to 30% fainter, yet early Earth had liquid water. Commit the puzzle this raises. | Earth should have been frozen, so something kept it warm |  |
| T4-04 | 4 | IV.4 | tools | N | Undo one layer | In the one-layer model a planet's surface is 310 K. Find its effective temperature. | 260.7 K | heavy |
| T4-05 | 4 | IV.4 | mc | C | Three worlds | Venus, Earth and Mars share one Sun. What mainly explains why Venus is about 464 °C and Mars about −63 °C? | Venus has a huge CO₂ blanket and Mars a very thin one, on top of their distances and albedos. |  |
| T4-06 | 4 | IV.4 | tools | N | Count the layers | A planet has effective temperature 242 K and 6 greenhouse layers. With Ts = (1 + n)^(1/4) Teff, find the surface temperature. | 393.6 K | heavy |

## 3. Format Mix

- `mc`: 7
- `tools`: 11
- `commit`: 7
- `bug`: 3
- `plan`: 1
- `argue`: 1

## 4. Heavy-Math Quick Index (for Alex only; never shown to the player)

| ID | Title | heavyNote (data only) |
|---|---|---|
| T1-06 | Effective temperature | Stefan-Boltzmann fourth root: T = (F/σ)^(1/4) from F = σT⁴. |
| T2-07 | One-layer blanket | One-layer greenhouse model: Ts = 2^(1/4) × Teff. |
| T3-04 | CO₂ forcing | Logarithmic CO₂ forcing: ΔF = 5.35 ln(C/C₀) W/m². |
| T3-08 | Temperature from the glow | Stefan-Boltzmann fourth root: Teff = (F/σ)^(1/4). |
| T4-01 | Albedo from the glow | Stefan-Boltzmann fourth root and albedo from the infrared glow. |
| T4-04 | Undo one layer | One-layer greenhouse model: Ts = 2^(1/4) × Teff, solved for Teff. |
| T4-06 | Count the layers | Multi-layer greenhouse: Ts = (1 + n)^(1/4) × Teff. |

## 5. `tests/verify_answers.py` Coverage (Chapter IV)

- Section 10 loads the shipped JS through `tests/dump_ch4.cjs` and checks: sympy derivations of albedo from absorbed flux, the Stefan-Boltzmann fourth root, the one-layer factor 2^(1/4) = 1.1892, layers n = (Ts/Teff)⁴ − 1, and 5.35 ln 2 = 3.708 W/m² per CO₂ doubling.
- `tests/constants.json` `ch4` block pinned against `RTP_CH4.C`.
- Every seeded numeric item against its `tests/answer-keys/ch4.json` sympy formula over 200 seeds, with bands and units; fixed keys T1-07 (17 °F) and T2-06 (255 K).
- Item structure: mc (5 options, one answer), commit, plan, bug, argue, tools trays; heavy flags match the key; heavyNote present exactly when heavy: 1.
- Surveys IV.1 to IV.4 over 200 seeds; Mystery Planet seeds include liquid, frozen and steam worlds.
- ENERGY BALANCE: Demo solver hits all three targets; transparent rule returns each planet to its effective temperature; STORM MODE runaway logic.
- Counts: 23 Manual cards, 6 notes, 3 Chapter IV records (13 total); zero VECTOR badges; art references exist.
