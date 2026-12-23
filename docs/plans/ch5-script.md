# Run the Planet · Chapter V Script: "The Thermostat"

**Owner:** Alex Bucur · **Learner:** the learner-name parameter (default "Avi") · **Status:** AS-BUILT record of the Chapter V `v1.6` build on the box (uncommitted, unpublished), written for Alex's morning review. Same format as `ch4-script.md`.
**Date:** Wednesday, Dec 23, 2026 (ET) · **Source of truth:** the shipped Chapter V files (`chapters/ch5/ch5-data.js`, `chapters/ch5/thermostat.js`, `chapters/ch5/surveys.js`, `assets/js/ch5lib.js`, `assets/js/deck-data-ch5.js`, `assets/js/ch5-extras.js`).

> **How to read this file.** Panel copy, console and Field Survey specs, PLANET MANUAL cards, FIRMWARE NOTES, FIELD NOTES and CORE SAMPLES as shipped, generated from the shipped data. Speaker codes: `n` console (CONTROL), `a` the learner, `v` Rox, `f` Dusty. `BONUS:` marks optional missions. Player-facing tabs read BRIEFING / CONSOLE / MANUAL / SURVEY / FIRMWARE.

## 0. Chapter-Wide Decisions

- Era: 4 billion years ago to today. Crisis: the faint young Sun should have frozen the oceans. What kept them liquid for billions of years?
- Anchor people: Carl Sagan and George Mullen (1972); Jacques-Joseph Ébelmen (1845); Harold Urey (1952); Walker, Hays and Kasting (1981). System unlocked: **Carbon-silicate cycle** (Hub gauge 5).
- Signature console toy: **THERMOSTAT**, one mode per file (Faint Sun, Weathering, Slow Loop, Feedback). Dials: volcanism (0.1 to 5 × today), land area (0.3 to 2.2 × today), continent position (near equator / mixed / at the poles). RUN 4 BILLION YEARS draws an animated trace of surface temperature against time, with the liquid-water band (0 to 35 °C) shaded and Big Burp's CO₂ pulses marked. Readouts: share of the run in the liquid band, coldest and warmest temperature, CO₂ at the start and today, today's temperature. Idle animation stops when the page is hidden.
- Model (`assets/js/ch5lib.js`): Sun brightness L = 1 ÷ [1 + 0.4(1 − t/4.57)] with t the Sun's age (about 0.74 of today 4 billion years ago). Surface temperature = effective temperature + 33 K + 8 K × log2(CO₂), with an ice-albedo feedback below 0 °C. Weathering W = land × position factor × e^(T/13.6) × CO₂^0.3; volcanism returns CO₂ while the plates move. Each run starts in balance for the chosen settings. A normal mission passes when at least 99.5% of the run sits in the 0 to 35 °C band. Stars: 3 for 4 or fewer dial moves, 2 for 8 or fewer, else 1.
- BREAK ONE RULE: STOP PLATE TECTONICS. No volcanic return, but weathering keeps drawing CO₂ down, so the planet freezes (about −38 °C today); the player commits today's temperature.
- STORM MODE (`BONUS:`, V.4 M4): all land at the poles. Cold polar land weathers very slowly, so CO₂ piles up and the surface climbs to about 48.7 °C. The player runs it, picks why it fails and commits the highest temperature.
- Console response time is slowed to about 0.3 billion years so recoveries after Big Burp's pulses are visible on a 4-billion-year chart; the real carbon-silicate response is hundreds of thousands of years (taught in V.3 and the V.4 survey).
- Field Survey flagship: **Diagnose a Hothouse** (V.4). From a multi-million-year record of CO₂, temperature and weathering, identify the trigger (volcanic CO₂ pulse or weathering collapse), estimate the recovery time and name the feedback.
- Cold cases: *A Dimmer Sun* (opened in IV.4) closes in V.4; *Snowball Escape* opens in V.4.
- Art: `assets/art/ch5/`, 24 panels (p1 to p20, a1 to a4), 576×432 JPEG q80, cut from six 2×2 sheets (three lab sheets with the crew and both learner references, two historical sheets without the crew references, one archive sheet). Only the learner has blue hair.
- Deep Time Control navy palette, 16 px minimum font, landscape-first with the portrait rotate prompt, audio skipped.

## 1. File Map

| File | Title | Question | Console mode | Field Survey |
|---|---|---|---|---|
| V.1 | The Faint Young Sun | A Sun 25 to 30% dimmer, yet liquid water for billions of years. Where did the warmth come from? | THERMOSTAT · Faint Sun | The Dim Sun Test |
| V.2 | Rocks That Breathe In | How does rain plus rock remove CO₂ from the air? | THERMOSTAT · Weathering | Weathering Budget |
| V.3 | The Slow Loop | Volcanoes out, carbonates in, subduction back down, the ocean buffering in between: how long is one lap? | THERMOSTAT · Slow Loop | One Lap of the Loop |
| V.4 | Closing the Faint Sun Case | Warmer means faster weathering means less CO₂. Is that a thermostat? | THERMOSTAT · Feedback | Diagnose a Hothouse (flagship) |

## 2. File V.1 · The Faint Young Sun

**Question:** A Sun 25 to 30% dimmer, yet liquid water for billions of years. Where did the warmth come from?  
**Hook:** Sagan and Mullen pose the faint young Sun paradox (1972).  
**Constraint:** the young Sun was about 25 to 30% fainter than today, so bare rock at Earth's distance would have been far below freezing, yet ancient rocks record liquid water.  

### 2.1 BRIEFING panels (6)

#### V.1-P1 · LAB
**Art:** `assets/art/ch5/p1.jpg` · alt: The learner, Rox and Dusty stand by the big window looking at a young Earth under a small, dim orange Sun
- **n:** ATMOSPHERE & RADIATION: STABLE. CARBON-SILICATE CYCLE: OFFLINE. COLD CASE ON FILE: A DIMMER SUN.
- **a:** Chapter IV left us a cold case. Young Sun, dimmer lamp, warm room.
- **v:** Then open the file. Evidence first.

#### V.1-P2 · HIST
**Art:** `assets/art/ch5/p13.jpg` · alt: Two astronomers stand at an office window at sunset, thinking
- **n:** 1972. CARL SAGAN AND GEORGE MULLEN ASK WHY EARLY EARTH WAS NOT FROZEN.
- **n:** Models of stars say the young Sun was about 25 to 30% fainter than today. With today's air, the oceans should have frozen.

#### V.1-P3 · HIST
**Art:** `assets/art/ch5/p14.jpg` · alt: Sagan and Mullen stand at a desk with a globe and a warm lamp, blank papers laid out
- **n:** SAGAN AND MULLEN SUGGEST EARLY EARTH HAD MORE GREENHOUSE GAS, PERHAPS AMMONIA OR METHANE, TO MAKE UP THE MISSING SUNLIGHT.
- **a:** So the blanket was thicker. But who kept it thick for billions of years without cooking the planet later?
- **v:** That is the better question. Hold it.

#### V.1-P4 · LAB
**Art:** `assets/art/ch5/p3.jpg` · alt: The crew examine a holographic slab of ancient rock with ripple marks
- **f:** Old rocks with ripple marks. So, waves. So, liquid water. So, not frozen.
- **v:** Ripple marks and rounded pebbles in rocks more than 3 billion years old. Water was flowing.
- **a:** Dusty got one right. Mark the date.
- Hidden trilobite on this panel.

#### V.1-P5 · LAB
**Art:** `assets/art/ch5/p2.jpg` · alt: The learner points at a glowing patch of liquid ocean on a holographic icy Earth while Dusty, in a scarf, points too
- **a:** At 74% sunlight, bare-rock Earth would sit near 236 K. That's about −37 °C.
- **f:** I did the maths too. Mine said minus forty. Close enough?
- **v:** No. Units and rounding, Dusty. But the conclusion holds: something kept the planet warm.

#### V.1-P6 · LAB
**Art:** `assets/art/ch5/p4.jpg` · alt: The crew gather around a console with a glowing round dial
- **n:** CONSOLE: THERMOSTAT. KEEP THE OCEANS LIQUID ACROSS 4 BILLION YEARS.
- **a:** A thermostat? Like the one Dusty keeps setting to 'tropical'.
- **v:** Like that, but run by rocks. Find out how.

### 2.2 CONSOLE · THERMOSTAT · Faint Sun

- **M1 · Wake the Young Earth:** Volcanism starts low, so the young Earth is frozen. Raise volcanism until the oceans stay liquid (0 to 35 °C) across all 4 billion years. Then RUN.
- **M2 · Cool the Hothouse:** Little land and strong volcanism: CO₂ piles up and the planet runs hot. Change volcanism or land area so the surface stays inside 0 to 35 °C for all 4 billion years.
- **M3 · Ride Out Big Burp:** Big Burp throws two volcanic CO₂ pulses (×8 CO₂). Tune volcanism and land so the pulses never push the surface past 35 °C and it never drops below 0 °C.
- **M4 (BONUS) · Break One Rule:** BONUS: switch on BREAK ONE RULE: STOP PLATE TECTONICS, then RUN. Without volcanoes, weathering drains the CO₂. Commit the surface temperature today, in °C.

### 2.3 FIELD SURVEY · The Dim Sun Test (3 min)

### 2.4 FIRMWARE NOTES (v5.1)

- **NEW:** Faint young Sun: the young Sun was about 25 to 30% fainter, about 74% of today's brightness 4 billion years ago.
- **NEW:** Sagan and Mullen (1972) posed the paradox: early Earth had liquid water despite the faint Sun.
- **KEPT:** Chapter IV: the blanket. Greenhouse gases slow infrared from escaping.

## 3. File V.2 · Rocks That Breathe In

**Question:** How does rain plus rock remove CO₂ from the air?  
**Hook:** Ebelmen describes weathering as a CO₂ sink (1845); Urey writes the reaction (1952).  
**Constraint:** rainwater carries dissolved CO₂, and that weak acid slowly dissolves silicate rock, locking the carbon away as carbonate.  

### 3.1 BRIEFING panels (6)

#### V.2-P1 · LAB
**Art:** `assets/art/ch5/p5.jpg` · alt: Rain falls outside the window while the crew watch a holographic hillside where rain runs over rock
- **n:** FILE V.1: LOGGED. QUESTION: WHERE DOES CO₂ GO?
- **f:** Rain. Finally, weather that matters.
- **v:** Rain matters more than you think. Rain is where CO₂ starts leaving the air.

#### V.2-P2 · LAB
**Art:** `assets/art/ch5/p6.jpg` · alt: The learner holds up a grey rock while Rox explains, with a holographic raindrop and molecule shapes between them
- **a:** CO₂ dissolves in rain and makes it a weak acid. Carbonic acid.
- **v:** And weak acid, over long times, dissolves silicate rock. Calcium and magnesium come loose, and the carbon rides along in the rivers as bicarbonate.
- **f:** Rocks breathe in. Creepy. I like it.

#### V.2-P3 · HIST
**Art:** `assets/art/ch5/p15.jpg` · alt: A 19th-century mining engineer examines wet rock samples at a table, a blank notebook beside him
- **n:** 1845. JACQUES-JOSEPH ÉBELMEN, A FRENCH MINING ENGINEER, STUDIES HOW ROCKS ROT AND DISSOLVE.
- **n:** He proposes that weathering of silicate rocks removes carbon dioxide from the air, and that volcanoes put it back.

#### V.2-P4 · HIST
**Art:** `assets/art/ch5/p16.jpg` · alt: A mid-century chemist in a laboratory holds a piece of rock and a piece of limestone
- **n:** 1952. HAROLD UREY WRITES THE REACTION: CALCIUM SILICATE PLUS CO₂ GIVES CALCIUM CARBONATE PLUS SILICA.
- **n:** The carbon that the rain carried ends up as limestone and chalk on the sea floor.

#### V.2-P5 · LAB
**Art:** `assets/art/ch5/p18.jpg` · alt: Rain streams down a steep mountain slope of grey rock into a rushing river
- **a:** So mountains are good for this? More fresh rock, more rain, faster breathing in.
- **v:** Yes. Uplift exposes fresh silicate, and warm, wet places weather faster. Remember that for later.

#### V.2-P6 · LAB
**Art:** `assets/art/ch5/p19.jpg` · alt: Layered pale limestone cliffs beside a turquoise sea
- **n:** CARBONATE ROCK HOLDS FAR MORE CARBON THAN THE AIR AND OCEANS COMBINED.
- **a:** So the cliffs are old air.
- **v:** Old air, stored. Next: how it gets back out.

### 3.2 CONSOLE · THERMOSTAT · Weathering

- **M1 · Too Much Rock:** Lots of land weathers CO₂ away fast, so the early Earth is cold. Change land area or volcanism to keep the oceans liquid for all 4 billion years.
- **M2 · Rocks Breathe In:** Big Burp throws two CO₂ pulses. Weathering is the lung that breathes them in. Give the planet enough land to absorb the pulses without leaving 0 to 35 °C.
- **M3 · Mountains at the Equator:** Two CO₂ pulses again. Use land area, volcanism and continent position so the surface stays in the liquid band for the whole run.
- **M4 (BONUS) · Break One Rule:** BONUS: switch on BREAK ONE RULE: STOP PLATE TECTONICS, then RUN. Commit the surface temperature today, in °C.

### 3.3 FIELD SURVEY · Weathering Budget (3 to 4 min)

### 3.4 FIRMWARE NOTES (v5.2)

- **NEW:** Silicate weathering: CO₂ in rain dissolves silicate rock; rivers carry the carbon as bicarbonate.
- **NEW:** Urey reaction: CaSiO₃ + CO₂ → CaCO₃ + SiO₂. Ébelmen (1845) saw weathering as a CO₂ sink; Urey wrote the reaction (1952).

## 4. File V.3 · The Slow Loop

**Question:** Volcanoes out, carbonates in, subduction back down, the ocean buffering in between: how long is one lap?  
**Hook:** The carbon-silicate cycle over hundreds of thousands of years.  
**Constraint:** carbon leaves the air through weathering and returns through volcanoes, and one lap of the surface carbon takes a few hundred thousand years.  

### 4.1 BRIEFING panels (6)

#### V.3-P1 · LAB
**Art:** `assets/art/ch5/p8.jpg` · alt: The crew watch a holographic loop of glowing arrows linking a volcano, mountains, the ocean and the sea floor
- **n:** FILE V.2: LOGGED. QUESTION: HOW LONG IS ONE LAP OF THE CARBON LOOP?
- **a:** Volcanoes out, weathering in, sea floor down. A loop.
- **f:** Like a hockey shift. Out, around, back to the bench.

#### V.3-P2 · LAB
**Art:** `assets/art/ch5/p7.jpg` · alt: Big Burp, a bloated bubbling volcanic gas-bag with lava cracks, bursts up through a floor vent while the crew react
- **n:** CAMEO: BIG BURP ARRIVES.
- **f:** Excuse me?
- **a:** He said it, not me.
- **v:** Volcanoes and metamorphism return CO₂ to the air. Without that return, weathering would drain the air of carbon.

#### V.3-P3 · HIST
**Art:** `assets/art/ch5/p20.jpg` · alt: Ancient volcanic islands erupt with glowing lava and ash under a dim orange sun
- **n:** VOLCANOES RELEASE ON THE ORDER OF 7 × 10¹² MOLES OF CO₂ PER YEAR. WEATHERING REMOVES ABOUT THE SAME, OVER LONG AVERAGES.
- **a:** Balanced books. Mostly.

#### V.3-P4 · LAB
**Art:** `assets/art/ch5/p9.jpg` · alt: Dusty points at a cutaway holographic Earth showing a slab sinking into the mantle beneath a volcano
- **v:** Carbonate on the sea floor rides the plates down at subduction zones. Heat and pressure release CO₂, and volcanoes above send it back up.
- **f:** So the sea floor is a conveyor belt for old air.
- **v:** ...Huh. Yes.

#### V.3-P5 · LAB
**Art:** `assets/art/ch5/p20.jpg` · alt: Ancient volcanic islands erupt with glowing lava and ash under a dim orange sun
- **a:** Surface carbon is about 3.3 × 10¹⁸ moles. Divided by 7 × 10¹² moles a year, that's roughly 470,000 years a lap.
- **v:** A few hundred thousand years. Slow for us, quick next to 4 billion years.
- **f:** It's only a little bit of a billion.

#### V.3-P6 · LAB
**Art:** `assets/art/ch5/p4.jpg` · alt: The crew gather around a console with a glowing round dial
- **n:** NEXT: IS THE LOOP A THERMOSTAT?
- **a:** A loop that balances is nice. A loop that corrects itself is better.
- **v:** Show me which one it is.

### 4.2 CONSOLE · THERMOSTAT · Slow Loop

- **M1 · One Lap:** Two CO₂ pulses hit the slow loop. Tune the loop so it recovers without leaving 0 to 35 °C.
- **M2 · Break One Rule:** Switch on BREAK ONE RULE: STOP PLATE TECTONICS, then RUN. No volcanic return means the loop jams. Commit the surface temperature today, in °C.
- **M3 · Big Burp, Big Land:** Strong volcanism, little land and two pulses. Rebalance the loop so the oceans stay liquid for all 4 billion years.
- **M4 (BONUS) · Deep Freeze Start:** BONUS: low volcanism and lots of land freeze the early Earth. Retune so the surface stays in 0 to 35 °C through both pulses.

### 4.3 FIELD SURVEY · One Lap of the Loop (3 min)

### 4.4 FIRMWARE NOTES (v5.3)

- **NEW:** Carbon-silicate cycle: volcanoes release CO₂, weathering removes it, subduction carries carbonate down and volcanoes return it.
- **NEW:** One lap: surface carbon ÷ volcanic flux ≈ 3.3 × 10¹⁸ mol ÷ 7 × 10¹² mol/yr ≈ 470,000 years.

## 5. File V.4 · Closing the Faint Sun Case

**Question:** Warmer means faster weathering means less CO₂. Is that a thermostat?  
**Hook:** BONUS: Walker, Hays and Kasting describe the negative feedback (1981). A Dimmer Sun closes; Rox says something personal.  
**Constraint:** weathering speeds up when the planet warms and slows when it cools, so CO₂ adjusts to keep the surface near the liquid-water range.  

### 5.1 BRIEFING panels (6)

#### V.4-P1 · LAB
**Art:** `assets/art/ch5/p10.jpg` · alt: The learner touches a glowing wall-mounted thermostat shaped like a small Earth while Rox watches with arms folded
- **n:** FILE V.3: LOGGED. QUESTION: DOES THE LOOP CORRECT ITSELF?
- **a:** If Earth warms, weathering speeds up, CO₂ drops, and it cools back. If it cools, weathering slows, CO₂ builds, and it warms back.
- **v:** Say it once more, with the sign of the feedback.

#### V.4-P2 · HIST
**Art:** `assets/art/ch5/p17.jpg` · alt: Three scientists gather around a globe in an office, a chalkboard with abstract curves behind them
- **n:** BONUS: 1981. JAMES WALKER, PAUL HAYS AND JAMES KASTING DESCRIBE THE NEGATIVE FEEDBACK BETWEEN CLIMATE AND CO₂.
- **n:** Warmer and wetter means faster weathering and less CO₂. The loop pushes back against change.

#### V.4-P3 · LAB
**Art:** `assets/art/ch5/a2.jpg` · alt: A young Earth seen from space, mostly ocean, under a smaller, dimmer orange Sun
- **a:** So under a faint young Sun, weathering was slow, CO₂ built up, and the thicker blanket made up for the dimmer Sun.
- **v:** And as the Sun brightened, weathering sped up and CO₂ slowly fell. The oceans stayed liquid.
- **n:** COLD CASE CLOSED: A DIMMER SUN. A THICKER BLANKET, TRIMMED BY THE THERMOSTAT AS THE SUN BRIGHTENED.

#### V.4-P4 · LAB
**Art:** `assets/art/ch5/p11.jpg` · alt: Rox and the learner sit by the big window looking at Earth in warm light, Rox with a small half-smile
- **v:** You argued that from the rocks and the rates, not from the answer. I noticed.
- **a:** Was that a compliment?
- **v:** It was an observation. Don't get used to it.
- **f:** I'm putting it in the log.

#### V.4-P5 · LAB
**Art:** `assets/art/ch5/a3.jpg` · alt: The learner and Rox look at a holographic Earth almost covered in white ice
- **n:** NEW COLD CASE: SNOWBALL ESCAPE. WHAT IF THE THERMOSTAT OVERSHOOTS COLD AND ICE COVERS THE PLANET?
- **a:** If ice covers the rocks, weathering stops. Who turns the heating back on?
- **v:** Good question. It stays open until Chapter VIII.

#### V.4-P6 · LAB
**Art:** `assets/art/ch5/a4.jpg` · alt: Earth from orbit today, blue oceans and white clouds, calm and balanced
- **n:** CARBON-SILICATE CYCLE: STABLE. GAUGE 5 ONLINE.
- **f:** So the planet has a thermostat, and it's made of rain and rocks.
- **v:** And volcanoes, and moving plates. Next: oxygen.

### 5.2 CONSOLE · THERMOSTAT · Feedback

- **M1 · Close the Case:** Two CO₂ pulses under a brightening Sun. Keep the surface inside 0 to 35 °C for all 4 billion years.
- **M2 · Dim Sun, Cold Start:** Low volcanism leaves the young Earth frozen under the faint Sun. Retune so the thermostat keeps it liquid from the start.
- **M3 · Feedback Under Fire:** Two pulses again. Find settings that keep every moment of the 4 billion years inside 0 to 35 °C.
- **M4 (BONUS) · STORM MODE · Land at the Poles:** BONUS: STORM MODE. All land sits at the poles. RUN, watch what happens, then say why the thermostat fails and commit the highest surface temperature reached, in °C.

### 5.3 FIELD SURVEY · Diagnose a Hothouse (flagship) (5 min)

### 5.4 FIRMWARE NOTES (v5.4)

- **NEW:** Thermostat: warmer means faster weathering means less CO₂. A negative feedback (Walker, Hays and Kasting, 1981).
- **FIX:** Cold Case closed: A Dimmer Sun. Cold Case opened: Snowball Escape. Next: Chapter VI, The Oxygen Revolution.

## 6. SYSTEM STABLE (after V.4)

- The faint young Sun: about 74% as bright 4 billion years ago, yet early Earth had liquid water.
- The thermostat: silicate weathering removes CO₂ faster when the planet is warmer, while volcanoes and subduction return it, keeping the oceans liquid for billions of years.
- Offline: all Chapter V files, consoles and Field Surveys are saved on this device.
- NEXT: Chapter VI · The Oxygen Revolution. ROX ASKS for Chapter V is open.

## 7. FIELD NOTES · Chapter V entries (6)

- **V.1 · DOESN'T ADD UP · A dimmer Sun, a warm Earth:** Four billion years ago the Sun was about 74% as bright as today. Bare rock would have been near −37 °C, yet ancient rocks show flowing water.
- **V.1 · VERIFIED · Sagan and Mullen:** In 1972 Sagan and Mullen posed the faint young Sun paradox and suggested early Earth had more greenhouse gas.
- **V.2 · VERIFIED · Rocks breathe in:** CO₂ in rain makes weak carbonic acid that dissolves silicate rock. Urey reaction: CaSiO₃ + CO₂ → CaCO₃ + SiO₂.
- **V.2 · DOESN'T ADD UP · A century early:** Ébelmen, a mining engineer, described weathering as a CO₂ sink in 1845, long before the idea became central.
- **V.3 · VERIFIED · One lap of the loop:** Residence time = reservoir ÷ flux. About 3.3 × 10¹⁸ mol ÷ 7 × 10¹² mol/yr ≈ 470,000 years.
- **V.4 · VERIFIED · A thermostat made of rain and rock:** Warmer means faster weathering means less CO₂: a negative feedback. A Dimmer Sun closes; Snowball Escape opens.

## 8. CORE SAMPLES · Chapter V records (3)

#### CS5-1 · FIELD NOTE · Ebelmen's Notebook (opens when V.2 closes)
- Art `assets/art/ch5/a1.jpg`: an old leather field notebook lies open on a wooden desk beside rock samples, a lamp and a magnifying glass
  - **n:** In 1845 Jacques-Joseph Ébelmen, a mining engineer, studied how rocks break down in air and water.
  - **n:** He proposed that weathering of silicate rocks removes carbon dioxide from the air, and that volcanoes put it back.
- Art `assets/art/ch5/p15.jpg`: a 19th-century mining engineer examines wet rock samples at a table
  - **a:** He saw the thermostat more than a century before it was described in full.
  - **n:** STATUS: FILED.
- Cross-link: Ébelmen 1845: weathering of silicate rock as a CO₂ sink, with volcanoes returning CO₂.

#### CS5-2 · COLD CASE · A Dimmer Sun (opens when V.4 closes)
- Art `assets/art/ch5/a2.jpg`: a young Earth seen from space, mostly ocean, under a smaller, dimmer orange Sun
  - **n:** CASE: the young Sun was about 25 to 30% fainter than today, yet early Earth had liquid water.
  - **v:** Chapter IV lead: more greenhouse gas could have thickened the blanket.
- Art `assets/art/ch5/p10.jpg`: the learner touches a glowing wall-mounted thermostat shaped like a small Earth while Rox watches
  - **a:** Slow weathering under a faint Sun let CO₂ build up. As the Sun brightened, weathering sped up and CO₂ fell.
  - **n:** STATUS: CLOSED IN V.4.
- Cross-link: Opened in IV.4. Closes in V.4: a thicker CO₂ blanket, trimmed by the thermostat as the Sun brightened.

#### CS5-3 · COLD CASE · Snowball Escape (opens when V.4 closes)
- Art `assets/art/ch5/a3.jpg`: the learner and Rox look at a holographic Earth almost covered in white ice
  - **n:** CASE: what if the thermostat overshoots cold and ice covers the planet?
  - **a:** If ice covers the rocks, weathering stops. Who turns the heating back on?
- Art `assets/art/ch5/p12.jpg`: Dusty and Rox look at a holographic Earth in ice with a glowing question mark above it
  - **v:** Volcanoes keep releasing CO₂ even when weathering stops. Hold that thought for Chapter VIII.
  - **n:** STATUS: OPEN.
- Cross-link: Opens in V.4 as a question: what if the thermostat overshoots cold? Closes in Chapter VIII.

## 9. PLANET MANUAL · Chapter V cards (23)

| Card | File | Kind | Title | Plain text | Equation | BONUS |
|---|---|---|---|---|---|---|
| c5.faint | V.1 | record | The faint young Sun | Models of how stars age show the young Sun was about 25 to 30% fainter than today. Four billion years ago it shone at about 74% of today's brightness. |  |  |
| c5.gough | V.1 | law | Solar brightening | The Sun's brightness grows slowly with its age t (in billions of years). | `L = \dfrac{1}{1 + 0.4\left(1 - t/4.57\right)}` |  |
| c5.sagan | V.1 | record | Sagan and Mullen, 1972 | Carl Sagan and George Mullen pointed out that early Earth had liquid water even though the young Sun was faint, and suggested more greenhouse gas. |  |  |
| c5.evidence | V.1 | record | Water in ancient rocks | Ripple marks and rounded pebbles in rocks more than 3 billion years old show that liquid water flowed on early Earth. |  |  |
| c5.bareyoung | V.1 | method | Bare-rock temperature of the young Earth | With 74% sunlight and albedo 0.30, the effective temperature is about 236 K (−37 °C). | `T_{eff} = \left(\dfrac{S(1-A)}{4\sigma}\right)^{1/4}` |  |
| c5.weathering | V.2 | record | Silicate weathering | CO₂ dissolves in rain to make weak carbonic acid. The acid slowly dissolves silicate rock, and rivers carry the carbon away as bicarbonate. |  |  |
| c5.urey | V.2 | law | The Urey reaction | Calcium silicate plus carbon dioxide gives calcium carbonate plus silica. The carbon ends up in limestone on the sea floor. | `\mathrm{CaSiO_3 + CO_2 \rightarrow CaCO_3 + SiO_2}` |  |
| c5.ebelmen | V.2 | record | Ébelmen, 1845 | The mining engineer Jacques-Joseph Ébelmen proposed that weathering of silicate rocks removes CO₂ from the air and volcanoes return it. |  |  |
| c5.ureyman | V.2 | record | Urey, 1952 | Harold Urey wrote the silicate-weathering reaction that links CO₂, rock and carbonate. |  |  |
| c5.two | V.2 | law | Two CO₂ per ion | Weathering uses two CO₂ for each calcium or magnesium ion released; when carbonate forms in the sea, one CO₂ stays locked in the rock. | `\text{CO}_2\ \text{removed} = 2\,(Ca^{2+} + Mg^{2+})` |  |
| c5.mountains | V.2 | record | Fresh rock and rain | Uplift exposes fresh silicate rock, and warm, wet climates weather it faster, so mountains speed up the removal of CO₂. |  |  |
| c5.cycle | V.3 | record | The carbon-silicate cycle | Volcanoes release CO₂, weathering removes it, carbonate is buried on the sea floor, and subduction carries it down until volcanoes return it. |  |  |
| c5.residence | V.3 | law | Residence time | How long one lap takes: the amount stored divided by the flow through it. | `\tau = \dfrac{\text{reservoir}}{\text{flux}}` |  |
| c5.lap | V.3 | method | One lap in numbers | Surface carbon of about 3.3 × 10¹⁸ mol divided by a volcanic flux of about 7 × 10¹² mol/yr gives about 470,000 years. |  |  |
| c5.subduction | V.3 | record | The return path | Carbonate carried down at subduction zones is heated, CO₂ is released, and volcanoes above send it back to the air. |  |  |
| c5.burp | V.3 | record | Big Burp | Volcanic CO₂ pulses raise CO₂ and temperature; weathering then draws them back down over hundreds of thousands of years. |  |  |
| c5.feedback | V.4 | law | The thermostat feedback | Weathering speeds up when it is warmer and wetter: W = W₀ · e^(T/Tₑ) · (CO₂)^0.3. Warmer means faster weathering means less CO₂. | `W = W_0\, e^{T/T_e}\, (CO_2)^{0.3}` |  |
| c5.negative | V.4 | record | Negative feedback | A negative feedback pushes back against change. It is what makes the carbon-silicate cycle a thermostat. |  |  |
| c5.walker | V.4 | record | Walker, Hays and Kasting, 1981 | They described the negative feedback between climate and atmospheric CO₂ that stabilises Earth's climate over long times. |  | BONUS |
| c5.closed | V.4 | record | A Dimmer Sun: closed | A thicker CO₂ blanket warmed the young Earth, and the thermostat trimmed it as the Sun brightened. |  |  |
| c5.snowball | V.4 | record | Snowball Escape: opened | If the thermostat overshoots cold and ice covers the land, weathering stops. How Earth escapes is a question for Chapter VIII. |  |  |
| c5.poles | V.4 | record | Land at the poles | Cold polar land weathers slowly, so volcanic CO₂ can pile up and the thermostat fails. |  | BONUS |
| c5.plates | V.4 | record | Without plate tectonics | Stop the plates and the volcanic return of CO₂ stops, while weathering keeps drawing CO₂ down, so the planet cools. |  |  |

## 10. Badge Audit (Chapter V)

| Card | Kind | VECTOR badge? |
|---|---|---|
| c5.faint | record | No |
| c5.gough | law | No |
| c5.sagan | record | No |
| c5.evidence | record | No |
| c5.bareyoung | method | No |
| c5.weathering | record | No |
| c5.urey | law | No |
| c5.ebelmen | record | No |
| c5.ureyman | record | No |
| c5.two | law | No |
| c5.mountains | record | No |
| c5.cycle | record | No |
| c5.residence | law | No |
| c5.lap | method | No |
| c5.subduction | record | No |
| c5.burp | record | No |
| c5.feedback | law | No |
| c5.negative | record | No |
| c5.walker | record | No |
| c5.closed | record | No |
| c5.snowball | record | No |
| c5.poles | record | No |
| c5.plates | record | No |

**Result: 0 VECTOR badges in Chapter V** (23 cards audited).

## 11. Items for Alex's review

- THERMOSTAT liquid band is 0 to 35 °C, so Big Burp's pulses can push a badly tuned planet out of the band.
- The console slows the carbon-cycle response (about 0.3 billion years) so pulse recoveries are visible on the 4-billion-year chart; the real timescale is taught in V.3 and the flagship survey.
- BREAK ONE RULE is modelled as plates stopped: no volcanic CO₂ return while weathering continues, so CO₂ drains and the planet ends near −38 °C.
- STORM MODE (land at the poles) fails hot, not cold: polar land weathers slowly, CO₂ piles up, warmest about 48.7 °C.
- `assets/art/ch5/p12.jpg` shows a glowing question mark above the icy Earth; it is a symbol, not text, and is used only in the *Snowball Escape* record.
