# Run the Planet · Chapter II Script: "The Engine Room"

**Owner:** Alex Bucur · **Learner:** the learner-name parameter (default "Avi") · **Status:** AS-BUILT record of the Chapter II `v1.3` build on the box (uncommitted, unpublished), written for Alex's morning review. Same format as `ch1-script.md`.
**Date:** Wednesday, Dec 23, 2026 (ET) · **Source of truth:** the shipped Chapter II files (`chapters/ch2/ch2-data.js`, `chapters/ch2/dynamo.js`, `chapters/ch2/surveys.js`, `assets/js/deck-data-ch2.js`, `assets/js/ch2-extras.js`).

> **How to read this file.** Panel copy, toy and Field Survey specs, PLANET MANUAL cards, FIRMWARE NOTES, FIELD NOTES and CORE SAMPLES as shipped. Speaker codes: `n` console (CONTROL), `a` the learner, `v` Rox, `f` Dusty. `BONUS:` marks the optional fourth console mission. Internal file name `lesson.js` is code only; player-facing tabs read BRIEFING / CONSOLE / MANUAL / SURVEY / FIRMWARE.

## 0. Chapter-Wide Decisions

- System: **Core & dynamo** (Hub gauge 2). Four files II.1 to II.4; a file closes when the briefing is logged, console missions M1 to M3 are passed and the Field Survey earns at least one star (same rule as Chapter I).
- Signature console toy: **DYNAMO**, one mode per file (Listening, Self-winding, Reversal, Mars). Controls: spin, core heat flow, conductivity (multiples of Earth today); FREEZE THE CORE ("Break One Rule"); PLANET: EARTH / MARS (II.4); BOOST (II.3 reversal missions M3 and M4).
- Model (`assets/js/ch2lib.js`): drive D = spin × heat × conductivity; field B = √(D / D₀) when D ≥ 0.15, else 0; shield up when B ≥ 0.60 × Earth. Storms are seeded and deterministic. A frozen core gives D = 0.
- Field Survey flagship: **Find the Core** (II.1).
- Art: `assets/art/ch2/`. `p24.jpg` is intentionally unused (duplicated Avi) and is flagged for Alex.
- Deep Time Control navy palette, 16 px minimum font, landscape-first with the portrait rotate prompt, audio skipped.

## 1. File Map

| File | Title | Question | Console mode | Field Survey |
|---|---|---|---|---|
| II.1 | Listening Through the Planet | How do you see a core 2,900 km down that no one can visit? | DYNAMO · Listening | Find the Core (flagship) |
| II.2 | The Self-Winding Dynamo | Moving liquid iron, a spinning planet and a seed field: what keeps the field from dying? | DYNAMO · Self-winding | Wind the Dynamo |
| II.3 | Flipped Compass | Why do some old lavas point the wrong way? | DYNAMO · Reversal | Read the Lava Stack |
| II.4 | What Happened to Mars? | A small planet loses its dynamo. What happens to its air and water? | DYNAMO · Mars | Mars or Earth? |

## 2. File II.1 · Listening Through the Planet

**Question:** How do you see a core 2,900 km down that no one can visit?  
**Hook:** Earthquake waves bend and vanish in shadow zones; Inge Lehmann finds the solid inner core from faint arrivals (1936).  
**Constraint:** no one can visit the core. The only messengers are earthquake waves, and where they arrive, and where they do not, is the evidence.

### 2.1 BRIEFING panels (7)

#### II.1-P1 · LAB
**Art:** `assets/art/ch2/p1.jpg` · alt: Deep Time Control at night, an aurora over the globe; the learner points at it while Rox and Dusty look on
- **n:** CLOCK & INTERIOR HEAT: STABLE. CORE & DYNAMO: OFFLINE. THE CORE: UNSEEN.
- **v:** The clock works. Now the planet wants its engine checked, and nobody has ever been down there.
- **a:** How far down?
- **v:** About 2,900 kilometres. The deepest hole ever drilled is about 12. That is like checking a hockey rink by scratching the paint.

#### II.1-P2 · LAB
**Art:** `assets/art/ch2/p2.jpg` · alt: Dusty bangs a desk globe with a rubber mallet beside a seismograph
- **f:** If you cannot go there, listen! Every big earthquake rings the whole planet like a drum.
- **a:** I play drums. You can tell a hollow shell from a solid one by the sound.
- **v:** Good. Now tell me which kind of wave refuses to cross a liquid.
- **f:** The loud one?

#### II.1-P3 · LAB
**Art:** `assets/art/ch2/p3.jpg` · alt: A holographic cutaway of Earth showing the mantle, liquid outer core and solid inner core
- **v:** Two kinds of wave. P waves squeeze rock back and forth. S waves shake it sideways.
- **a:** A liquid cannot hold a sideways shake. It just slides.
- **v:** So if S waves never show up on the far side of the planet, what did they run into?
- **a:** Something that will not shear. A liquid.

#### II.1-P4 · HIST
**Art:** `assets/art/ch2/p4.jpg` · alt: Inge Lehmann among cabinets of cardboard boxes of seismic records
- **n:** COPENHAGEN, 1936. INGE LEHMANN SORTS THOUSANDS OF SEISMOGRAMS BY HAND, IN CARDBOARD BOXES.
- **n:** Her nickname among colleagues: the only Danish seismologist, in her own joking words.

#### II.1-P5 · HIST
**Art:** `assets/art/ch2/p5.jpg` · alt: Inge Lehmann studies seismogram strips with a magnifying glass
- **n:** Inside the zone where P waves should be missing, Lehmann finds faint arrivals nobody could explain.
- **n:** Her answer: a solid inner core that reflects some waves back into the shadow. Published as a paper titled simply P prime.

#### II.1-P6 · LAB
**Art:** `assets/art/ch2/p6.jpg` · alt: A holographic globe with a dark band on its far side and curved rays
- **a:** So there is a dead band for S waves past about 103 degrees from the quake.
- **v:** Map the edge. The edge is a ruler for the core's size.
- **a:** The shadow is the shape of the thing casting it.

#### II.1-P7 · LAB
**Art:** `assets/art/ch2/p14.jpg` · alt: A holographic Earth with glowing magnetic field lines looping from pole to pole
- **f:** Wait. Liquid outside, solid in the middle, and the middle is hotter? That is backwards.
- **v:** Pressure wins. Squeeze iron hard enough and it stays solid even when it is hotter than the surface of the Sun.
- **a:** So the core is a jawbreaker. Liquid shell, solid centre.

### 2.2 CONSOLE · DYNAMO · Listening Mode

| Mission | Target |
|---|---|
| M1 · Wake the Core | Set spin, heat flow and conductivity so B ≥ 0.60 × Earth (and not overdriven above 1.35). Par 3 changes. |
| M2 · One Billion Years of Weather | RUN 1 billion years; keep at least 90% of the atmosphere. |
| M3 · Budget Run | Same run with at most 5 changes; atmosphere ≥ 92%. |
| M4 · STORM MODE (`BONUS:`) · Break One Rule | FREEZE THE CORE, RUN, commit the atmosphere left (%). |

Test hook: `window.RTP_TOY_DYNAMO = { mission(id), set(spin, heat, cond), freeze(b), mars(b), boost(b), run(), check(), state() }`. Deterministic seeded storms.

### 2.3 FIELD SURVEY II.1 · Find the Core

Place five seismometers around the globe, READ STATIONS (✔ S waves / ✘ silence), drag the gold shadow-edge marker, dial the core radius from r = R·cos(Δ/2). Hidden core radius 3,150 to 3,800 km per seed. 3 stars: edge within 2.5° and radius within 4%.

### 2.4 PLANET MANUAL cards (II.1)

| Card | Kind | Title | Plain | Equation | LITE | DEEP |
|---|---|---|---|---|---|---|
| c2.pwaves | law | Two kinds of body wave | P waves squeeze rock back and forth and travel through solids and liquids. S waves shake rock sideways and cannot travel through liquid. | `v_P > v_S` | yes | yes |
| c2.shadow | law | The shadow is a ruler | In the straight-ray model the ray that grazes the core reaches the surface at Δ = 2 arccos(r_c / R), so the shadow edge gives the core radius. | `r_c = R \cos(\Delta/2)` | yes | yes |
| c2.snell | law | Rays bend at speed changes | A seismic ray changes direction when it crosses into rock with a different wave speed. | `\dfrac{\sin i_1}{v_1} = \dfrac{\sin i_2}{v_2}` | yes | yes |
| c2.travel | method | Chord travel time | A straight ray across a sphere is a chord of length 2R sin(Δ/2). | `t = \dfrac{2R\sin(\Delta/2)}{v}` | yes | yes |
| c2.lehmann | record | Lehmann's inner core | Faint P arrivals inside the P shadow zone (103° to 143°) come from a solid inner core, radius about 1,220 km. |  | yes | yes |
| c2.depths | constant | Core boundaries | Core–mantle boundary about 2,891 km deep (core radius about 3,480 km); inner core radius about 1,220 km. |  | yes | yes |
| c2.liquids | deep | Why liquids stop S waves | Shear waves need a material that springs back when pushed sideways. Liquids flow instead. |  | yes | yes |

### 2.5 FIRMWARE NOTES v2.1

- **NEW:** P and S waves. S waves cannot cross liquid, so the S-wave shadow beyond about 103° reveals a liquid outer core.
- **NEW:** Inge Lehmann (1936): faint P arrivals inside the P shadow come from a solid inner core.
- **KEPT:** Chapter I clocks: the planet is 4.54 billion years old.

## 3. File II.2 · The Self-Winding Dynamo

**Question:** Moving liquid iron, a spinning planet and a seed field: what keeps the field from dying?  
**Hook:** From Gilbert's model Earth (1600) to a dynamo that powers itself.  
**Constraint:** a permanent magnet loses its magnetism when hot, and the core is thousands of degrees. The field must be made continuously.

### 3.1 BRIEFING panels (7)

#### II.2-P1 · LAB
**Art:** `assets/art/ch2/p9.jpg` · alt: The learner spins a small iron sphere on a turntable beside a glowing coil
- **n:** CORE FOUND: LIQUID IRON SHELL, SOLID CENTRE. MAGNETIC FIELD: UNEXPLAINED.
- **a:** Why does a planet have a magnetic field at all?
- **v:** Good question. Hold that thought for 400 years of history.

#### II.2-P2 · HIST
**Art:** `assets/art/ch2/p10.jpg` · alt: William Gilbert holds a lodestone sphere with small compasses around it
- **n:** LONDON, 1600. WILLIAM GILBERT CARVES A SPHERE FROM LODESTONE AND CALLS IT A TERRELLA, A LITTLE EARTH.
- **n:** Compass needles around it behave like compasses around the real Earth. His conclusion: the Earth itself is a giant magnet.

#### II.2-P3 · HIST
**Art:** `assets/art/ch2/p11.jpg` · alt: William Gilbert demonstrates the terrella to two Elizabethan gentlemen
- **n:** Gilbert's magnet works, but a permanent magnet loses its magnetism when heated, and the core is far hotter than that.
- **v:** So the magnet idea gets us the shape of the field, and then runs out of road.

#### II.2-P4 · LAB
**Art:** `assets/art/ch2/p12.jpg` · alt: A holographic pot of glowing liquid iron churning in spiralling convection columns
- **v:** Here is the fix. The outer core is liquid iron, and liquid iron conducts electricity and moves.
- **a:** Moving conductor plus magnetic field makes electric current. That is the generator in a power station.
- **v:** And the current makes a magnetic field. A loop that feeds itself, if it is strong enough.
- **f:** So the planet is a power station with no off switch?

#### II.2-P5 · LAB
**Art:** `assets/art/ch2/p13.jpg` · alt: The learner spins on an office chair holding dumbbells while Rox holds a clipboard
- **a:** Skater spin move: pull your arms in and you spin faster.
- **v:** Same idea, bigger rink. Rising and sinking iron gets twisted by the planet's rotation. That is the Coriolis effect, and it lines the flow up into columns.
- **a:** So spin does not make the field. It organises it.

#### II.2-P6 · LAB
**Art:** `assets/art/ch2/p16.jpg` · alt: A holographic stack of lava layers with glowing arrows
- **v:** Three ingredients: a conducting liquid, motion driven by escaping heat, and spin. Take away any one and the field dies.
- **a:** Like a line change: lose a forward, a defenceman or the goalie and the play falls apart.
- **f:** I lost a goalie once. Long story.

#### II.2-P7 · LAB
**Art:** `assets/art/ch2/p15.jpg` · alt: Rox points to a stack of lava layers on a volcanic hillside
- **n:** CORE & DYNAMO: FIELD GENERATED. NEXT: WHY DO OLD ROCKS DISAGREE ABOUT WHICH WAY IS NORTH?

### 3.2 CONSOLE · DYNAMO · Self-winding Mode

| Mission | Target |
|---|---|
| M1 · Three Ingredients | Reach B ≥ 0.60 with the smallest drive. |
| M2 · Self-Winding | Run 1 billion years; atmosphere ≥ 90%. |
| M3 · Slow Spinner | Spin locked at 0.45 × Earth; compensate with heat flow and conductivity; atmosphere ≥ 90%. |
| M4 · STORM MODE (`BONUS:`) · Magnetic Reynolds Number | Rₘ = μ₀ σ U L = 850 with σ = 6 × 10⁵ S/m, L = 2,260 km; commit U in mm/s (≈ 0.50 mm/s). |

Test hook: `window.RTP_TOY_DYNAMO = { mission(id), set(spin, heat, cond), freeze(b), mars(b), boost(b), run(), check(), state() }`. Deterministic seeded storms.

### 3.3 FIELD SURVEY II.2 · Wind the Dynamo

Dial the core flow speed U until Rₘ = μ₀ σ U L matches the seeded target (± 5%), then commit U with its unit.

### 3.4 PLANET MANUAL cards (II.2)

| Card | Kind | Title | Plain | Equation | LITE | DEEP |
|---|---|---|---|---|---|---|
| c2.gilbert | record | Earth is a magnet | Gilbert's lodestone sphere (terrella) made compasses behave as they do around Earth. |  | yes | yes |
| c2.dynamo | law | The self-winding dynamo | Moving, electrically conducting liquid iron in a magnetic field drives currents that rebuild the field, as long as heat flow keeps the liquid moving. |  | yes | yes |
| c2.coriolis | law | Spin organises the flow | The Coriolis effect twists rising and sinking iron into columns aligned with the spin axis, helping make a dipole field. |  | yes | yes |
| c2.rm | law | Magnetic Reynolds number | Compares field generation by flow with field decay by resistance. Above about 50 a dynamo can work; Earth's core is in the hundreds to thousands. | `R_m = \mu_0 \, \sigma \, U \, L` | yes | yes |
| c2.dipole | law | Dipole field fades fast | Away from a dipole, field strength falls as the cube of distance. | `B(r) \propto \dfrac{1}{r^3}` | yes | yes |
| c2.field | constant | Earth's surface field | About 25 to 65 µT at the surface, roughly 50 µT on average. |  | yes | yes |
| c2.seed | deep | Where does the seed field come from? | A dynamo amplifies an existing field; small fields from other currents can start it. |  | yes | yes |

### 3.5 FIRMWARE NOTES v2.2

- **NEW:** Gilbert (1600): Earth is a magnet. But hot iron cannot stay permanently magnetised.
- **FIX:** A self-winding dynamo: conducting liquid iron, motion driven by escaping heat, and spin (Coriolis) to organise it.
- **NEW:** Magnetic Reynolds number Rₘ = μ₀ σ U L: above about 50 the field can be amplified.

## 4. File II.3 · Flipped Compass

**Question:** Why do some old lavas point the wrong way?  
**Hook:** Brunhes (1906) and Matuyama (1929) find reversed rocks and are doubted for decades.  
**Constraint:** lava locks in the field direction as it cools. A rock that points south is a record, not a mistake.

### 4.1 BRIEFING panels (7)

#### II.3-P1 · LAB
**Art:** `assets/art/ch2/p17.jpg` · alt: Rows of basalt samples with glowing arrows, some pointing opposite ways, beside a compass
- **n:** OLD LAVA SAMPLES ON THE BENCH. SOME ARE MAGNETISED THE WRONG WAY.
- **a:** Half of these point south. Did someone glue the magnets in backwards?
- **v:** Nobody glued anything. Work out what could flip a whole planet's compass.

#### II.3-P2 · HIST
**Art:** `assets/art/ch2/p18.jpg` · alt: Bernard Brunhes crouches beside cooled lava holding a brass compass
- **n:** AUVERGNE, FRANCE, 1906. BERNARD BRUNHES FINDS LAVA AND BAKED CLAY MAGNETISED OPPOSITE TO TODAY'S FIELD.
- **n:** He suggests the field itself reversed. Most scientists are not convinced.

#### II.3-P3 · HIST
**Art:** `assets/art/ch2/p19.jpg` · alt: Bernard Brunhes examines lava samples with a magnetometer
- **v:** Why trust a rock? Because lava locks the field in as it cools past about 580 °C, the Curie temperature of magnetite.
- **a:** Like a save point. Whatever the field was doing at that moment gets written in.

#### II.3-P4 · HIST
**Art:** `assets/art/ch2/p20.jpg` · alt: Motonori Matuyama stands on a basalt plateau with a rock sample and compass
- **n:** JAPAN, 1929. MOTONORI MATUYAMA SHOWS THAT OLDER ROCKS ARE REVERSED AND YOUNGER ONES ARE NORMAL.
- **n:** The flip is not a fluke of one rock. It is a chapter of the planet's history.

#### II.3-P5 · HIST
**Art:** `assets/art/ch2/p21.jpg` · alt: Motonori Matuyama arranges basalt samples beside a magnetometer
- **n:** PROOF ARRIVES IN THE 1960s, WHEN DATED LAVAS WORLDWIDE LINE UP IN THE SAME PATTERN OF NORMAL AND REVERSED.

#### II.3-P6 · LAB
**Art:** `assets/art/ch2/p22.jpg` · alt: The learner looks closely at a small fossil on a rock slab while Rox stands behind
- **a:** Found it.
- **v:** Found it. Moving on.
- **f:** The last flip was about 780,000 years ago. That is only a little bit of a billion.

#### II.3-P7 · LAB
**Art:** `assets/art/ch2/p23.jpg` · alt: A holographic Earth with tangled faint field lines and solar wind pressing in
- **v:** During a reversal the field weakens and gets messy, but it does not switch off, and a flip takes thousands of years.
- **a:** So a reversal is a line change, not the end of the game.

### 4.2 CONSOLE · DYNAMO · Reversal Mode

| Mission | Target |
|---|---|
| M1 · Read the Flip | Reach B ≥ 0.60. |
| M2 · Storm Season | Run; atmosphere ≥ 90%. |
| M3 · Hold Through the Wobble | Mid-run reversal; atmosphere ≥ 85%. BOOST available. |
| M4 · STORM MODE (`BONUS:`) · Reversal Mid-Storm | Reversal during a solar storm (storm ×2.2); boost before the flip; atmosphere ≥ 85%. |

Test hook: `window.RTP_TOY_DYNAMO = { mission(id), set(spin, heat, cond), freeze(b), mars(b), boost(b), run(), check(), state() }`. Deterministic seeded storms.

### 4.3 FIELD SURVEY II.3 · Read the Lava Stack

Tap layers until every arrow matches the recorded polarity; commit the number of reversals (polarity changes between neighbouring layers) in a seeded 7-layer stack.

### 4.4 PLANET MANUAL cards (II.3)

| Card | Kind | Title | Plain | Equation | LITE | DEEP |
|---|---|---|---|---|---|---|
| c2.lock | law | Lava locks in the field | As lava cools through the Curie temperature (about 580 °C for magnetite), magnetic minerals record the field direction. |  | yes | yes |
| c2.brunhes | record | Reversed rocks | Brunhes (1906) found lavas magnetised opposite to today's field; Matuyama (1929) showed older rocks reversed and younger ones normal. |  | yes | yes |
| c2.last | constant | The last reversal | About 780,000 years ago (the Brunhes–Matuyama reversal). A flip takes a few thousand years. |  | yes | yes |
| c2.count | method | Counting flips | f polarity changes in a stack give f + 1 intervals of constant polarity. | `N = f + 1` | yes | yes |
| c2.safe | deep | Reversals and the atmosphere | During a reversal the field weakens but does not disappear, and Earth kept its air through many reversals. |  | yes | yes |

### 4.5 FIRMWARE NOTES v2.3

- **NEW:** Lava locks the field direction in as it cools. Brunhes (1906) and Matuyama (1929) found reversed rocks.
- **NEW:** The last reversal was about 780,000 years ago. A flip takes a few thousand years; the field weakens but does not vanish.

## 5. File II.4 · What Happened to Mars?

**Question:** A small planet loses its dynamo. What happens to its air and water?  
**Hook:** Mars as the control experiment Earth never had to run.  
**Constraint:** Mars is smaller than Earth, cooled faster, and today has about 0.6% of Earth's surface pressure.

### 5.1 BRIEFING panels (6)

#### II.4-P1 · LAB
**Art:** `assets/art/ch2/p25.jpg` · alt: Earth with a faint blue magnetic shield beside rust-red Mars losing wisps of air
- **n:** TWO PLANETS. ONE SHIELDED. ONE NOT.
- **a:** Mars is right next door. Why is it rusty and dry while we have oceans?
- **v:** Because it ran the experiment Earth never had to.

#### II.4-P2 · LAB
**Art:** `assets/art/ch2/p26.jpg` · alt: Two holographic planets cooling: a large one still hot inside, a small one dull
- **v:** Small planets cool faster. Surface grows as R squared, stored heat as R cubed, so loss per unit volume scales as one over R.
- **a:** A small coffee cools faster than a big thermos. Got it.
- **f:** Mars is about half Earth's radius, so it cools about twice as fast, give or take the details.

#### II.4-P3 · LAB
**Art:** `assets/art/ch2/p29.jpg` · alt: The learner and Rox study a holographic Mars with dry river channels
- **v:** As the core cools, convection slows. Below the critical drive, the dynamo stops.
- **a:** And with no dynamo, no shield.
- **v:** And with no shield, the solar wind gets to work on the top of the atmosphere.

#### II.4-P4 · LAB
**Art:** `assets/art/ch2/p27.jpg` · alt: Mars from the control room window with pale streams of atmosphere blown away
- **n:** MARS TODAY: SURFACE PRESSURE ABOUT 0.6% OF EARTH'S. ORBITERS MEASURE IONS ESCAPING TO SPACE.
- **a:** So the air did not vanish in a puff. It leaked, for billions of years.
- **v:** Mars still has patches of crustal magnetism, fossils of a dynamo that once ran.

#### II.4-P5 · LAB
**Art:** `assets/art/ch2/p28.jpg` · alt: Two figures watch green and violet aurora curtains through the window
- **a:** And the auroras? Those are the shield doing its job, visibly.
- **v:** Charged particles steered down field lines, hitting the upper air. Pretty, and a status light.
- **f:** Best status light ever.

#### II.4-P6 · LAB
**Art:** `assets/art/ch2/p30.jpg` · alt: Deep Time Control, calm; Dusty gives a thumbs up and Rox shows a faint half-smile
- **n:** CORE & DYNAMO: SYSTEM STABLE.
- **v:** You listened through the planet, wound the dynamo, read the flips and ran the Mars comparison.
- **a:** So, what keeps the shield up?
- **v:** Heat leaving the core, liquid iron moving, a spinning planet. Show me the energy budget, and I might sign.

### 5.2 CONSOLE · DYNAMO · Mars Mode

| Mission | Target |
|---|---|
| M1 · Two Planets | Reach B ≥ 0.60. |
| M2 · Keep the Air | Run; atmosphere ≥ 90%. |
| M3 · Mars Run | Planet MARS: core heat flow fades over the run; atmosphere ≥ 80%. |
| M4 · STORM MODE (`BONUS:`) · Break One Rule | FREEZE THE CORE on Mars, RUN, commit atmosphere left (%). |

Test hook: `window.RTP_TOY_DYNAMO = { mission(id), set(spin, heat, cond), freeze(b), mars(b), boost(b), run(), check(), state() }`. Deterministic seeded storms.

### 5.3 FIELD SURVEY II.4 · Mars or Earth?

Dial a mystery planet radius and commit how many times faster it cools than Earth (R_Earth / R). 3 stars: factor within 2% and radius within 3%.

### 5.4 PLANET MANUAL cards (II.4)

| Card | Kind | Title | Plain | Equation | LITE | DEEP |
|---|---|---|---|---|---|---|
| c2.cool | law | Small planets cool faster | Heat loss scales with surface (R²) and stored heat with volume (R³), so cooling rate scales roughly as 1/R. | `\dfrac{\text{rate}_1}{\text{rate}_2} = \dfrac{R_2}{R_1}` | yes | yes |
| c2.mars | record | Mars's missing air | Mars lost its global dynamo; without a shield the solar wind stripped much of its atmosphere. Surface pressure today is about 0.6% of Earth's. |  | yes | yes |
| c2.crust | deep | Fossil magnetism on Mars | Parts of the Martian crust are strongly magnetised, evidence of an ancient dynamo. |  | yes | yes |
| c2.radius | constant | Mars radius | About 3,390 km, a little over half of Earth's 6,371 km. |  | yes | yes |

### 5.5 FIRMWARE NOTES v2.4

- **NEW:** Small planets cool faster: cooling rate scales roughly as 1/R.
- **NEW:** Mars lost its dynamo; without a shield the solar wind stripped much of its air. Surface pressure today is about 0.6% of Earth's.
- **NEXT:** Chapter III, Moving Plates.

## 6. SYSTEM STABLE (after II.4)

- Core: liquid iron outer core around a solid inner core, found by listening to earthquake waves. Dynamo: conducting liquid iron, convection driven by escaping heat, and rotation. Shield: deflects most of the solar wind; auroras are its status light.
- Offline: all Chapter II files, consoles and Field Surveys are saved on this device.
- NEXT: Chapter III · Moving Plates. ROX ASKS for Chapter II is open.

## 7. AVI'S FIELD NOTES · Chapter II entries (6)

- **II.1 · DOESN'T ADD UP · Signals where there should be silence:** S waves vanish beyond about 103°, so the outer core is liquid. Yet faint P arrivals show up inside the P shadow zone. Something inside the core bends them back.
- **II.1 · VERIFIED · Shadows are rulers:** The shadow edge tells you the core radius: r_c = R cos(Δ/2) in the straight-ray model. Lehmann (1936) used the stray arrivals to find a solid inner core about 1,220 km across in radius.
- **II.2 · DOESN'T ADD UP · A magnet that should have melted:** Gilbert showed in 1600 that Earth behaves like a magnet. But the core is hotter than the Curie temperature, so no permanent magnet could survive there.
- **II.2 · VERIFIED · Wind it and it stays wound:** Convecting liquid iron, rotation and a seed field keep currents flowing, and the currents rebuild the field. The magnetic Reynolds number R_m = μ₀ σ U L says whether the flow wins.
- **II.3 · VERIFIED · Lava is a tape recorder:** Cooling lava locks in the field direction. Brunhes (1906) and Matuyama (1929) found rocks pointing the wrong way: the field has flipped many times, most recently about 780,000 years ago.
- **II.4 · DOESN'T ADD UP · Two planets, one missing sky:** Mars is half Earth’s radius and cooled faster. Its dynamo shut down, and the solar wind stripped much of its air and water. Earth kept its shield and its oceans.

## 8. CORE SAMPLES · Chapter II records (3)

#### CS2-1 · FIELD NOTE · Lehmann's Boxes (opens when II.1 closes)
- Art `assets/art/ch2/a1.jpg`: rows of labelled cardboard record boxes on a Copenhagen desk, seismogram sheets stacked beside them
  - **n:** Inge Lehmann kept her records in boxes and her numbers on paper. No computer, no drama.
  - **n:** 1929: a big earthquake in New Zealand. Stations in Europe, deep in the P-wave shadow, still recorded faint P waves.
  - **n:** 1936: she published a short paper with a short title, P′. Its idea: a solid inner core that reflects and refracts those waves back.
- Cross-link: Sets up the inner-core boundary in later chapters.

#### CS2-2 · FIELD NOTE · Aurora Report (opens when II.2 closes)
- Art `assets/art/ch2/a2.jpg`: green auroral curtains over a dark polar sea, seen through the Deep Time Control observation window
  - **n:** Auroras glow where charged particles from the Sun spiral down along field lines into the upper air.
  - **n:** They are brightest near the magnetic poles, where the field lines dive in. The lights are the shield doing its job in public.
- Art `assets/art/ch2/a4.jpg`: a case drawer holding a glowing green aurora photograph
  - **v:** Field on: most particles are steered away. Field off: the solar wind reaches the air itself.
  - **n:** STATUS: FILED.
- Cross-link: Auroras return with the solar wind and space weather in later chapters.

#### CS2-3 · COLD CASE · Mars's Missing Air (opens when II.4 closes)
- Art `assets/art/ch2/a3.jpg`: Mars seen from orbit, a thin blue haze along its limb, dry channels cutting the red surface
  - **n:** CASE: Mars shows dry river channels and lake beds, yet its air is about 0.6% as thick as Earth’s.
  - **n:** SUSPECTS: the solar wind, a dead dynamo, a small planet that cooled too fast.
- Art `assets/art/ch2/a4.jpg`: a case drawer with a red Mars file
  - **v:** Lead: Mars lost its global magnetic field billions of years ago. Without it, the solar wind could strip the upper atmosphere.
  - **n:** STATUS: OPEN. Evidence keeps arriving from orbiters.
- Cross-link: Opens in II.4. Mars water and climate return in later chapters.

## 9. Badge Audit (Chapter II)

| Card | Quantity type | VECTOR badge? | Reason |
|---|---|---|---|
| c2.pwaves | law | No | Scalar or not a quantity. |
| c2.shadow | law | No | Scalar or not a quantity. |
| c2.snell | law | No | Scalar or not a quantity. |
| c2.travel | method | No | Scalar or not a quantity. |
| c2.lehmann | record | No | Scalar or not a quantity. |
| c2.depths | constant | No | Scalar or not a quantity. |
| c2.liquids | deep | No | Scalar or not a quantity. |
| c2.gilbert | record | No | Scalar or not a quantity. |
| c2.dynamo | law | No | Scalar or not a quantity. |
| c2.coriolis | law | No | Scalar or not a quantity. |
| c2.rm | law | No | Scalar or not a quantity. |
| c2.dipole | law | No | Dipole card describes field strength (a magnitude); badge removed in v1.3 so VECTOR stays reserved for genuine vectors. |
| c2.field | constant | No | Scalar or not a quantity. |
| c2.seed | deep | No | Scalar or not a quantity. |
| c2.lock | law | No | Scalar or not a quantity. |
| c2.brunhes | record | No | Scalar or not a quantity. |
| c2.last | constant | No | Scalar or not a quantity. |
| c2.count | method | No | Scalar or not a quantity. |
| c2.safe | deep | No | Scalar or not a quantity. |
| c2.cool | law | No | Scalar or not a quantity. |
| c2.mars | record | No | Scalar or not a quantity. |
| c2.crust | deep | No | Scalar or not a quantity. |
| c2.radius | constant | No | Scalar or not a quantity. |

**Result: 0 VECTOR badges in Chapter II** (23 cards audited).

## 10. Items for Alex's review

- `assets/art/ch2/p24.jpg` unused (duplicated Avi).
- VECTOR badge removed from `c2.dipole` (see Section 9).
- Story tone, toy feel and survey clarity: see STATUS.md v1.3 section.
