# Run the Planet · Chapter I Script: "How Old, How Hot?"

**Owner:** Alex Bucur · **Learner:** Avram (14) · **Status:** DRAFT for Alex's approval (M1, Brief Sections 4.1 and 4.2). No Chapter I code or panel art is produced until Alex approves this script and the companion checkride plan (`ch1-checkride-plan.md`).
**Date:** Sunday, Dec 13, 2026 (ET) · **Source of truth for the chapter frame:** the approved M0 proposal (`rtp-m0-proposal/c3.py`, Chapter I entry) plus the OWNER-RULES-LEDGER.

> **How to read this file.** Everything here is final copy for the M1 build unless Alex changes it: panel captions, art prompts, toy specs, Field Survey specs, PLANET MANUAL cards, FIRMWARE NOTES, CORE SAMPLES. Speaker codes: `n` console (CONTROL), `a` Avram, `v` Rox, `f` Dusty Moraine. `BONUS:` is Alex's internal enrichment cue and is the only marker used. Heavy-math flags live in data only and never appear on screen.

## 0. Chapter-Wide Decisions

| Decision | Chapter I value |
|---|---|
| Chapter number and title | I · "How Old, How Hot?" |
| Era on the deep-time dial | 4.56 to 4.0 billion years ago (from M0) |
| Crisis question (M0) | How do you date a planet, and why did the best physicist of his age get it wrong by a factor of about 100? |
| Dashboard system unlocked | `Clock & interior heat` (gauge 1 of 9). Starts flickering amber; turns `SYSTEM STABLE` at the end of I.4; stamped `HABITABILITY CERTIFIED` on a Tier 3 ROX ASKS pass. |
| Signature toys | COOLING BALL (I.1 Kelvin Mode, I.2 Furnace Mode) and HALF-LIFE CLOCK (I.3 Zircon Mode, I.4 Clean Room Mode). One engine per toy, two specialised modes each. |
| Anchor people | Lord Kelvin (William Thomson), Arthur Holmes, Clair Patterson. STACK LINK people: Ernest Rutherford and Marie Curie (radioactivity, *Build the Suit* Chapter VIII). Supporting historical figures: Charles Darwin, John Perry, Pierre Curie, Harrison Brown. |
| STACK LINKs used | *Build the Suit* Chapter VIII (radioactivity and half-life) on I.2 and I.3; gravitational energy (M0 stack list) on I.2. |
| Troublemaker (M0) | The Bolide: one cameo, I.2 Panel 7 (the starting heat: accretion, sinking iron and the Moon-forming hit). His line is read out by the console because only `n`, `a`, `v`, `f` speak in captions. |
| Running gag: hidden trilobite | **I.3 Panel 4** (LAB): a thumbnail-sized trilobite fossil on the edge of a rock slab on Dusty's desk, lower-left third, partly under a sticky note. Tapping it logs "Trilobite 1 of 10" on CONTROL and plays Rox's deadpan "Found it. Moving on." (UI line, not a caption). |
| Rox's arc beat for Chapter I | Strict gatekeeper. Signs nothing off unearned; pushes on units and assumptions in every lesson. Her one rare, subtle half-smile of the chapter is on the **final panel, I.4 Panel 9**, and nowhere else. Never romantic or flirty; dry peer examiner, about 17. |
| Dusty Moraine's mishap | **I.1 Panel 2.** He sets the deep-time dial to 4.5 *million* instead of 4.5 *billion*: the dashboard glows lava-orange and the console edge visibly sags and melts. He overcorrects to 4.5 *trillion*: frost races across the glass and the console freezes white. Rox: factor of a thousand, each way. His redeeming beat: in I.4 Panel 5 he is clumsy in the clean suit, but his tally of blank readings is correct (pays off in the I.4 toy's M1 brief). |
| Avram's voice beats (ice hockey first, video games second) | I.1 P3: a puck straight out of the freezer, in reverse. I.1 P5: rink ice, why a slab twice as thick takes four times as long to freeze. I.2 P3: decay as a random loot drop (flagged as analogy, then dropped for the mechanism). I.3 P2: respawn timer where you only know the average. I.3 P3: the penalty clock counts down flat, this clock halves. I.4 P1: plates and erosion keep wiping the save. I.4 P4: a clean room is anti-cheat for chemistry. Secondary (used once): drums, I.3 Field Survey brief (a metronome keeps a fixed beat; a half-life keeps a fixed ratio). |
| Tone | Facts and agency, no doom. Kelvin is shown as brilliant and wrong for a findable reason (history as debugging). Patterson's leaded-gasoline fight ends on the measured fall in blood lead. |
| `BONUS:` tagging rules | 1. `BONUS:` alone marks enrichment content in data and in Alex's notes. 2. STORM MODE missions (M4) are always `BONUS:`. 3. Manual cards carry `bonus: true/false`; true only for enrichment (the Moon-forming hit card, Urey ratio, lead-lead isochron derivation). 4. No other phrase labels enrichment; the ledger's banned-phrase grep (Guardrails, "BONUS: only") must return zero hits. 5. Nothing labelled BONUS gates progress or a ROX ASKS item. |
| Heavy-math rule | `heavy: 1` plus a one-line `heavyNote` in data only (logs, exponentials, square roots of non-squares, powers-of-ten notation, multi-step algebra). Never shown to Avram. Listed in the Heavy-Math Quick Index of the checkride plan. |
| Art rules | 4:3. No text, labels, words, letters, numbers, logos or watermark in any image. Warm key light against cool rim light. LAB panels pass both canonical Avram refs (`refs/avram-arena-drums.png`, `refs/avram-bunk-stretch.png`). HIST panels never pass Avram refs and always end with "NO modern people, NO teenagers." |

**Standard prompt suffixes (appended by the build, quoted here so no further writing is needed):**

- LAB suffix: "Anime and game-cinematic painted style, Deep Time Control interior: dim mission-control room, curved consoles, one enormous window onto a living globe. 4:3. Warm key light against cool rim light. No text, no labels, no words, no letters, no numbers, no logos, no watermark."
- HIST suffix: "Anime and game-cinematic painted style, period-accurate setting and clothing. 4:3. Warm lamplight against cool shadow. No text, no labels, no words, no letters, no numbers, no logos, no watermark. NO modern people, NO teenagers."

**Cast in LAB panels (model sheets from M1):** Avram (14, canonical face from both refs), Rox (about 17, default lab look: headset, rolled-up field shirt, rock hammer on belt, globe tablet; Examiner look only on ROX ASKS), Dusty Moraine (about 19, oversized lab coat, field boots, sticky-note desk globe).

---

## 1. Lesson Map

| File | Title | Question Avram feels | Derived, then named | Toy mode |
|---|---|---|---|---|
| I.1 | Kelvin's Cooling Ball | If Earth started molten and only cooled, how old can it be? | Cooled skin depth grows as the square root of time; Kelvin's age formula | COOLING BALL · Kelvin Mode |
| I.2 | The Hidden Furnace | Is there a refill for the planet's heat, and is the tank even the right model? | Radioactive heating; heat budget; convection beats conduction | COOLING BALL · Furnace Mode |
| I.3 | Clocks in Crystals | How can a half-life turn a rock into a stopwatch? | Half-life; daughter/parent clock; radiometric dating; concordance | HALF-LIFE CLOCK · Zircon Mode |
| I.4 | Patterson's Clean Room | How do you date a planet that keeps erasing its own rocks? | Lab blank; lead-lead isochron; age of the Earth 4.54 billion years | HALF-LIFE CLOCK · Clean Room Mode |

---

## 2. File I.1 · Kelvin's Cooling Ball

**Hook:** Why the greatest physicist of Victorian Britain calculated Earth was only tens of millions of years old, and why Darwin and the geologists knew something was missing.
**Constraint first:** rock gets hotter as you go down (about 25 to 30 °C per kilometre near the surface). A hot planet leaking heat is a planet cooling down, so the leak rate should say how long it has been cooling.

### 2.1 STORY panels (8)

#### I.1-P1 · LAB
**Art prompt:** Deep Time Control at night. The giant globe in the window glows with faint lava cracks on its night side. One console gauge flickers amber. Avram (curious, leaning forward on the console, one hand on the dial), Rox (arms crossed, evaluating, headset on), Dusty Moraine (proud grin, holding his sticky-note desk globe). Warm console glow on faces, cool blue globe light from the window. 4:3, no text, no labels, no words. [LAB suffix]
- **n:** CLOCK & INTERIOR HEAT: OFFLINE. PLANET AGE: UNKNOWN.
- **v:** First shift, and the planet won't tell you how old it is.
- **a:** Can't we just check the save-file date?
- **v:** No save file. Just rock.

#### I.1-P2 · LAB (Dusty's mishap)
**Art prompt:** Same room, chaos. Dusty spins the big deep-time dial; the left half of the console glows lava-orange and visibly sags and drips like melting wax, while frost crystals race across the right half and the window glass. Sticky notes curl from the heat and frost. Dusty (panicked, both hands on the dial), Avram (ducking behind a chair, half laughing), Rox (facepalm, eyes closed). Hot orange key light from the left, icy blue rim light from the right. 4:3, no text, no labels, no words. [LAB suffix]
- **f:** Dial to 4.5 million years. Easy.
- **n:** WARNING: PLANET RE-MELTING. … OVERCORRECTED: 4.5 TRILLION. SUN BURNED OUT. CONSOLE FROZEN.
- **f:** Billion! I meant billion!
- **v:** Factor of a thousand, Dusty. Each way.

#### I.1-P3 · LAB
**Art prompt:** Rox holds a glowing-hot basalt cobble in long steel tongs over a workbench; a borehole cutaway hologram beside it shows warm colours deepening with depth. Avram aims a handheld infrared thermometer at the rock, intrigued. Dusty in the background scraping melted wax off the console, sheepish. Warm orange glow from the rock, cool blue room light. 4:3, no text, no labels, no words. [LAB suffix]
- **v:** Constraint. Dig down and rock warms about 1 °C every 30 to 40 metres.
- **a:** So the planet's still cooling off. A puck straight out of the freezer, in reverse.
- **v:** If it started molten and only cools, the cooling is a clock.

#### I.1-P4 · HIST
**Art prompt:** Glasgow University, 1862. William Thomson (later Lord Kelvin), 38, full dark beard and side whiskers, dark Victorian frock coat, waistcoat and cravat, writing at a cluttered oak desk covered in handwritten calculations and a long brass mine thermometer. Gas lamp and a coal fire give warm light; tall window with cold grey Scottish daylight. Quietly confident expression. 4:3, no text, no labels, no words. [HIST suffix]
- **n:** Glasgow, 1862. William Thomson, later Lord Kelvin: the top physicist in Britain.
- **n:** His inputs: a molten start, solid rock that only conducts heat, and temperatures measured in mines.
- **n:** His output: Earth is 20 to 400 million years old. Best guess: about 100.

#### I.1-P5 · LAB
**Art prompt:** Avram at the COOLING BALL toy: a large holographic cutaway sphere, the deep interior glowing orange, a thin cooled blue skin at the surface. Rox points at the thin blue rim with a stylus, explaining. Avram concentrating, eyebrows raised in recognition. Dusty peers over their shoulders. Cool blue skin light against warm orange core light. 4:3, no text, no labels, no words. [LAB suffix]
- **v:** Heat only leaks out through the cooled skin. And the skin thickens slowly.
- **a:** Rink ice. A slab twice as thick takes four times as long to freeze.
- **v:** Depth grows with the square root of time. Kelvin turned that into a stopwatch.

#### I.1-P6 · HIST
**Art prompt:** Down House, Kent, 1859. Charles Darwin, about 50, bald crown, grey side whiskers, no full beard yet, dark Victorian coat, sitting by a window in his study with chalk and flint specimens and stacks of letters on the desk. Thoughtful, troubled expression. Soft green countryside visible through the window. Warm lamp light against cool window light. 4:3, no text, no labels, no words. [HIST suffix]
- **n:** Kent, 1859. Charles Darwin estimates one valley in southern England took about 300 million years to erode.
- **n:** Geologists stacking rock layers want even more time.
- **n:** Kelvin answers: the physics forbids it. Darwin calls Kelvin's age one of his sorest troubles.

#### I.1-P7 · HIST
**Art prompt:** A Victorian lecture hall, 1897. Lord Kelvin, 73, white full beard, dark frock coat, standing at a lectern before a seated audience of bearded and moustached Victorian gentlemen in dark suits. Gaslight chandeliers, warm amber light; tall windows with cool evening blue. Kelvin's expression: certain, unhurried. 4:3, no text, no labels, no words. [HIST suffix]
- **n:** 1897. Older and still sure, Kelvin tightens his number: 20 to 40 million years.
- **n:** The maths is flawless. So the bug is in the inputs.

#### I.1-P8 · LAB
**Art prompt:** Back in Deep Time Control. A drawer in the console slides open, glowing amber, revealing a stack of sealed case files (blank covers). Rox, one eyebrow raised, taps the drawer. Avram, determined, leans in. Dusty hugs his globe. Warm amber drawer glow against cool blue window light. 4:3, no text, no labels, no words. [LAB suffix]
- **v:** Physics this good, answer this wrong. That's a bug report.
- **a:** So which input is bugged?
- **v:** Find out.
- **n:** COLD CASE OPENED: KELVIN'S MISSING HEAT.

### 2.2 TOY · COOLING BALL · Kelvin Mode

| Field | Spec |
|---|---|
| Goal (can be failed) | Reproduce Kelvin's own number from his own inputs, then prove with numbers why no allowed input change can stretch the purely conductive model to 4.54 billion years. |
| Screen | Left: a cutaway sphere (temperature as colour, cooled skin as a blue band). Right: a borehole probe showing the surface gradient in K/km, and a logarithmic time scrubber from 1 thousand years to 10 billion years. |
| Direct-manipulation controls | Drag the starting temperature on a thermometer (500 to 8,000 °C); drag rock conductivity k (1.0 to 5.0 W/m/K); density ρ (2,500 to 3,500 kg/m³) and heat capacity c (800 to 1,200 J/kg/K) on two knobs; drag the time scrubber; drag the borehole probe to read the gradient at any depth. Unit chips (°F/°C, ft/m) convert Kelvin's historical inputs on tap. |
| Real equations | κ = k / (ρ c) · cooled-skin depth δ ≈ √(κ t) · surface gradient G = ΔT / √(π κ t) · Kelvin's age t = ΔT² / (π κ G²). DEEP MANUAL: ∂T/∂t = κ ∂²T/∂z², T(z,t) = T_s + ΔT · erf(z / 2√(κt)). |
| Par and 3-star rule | Par = fewest input changes listed per mission. 3 stars: within tolerance at or under par, no hint. 2 stars: within tolerance at par + 2 or with one hint. 1 star: within tolerance. Missing units on a commit box: no credit on that box, with Rox's "Units, Avram." |
| M1 · Kelvin's Desk | Enter Kelvin's 1862 inputs from his HIST card (start 7,000 °F, gradient 1 °F per 50 ft, κ about 1.2 × 10⁻⁶ m²/s), converting units, and read the age. Target 96 Myr ± 10%. Par 3 changes. |
| M2 · The 4.54 Gap | Run the same model to 4.54 billion years and read the predicted gradient (about 5.3 K/km against about 30 measured). Commit two factors: how much hotter the start would have to be (about 6.9 times, near 26,000 °C, hotter than the Sun's surface) or how much lower κ would have to be (about 47 times). Pass: both factors within 10% and both flagged "physically impossible". Par 2 commits. |
| M3 · Kelvin's Last Word | With a 1,200 °C start (the 1890s lab value for melting rock), set κ and G inside measured ranges (κ 0.8 to 1.5 × 10⁻⁶ m²/s, G 20 to 37 K/km) so the age lands in Kelvin's 1897 window of 20 to 40 Myr, then drag the probe to the bottom of the cooled skin and commit its depth in km (about 30 km at 33 Myr, ± 15%). Par 3 changes. |
| M4 · STORM MODE (`BONUS:`) | Rerun Kelvin's own 1862 inputs and find the single assumption that breaks his answer. Four assumption toggles, one at a time: hotter start (5,000 °C), crustal heat source on, rock κ +50%, interior flows (convecting mantle under a 50 km lid). Only "interior flows" alone keeps today's gradient at 4.54 billion years. Pass: identifies that toggle with at most 2 wrong toggles. |
| "Break One Rule" switch | **Let the inside flow.** Conduction-only is replaced by a convecting interior under a thin lid: the surface gradient stays steep for billions of years and the age clock runs off the end of the dial. A one-line console note: "This is John Perry's 1895 objection. Hold that thought until I.2." |
| Failure that teaches | Overshooting M2 by pushing ΔT past 8,000 °C greys the thermometer and the console reads "Hotter than any rock can be and stay rock." No game over; the mission resets to the last valid state. |
| Test hook | `window.RTP_TOY_COOLING = { reset(seed), set({mode:'kelvin', T0C, k, rho, c, toggles}), runTo(years), read() → {ageYears, gradientKperKm, skinKm, heatFlowWm2}, mission(id) → {pass, stars, changes} }`. Deterministic: no `Math.random`; any jitter uses seeded mulberry32. Same seed plus same inputs gives identical outputs to 6 significant figures. |
| QZ registration | `window.RTP_QZ.register({ id:'ch1-I1-toy', ch:1, sub:'I.1', kind:'toy', toy:'COOLING_BALL', mode:'kelvin', missions:['M1','M2','M3','M4'], bonus:['M4'] })` |

### 2.3 FIELD SURVEY I.1 · Lava Lake Drill (3 to 4 min)

- **Setting (new):** a lava lake in a Hawaiian-style crater, filled by an eruption and roofed over by its own crust. Drill crews return in later years and measure the crust thickness. Numbers are generated from the square-root law with realistic magnitudes (crust tens of metres after a few years); they are not presented as a specific historical data set.
- **Task 1 · Place:** drag five drill readings (year, crust thickness in m) onto a plot of thickness against √(time). One reading sits above a hot inflow vent visible on the crater map.
- **Task 2 · Fit:** rotate and slide a line through the good points; the slope a (m per √year) updates live.
- **Task 3 · Reject with a reason:** drag the bad reading off the plot and drop it on its location on the crater map; it must land on the vent (reason shown by placement, no multiple choice).
- **Task 4 · Predict:** set the lake depth gauge (randomised 90 to 130 m) and drag the time marker to the year the crust reaches the lake floor, t = (depth / a)².
- **Task 5 · Back out κ:** from a = c₀√κ with the given melt factor c₀, dial κ in m²/s.
- **Stars:** 1 star: prediction within 10%. 2 stars: within 5% and the vent reading rejected. 3 stars: within 3%, reading rejected, and κ within 20%.
- **Hook:** `window.RTP_SURVEY_I1 = { reset(seed), place(i,x,y), fit(slope,icpt), reject(i,mapXY), predict(year), setKappa(v), score() }`; `RTP_QZ.register({id:'ch1-I1-survey', ch:1, sub:'I.1', kind:'survey'})`.

### 2.4 PLANET MANUAL cards (I.1)

```json
{"id":"c1.cond","ch":1,"sub":"I.1","kind":"law","title":"Heat flows down a temperature slope","plain":"Heat moves through solid rock from hot to cold. The steeper the temperature slope, and the better the rock conducts, the faster the heat flows.","eq":"q = k \\, \\Delta T / \\Delta z","sym":[{"s":"q","m":"heat flow per square metre","u":"W/m²"},{"s":"k","m":"thermal conductivity of the rock","u":"W/(m·K)"},{"s":"\\Delta T","m":"temperature difference","u":"K"},{"s":"\\Delta z","m":"depth difference","u":"m"}],"who":"Joseph Fourier","when":"1822","limits":"One-dimensional, straight up and down, so q is used as a size only. Only for heat moving through solid material; flowing rock carries heat much faster (I.2).","stack":"","bonus":false}
{"id":"c1.skin","ch":1,"sub":"I.1","kind":"law","title":"The cooled skin grows with the square root of time","plain":"A hot body cooling from its surface only cools a skin, and the skin thickens slowly: four times the time gives twice the depth. Rink ice and lava lakes follow the same rule.","eq":"\\delta \\approx \\sqrt{\\kappa t}, \\quad \\kappa = k / (\\rho c)","sym":[{"s":"\\delta","m":"depth of the cooled skin","u":"m"},{"s":"\\kappa","m":"thermal diffusivity","u":"m²/s"},{"s":"t","m":"time since cooling began","u":"s"},{"s":"\\rho","m":"density","u":"kg/m³"},{"s":"c","m":"specific heat capacity","u":"J/(kg·K)"}],"who":"Fourier (diffusion); Kelvin (applied to Earth)","when":"1822; 1862","limits":"Conduction only, uniform rock, no heat sources, no flow.","stack":"","bonus":false}
{"id":"c1.kelvin","ch":1,"sub":"I.1","kind":"method","title":"Kelvin's age from a borehole","plain":"Measure how fast rock warms with depth. A young planet has a thin skin and a steep slope; an old one has a thick skin and a gentle slope. Turn the slope into a time.","eq":"t = \\dfrac{\\Delta T^2}{\\pi \\kappa G^2}","sym":[{"s":"t","m":"time since the planet was molten","u":"s"},{"s":"\\Delta T","m":"starting temperature minus surface temperature","u":"K"},{"s":"G","m":"surface temperature gradient","u":"K/m"},{"s":"\\kappa","m":"thermal diffusivity","u":"m²/s"},{"s":"\\pi","m":"pi, about 3.14","u":"none"}],"who":"William Thomson (Lord Kelvin)","when":"1862","limits":"Assumes a solid planet that only conducts and has no heat source. Both assumptions fail (I.2).","stack":"","bonus":false}
{"id":"c1.kelvin.d","ch":1,"sub":"I.1","kind":"deep","title":"DEEP MANUAL: the cooling half-space","plain":"Kelvin solved the heat equation for rock that starts uniformly hot and has its surface held cold. The surface slope falls as one over the square root of time.","eq":"\\frac{\\partial T}{\\partial t} = \\kappa \\frac{\\partial^2 T}{\\partial z^2}, \\; T = T_s + \\Delta T \\, \\mathrm{erf}\\!\\left(\\frac{z}{2\\sqrt{\\kappa t}}\\right), \\; G = \\left.\\frac{\\partial T}{\\partial z}\\right|_{0} = \\frac{\\Delta T}{\\sqrt{\\pi \\kappa t}}","sym":[{"s":"\\mathrm{erf}","m":"error function, rises from 0 to 1","u":"none"},{"s":"z","m":"depth","u":"m"},{"s":"T_s","m":"surface temperature","u":"K"}],"who":"Kelvin, after Fourier","when":"1862","limits":"Flat half-space approximation; fine while the skin is far thinner than Earth's radius.","stack":"","bonus":false}
{"id":"c1.dep.6000","ch":1,"sub":"I.1","kind":"deprecated","title":"DEPRECATED: a 6,000-year Earth","plain":"In 1650 James Ussher added up generations and reigns in written records and arrived at a creation date of 4004 BC. It was careful bookkeeping of the only records he had.","eq":"","sym":[],"who":"James Ussher","when":"1650","limits":"Written records reach back only a few thousand years. Rock layers, cooling and radioactive clocks keep far longer records. Replaced by radiometric ages (I.3, I.4).","stack":"","bonus":false}
{"id":"c1.dep.kelvin","ch":1,"sub":"I.1","kind":"deprecated","title":"DEPRECATED: Kelvin's 20 to 40 million years","plain":"A flawless calculation on two wrong assumptions: no heat source inside, and a solid interior that only conducts. Replaced by 4.54 billion years.","eq":"t = \\Delta T^2 / (\\pi \\kappa G^2)","sym":[],"who":"Lord Kelvin","when":"1862 to 1897","limits":"Wrong by a factor of about 100. Cold Case: Kelvin's Missing Heat, closed in Chapter III.","stack":"","bonus":false}
```

**LITE vs DEEP:** LITE shows `c1.cond`, `c1.skin`, `c1.kelvin` and both DEPRECATED cards. DEEP MANUAL adds `c1.kelvin.d` (the only calculus in I.1).

### 2.5 FIRMWARE NOTES v1.1

- **NEW FEATURE:** Borehole age estimator. Reads the temperature slope in rock and returns time since the planet was molten.
- **HARDWARE:** Conductive-cooling model (Fourier 1822, Kelvin 1862). Inputs: starting temperature, diffusivity κ, surface gradient G.
- **THE NUMBERS:** Kelvin's inputs give about 96 million years. Cooled skin at that age: about 60 km of a 6,371 km planet.
- **DEPRECATED:** 6,000-year Earth (written-record chronology, 1650).
- **ROLLED BACK:** Nothing yet. Kelvin's age is flagged, not removed.
- **KEPT / FIX:** The square-root law and the heat equation are correct and stay. The fault is in the inputs.
- **SIDE EFFECT:** Darwin and the geologists need hundreds of millions of years; the physics says no. Open conflict.
- **LEDGER:** Measured gradient about 25 to 30 K/km. Model gradient at 4.54 billion years: about 5 K/km. Short by a factor of about 6.
- **NEXT:** v1.2. Look for a heat source, and question the solid interior.

---

## 3. File I.2 · The Hidden Furnace

**Hook:** Radioactivity (STACK LINK: *Build the Suit* Chapter VIII) supplies internal heat that breaks Kelvin's assumption of a passively cooling rock, and a flowing interior breaks the other one.
**Constraint first:** Earth leaks about 47 terawatts through its surface today (about 0.09 W per square metre over 5.1 × 10¹⁴ m²). Show me the energy budget.

### 3.1 STORY panels (8)

#### I.2-P1 · LAB
**Art prompt:** Rox projects a glowing energy-budget bar above the console: a tall bar of outgoing heat, an empty space beside it where income should be. Avram studies it, chin in hand. Dusty holds a mug, looking guilty about the melted console edge from earlier. Warm amber bar light, cool blue room. 4:3, no text, no labels, no words. [LAB suffix]
- **v:** Show me the energy budget. Earth leaks about 47 terawatts through its surface. Right now.
- **a:** And Kelvin's tank has no refill.
- **v:** So go find one.

#### I.2-P2 · HIST
**Art prompt:** Paris, about 1900, a draughty wooden shed laboratory with a leaking glass roof. Marie Curie, early thirties, long dark plain dress, hair pinned up, stirring a large iron cauldron of mineral residue with a long iron rod; Pierre Curie, early forties, short beard, dark suit, examining a small glass vial that glows a faint blue on a crude wooden bench. Cold grey daylight from the roof, faint warm glow from the vial and a small stove. 4:3, no text, no labels, no words. [HIST suffix]
- **n:** Paris, 1898. Marie Curie names the effect radioactivity and, with Pierre Curie, discovers polonium and radium.
- **n:** 1903: Pierre Curie and Albert Laborde find radium salts give off heat nonstop, with no fuel going in.
- **n:** STACK LINK: Build the Suit, Chapter VIII.

#### I.2-P3 · LAB
**Art prompt:** Avram at the console with a holographic cluster of atomic nuclei above his palm; a few nuclei flash and fire tiny bright particles that slow down and glow warm in surrounding grey rock. Avram grinning; Rox beside him, sceptical, holding up one finger. Warm sparks against cool blue hologram light. 4:3, no text, no labels, no words. [LAB suffix]
- **a:** So every atom's a loot box. Random drop, energy out.
- **v:** Analogy noted, now drop it. Unstable nuclei decay, and the particles they fire dump their energy as heat in the rock.
- **v:** No fuel, no switch. For billions of years.

#### I.2-P4 · HIST
**Art prompt:** London, 1895. John Perry, an engineer in his mid-forties, full moustache, high starched collar, dark Victorian suit, at a desk in a technical college office, sketching a cross-section of a sphere with swirling arrows inside on loose paper. A letter with a wax seal lies open beside him. Gas lamp warm light, cool foggy window. Determined expression. 4:3, no text, no labels, no words. [HIST suffix]
- **n:** 1895. John Perry, once Kelvin's assistant, questions a different input: the inside of the planet.
- **n:** If the deep Earth moves heat faster than solid rock conducts it, the surface stays steep far longer.
- **n:** Billions of years, not millions. Kelvin is unconvinced, and few others take it up.

#### I.2-P5 · HIST
**Art prompt:** London, 1904, the Royal Institution lecture theatre: steep curved wooden tiers of seats. Ernest Rutherford, 33, thick moustache, Edwardian suit and waistcoat, lecturing at a long demonstration bench with glass apparatus. In the front row, Lord Kelvin, 80, white full beard, dark coat, eyes just opening with a faint pleased look. Audience of Edwardian men in dark suits. Warm gaslight on the bench, cool shadows in the tiers. 4:3, no text, no labels, no words. [HIST suffix]
- **n:** London, 1904. Ernest Rutherford lectures on radioactivity. Kelvin, 80, sits in the front row.
- **n:** Rutherford: Kelvin's limit only holds if no new heat source turns up. Here is one.
- **n:** Kelvin, who had dozed off, wakes and beams. He never accepts the fix.

#### I.2-P6 · LAB
**Art prompt:** The COOLING BALL toy upgraded: the cutaway sphere now shows slow glowing convection loops in the mantle and scattered warm sparks of radioactive heat in the crust. Avram adjusting two sliders with both hands, focused; Rox gives a single small nod; Dusty scribbling on a sticky note. Warm orange loops against cool blue crust. 4:3, no text, no labels, no words. [LAB suffix]
- **v:** Two broken inputs. No heat source, and no flow inside.
- **a:** Turn both on and the planet's still hot at 4.5 billion.
- **v:** Turn on one at a time and measure what's left of Kelvin's problem. That's your toy.

#### I.2-P7 · LAB (The Bolide cameo)
**Art prompt:** The great window shows the newborn Earth: a red-hot magma-ocean world. Streaking toward it is The Bolide, a cocky grinning flaming space rock with arms crossed and a long fire trail, a planet-sized impactor in the distance. Inside, Avram stares wide-eyed, Rox deadpan with her globe tablet, Dusty ducking under the console. Fiery orange window light against cool blue interior. 4:3, no text, no labels, no words. [LAB suffix]
- **n:** TROUBLEMAKER: THE BOLIDE. "Incoming!"
- **v:** Starting heat: rubble falling together, iron sinking to the core, then one giant hit that makes the Moon.
- **a:** Enough energy to melt the planet several times over.
- **v:** And it all leaks away unless something tops it up.

#### I.2-P8 · LAB
**Art prompt:** Calm after the impact. The CLOCK & INTERIOR HEAT gauge shows half amber, half green. Rox writes on her globe tablet; Avram leans back in his chair, satisfied but thinking; Dusty peeks out from under the console, singed sticky notes in his hair. Warm green gauge glow, cool blue window. 4:3, no text, no labels, no words. [LAB suffix]
- **v:** Decay supplies about half of Earth's heat flow today. The rest is heat left over from formation.
- **a:** So the tank has a refill, and a pump.
- **v:** You've met the refill. The pump gets a proper look in Chapter III.
- **n:** COLD CASE: KELVIN'S MISSING HEAT. STATUS: PARTIAL.

### 3.2 TOY · COOLING BALL · Furnace Mode

| Field | Spec |
|---|---|
| Goal (M0 goal, can be failed) | In one run of 4.54 billion years, match three targets: today's global heat flow (47 TW ± 10%), a crust solid and cool enough to keep rocks from 4.0 billion years ago, and a surface cool enough for zircon-bearing crust and liquid water by 4.4 billion years ago. |
| Screen | Cutaway sphere with mantle convection loops (strength shown by loop speed) and crustal heat sparks; a stacked heat-budget bar (radioactive income vs. outgoing heat); three target lamps; logarithmic clock. |
| Direct-manipulation controls | Drag the starting temperature, preset by an accretion budget card (drag 0 to 100% of the binding energy retained); drag U, Th and K abundances (ppb, ppb, ppm) on three isotope pucks; drag the interior-flow lever (off = Kelvin's conduction-only; on = convecting mantle under a lid, lid thickness 30 to 150 km); toggle the iron-core sinking event. Each isotope puck shows its half-life and fades as it decays. |
| Real equations | Q = q · 4πR² · H(t) = Σ mᵢ hᵢ · 2^(τ / t½,ᵢ) for τ years ago · E = 3GM² / (5R) · ΔT = E / (M c) · convecting lid: q = k (T_m − T_s) / δ_lid · DEEP: M c dT_m/dt = H(t) − Q(t). |
| Par and 3-star rule | Par = 4 parameter changes from the default (Kelvin) state for M3. 3 stars: all targets lit at or under par, no hint. 2 stars: all lit at par + 3 or one hint. 1 star: all lit. |
| M1 · Refill Only | Conduction only, radioactivity on at crustal levels. Commit the factor by which Kelvin's age grows (target: about 4 times, ± 25%) and the verdict: still millions, not billions. Par 1 change. |
| M2 · Refill plus Pump | Turn on interior flow and set U, Th, K to bulk-Earth values (about 20 ppb, 80 ppb, 240 ppm). Hit today's 47 TW ± 10% and commit the radioactive share (about 40 to 50%). Par 3 changes. |
| M3 · All Three Lamps | Light all three target lamps in one run. Par 4 changes. |
| M4 · STORM MODE (`BONUS:`) | Strutt's 1906 puzzle: fill the whole planet with granite-level heat production (about 2.5 µW/m³). The planet heats up instead of cooling. Find the deepest granite-like layer that still matches an average continental heat flow of 65 mW/m² (q = H d, about 26 km), and commit it in km. |
| "Break One Rule" switch | **Remove radioactivity** (M0). With interior flow off, the planet runs out of surface heat in tens of millions of years: exactly Kelvin's number. With flow on, the planet survives but today's heat flow comes out roughly half of what is measured. Both inputs matter. |
| Failure that teaches | Too much heat production: the mantle temperature climbs, the lamps turn red, and the console reads "Planet warming, not cooling. Check your budget." |
| Test hook | `window.RTP_TOY_COOLING.set({mode:'furnace', retainFrac, U_ppb, Th_ppb, K_ppm, flow, lidKm, ironSink})`, `runTo(years)`, `read() → {TW, radShare, mantleK, lamp4000, lamp4400}`, `mission(id)`. Deterministic as in I.1. |
| QZ registration | `window.RTP_QZ.register({ id:'ch1-I2-toy', ch:1, sub:'I.2', kind:'toy', toy:'COOLING_BALL', mode:'furnace', missions:['M1','M2','M3','M4'], bonus:['M4'] })` |

### 3.3 FIELD SURVEY I.2 · Granite Heat Hunt (3 to 4 min)

- **Setting (new):** a granite highland on a continent. Five heat-flow stations, each with a drill hole and a rock sample, scattered on a terrain map.
- **Task 1 · Measure:** at each station, drag the borehole probe to read the gradient (K/km) and dial in the rock conductivity from the sample card; the station computes q = k G in mW/m².
- **Task 2 · Plot:** drag each station onto a plot of heat flow q against the granite's measured heat production H (µW/m³).
- **Task 3 · Fit:** slide and rotate a line q = q_m + D·H. Read the intercept q_m (heat from below the granite, about 30 mW/m²) and the slope D (thickness of the heat-producing layer, about 10 km). Values randomised per seed within realistic ranges.
- **Task 4 · Predict:** place a sixth probe on an unmeasured granite (H given) and commit its predicted heat flow before the reading is revealed.
- **Stars:** 1 star: prediction within 15%. 2 stars: within 8% and D within 20%. 3 stars: within 5%, D within 10%, and q_m within 10%, all with units.
- **Hook:** `window.RTP_SURVEY_I2 = { reset(seed), probe(i, kValue), place(i), fit(qm, D), predict(q), score() }`; `RTP_QZ.register({id:'ch1-I2-survey', ch:1, sub:'I.2', kind:'survey'})`.

### 3.4 PLANET MANUAL cards (I.2)

```json
{"id":"c1.radheat","ch":1,"sub":"I.2","kind":"law","title":"Radioactive rock makes its own heat","plain":"Each kilogram of uranium, thorium or potassium keeps releasing heat as its unstable nuclei decay. Multiply by how much is there.","eq":"P = m \\, h","sym":[{"s":"P","m":"heating power","u":"W"},{"s":"m","m":"mass of the element","u":"kg"},{"s":"h","m":"heat released per kilogram (U about 9.8 × 10⁻⁵, Th about 2.6 × 10⁻⁵, natural K about 3.5 × 10⁻⁹)","u":"W/kg"}],"who":"Marie Curie (radioactivity); Pierre Curie and Albert Laborde (radium heat)","when":"1898; 1903","limits":"Values for natural element mixes today; they were larger in the past.","stack":"STACK LINK: Build the Suit, Chapter VIII (radioactivity and half-life).","bonus":false}
{"id":"c1.budget","ch":1,"sub":"I.2","kind":"method","title":"The planet's heat budget","plain":"Heat out through the surface equals heat made inside plus heat the planet loses from storage. Earth today: about 47 TW out, about 20 TW made by decay.","eq":"Q = q \\cdot 4\\pi R^2, \\quad Q = H_{\\text{rad}} + Q_{\\text{cooling}}","sym":[{"s":"Q","m":"total heat flow out","u":"W"},{"s":"q","m":"heat flow per square metre (about 0.09)","u":"W/m²"},{"s":"R","m":"Earth's radius, 6.371 × 10⁶","u":"m"},{"s":"H_{\\text{rad}}","m":"radioactive heat production","u":"W"},{"s":"Q_{\\text{cooling}}","m":"heat lost from storage","u":"W"}],"who":"Modern synthesis","when":"20th century","limits":"Radiogenic share is about 40 to 50%; geoneutrino measurements narrow it.","stack":"","bonus":false}
{"id":"c1.fade","ch":1,"sub":"I.2","kind":"law","title":"The furnace burns down","plain":"Every heat-making isotope halves on its own schedule, so early Earth made several times more heat than today. Run the clock backwards and the heat doubles every half-life.","eq":"H(\\tau) = H_{\\text{now}} \\cdot 2^{\\tau / t_{1/2}}","sym":[{"s":"H(\\tau)","m":"heat production τ years ago","u":"W"},{"s":"\\tau","m":"time before present","u":"yr"},{"s":"t_{1/2}","m":"half-life","u":"yr"}],"who":"Follows from Rutherford and Soddy's decay law","when":"1902","limits":"Sum isotope by isotope; each has its own half-life.","stack":"STACK LINK: Build the Suit, Chapter VIII.","bonus":false}
{"id":"c1.accrete","ch":1,"sub":"I.2","kind":"law","title":"Falling together makes heat","plain":"Pulling scattered rock together under gravity releases energy as heat: enough, in Earth's case, to melt the planet many times over if none escaped.","eq":"E = \\dfrac{3 G M^2}{5 R}","sym":[{"s":"E","m":"gravitational energy released","u":"J"},{"s":"G","m":"gravitational constant, 6.674 × 10⁻¹¹","u":"N·m²/kg²"},{"s":"M","m":"Earth's mass, 5.972 × 10²⁴","u":"kg"},{"s":"R","m":"Earth's radius","u":"m"}],"who":"Gravitational binding energy (19th-century physics)","when":"1800s","limits":"Uniform sphere. Most of this heat was radiated away during formation.","stack":"Gravitational energy (M0 stack list)","bonus":false}
{"id":"c1.perry","ch":1,"sub":"I.2","kind":"law","title":"Flowing rock beats conducting rock","plain":"If the interior can creep and churn, it carries heat to the base of a thin lid. The lid's thickness is set by the flow, not by the planet's age, so the surface stays steep for billions of years.","eq":"q = k \\, (T_m - T_s) / \\delta_{\\text{lid}}","sym":[{"s":"T_m","m":"interior temperature","u":"K"},{"s":"\\delta_{\\text{lid}}","m":"thickness of the conducting lid","u":"m"}],"who":"John Perry","when":"1895","limits":"Full mechanism (mantle convection) arrives in Chapter III.","stack":"","bonus":false}
{"id": "c1.accrete.d", "ch": 1, "sub": "I.2", "kind": "deep", "title": "DEEP MANUAL: building a planet shell by shell", "plain": "Add one thin shell at a time; each shell falls onto the sphere already built. Add up every shell.", "eq": "dE = \\frac{G\\,m(r)\\,dm}{r}, \\; m(r) = \\tfrac{4}{3}\\pi r^3 \\rho, \\; dm = 4\\pi r^2 \\rho\\,dr, \\; E = \\int_0^R \\tfrac{16}{3}\\pi^2 G \\rho^2 r^4 \\, dr = \\tfrac{16}{15}\\pi^2 G \\rho^2 R^5 = \\frac{3GM^2}{5R}", "sym": [{"s": "m(r)", "m": "mass inside radius r", "u": "kg"}, {"s": "dm", "m": "mass of one thin shell", "u": "kg"}, {"s": "\\rho", "m": "density (uniform)", "u": "kg/m³"}], "who": "Classical mechanics", "when": "1800s", "limits": "Uniform density assumed.", "stack": "", "bonus": false}
{"id":"c1.balance.d","ch":1,"sub":"I.2","kind":"deep","title":"DEEP MANUAL: the planet's thermal balance","plain":"Stored heat changes at the rate income minus outgo. Exponentials in H make the early planet run hot.","eq":"M c \\frac{dT_m}{dt} = \\sum_i H_i e^{-\\lambda_i (t - t_0)} - Q(t), \\quad \\mathrm{Ur} = H_{\\text{rad}} / Q","sym":[{"s":"\\lambda_i","m":"decay constant","u":"1/yr"},{"s":"\\mathrm{Ur}","m":"Urey ratio, income over outgo (about 0.3 to 0.5 for the mantle)","u":"none"}],"who":"Harold Urey (ratio); modern thermal-history models","when":"1950s onward","limits":"BONUS: Urey ratio value still debated.","stack":"STACK LINK: Build the Suit, Chapter VIII.","bonus":true}
{"id":"c1.moonhit","ch":1,"sub":"I.2","kind":"law","title":"BONUS: The Bolide's big hit","plain":"A Mars-sized body struck the young Earth; debris from the collision formed the Moon. It explains a large, iron-poor, dry Moon.","eq":"","sym":[],"who":"William Hartmann and Donald Davis; Alastair Cameron and William Ward","when":"1975 to 1976","limits":"Details of the impactor and the mixing are still argued.","stack":"","bonus":true}
```

**LITE vs DEEP:** LITE shows `c1.radheat`, `c1.budget`, `c1.fade`, `c1.accrete`, `c1.perry`, `c1.moonhit`. DEEP MANUAL adds `c1.accrete.d` and `c1.balance.d` (calculus only here).

### 3.5 FIRMWARE NOTES v1.2

- **NEW FEATURE:** Internal heat source. Radioactive decay of uranium, thorium and potassium heats the rock from inside.
- **HARDWARE:** Decay heating (Curie 1898; Curie and Laborde 1903; Rutherford 1904). Interior flow model (Perry 1895). Accretion budget E = 3GM²/5R.
- **THE NUMBERS:** Heat out about 47 TW; decay supplies about 20 TW. Accretion energy about 2.2 × 10³² J. Early Earth made about 4 to 5 times today's radioactive heat.
- **DEPRECATED:** "Earth is a passively cooling rock."
- **ROLLED BACK:** Kelvin's conduction-only interior.
- **KEPT / FIX:** Heat equation kept for the thin outer lid. Fix: add sources, and let the interior flow.
- **SIDE EFFECT:** The same decay that heats the planet runs at a fixed rate. It can be used as a clock.
- **LEDGER:** Radiogenic share of today's heat flow about 40 to 50%. Cold Case Kelvin's Missing Heat: PARTIAL.
- **NEXT:** v1.3. Turn the furnace into a stopwatch.

---

## 4. File I.3 · Clocks in Crystals

**Hook:** Half-lives, zircon crystals, uranium-to-lead decay and Arthur Holmes's geological time scale. Derive the daughter-to-parent ratio clock before naming radiometric dating.
**Constraint first:** you can never count the atoms a rock started with. You can only count what is left and what it turned into.

### 4.1 STORY panels (8)

#### I.3-P1 · LAB
**Art prompt:** Close on a binocular microscope at a lab bench; the eyepiece view projected as a hologram shows a single tiny honey-coloured zircon crystal, sharply faceted. Rox adjusts the focus, calm; Avram squints at the hologram, curious. Warm bench lamp against cool blue hologram. 4:3, no text, no labels, no words. [LAB suffix]
- **v:** The furnace is also a clock. Uranium turns into lead at a fixed rate.
- **a:** Fixed? You said each atom's random.
- **v:** Each one is. A billion billion of them aren't.

#### I.3-P2 · LAB
**Art prompt:** Avram at the HALF-LIFE CLOCK toy: a large glowing grid of atoms, bright parent atoms flicking to dim daughter atoms in a random scatter; a holographic bar beside the grid shrinking in steps. Avram leaning in, fascinated; Rox watching with arms folded. Warm bright atoms against cool dark grid. 4:3, no text, no labels, no words. [LAB suffix]
- **a:** Like a respawn timer where you only know the average.
- **n:** 1,000 → 500 → 250 → 125. Same time for every halving.
- **a:** It doesn't count down. It halves.

#### I.3-P3 · LAB
**Art prompt:** Avram holds a small stopwatch, the hologram grid now split into bright parent and dim daughter atoms with a ratio bar between them. Rox taps the ratio bar with her stylus. Dusty in the background, sticky note on his forehead, trying to keep up. Warm stopwatch glint, cool blue hologram. 4:3, no text, no labels, no words. [LAB suffix]
- **a:** A penalty clock counts down two minutes flat. This one never hits zero.
- **v:** So what can you count, if not the start?
- **a:** What's left, and what it turned into. One daughter per parent: one half-life. Three per parent: two.

#### I.3-P4 · LAB (hidden trilobite)
**Art prompt:** Dusty's cluttered desk: rock slabs, sticky notes, a desk globe. Dusty proudly holds up a shiny grey, heavy, cube-shaped lead-rich crystal. On the edge of one rock slab in the lower-left third, partly under a yellow sticky note, a tiny trilobite fossil (thumbnail-sized, easy to miss). Rox sceptical, one eyebrow up; Avram thinking. Warm desk lamp, cool blue room. 4:3, no text, no labels, no words. [LAB suffix]
- **f:** Found the perfect clock crystal! It's packed with lead already.
- **v:** Then you can't tell lead it started with from lead the clock made.
- **a:** We need a crystal that refuses lead when it grows.
- **n:** CANDIDATE: ZIRCON.

#### I.3-P5 · LAB
**Art prompt:** A holographic close-up of a crystal lattice: neat rows of atoms; one large glowing atom slots snugly into a lattice site while a differently coloured, larger atom bounces off the surface. Rox points at the slotting atom; Avram nods slowly, getting it. Warm glowing atoms, cool lattice blue. 4:3, no text, no labels, no words. [LAB suffix]
- **v:** Uranium has the right size and charge to sit where zirconium goes. Lead doesn't fit.
- **a:** So any lead inside got made inside. The stopwatch starts at zero.
- **v:** And zircons survive erosion, heat and pressure. That's radiometric dating.

#### I.3-P6 · HIST
**Art prompt:** London, 1911, a laboratory at Imperial College. Arthur Holmes, 21, clean-shaven, neatly parted hair, white shirt with sleeves rolled up and a dark waistcoat, crushing a mineral sample with a mortar and pestle beside glass flasks and a small furnace. Late-evening lamp light, warm; cool blue window. Intense, patient expression. 4:3, no text, no labels, no words. [HIST suffix]
- **n:** London, 1911. Arthur Holmes, 21, measures uranium and lead in old minerals.
- **n:** His oldest age: about 1.6 billion years, already 40 times older than Kelvin allowed.
- **n:** 1913: his book lines rock ages up on one timeline, the first geological time scale with numbers.

#### I.3-P7 · HIST
**Art prompt:** Edinburgh, 1940s, a university study. Arthur Holmes, mid-fifties, receding grey hair, round spectacles, tweed jacket, standing at a tall drawing board inking a long vertical chart of coloured bands (no writing on it). Piles of offprints on the floor. Warm desk lamp, cool northern window light. Quietly stubborn expression. 4:3, no text, no labels, no words. [HIST suffix]
- **n:** Holmes keeps refining it for decades, often short of money and support.
- **n:** By 1946 his estimate for Earth: about 3.35 billion years, and climbing.

#### I.3-P8 · LAB
**Art prompt:** Avram at the HALF-LIFE CLOCK with two clock faces glowing side by side above one zircon hologram, one ticking fast and one slow. Rox, arms folded, examiner-strict look; Avram confident, cracking his knuckles. Dusty gives a thumbs-up from behind. Warm clock glow, cool blue room. 4:3, no text, no labels, no words. [LAB suffix]
- **v:** Every zircon carries two uranium clocks, running at different speeds.
- **a:** If both clocks agree, nobody tampered with the evidence.
- **v:** If they don't, something leaked. Spot it, or I mark you down.

### 4.2 TOY · HALF-LIFE CLOCK · Zircon Mode

| Field | Spec |
|---|---|
| Goal (can be failed) | Date three zircons from one granite to within ±1%, using both uranium clocks, and catch the grain that lost lead. |
| Screen | Left: atom grid (parents bright, daughters dim) with a logarithmic time scrubber. Centre: two ratio bars, ²⁰⁶Pb/²³⁸U and ²⁰⁷Pb/²³⁵U. Right: the two-clock (concordia) curve, the path both ratios trace together as time runs. |
| Direct-manipulation controls | Drag the time scrubber; drag the half-life dial for each clock (with snap points at measured values); drag a grain's measured point onto the concordia plot; drag a "lead loss" arrow from a discordant point back toward the curve; pinch an error bar. |
| Real equations | N = N₀ (1/2)^(t/t½) · D/P = 2^(t/t½) − 1 · t = t½ · log₂(1 + D/P) · DEEP: dN/dt = −λN, N = N₀ e^(−λt), t½ = ln 2 / λ, t = (1/λ) ln(1 + D/P). Constants: ²³⁸U → ²⁰⁶Pb t½ = 4.468 billion years; ²³⁵U → ²⁰⁷Pb t½ = 0.704 billion years. |
| Par and 3-star rule | Par = fewest scrubber and dial adjustments per mission. 3 stars: within ±1% at or under par, no hint. 2 stars: within ±3% or par + 3. 1 star: within ±5%. |
| M1 · Read the Stopwatch | One grain, one clock (²³⁸U). Scrub until the simulated ratio matches the measured ratio; commit the age with units. Par 4 adjustments. |
| M2 · Two Clocks | Same grain, both clocks. Find the single time at which both ratios match; commit the age and confirm "concordant". Par 5. |
| M3 · The Leaky Grain | Three grains; one is cracked and has lost lead. Place all three on the concordia plot, flag the leaker by dragging its lead-loss arrow, and commit the age from the two good grains ±1%. Par 6. |
| M4 · STORM MODE (`BONUS:`) | Holmes's Handicap: before 1935 nobody could tell ²³⁵U from ²³⁸U. Date a grain with the two lumped into a single "uranium" clock and measure how far off the answer is, then commit which clock biases it and in which direction. |
| "Break One Rule" switch | **Let the crystal accept lead.** The lattice now takes in lead as it grows: every grain starts with lead already inside and all three ages come out too old by hundreds of millions of years. Console: "This is why Dusty's crystal failed." |
| Failure that teaches | Committing an age without a half-life selected: the clock face stays blank and Rox's line is "A clock with no tick rate is a rock." |
| Test hook | `window.RTP_TOY_HALFLIFE = { reset(seed), set({mode:'zircon', halfLife238, halfLife235, lumped, acceptLead}), scrubTo(years), grains() → [{r206_238, r207_235, leaky}], place(i,x,y), flagLeak(i), commit(ageYears, errYears), mission(id) → {pass, stars, adjustments} }`. Grain data are generated from the seed; deterministic. |
| QZ registration | `window.RTP_QZ.register({ id:'ch1-I3-toy', ch:1, sub:'I.3', kind:'toy', toy:'HALF_LIFE_CLOCK', mode:'zircon', missions:['M1','M2','M3','M4'], bonus:['M4'] })` |

### 4.3 FIELD SURVEY I.3 · Date the Zircon (chapter flagship, 4 to 5 min; from M0)

- **Setting (new):** sand from a riverbank below an old granite. Three zircon grains have been picked out; one is visibly cracked. Ages randomised per seed between 1.0 and 3.5 billion years.
- **Brief (drums, secondary tie-in, used once):** "A metronome keeps a fixed beat. A half-life keeps a fixed ratio. Your job: read the beat."
- **Task 1 · Measure:** for each grain, drag the measurement probe onto the grain's polished core (not the rim) to read ²⁰⁶Pb/²³⁸U and ²⁰⁷Pb/²³⁵U.
- **Task 2 · Plot:** drag the three points onto the concordia curve.
- **Task 3 · Reject with a reason:** the cracked grain sits below the curve. Drag its lead-loss arrow back to the curve (the reason is shown by the arrow's direction: lead escaped, so the grain reads too young).
- **Task 4 · Report:** set the half-life dial you used, drag the age marker, and pinch the error bar to the spread of the two good grains.
- **Stars:** 1 star: age within 3% with units. 2 stars: within 2% and the leaker rejected. 3 stars: within 1%, leaker rejected, error bar within a factor of 2 of the true spread, and the correct half-life shown.
- **Hook:** `window.RTP_SURVEY_I3 = { reset(seed), probe(i, spot), place(i,x,y), lossArrow(i, dx, dy), report(ageYears, errYears, halfLifeYears), score() }`; `RTP_QZ.register({id:'ch1-I3-survey', ch:1, sub:'I.3', kind:'survey', flagship:true})`.

### 4.4 PLANET MANUAL cards (I.3)

```json
{"id":"c1.half","ch":1,"sub":"I.3","kind":"law","title":"Half-life: the same time for every halving","plain":"In one half-life, half of whatever unstable atoms remain decay. It does not count down to zero; it halves, again and again.","eq":"N = N_0 \\left(\\tfrac{1}{2}\\right)^{t / t_{1/2}}","sym":[{"s":"N","m":"parent atoms left","u":"count"},{"s":"N_0","m":"parent atoms at the start","u":"count"},{"s":"t","m":"time elapsed","u":"yr"},{"s":"t_{1/2}","m":"half-life","u":"yr"}],"who":"Ernest Rutherford and Frederick Soddy","when":"1902 to 1903","limits":"A statistical law: exact for huge numbers of atoms, meaningless for one atom.","stack":"STACK LINK: Build the Suit, Chapter VIII (radioactivity and half-life).","bonus":false}
{"id":"c1.dpclock","ch":1,"sub":"I.3","kind":"method","title":"The daughter-to-parent clock","plain":"Count the parent atoms left and the daughter atoms made. Their ratio tells you how many half-lives have passed, without ever knowing the starting number.","eq":"\\frac{D}{P} = 2^{t / t_{1/2}} - 1, \\quad t = t_{1/2} \\log_2\\!\\left(1 + \\frac{D}{P}\\right)","sym":[{"s":"D","m":"daughter atoms made by decay","u":"count"},{"s":"P","m":"parent atoms left","u":"count"},{"s":"\\log_2","m":"how many doublings give this number","u":"none"}],"who":"Ernest Rutherford (idea, 1905); Bertram Boltwood (first uranium-lead ages, 1907); Arthur Holmes (1911)","when":"1905 to 1911","limits":"Assumes no daughter at the start and nothing gained or lost since (a closed system).","stack":"STACK LINK: Build the Suit, Chapter VIII.","bonus":false}
{"id":"c1.uclocks","ch":1,"sub":"I.3","kind":"constant","title":"The two uranium clocks","plain":"Uranium-238 decays to lead-206 slowly; uranium-235 decays to lead-207 about six times faster. Both live in the same crystal.","eq":"t_{1/2}(^{238}\\mathrm{U}) = 4.468 \\times 10^9\\,\\mathrm{yr}, \\quad t_{1/2}(^{235}\\mathrm{U}) = 7.04 \\times 10^8\\,\\mathrm{yr}","sym":[{"s":"^{238}\\mathrm{U}","m":"uranium-238 (99.3% of natural uranium)","u":"none"},{"s":"^{235}\\mathrm{U}","m":"uranium-235 (0.72%)","u":"none"}],"who":"Measured by many labs; uranium-235 identified by Arthur Dempster","when":"1935 onward","limits":"Present-day ratio ²³⁸U/²³⁵U = 137.88.","stack":"","bonus":false}
{"id":"c1.zircon","ch":1,"sub":"I.3","kind":"method","title":"Zircon: a clock that starts at zero","plain":"Zircon takes uranium into its crystal (right size, right charge to replace zirconium) and shuts lead out. Any lead inside was made inside.","eq":"","sym":[],"who":"Mineral physics; zircon dating developed through the 20th century","when":"1950s onward","limits":"Cracks let lead escape; old cores can hide inside younger rims.","stack":"","bonus":false}
{"id":"c1.concord","ch":1,"sub":"I.3","kind":"method","title":"Two clocks must agree","plain":"Plot one clock against the other as time runs and you get a curve. A grain on the curve is trustworthy. A grain below it has lost lead.","eq":"\\frac{^{206}\\mathrm{Pb}^*}{^{238}\\mathrm{U}} = 2^{t / 4.468} - 1, \\quad \\frac{^{207}\\mathrm{Pb}^*}{^{235}\\mathrm{U}} = 2^{t / 0.704} - 1 \\; (t \\text{ in billions of years})","sym":[{"s":"\\mathrm{Pb}^*","m":"lead made by decay","u":"count"}],"who":"George Wetherill","when":"1956","limits":"Lead loss pulls points toward the origin along a straight chord.","stack":"","bonus":false}
{"id":"c1.timescale","ch":1,"sub":"I.3","kind":"record","title":"The first geological time scale with numbers","plain":"Holmes lined up layers that geologists had ordered by hand and pinned ages on them with radioactive clocks.","eq":"","sym":[],"who":"Arthur Holmes","when":"1913 (first), 1947 and 1960 (revisions)","limits":"Early ages had large errors; the order of the layers held up.","stack":"","bonus":false}
{"id":"c1.dpclock.d","ch":1,"sub":"I.3","kind":"deep","title":"DEEP MANUAL: the decay law from one rule","plain":"Each atom has the same chance per second of decaying, so the rate of loss is proportional to how many are left. Solve it.","eq":"\\frac{dN}{dt} = -\\lambda N \\Rightarrow N = N_0 e^{-\\lambda t}, \\; t_{1/2} = \\frac{\\ln 2}{\\lambda}, \\; D = N(e^{\\lambda t} - 1), \\; t = \\frac{1}{\\lambda} \\ln\\!\\left(1 + \\frac{D}{P}\\right)","sym":[{"s":"\\lambda","m":"decay constant (²³⁸U: 1.55125 × 10⁻¹⁰; ²³⁵U: 9.8485 × 10⁻¹⁰)","u":"1/yr"},{"s":"e","m":"Euler's number, about 2.718","u":"none"},{"s":"\\ln","m":"natural logarithm","u":"none"}],"who":"Rutherford and Soddy","when":"1902","limits":"Same closed-system assumption.","stack":"STACK LINK: Build the Suit, Chapter VIII.","bonus":false}
```

**LITE vs DEEP:** LITE uses powers of two and log₂ only. DEEP MANUAL adds `c1.dpclock.d` (the only calculus in I.3).

### 4.5 FIRMWARE NOTES v1.3

- **NEW FEATURE:** Radiometric clock. The daughter-to-parent ratio gives elapsed time without knowing the starting amount.
- **HARDWARE:** Decay law (Rutherford and Soddy 1902). Uranium-lead ages (Boltwood 1907, Holmes 1911). Zircon as a zero-lead starter. Two-clock check (Wetherill 1956).
- **THE NUMBERS:** ²³⁸U half-life 4.468 billion years; ²³⁵U 0.704 billion years. Holmes 1911: about 1.6 billion years. Holmes 1946: about 3.35 billion years for Earth.
- **DEPRECATED:** Ages from sediment thickness and ocean saltiness (too many unknown rates).
- **ROLLED BACK:** Kelvin's age ceiling, now contradicted by direct measurement.
- **KEPT / FIX:** The relative order of rock layers is kept; the clocks put numbers on it.
- **SIDE EFFECT:** A clock is only as good as its sample. Lead that sneaks in or leaks out corrupts the reading.
- **LEDGER:** Oldest rocks about 4.0 billion years; oldest zircon grains about 4.4. The planet is older than any rock it kept.
- **NEXT:** v1.4. Date something that never got recycled, in a lab with no stray lead.

---

## 5. File I.4 · Patterson's Clean Room

**Hook:** Clair Patterson's obsessive fight against stray lead, using lead from the Canyon Diablo iron meteorite to pin Earth's age at 4.55 billion years, and his later fight against leaded gasoline.
**Constraint first:** Earth recycles its surface. No rock from its first moments survives, so the birthday has to come from something else.

### 5.1 STORY panels (9)

#### I.4-P1 · LAB
**Art prompt:** Rox projects a hologram of the globe with crust being pulled down at ocean trenches and new crust forming at ridges, layers eroding. Avram frowns at it, frustrated, arms spread; Dusty stacks rock samples in descending size order. Warm lava highlights, cool ocean blues. 4:3, no text, no labels, no words. [LAB suffix]
- **v:** Oldest rock: about 4 billion years. Oldest grain: 4.4. Neither is the birthday.
- **a:** Plates and erosion keep wiping the save.
- **v:** So date something that formed with Earth and never got recycled.

#### I.4-P2 · HIST
**Art prompt:** University of Chicago, 1948, a cramped chemistry lab. Harrison Brown, about 30, short dark hair, dark suit and tie, hands a fist-sized dark metallic meteorite fragment to Clair Patterson, about 26, short crew cut, white shirt with sleeves rolled up, narrow tie. Glass beakers and a fume hood behind them. Warm overhead lamp, cool window light. Brown confident, Patterson eager. 4:3, no text, no labels, no words. [HIST suffix]
- **n:** Chicago, 1948. Harrison Brown hands graduate student Clair Patterson a job: measure the lead in a meteorite.
- **n:** Iron meteorites hold almost no uranium, so their lead is a snapshot of the Solar System's starting lead.
- **n:** Brown expects a quick result. It takes years.

#### I.4-P3 · HIST
**Art prompt:** Late-night 1950 laboratory: Patterson alone at a bench with rows of glass beakers under a single lamp; fine dust motes glowing in the lamp beam all around him. He stares at a page of results, frustrated, hand in his hair. Warm lamp beam, cold dark room. 4:3, no text, no labels, no words. [HIST suffix]
- **n:** His lead numbers come out too high, and never the same twice.
- **n:** The culprit: lead in the air, the dust, the glassware, the reagents, his own hair.

#### I.4-P4 · HIST
**Art prompt:** Pasadena, early 1950s, an early ultra-clean laboratory: bare scrubbed surfaces, filtered-air vents, quartz glass stills distilling acid. Clair Patterson, about 30, crew cut, in a white coverall, cloth hair cover and plastic overshoes, scrubbing a bench with intense focus. Cool white clean light, a warm amber glow from a heating mantle under a still. 4:3, no text, no labels, no words. [HIST suffix]
- **n:** Pasadena, early 1950s. Patterson builds one of the first ultra-clean labs.
- **n:** Filtered air. Acids distilled again and again. Everything scrubbed. Visitors are told: touch nothing.
- **a:** Anti-cheat for chemistry.

#### I.4-P5 · LAB
**Art prompt:** Avram at the HALF-LIFE CLOCK in Clean Room Mode: data points on a holographic plot surrounded by speckled noise. Dusty, in an oversized white clean suit with the hood askew and sleeves far too long, has a sleeve trailing across the sample tray; he holds a neat tally sheet. Rox pointing at the sleeve, unimpressed; Avram focused on the plot. Cool white clean-room light, warm console glow. 4:3, no text, no labels, no words. [LAB suffix]
- **f:** I suited up for solidarity!
- **v:** Your sleeve's in the sample, Dusty.
- **a:** One fingerprint of lead and the age shifts by millions of years.
- **n:** BLANK: the lead your own lab adds. Measure it. Subtract it.

#### I.4-P6 · LAB
**Art prompt:** A clean holographic plot: several glowing points falling on one straight sloped line. Rox traces the line with her stylus; Avram, eyes narrowed, mirrors the slope with his hand like lining up a shot on goal. Dusty, hood finally straight, watches. Warm points against cool dark plot. 4:3, no text, no labels, no words. [LAB suffix]
- **v:** One kind of lead, lead-204, is made by no decay at all. Use it as the yardstick.
- **a:** Plot both decay-made leads against it, and samples with one birthday land on one line.
- **v:** The slope depends only on time. That's the isochron.

#### I.4-P7 · HIST
**Art prompt:** A national laboratory near Chicago, 1953: a large 1950s mass spectrometer with a curved magnet, valves and analogue dials, cables everywhere. Clair Patterson, crew cut, white shirt and tie, leaning toward a strip-chart recorder as its pen traces peaks; quiet elation on his face. Warm indicator lamps against cool fluorescent light. 4:3, no text, no labels, no words. [HIST suffix]
- **n:** 1953. Lead from the Canyon Diablo meteorite, the iron that blasted Arizona's Meteor Crater, finally reads clean.
- **n:** Meteorites and Earth sit on one line: 4.55 billion years. Published 1956. Today's best value: 4.54.

#### I.4-P8 · HIST
**Art prompt:** Greenland ice sheet, mid-1960s: a field camp of canvas tents and a drilling tower on blinding white snow. Clair Patterson, late thirties, crew cut, heavy parka and goggles pushed up, holding a long ice core section in gloved hands; two bundled scientists in period parkas behind him. Low golden sun against deep blue shadows on the snow. 4:3, no text, no labels, no words. [HIST suffix]
- **n:** Second fight. His clean methods show lead in modern air, seawater and ice far above natural, mostly from leaded gasoline.
- **n:** Greenland ice: hundreds of times more lead than ancient layers. He faces heavy pushback, and keeps measuring.
- **n:** US gasoline for cars is lead-free by 1996. Average blood lead falls by more than 90%.

#### I.4-P9 · LAB (final panel: Rox's half-smile)
**Art prompt:** Deep Time Control at dawn: the CLOCK & INTERIOR HEAT gauge glows steady green; the globe in the window looks calm and blue with a thin cooled crust. Avram leans back, relieved and proud; Dusty cheers, sticky notes flying; Rox, headset around her neck, glances at Avram with a rare, subtle half-smile, barely there, eyes still evaluating. Warm sunrise gold from the window against cool console blue. 4:3, no text, no labels, no words. [LAB suffix]
- **n:** CLOCK & INTERIOR HEAT: SYSTEM STABLE. PLANET AGE: 4.54 BILLION YEARS.
- **a:** From 100 million to 4.54 billion. Two bad inputs and one very clean room.
- **v:** … Acceptable. Checkride's next. Bring units.

### 5.2 TOY · HALF-LIFE CLOCK · Clean Room Mode

| Field | Spec |
|---|---|
| Goal (can be failed) | Recover the age of the Solar System from five lead samples (Canyon Diablo, three stony meteorites, one modern ocean sediment for Earth), each contaminated by a lab blank, to within ±1% (4.50 to 4.60 billion years), inside a fixed clean-up budget. |
| Screen | Left: a 1950s lab floor plan with contamination sources glowing (air, dust, glassware, reagents, people). Right: the lead-lead plot, ²⁰⁷Pb/²⁰⁴Pb against ²⁰⁶Pb/²⁰⁴Pb, with points jittered by contamination. A slope-to-age dial below. |
| Direct-manipulation controls | Drag clean-up cards onto the floor plan (filter the air, re-distil acids, acid-wash vessels, suit up, leach the outer surface); each cuts its source by a stated factor and costs budget. Tap "run blank" to measure the procedure blank, then drag the blank subtraction slider. Rotate and slide the isochron line through the points; read its slope on the dial. |
| Real equations | Corrected = measured − blank (mass of lead, then ratios recomputed) · isochron slope S = (1/137.88) · (2^(t/0.704) − 1) / (2^(t/4.468) − 1) with t in billions of years · DEEP: S = (1/137.88) · (e^(λ₂₃₅t) − 1) / (e^(λ₂₃₈t) − 1). Reference: S ≈ 0.6176 at 4.55 billion years; 0.6134 at 4.54. Canyon Diablo starting ratios ²⁰⁶Pb/²⁰⁴Pb = 9.307, ²⁰⁷Pb/²⁰⁴Pb = 10.294. |
| Par and 3-star rule | Par = budget units spent (lower is better) plus line adjustments. 3 stars: age within ±1% with the blank subtracted, Earth's sediment on the line, at or under par budget. 2 stars: within ±2% or over par budget by up to 30%. 1 star: within ±5%. |
| M1 · Find the Blank | Run blanks, choose clean-up cards, and get Canyon Diablo's starting ratios within ±2% of 9.307 and 10.294. Dusty's tally of blank readings is pre-loaded and correct (his redeeming beat). Par 3 cards. |
| M2 · One Line | Fit the isochron through the four meteorites and commit the age ±1%. Par: 5 line adjustments. |
| M3 · Same Birthday | Add the ocean-sediment point (Earth's average lead). It must sit on the meteorite line; commit Earth's age with an error bar and the sentence "Earth formed with the meteorites." Par: budget 8 units. |
| M4 · STORM MODE (`BONUS:`) | The 1950s Budget: half the clean-up budget and a dirtier starting lab. Find the cheapest set of cards that still gets the age within ±1%, and commit which single source matters most. |
| "Break One Rule" switch | **Open the lab door.** Contamination returns to ordinary 1950s levels: points scatter, the line tilts, and the age drifts by hundreds of millions of years and changes every run. |
| Failure that teaches | Fitting the line before subtracting the blank: the dial reads an age, then a console stamp "CONTAMINATED" appears over it, and Rox: "Clean first, measure second." |
| Test hook | `window.RTP_TOY_HALFLIFE.set({mode:'clean', cards:[...], blankSub, doorOpen})`, `runBlank()`, `fitLine(slope, intercept)`, `read() → {slope, ageYears, blankNg, budget}`, `mission(id)`. Contamination jitter from seeded mulberry32 only. |
| QZ registration | `window.RTP_QZ.register({ id:'ch1-I4-toy', ch:1, sub:'I.4', kind:'toy', toy:'HALF_LIFE_CLOCK', mode:'clean', missions:['M1','M2','M3','M4'], bonus:['M4'] })` |

### 5.3 FIELD SURVEY I.4 · Blue-Ice Meteorites (4 min)

- **Setting (new):** a blue-ice field in Antarctica where wind strips the snow and meteorites collect on the surface.
- **Task 1 · Collect clean:** drag the sled to five dark stones on the ice map; for each, drag a sterile bag onto it before touching (skipping the bag adds a handling blank to that stone).
- **Task 2 · Leach:** each stone has a weathered rind holding modern lead from the environment. Drag the acid-leach dial step by step; ²⁰⁶Pb/²⁰⁴Pb changes each step and settles on a plateau. Drag the plateau marker to the settled value.
- **Task 3 · Plot and fit:** drag the five plateau points onto the lead-lead plot and fit the line.
- **Task 4 · Report:** read the slope, set the age on the slope-to-age dial, and pinch the error bar.
- **Stars:** 1 star: age within 3%. 2 stars: within 2%, all stones bagged. 3 stars: within 1%, all stones bagged, every plateau within 1% of its true value.
- **Hook:** `window.RTP_SURVEY_I4 = { reset(seed), bag(i), leach(i, steps), plateau(i, value), fit(slope, icpt), report(ageYears, errYears), score() }`; `RTP_QZ.register({id:'ch1-I4-survey', ch:1, sub:'I.4', kind:'survey'})`.

### 5.4 PLANET MANUAL cards (I.4)

```json
{"id":"c1.blank","ch":1,"sub":"I.4","kind":"method","title":"The lab blank","plain":"Run the whole procedure with no sample at all. Whatever lead turns up came from your lab. Subtract it from every real measurement.","eq":"m_{\\text{true}} = m_{\\text{measured}} - m_{\\text{blank}}","sym":[{"s":"m","m":"mass of lead","u":"ng"}],"who":"Clair Patterson","when":"1950s","limits":"Only works if the blank is small and steady compared with the sample.","stack":"","bonus":false}
{"id":"c1.isochron","ch":1,"sub":"I.4","kind":"method","title":"The lead-lead isochron","plain":"Divide both decay-made leads by lead-204, which no decay makes. Samples that formed together from the same starting lead fall on one straight line whose slope depends only on their age.","eq":"S = \\frac{1}{137.88} \\cdot \\frac{2^{t/0.704} - 1}{2^{t/4.468} - 1} \\quad (t \\text{ in billions of years})","sym":[{"s":"S","m":"slope of ²⁰⁷Pb/²⁰⁴Pb against ²⁰⁶Pb/²⁰⁴Pb","u":"none"},{"s":"137.88","m":"today's ²³⁸U/²³⁵U ratio","u":"none"},{"s":"t","m":"age","u":"billion yr"}],"who":"Friedrich Houtermans and Arthur Holmes (model, 1946); Clair Patterson (meteorites, 1953 to 1956)","when":"1946 to 1956","limits":"All samples must share one starting lead and stay closed systems.","stack":"","bonus":false}
{"id":"c1.age","ch":1,"sub":"I.4","kind":"constant","title":"The age of the Earth","plain":"Earth formed with the meteorites. Patterson's 1956 value has barely moved.","eq":"t_{\\oplus} = 4.54 \\pm 0.05 \\times 10^9\\,\\mathrm{yr}","sym":[{"s":"t_{\\oplus}","m":"age of the Earth","u":"yr"}],"who":"Clair Patterson (4.55 ± 0.07 billion years)","when":"1956; modern value from many methods","limits":"Dates the formation of the Solar System's solids and Earth's lead; the oldest solids are about 4.567 billion years old.","stack":"","bonus":false}
{"id":"c1.cdt","ch":1,"sub":"I.4","kind":"constant","title":"Canyon Diablo: the starting lead","plain":"Iron-sulfide nodules (troilite) inside the Canyon Diablo iron meteorite hold almost no uranium, so their lead never grew. It is the Solar System's starting lead.","eq":"\\left(\\tfrac{^{206}\\mathrm{Pb}}{^{204}\\mathrm{Pb}}\\right)_0 = 9.307, \\quad \\left(\\tfrac{^{207}\\mathrm{Pb}}{^{204}\\mathrm{Pb}}\\right)_0 = 10.294","sym":[],"who":"Patterson (1953 to 1956); refined by later labs","when":"1956; 1973 refinement","limits":"The meteorite made Meteor Crater, Arizona, about 50,000 years ago.","stack":"","bonus":false}
{"id":"c1.leadrecord","ch":1,"sub":"I.4","kind":"record","title":"Lead in the modern world","plain":"Clean methods showed modern lead in air, seawater and ice far above natural levels, mostly from leaded gasoline. After phase-out, measured blood lead fell steeply.","eq":"","sym":[],"who":"Clair Patterson","when":"1965 onward; US on-road phase-out complete 1996","limits":"Full measurement story in Chapter IX.","stack":"","bonus":false}
{"id":"c1.isochron.d","ch":1,"sub":"I.4","kind":"deep","title":"DEEP MANUAL: why the isochron is a straight line","plain":"Write each decay-made lead with its own exponential, divide one by the other, and the uranium amount cancels.","eq":"\\frac{^{207}\\mathrm{Pb}}{^{204}\\mathrm{Pb}} - a_0 = \\frac{^{235}\\mathrm{U}}{^{204}\\mathrm{Pb}}(e^{\\lambda_{235} t} - 1), \\; \\frac{^{206}\\mathrm{Pb}}{^{204}\\mathrm{Pb}} - b_0 = \\frac{^{238}\\mathrm{U}}{^{204}\\mathrm{Pb}}(e^{\\lambda_{238} t} - 1), \\; S = \\frac{1}{137.88}\\frac{e^{\\lambda_{235}t} - 1}{e^{\\lambda_{238}t} - 1}","sym":[{"s":"a_0, b_0","m":"starting ratios (Canyon Diablo)","u":"none"},{"s":"\\lambda_{235}, \\lambda_{238}","m":"decay constants","u":"1/yr"}],"who":"Houtermans; Patterson","when":"1946; 1956","limits":"BONUS: solving S for t has no neat formula; the tool iterates.","stack":"","bonus":true}
```

### 5.5 Math-tool pop-up cards (chapter-wide, open from any underlined symbol)

```json
{"id":"tool.ln","ch":1,"sub":"tool","kind":"tool","title":"e and ln","plain":"e (about 2.718) is the growth number for anything that changes in proportion to its size. ln undoes it: ln(e^x) = x. Handy fact: ln 2 ≈ 0.693, so a half-life is 0.693 divided by the decay constant.","eq":"\\ln(e^x) = x, \\quad t_{1/2} = \\frac{\\ln 2}{\\lambda}","sym":[{"s":"e","m":"Euler's number","u":"none"},{"s":"\\ln","m":"natural logarithm","u":"none"}],"who":"Leonhard Euler (named e)","when":"1730s","limits":"","stack":"","bonus":false}
{"id":"tool.log","ch":1,"sub":"tool","kind":"tool","title":"log: counting powers","plain":"log₁₀ counts powers of ten (log₁₀ 1000 = 3); log₂ counts doublings (log₂ 8 = 3). The deep-time dial is logarithmic: each tick is ten times the last.","eq":"\\log_b(b^x) = x, \\quad \\log_2 y = \\frac{\\ln y}{\\ln 2}","sym":[{"s":"b","m":"base","u":"none"}],"who":"John Napier","when":"1614","limits":"","stack":"","bonus":false}
{"id":"tool.sqrt","ch":1,"sub":"tool","kind":"tool","title":"Square root","plain":"√x is the number that times itself gives x. Anything that grows with √t needs four times the time to double.","eq":"\\sqrt{4t} = 2\\sqrt{t}","sym":[],"who":"Ancient mathematics","when":"Antiquity","limits":"","stack":"","bonus":false}
```

### 5.6 Badge Audit (Chapter I)

| Card | Quantity type | VECTOR badge? | Reason |
|---|---|---|---|
| c1.cond | Heat flow magnitude q (1-D) | No | Used as a size along one axis. The 3-D vector form q = −k∇T is not shown in Chapter I. |
| c1.skin, c1.kelvin, c1.kelvin.d | Depth, time, gradient magnitude | No | Scalars (the gradient is taken along depth only). |
| c1.radheat, c1.budget, c1.fade, c1.accrete, c1.accrete.d, c1.balance.d, c1.perry | Power, energy, temperature | No | Scalars. |
| c1.half, c1.dpclock, c1.dpclock.d, c1.uclocks, c1.concord, c1.zircon | Counts, ratios, times | No | Scalars. |
| c1.blank, c1.isochron, c1.isochron.d, c1.age, c1.cdt, c1.leadrecord | Mass, ratios, age | No | Scalars. |
| c1.dep.6000, c1.dep.kelvin, c1.timescale, c1.moonhit, tool.* | Records and tools | No | Not quantities. |

**Result: 0 VECTOR badges in Chapter I** (30 cards audited). The build's badge test asserts `cards.filter(c => c.ch===1 && c.badge==='VECTOR').length === 0`.

### 5.7 FIRMWARE NOTES v1.4 and SYSTEM STABLE

- **NEW FEATURE:** Planet birthday. Lead-lead isochron of meteorites plus Earth's average lead.
- **HARDWARE:** Ultra-clean lab and procedure blank (Patterson, early 1950s). Lead-lead model (Houtermans and Holmes, 1946). Canyon Diablo starting lead.
- **THE NUMBERS:** Patterson 1956: 4.55 ± 0.07 billion years. Today: 4.54 ± 0.05. Isochron slope about 0.618.
- **DEPRECATED:** Kelvin's 20 to 40 million years.
- **ROLLED BACK:** "Earth's age must come from Earth's own rocks."
- **KEPT / FIX:** Kelvin's heat equation, kept for the lid. Holmes's clocks, kept. Fix: clean the lab, then use material that never got recycled.
- **SIDE EFFECT:** The clean lab exposed lead from gasoline in air, water and ice. Phase-out followed; blood lead fell by more than 90% in the US. (Full story: Chapter IX.)
- **LEDGER:** Clock & interior heat: age 4.54 billion years; heat out 47 TW; radioactive share about 40 to 50%.
- **NEXT:** Chapter II, The Engine Room. What keeps a liquid-iron core stirring, and what happens when it stops?

**SYSTEM STABLE card text (online and offline identical; shown when I.4 completes):**

> **CLOCK & INTERIOR HEAT · SYSTEM STABLE**
> Planet age: 4.54 billion years (Patterson 1956, confirmed since). Interior heat: about 47 TW out, about half from radioactive decay, the rest left over from formation. Clocks: uranium to lead, two clocks per crystal, cross-checked.
> Offline: all Chapter I files, toys and the Field Surveys are saved on this device.
> NEXT: Chapter II · The Engine Room. ROX ASKS for Chapter I is open.

---

## 6. CORE SAMPLES (4 archive records)

| ID | Type | Title | Unlocks after | Panels | Cross-chapter |
|---|---|---|---|---|---|
| CS1-1 | COLD CASE | Kelvin's Missing Heat | I.1 complete | 2 | Opens I.1; status PARTIAL after I.2; closes Chapter III.4 (mantle convection plus radioactive heat), as in M0. |
| CS1-2 | MYTH BUSTED | "Radioactivity Alone Saved the Day" | I.2 complete | 2 | Sets up Chapter III's mantle convection. |
| CS1-3 | FIELD NOTE | The Jack Hills Grains | I.3 complete | 1 | Teases early liquid water (Chapters IV and V). |
| CS1-4 | RIVALRY FILE | Patterson and the Lead in the Air | I.4 complete | 2 | Patterson's second fight returns in Chapter IX, as in M0. |

#### CS1-1 · COLD CASE · Kelvin's Missing Heat
- **Panel 1 · HIST.** Art prompt: Kelvin, 73, white beard, at his Glasgow desk at night, a cooling-sphere sketch and an open letter in front of him, frowning. Warm lamp, cool window. 4:3, no text, no labels, no words. [HIST suffix]
  - **n:** CASE: Earth's surface leaks heat too slowly for a 100-million-year-old ball of rock.
  - **n:** SUSPECTS: no heat source inside; a solid interior that only conducts.
- **Panel 2 · LAB.** Art prompt: the case drawer half open, a file stamped with a glowing amber band (no text); Rox holding it out to Avram; Avram reaching for it, curious. Warm amber, cool blue. 4:3, no text, no labels, no words. [LAB suffix]
  - **v:** Suspect one, radioactive heat: confirmed, partial.
  - **v:** Suspect two, the flowing interior: Chapter III.
  - **n:** STATUS: OPEN.

#### CS1-2 · MYTH BUSTED · "Radioactivity Alone Saved the Day"
- **Panel 1 · LAB.** Art prompt: the COOLING BALL with radioactivity on and interior flow off; the age clock stuck in the hundreds of millions; Dusty proudly pointing at the sparks, Avram shaking his head. 4:3, no text, no labels, no words. [LAB suffix]
  - **f:** Radioactivity fixed Kelvin. Everyone knows that.
  - **a:** Turn the flow off and you only get a few hundred million years.
- **Panel 2 · LAB.** Art prompt: same toy with flow on, convection loops glowing, clock running to billions; Rox nodding once. 4:3, no text, no labels, no words. [LAB suffix]
  - **v:** Busted. Decay is real heat, but the bigger bug was the conduction-only interior.
  - **v:** Perry said so in 1895. Modern models agree.

#### CS1-3 · FIELD NOTE · The Jack Hills Grains
- **Panel 1 · HIST.** Art prompt: a red, rocky hill range in Western Australia at golden hour, low scrub, an outcrop of weathered conglomerate; no people. Warm red rock, cool blue sky. 4:3, no text, no labels, no words. [HIST suffix]
  - **n:** Jack Hills, Western Australia. Zircon grains about 4.4 billion years old, the oldest pieces of Earth found so far.
  - **n:** Their chemistry hints that liquid water already existed. Hold that thought for Chapters IV and V.

#### CS1-4 · RIVALRY FILE · Patterson and the Lead in the Air
- **Panel 1 · HIST.** Art prompt: a 1960s hearing room: wood panelling, long table with microphones, Clair Patterson, crew cut, dark suit, sitting alone at the witness table with a folder of data, calm and firm. Warm wood tones, cool window light. 4:3, no text, no labels, no words. [HIST suffix]
  - **n:** 1966. Patterson tells a US Senate hearing that lead in the environment is far above natural.
  - **n:** Some research funding dries up. He keeps measuring.
- **Panel 2 · LAB.** Art prompt: Avram and Rox looking at a hologram graph line that rises and then falls steeply (no labels); Avram impressed, Rox neutral. 4:3, no text, no labels, no words. [LAB suffix]
  - **a:** He was right, and the numbers fell once the lead came out.
  - **v:** Measurement first. The full story is in Chapter IX.

---

## 7. Chapter I Build Checklist (for M2; no writing left)

- 33 story panels (8 + 8 + 8 + 9) plus 7 CORE SAMPLE panels = 40 images. 24 LAB, 16 HIST. HIST images never receive Avram refs.
- 2 toy engines, 4 modes, 16 missions (4 BONUS). 4 Field Surveys (I.3 flagship).
- 30 PLANET MANUAL cards (22 LITE-visible, 5 DEEP, 3 math tools), 2 DEPRECATED, 0 VECTOR.
- 4 FIRMWARE NOTES entries plus the SYSTEM STABLE card.
- Greps that must return zero hits: the ledger's banned enrichment phrasings (Guardrails, "BONUS: only"), any franchise or brand name.
- 1 hidden trilobite: I.3 Panel 4.

---

## 8. Sources used for facts (paraphrased; no long quotations)

Kelvin, "On the Secular Cooling of the Earth" (1862) and his 1897 address; Darwin, *On the Origin of Species* (1859) and letters; Perry, *Nature* (1895); Curie and Laborde (1903); Rutherford's recollection of his 1904 Royal Institution lecture; Rutherford and Soddy (1902 to 1903); Boltwood (1907); Holmes (1911, 1913, 1946); Patterson, "Age of meteorites and the earth" (1956) and "Contaminated and natural lead environments of man" (1965); Murozumi, Chow and Patterson (1969, Greenland ice); England, Molnar and Richter, "Kelvin, Perry and the Age of the Earth" (2007); modern heat-flow and geoneutrino syntheses (about 47 TW total, about 20 TW radiogenic); Wilde and colleagues (2001, Jack Hills zircon about 4.4 billion years). Optional spine: Hazen, *The Story of Earth*.

---

## 9. OPEN QUESTIONS (defaults used in this draft)

1. **Lesson lineup versus M0.** The approved M0 listed I.1 The Age Bug, I.2 Clocks in the Crystals, I.3 Falling Into Shape (accretion and the iron catastrophe) and I.4 The Moon-Forming Hit. This draft follows the four-file lineup in the brief (Kelvin's Cooling Ball, The Hidden Furnace, Clocks in Crystals, Patterson's Clean Room). **Default:** keep the brief's lineup; carry the M0 content forward by folding accretion heat and the iron-core sinking into I.2 (Panel 7, the `c1.accrete` card and the toy's accretion budget) and making the Moon-forming hit The Bolide's cameo plus the `BONUS:` card `c1.moonhit`. All other M0 Chapter I elements (title, era, crisis, anchors, system, Troublemaker, toy goal, Break One Rule, Field Survey "Date the Zircon", core samples, heavy-math items) are kept.
2. **Where the Kelvin Cold Case closes.** **Default:** Chapter III.4, as in M0 (mantle convection plus radioactive heat). The Faint Young Sun teaser stays in Chapter IV and closes in Chapter V, as in M0, so Chapter I does not plant it.
3. **Kelvin's numbers on screen.** **Default:** show both: the 1862 range of 20 to 400 million years (best about 100) and the 1897 narrowing to 20 to 40 million years. The DEPRECATED card is titled with 20 to 40.
4. **The 6,000-year DEPRECATED card.** **Default:** framed neutrally as a method (Ussher's 1650 count of written records) and its limit (records reach only a few thousand years), with no religious commentary. Alternative: drop the card.
5. **Field Survey count.** M0 named one chapter survey ("Date the Zircon"). **Default:** one Field Survey per lesson (4), with Date the Zircon as the 4 to 5 minute chapter flagship and the other three kept to 3 to 4 minutes.
6. **Depth of Patterson's leaded-gasoline story in Chapter I.** **Default:** one HIST panel (I.4 Panel 8) plus the RIVALRY FILE core sample; the ice-core and blood-lead measurements are taught properly in Chapter IX.
7. **Hidden trilobite placement.** **Default:** I.3 Panel 4, on Dusty's desk, lower-left third, partly under a sticky note.
8. **Canyon Diablo precision.** **Default:** captions say "lead from the Canyon Diablo meteorite"; the manual card `c1.cdt` states that the lead came from troilite (iron-sulfide) nodules inside the iron meteorite.
9. **Age of the Earth display.** **Default:** dashboard shows 4.54 billion years (modern value); Patterson's 4.55 ± 0.07 is credited as the historical measurement.
10. **Heat-flow figures.** **Default:** 47 TW total and about 20 TW (about 40 to 50%) radiogenic, described as "about half"; refine only if Alex prefers a range (44 to 47 TW).
11. **The Bolide's line.** **Default:** read out by the console ("TROUBLEMAKER: THE BOLIDE. 'Incoming!'") so captions keep to the four speaker codes.
12. **Avram's swagger level.** **Default:** one quip per lesson at most, always followed by the real mechanism (hockey first, games second, drums once).
