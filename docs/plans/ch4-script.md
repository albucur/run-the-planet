# Run the Planet · Chapter IV Script: "The Blanket"

**Owner:** Alex Bucur · **Learner:** the learner-name parameter (default "Avi") · **Status:** AS-BUILT record of the Chapter IV `v1.5` build on the box (uncommitted, unpublished), written for Alex's morning review. Same format as `ch2-script.md` and `ch3-script.md`.
**Date:** Wednesday, Dec 23, 2026 (ET) · **Source of truth:** the shipped Chapter IV files (`chapters/ch4/ch4-data.js`, `chapters/ch4/energybalance.js`, `chapters/ch4/surveys.js`, `assets/js/ch4lib.js`, `assets/js/deck-data-ch4.js`, `assets/js/ch4-extras.js`).

> **How to read this file.** Panel copy, console and Field Survey specs, PLANET MANUAL cards, FIRMWARE NOTES, FIELD NOTES and CORE SAMPLES as shipped, generated from the shipped data. Speaker codes: `n` console (CONTROL), `a` the learner, `v` Rox, `f` Dusty, `m` a historical or other voice. `BONUS:` marks the optional fourth console mission. Player-facing tabs read BRIEFING / CONSOLE / MANUAL / SURVEY / FIRMWARE.

## 0. Chapter-Wide Decisions

- Era: 4 billion years ago to today. Crisis: how can an invisible gas warm a planet, and why is Venus hell and Mars frozen?
- Anchor people: Joseph Fourier (1820s), Eunice Foote (1856), John Tyndall (1859), Svante Arrhenius (1896). System unlocked: **Atmosphere & radiation balance** (Hub gauge 4). Troublemaker: Hothouse.
- STACK LINK: Planck & Maxwell radiation; Stefan-Boltzmann law.
- Signature console toy: **ENERGY BALANCE**, one mode per file (Balance, Jars, Tube, Three Worlds). Pick Venus, Earth or Mars; set the albedo and the greenhouse strength (0 to 100). Animated golden sunlight-in arrows and infrared arrows leaving and being sent back by the blanket; readouts for sunlight, absorbed sunlight, effective temperature and surface temperature. Dial moves count when a slider is released. The animation runs in short bursts after a change and stops when idle or hidden.
- Model (`assets/js/ch4lib.js`): sunlight S = 1361 / d² W/m²; absorbed F = S(1 − A)/4; effective temperature Teff = [F/σ]^(1/4); surface Ts = (1 + n)^(1/4) Teff. Bare-rock values: Earth 254.6 K (−18.6 °C), Venus 231.5 K, Mars 209.8 K. Greenhouse strength G maps to layers n = k × G, with k = 1.2 for Venus and 0.02 for Earth and Mars, so one slider reaches Venus's ~100 layers and Mars's near-zero blanket. Targets: Venus 464 °C, Earth 15 °C, Mars −63 °C, hit within 3 °C. Par 8 dial moves (3 stars), 14 (2 stars). Demo solution: Venus A 0.75, G 84.9; Earth A 0.30, G 32.1; Mars A 0.25, G 0.3.
- BREAK ONE RULE: the atmosphere turns transparent to infrared, so every planet falls to its bare-rock effective temperature (Earth 255 K, −18.6 °C). STORM MODE (`BONUS:`): find where Venus tips into runaway (Venus only; absorbed sunlight above 300 W/m² and at least one greenhouse layer; for example albedo 0.45 with strength 60; today's albedo 0.75 is not runaway).
- Field Survey flagship: **Mystery Planet** (IV.4). From star brightness, orbital distance, measured infrared glow and a lander surface reading, deduce albedo (A = 1 − 4F/S) and greenhouse layers (n = (Ts/Teff)⁴ − 1), then judge whether liquid water is possible (surface between 0 °C and 100 °C). Compact per-file surveys: IV.1 Balance the Budget, IV.2 Read Foote's Jars, IV.3 Read Tyndall's Tube. Every survey has units and Demo/Professor SHOW ANSWER / PLUG IN.
- Cold cases: *Mars's Missing Air* (opened in II.4) closes in IV.4; *A Dimmer Sun* opens in IV.4 and closes in Chapter V.
- Art: `assets/art/ch4/`, 24 panels (p1 to p20, a1 to a4), 576×432 JPEG q80, cut from six 2×2 sheets (three lab sheets with the crew, two historical sheets for Fourier, Foote, Tyndall and Arrhenius without the crew references, one archive sheet). Only the learner has blue hair.
- Deep Time Control navy palette, 16 px minimum font (Unicode subscripts and superscripts only, no sub/sup tags), landscape-first with the portrait rotate prompt, audio skipped.

## 1. File Map

| File | Title | Question | Console mode | Field Survey |
|---|---|---|---|---|
| IV.1 | Why Isn't Earth Minus 18? | Sunlight in, infrared out. Balance them and you get a frozen planet. What's missing? | ENERGY BALANCE · Balance | Balance the Budget |
| IV.2 | Foote's Jars | Two glass jars in the sun, one with ordinary air and one with CO₂. Which warms more, and why does it matter? | ENERGY BALANCE · Jars | Read Foote's Jars |
| IV.3 | Tyndall's Tube | Why do CO₂ and water vapour block infrared when nitrogen and oxygen let it through? | ENERGY BALANCE · Tube | Read Tyndall's Tube |
| IV.4 | Hell and the Deep Freeze | Same Sun, three planets. Why is Venus hotter than Mercury and Mars colder than its distance predicts? | ENERGY BALANCE · Three Worlds | Mystery Planet (flagship) |

## 2. File IV.1 · Why Isn't Earth Minus 18?

**Question:** Sunlight in, infrared out. Balance them and you get a frozen planet. What's missing?  
**Hook:** Fourier (1820s) notices Earth is about 33 °C warmer than its distance from the Sun predicts.  
**Constraint:** in balance, a planet must send back to space exactly as much energy as it absorbs from its star, and bare rock at Earth's distance does that at about −18 °C.  

### 2.1 BRIEFING panels (6)

#### IV.1-P1 · LAB
**Art:** `assets/art/ch4/p1.jpg` · alt: A crewmate points out at the sunlit Earth in the big window while the learner and Rox look on
- **n:** PLATE TECTONICS: STABLE. ATMOSPHERE & RADIATION: OFFLINE. EARTH SURFACE: A SUSPICIOUSLY PLEASANT 15 °C.
- **a:** Okay, quick one. Sunlight comes in, heat goes out. Easy budget, like my allowance.
- **f:** My allowance also goes out faster than it comes in.

#### IV.1-P2 · LAB
**Art:** `assets/art/ch4/p2.jpg` · alt: A holographic Earth with a glowing atmosphere halo, golden sunlight arriving and warm heat rising away, while Dusty holds a knitted blanket
- **v:** Then balance the budget. Sunlight arrives, the planet reflects some, and it glows the rest away as infrared.
- **a:** And if I do the maths with Earth's sunlight and Earth's reflectivity, I get...
- **v:** About 255 kelvin. Minus 18 °C. A frozen world.
- **f:** But I checked. Outside it is not minus 18. I went outside. I checked twice.

#### IV.1-P3 · HIST
**Art:** `assets/art/ch4/p13.jpg` · alt: Joseph Fourier by a window at dusk, holding a small thermometer and looking out over the city
- **n:** PARIS, 1820s. JOSEPH FOURIER, WHO WORKED OUT HOW HEAT FLOWS, ASKS WHY EARTH IS AS WARM AS IT IS.
- **n:** He estimates how warm a planet should be from the sunlight it receives, and finds Earth warmer than that estimate.

#### IV.1-P4 · HIST
**Art:** `assets/art/ch4/p14.jpg` · alt: Fourier at a candlelit desk with a globe and loose sheets, comparing a thermometer with the globe
- **n:** FOURIER SUGGESTS THE ATMOSPHERE LETS SUNLIGHT IN MORE EASILY THAN IT LETS HEAT OUT, LIKE THE GLASS OF A HOTHOUSE.
- **a:** So something is holding heat in. Like a blanket that you can't see.
- **v:** Good. Now prove it. A guess is not a budget.

#### IV.1-P5 · LAB
**Art:** `assets/art/ch4/p3.jpg` · alt: The learner, Dusty and Rox gathered around a holographic frozen Earth half covered in ice
- **f:** Maybe space is just warmer than we think?
- **v:** Space is about 3 kelvin, Dusty. Colder than your leftovers.
- **a:** Then the missing 33 degrees has to come from something between the ground and space.
- **v:** Exactly. Show me the energy budget, with the atmosphere switched on.

#### IV.1-P6 · LAB
**Art:** `assets/art/ch4/p4.jpg` · alt: Dusty and Rox beside glowing thermometer bars while a knitted blanket is wrapped around a desk globe
- **f:** I brought a blanket. For science.
- **a:** A blanket doesn't make heat. It slows heat leaving.
- **v:** Now that is the right idea. Next file: someone put that idea in a jar.

### 2.2 FIRMWARE NOTES (v4.1)

- **NEW:** Energy balance: absorbed sunlight S(1 − A)/4 = σT⁴, so the effective temperature Teff = [S(1 − A)/(4σ)]^(1/4).
- **NEW:** Earth's effective temperature is about 255 K (−18 °C); the surface averages about 288 K (15 °C). The gap is about 33 °C.
- **KEPT:** Chapter III: plates move and volcanoes release carbon.

## 3. File IV.2 · Foote's Jars

**Question:** Two glass jars in the sun, one with ordinary air and one with CO₂. Which warms more, and why does it matter?  
**Hook:** Eunice Foote's 1856 experiment, read to a scientific meeting by Joseph Henry on her behalf.  
**Constraint:** both jars get the same sunlight, so any difference in temperature must come from what is inside them.  

### 3.1 BRIEFING panels (6)

#### IV.2-P1 · LAB
**Art:** `assets/art/ch4/p5.jpg` · alt: The learner and Rox at a bench with two glass jars in a beam of sunlight, one jar faintly amber
- **n:** FILE IV.1: BALANCED. QUESTION: CAN A GAS IN A JAR HOLD HEAT?
- **a:** Two jars, same sunlight. One has ordinary air, one has carbon dioxide.
- **v:** Same light in. So if one ends up hotter, what is different?

#### IV.2-P2 · HIST
**Art:** `assets/art/ch4/p15.jpg` · alt: Eunice Foote in 1856 places glass cylinder jars with thermometers on a sunny windowsill
- **n:** SENECA FALLS, NEW YORK, 1856. EUNICE FOOTE SETS GLASS CYLINDERS IN THE SUN: ONE WITH ORDINARY AIR, ONE WITH CARBONIC ACID GAS, WHICH WE NOW CALL CO₂.
- **n:** The CO₂ cylinder heats up more, and cools down more slowly. She also finds damp air warms more than dry air.

#### IV.2-P3 · HIST
**Art:** `assets/art/ch4/p16.jpg` · alt: Joseph Henry reads a paper aloud at a lectern to rows of seated scientists at an 1856 meeting
- **n:** AUGUST 1856, ALBANY. WOMEN CANNOT PRESENT AT THE MEETING, SO JOSEPH HENRY READS FOOTE'S PAPER ALOUD FOR HER.
- **n:** Henry notes that the subject is one of her choosing. Three years later, Tyndall begins his own measurements.

#### IV.2-P4 · LAB
**Art:** `assets/art/ch4/p6.jpg` · alt: Dusty leans close to two jars in sunlight, the amber-tinted jar glowing warmer
- **f:** The CO₂ jar is winning. Is it cheating?
- **v:** It is doing physics. Sunlight passes through the glass and warms the jar. The warm jar gives off infrared, and CO₂ absorbs some of it.
- **a:** So the jar is a tiny planet with a thick blanket.
- **f:** Can I put a tiny planet in a tiny jar?

#### IV.2-P5 · LAB
**Art:** `assets/art/ch4/a1.jpg` · alt: An old printed paper lies open on a wooden table under a lamp, with a magnifying glass over it
- **n:** FOOTE WROTE: AN ATMOSPHERE OF THAT GAS WOULD GIVE TO OUR EARTH A HIGH TEMPERATURE.
- **a:** She saw it in 1856. From two jars and a sunny window.
- **v:** And she was right about the direction. More of that gas, warmer planet.

#### IV.2-P6 · LAB
**Art:** `assets/art/ch4/a2.jpg` · alt: A researcher in a library pulls an old bound journal from a shelf and opens it with surprise
- **n:** FOR MORE THAN A CENTURY HER PAPER WAS LARGELY FORGOTTEN. IT WAS REDISCOVERED IN 2010 AND 2011.
- **a:** Lost for a hundred years and still correct. That's a clutch save.
- **v:** Next: why does CO₂ catch infrared when most of the air does not?

### 3.2 FIRMWARE NOTES (v4.2)

- **NEW:** Foote (1856): a cylinder of CO₂ in the sun warmed to 125 °F, ordinary air to 108 °F, and CO₂ cooled more slowly.
- **NEW:** Joseph Henry read Foote's paper to the AAAS meeting because women could not present.

## 4. File IV.3 · Tyndall's Tube

**Question:** Why do CO₂ and water vapour block infrared when nitrogen and oxygen let it through?  
**Hook:** Tyndall measures infrared absorption gas by gas (1859).  
**Constraint:** the main gases of air, nitrogen and oxygen, are almost transparent to infrared; the trace gases are not.  

### 4.1 BRIEFING panels (6)

#### IV.3-P1 · LAB
**Art:** `assets/art/ch4/p7.jpg` · alt: Dusty studies a long brass tube apparatus with a glowing heat source at one end
- **n:** FOOTE'S JARS: CONFIRMED. QUESTION: WHICH GASES CATCH INFRARED, AND WHY?
- **f:** I looked through this tube. I saw the other end. So everything goes through?
- **v:** Your eyes see visible light. Infrared is light too, just with longer wavelengths. Some gases stop it.

#### IV.3-P2 · HIST
**Art:** `assets/art/ch4/p17.jpg` · alt: John Tyndall adjusts a long brass tube on a laboratory bench beside a glowing heat source
- **n:** LONDON, 1859. JOHN TYNDALL SENDS HEAT FROM A HOT CUBE THROUGH A BRASS TUBE FILLED WITH ONE GAS AT A TIME.
- **n:** A detector at the far end measures how much heat gets through.

#### IV.3-P3 · HIST
**Art:** `assets/art/ch4/p18.jpg` · alt: Close view of Tyndall's apparatus: a glowing hot copper cube, a polished brass tube and a detector with a galvanometer
- **n:** NITROGEN AND OXYGEN LET ALMOST ALL THE HEAT PASS. WATER VAPOUR, CO₂, METHANE AND OZONE ABSORB MUCH MORE.
- **n:** Tyndall compares the atmosphere to a dam that holds back heat the way a dam holds back a stream.

#### IV.3-P4 · LAB
**Art:** `assets/art/ch4/p8.jpg` · alt: The learner and Rox watch a holographic display of floating molecules, some wiggling with motion streaks
- **a:** Air is 99% nitrogen and oxygen. So the blanket is made by gases that are less than 1% of the air?
- **v:** Yes. Trace gases do the heavy lifting. Ask why.
- **a:** Maybe because of how the molecules are built?

#### IV.3-P5 · LAB
**Art:** `assets/art/ch4/p12.jpg` · alt: Rox, the learner and Dusty at the console with holographic planets, Dusty holding up a glowing star
- **v:** N₂ and O₂ are two identical atoms. They can't change their electric balance much when they vibrate, so infrared mostly ignores them.
- **a:** But CO₂ and H₂O are made of different atoms. When they bend and stretch, their charge shifts, and that lets them grab infrared.
- **f:** So the air is mostly bouncers who let everyone through, and a few bouncers who check every ID.
- **v:** ...Huh. That works.

#### IV.3-P6 · LAB
**Art:** `assets/art/ch4/p9.jpg` · alt: The learner and Dusty compare holographic planets: Venus, Earth and Mars
- **n:** TYNDALL'S TUBE: LOGGED. NEXT: THREE PLANETS, ONE SUN.
- **a:** If a thin blanket warms Earth, what does a thick one do? And what does almost none do?
- **v:** Go and look at the neighbours.

### 4.2 FIRMWARE NOTES (v4.3)

- **NEW:** Tyndall (1859): N₂ and O₂ barely absorb infrared; water vapour, CO₂, methane and ozone absorb strongly.
- **NEW:** Molecules of different atoms change their charge balance as they vibrate, so they interact with infrared.

## 5. File IV.4 · Hell and the Deep Freeze

**Question:** Same Sun, three planets. Why is Venus hotter than Mercury and Mars colder than its distance predicts?  
**Hook:** Arrhenius does the first CO₂ sums by hand (1896). Mars's Missing Air closes; A Dimmer Sun opens.  
**Constraint:** Venus, Earth and Mars share one Sun, so their surface temperatures depend on distance, albedo and the thickness of each planet's blanket.  

### 5.1 BRIEFING panels (6)

#### IV.4-P1 · LAB
**Art:** `assets/art/ch4/p9.jpg` · alt: The learner and Dusty compare holographic planets: Venus, Earth and Mars
- **n:** SAME SUN. THREE ROCKY WORLDS. VENUS ABOUT 464 °C. EARTH ABOUT 15 °C. MARS ABOUT −63 °C.
- **a:** Venus is closer to the Sun than Earth, but Mercury is closer still. So why is Venus hotter than Mercury?
- **f:** Maybe Venus has a really good heater.

#### IV.4-P2 · HIST
**Art:** `assets/art/ch4/p19.jpg` · alt: Svante Arrhenius at a lamplit desk piled with calculation sheets, writing with a pen
- **n:** STOCKHOLM, 1896. SVANTE ARRHENIUS COMPUTES, BY HAND, HOW EARTH'S TEMPERATURE WOULD CHANGE IF THE CO₂ IN THE AIR CHANGED.
- **n:** He estimates that halving CO₂ could cool Earth by several degrees, and doubling it could warm it by several degrees.

#### IV.4-P3 · HIST
**Art:** `assets/art/ch4/p20.jpg` · alt: Earth and Mars side by side in space, Earth blue and white, Mars red with polar caps
- **n:** MERCURY HAS ALMOST NO AIR, SO ITS SUNLIT SIDE BAKES AND ITS NIGHT SIDE FREEZES. VENUS HAS A CRUSHING CO₂ ATMOSPHERE, ABOUT 90 TIMES EARTH'S AIR PRESSURE.
- **a:** So Mercury is close but bare. Venus is a bit farther but wrapped in a huge blanket.
- **v:** And Venus reflects most sunlight with its bright clouds. Even so, the blanket wins.

#### IV.4-P4 · LAB
**Art:** `assets/art/ch4/p10.jpg` · alt: Hothouse, a grinning showboat with a glass-dome head full of fog, poses beside a holographic Venus
- **n:** CAMEO: HOTHOUSE ARRIVES, STEAMING.
- **f:** Is it warm in here, or is it you?
- **a:** It's him. It's always him.
- **v:** Venus may once have had oceans. Warm enough, oceans evaporate, water vapour adds to the blanket, and it warms more. That feedback can run away.

#### IV.4-P5 · LAB
**Art:** `assets/art/ch4/p11.jpg` · alt: The learner and Dusty look at a holographic view of the Martian surface, a cold red desert with dry channels
- **a:** Mars has dry river channels and lake beds, but its air is less than 1% as thick as Earth's.
- **v:** Chapter II left that case open: Mars lost its magnetic shield, and the solar wind helped strip its air away.
- **a:** Thin air, thin blanket. Mars sits close to its bare-rock temperature.
- **n:** COLD CASE CLOSED: MARS'S MISSING AIR. A LOST SHIELD, A THINNED BLANKET, A FROZEN WORLD.

#### IV.4-P6 · LAB
**Art:** `assets/art/ch4/a4.jpg` · alt: The learner and two crewmates look out at a young Earth under a smaller, dimmer orange Sun
- **n:** NEW COLD CASE: A DIMMER SUN. THE YOUNG SUN WAS ABOUT 25 TO 30% FAINTER, YET EARTH HAD LIQUID WATER.
- **f:** A dimmer lamp and a warm room? Somebody turned up the heating.
- **v:** Hold that. It closes in Chapter V, with the planet's thermostat.
- **n:** ATMOSPHERE & RADIATION: STABLE. GAUGE 4 ONLINE.

### 5.2 FIRMWARE NOTES (v4.4)

- **NEW:** One-layer model: Ts = 2^(1/4) × Teff. With n layers, Ts = (1 + n)^(1/4) × Teff.
- **NEW:** Arrhenius (1896): the first hand-computed CO₂ greenhouse estimates. CO₂ forcing is logarithmic: ΔF = 5.35 ln(C/C₀) W/m².
- **FIX:** Cold Case closed: Mars's Missing Air. Cold Case opened: A Dimmer Sun. Next: Chapter V, The Thermostat.

## 6. SYSTEM STABLE (after IV.4)

- Radiation balance: a planet in balance sends back as much energy as it absorbs. Teff = [S(1 − A)/(4σ)]^(1/4). For Earth that is about 255 K.
- The blanket: water vapour, CO₂ and other greenhouse gases absorb infrared and send some back down, lifting Earth's surface to about 288 K. Venus shows a huge blanket, Mars a thin one.
- Offline: all Chapter IV files, consoles and Field Surveys are saved on this device.
- NEXT: Chapter V · The Thermostat. ROX ASKS for Chapter IV is open.

## 7. AVI'S FIELD NOTES · Chapter IV entries (6)

- **IV.1 · DOESN'T ADD UP · A planet warmer than it should be:** Balance sunlight in with infrared out and Earth should be about −18 °C. Its surface averages about 15 °C. Something holds heat in.
- **IV.1 · VERIFIED · The energy budget:** Absorbed sunlight = S(1 − A)/4. Set it equal to σT⁴ and take the fourth root: Teff ≈ 255 K for Earth. The 33 °C gap is the blanket.
- **IV.2 · VERIFIED · Foote’s jars:** In 1856 Eunice Foote found a CO₂ cylinder in the sun reached 125 °F, against 108 °F for ordinary air, and cooled more slowly. Joseph Henry read her paper to the meeting.
- **IV.3 · DOESN'T ADD UP · A blanket made of traces:** Nitrogen and oxygen make up 99% of air yet barely absorb infrared. The trace gases water vapour and CO₂ do the catching.
- **IV.3 · VERIFIED · Tyndall’s tube:** Tyndall (1859) measured infrared absorption gas by gas. Molecules of different atoms shift charge as they vibrate and interact with infrared.
- **IV.4 · VERIFIED · One Sun, three worlds:** Venus (about 464 °C) has a huge CO₂ blanket, Earth (about 15 °C) a moderate one, Mars (about −63 °C) a thin one. Mars’s Missing Air closes; A Dimmer Sun opens.

## 8. CORE SAMPLES · Chapter IV records (3)

#### CS4-1 · FIELD NOTE · Eunice Foote's Paper (opens when IV.2 closes)
- Art `assets/art/ch4/a1.jpg`: an old printed paper lies open on a wooden table under a lamp, with a magnifying glass over it
  - **n:** In 1856 Eunice Foote reported that a cylinder of carbonic acid gas (CO₂) in the sun grew hotter than one of ordinary air.
  - **n:** She suggested that an atmosphere of that gas would give Earth a high temperature.
- Art `assets/art/ch4/a2.jpg`: a researcher in a library pulls an old bound journal from a shelf and opens it with surprise
  - **a:** Her paper was largely forgotten for more than a century, then rediscovered around 2010 and 2011.
  - **n:** STATUS: FILED.
- Cross-link: Foote 1856; read by Joseph Henry; rediscovered around 2010 and 2011.

#### CS4-2 · COLD CASE · Mars's Missing Air (opens when IV.4 closes)
- Art `assets/art/ch4/a3.jpg`: Mars seen from orbit, rust-red, with a faint ghostly compass and traces of ancient channels
  - **n:** CASE: Mars shows dry river channels and lake beds, yet its air is less than 1% as thick as Earth’s.
  - **v:** Chapter II lead: Mars lost its global magnetic field, and the solar wind helped strip its air.
- Art `assets/art/ch4/p11.jpg`: the learner and Dusty look at a holographic view of the cold Martian surface
  - **a:** Thin air means a thin blanket. Mars sits near its bare-rock temperature, about −63 °C.
  - **n:** STATUS: CLOSED IN IV.4.
- Cross-link: Opened in II.4. Closes in IV.4: a lost shield plus a thin blanket on a small, cold world.

#### CS4-3 · COLD CASE · A Dimmer Sun (opens when IV.4 closes)
- Art `assets/art/ch4/a4.jpg`: the learner and two crewmates look out at a young Earth under a smaller, dimmer orange Sun
  - **n:** CASE: the young Sun was about 25 to 30% fainter than today, yet early Earth had liquid water.
  - **f:** A dimmer lamp and a warm room? Somebody turned up the heating.
- Art `assets/art/ch4/p20.jpg`: Earth and Mars side by side in space
  - **v:** Lead: more greenhouse gas could have thickened the blanket. How the planet kept it in balance is Chapter V’s story.
  - **n:** STATUS: OPEN.
- Cross-link: Opens in IV.4 as a teaser. The young Sun was 25 to 30% dimmer. Closes in Chapter V.

## 9. PLANET MANUAL · Chapter IV cards (23)

| Card | File | Kind | Title | Plain text | Equation | BONUS |
|---|---|---|---|---|---|---|
| c4.sunin | IV.1 | record | Sunlight in, infrared out | A planet in balance sends back to space as much energy as it absorbs from its star. |  |  |
| c4.absorbed | IV.1 | law | Absorbed sunlight | Sunlight S reaches the planet; a share A (the albedo) is reflected; the rest is spread over the whole surface. | `F = \dfrac{S(1-A)}{4}` |  |
| c4.sb | IV.1 | law | Stefan-Boltzmann law | A warm surface radiates power σT⁴ per square metre. σ = 5.67 × 10⁻⁸ W/m²/K⁴. | `F = \sigma T^{4}` |  |
| c4.teff | IV.1 | law | Effective temperature | The bare-rock temperature from the energy balance. For Earth it is about 255 K (−18 °C). | `T_{eff} = \left(\dfrac{S(1-A)}{4\sigma}\right)^{1/4}` |  |
| c4.solar | IV.1 | constant | Solar constant | Sunlight at Earth's distance (1 AU) is about 1,361 W/m². It falls with the square of distance. | `S = \dfrac{S_0}{d^{2}}` |  |
| c4.albedo | IV.1 | record | Albedo | The fraction of sunlight a planet reflects. Earth reflects about 0.30, Venus about 0.75, Mars about 0.25. |  |  |
| c4.fourier | IV.1 | record | Fourier's puzzle | Fourier (1820s) found Earth warmer than its distance from the Sun predicts, and compared the atmosphere to the glass of a hothouse. |  |  |
| c4.foote | IV.2 | record | Foote's jars | Eunice Foote (1856) put glass cylinders in the sun. The CO₂ cylinder reached 125 °F, ordinary air 108 °F, and CO₂ cooled more slowly. |  |  |
| c4.henry | IV.2 | record | Read aloud by Henry | Women could not present at the 1856 AAAS meeting, so Joseph Henry read Foote's paper on her behalf. |  |  |
| c4.damp | IV.2 | record | Damp air | Foote also found that damp air warmed more than dry air: water vapour holds heat too. |  |  |
| c4.rediscovered | IV.2 | record | Rediscovered | Foote's paper was largely forgotten for more than a century and rediscovered around 2010 and 2011. |  |  |
| c4.tyndall | IV.3 | record | Tyndall's tube | Tyndall (1859) sent heat through a tube filled with one gas at a time and measured what got through. |  |  |
| c4.transparent | IV.3 | record | Transparent air | Nitrogen and oxygen, about 99% of air, let almost all infrared pass. |  |  |
| c4.catching | IV.3 | record | Catching gases | Water vapour, CO₂, methane and ozone absorb infrared strongly. |  |  |
| c4.share | IV.3 | method | Absorbed share | Compare the detector reading with and without gas. | `\dfrac{I_0 - I}{I_0}` |  |
| c4.why | IV.3 | deep | Why molecules catch infrared | Molecules of different atoms change their charge balance as they vibrate, so they interact with infrared. Pairs of identical atoms barely do. |  |  |
| c4.onelayer | IV.4 | law | One-layer greenhouse | One layer that absorbs all outgoing infrared gives a surface warmer than the effective temperature by 2^(1/4). | `T_s = 2^{1/4}\,T_{eff}` |  |
| c4.layers | IV.4 | law | Several layers | With n greenhouse layers the surface is warmer still. Venus has about 100 layers' worth. | `T_s = (1+n)^{1/4}\,T_{eff}` |  |
| c4.forcing | IV.4 | law | CO₂ forcing | The forcing from CO₂ grows with the logarithm of its concentration: doubling CO₂ adds about 3.7 W/m². | `\Delta F = 5.35\,\ln\dfrac{C}{C_0}` | BONUS |
| c4.arrhenius | IV.4 | record | Arrhenius 1896 | Arrhenius computed by hand how Earth's temperature would change if CO₂ changed: the first CO₂ greenhouse sums. |  |  |
| c4.worlds | IV.4 | record | Venus, Earth, Mars | Same Sun: Venus about 464 °C with a crushing CO₂ atmosphere, Earth about 15 °C, Mars about −63 °C with thin air. Venus is hotter than closer Mercury. |  |  |
| c4.runaway | IV.4 | deep | Runaway greenhouse | If a wet planet warms enough, oceans evaporate, water vapour thickens the blanket, and warming feeds itself. Venus may have gone this way. |  |  |
| c4.dimsun | IV.4 | record | A Dimmer Sun | The young Sun was about 25 to 30% fainter, yet early Earth had liquid water. Cold Case opens here and closes in Chapter V. |  |  |

## 10. Badge Audit (Chapter IV)

| Card | Kind | VECTOR badge? |
|---|---|---|
| c4.sunin | record | No |
| c4.absorbed | law | No |
| c4.sb | law | No |
| c4.teff | law | No |
| c4.solar | constant | No |
| c4.albedo | record | No |
| c4.fourier | record | No |
| c4.foote | record | No |
| c4.henry | record | No |
| c4.damp | record | No |
| c4.rediscovered | record | No |
| c4.tyndall | record | No |
| c4.transparent | record | No |
| c4.catching | record | No |
| c4.share | method | No |
| c4.why | deep | No |
| c4.onelayer | law | No |
| c4.layers | law | No |
| c4.forcing | law | No |
| c4.arrhenius | record | No |
| c4.worlds | record | No |
| c4.runaway | deep | No |
| c4.dimsun | record | No |

**Result: 0 VECTOR badges in Chapter IV** (23 cards audited).

## 11. Items for Alex's review

- Mystery Planet adds a lander surface-temperature reading; the inputs in the spec (star brightness, distance, cloud cover, infrared glow) fix albedo and effective temperature but not greenhouse strength.
- ENERGY BALANCE uses one greenhouse-strength slider scaled per planet (Venus × 1.2, Earth and Mars × 0.02 layers per unit).
- Bare Mars is already near its −63 °C target with no blanket, so IV.4 M2 is easy by design of the physics.
- IV.2 M2 feedback now shows the warming to one decimal (about 33.6 °C); the Demo answer commits 33 °C (tolerance 2 °C).
- `assets/art/ch4/p1.jpg` shows Dusty pointing at Earth rather than the learner; `p20.jpg` shows Earth and Mars only (alt text says so).
