# Run the Planet · Chapter VI Script: "The Oxygen Revolution"

**Owner:** Alex Bucur · **Learner:** the learner-name parameter (default "Avi") · **Status:** AS-BUILT record of the Chapter VI `v1.8` build on the box (uncommitted, unpublished; Chapter VII and publishing still pending), written for Alex's review. Same format as `ch5-script.md`.  
**Date:** Wednesday, Dec 23, 2026 (ET) · **Source of truth:** the shipped Chapter VI files (`chapters/ch6/ch6-data.js`, `chapters/ch6/oxygenledger.js`, `chapters/ch6/surveys.js`, `assets/js/ch6lib.js`, `assets/js/deck-data-ch6.js`, `assets/js/ch6-extras.js`).

> **How to read this file.** Panel copy, console and Field Survey specs, PLANET MANUAL cards, FIRMWARE NOTES, FIELD NOTES and CORE SAMPLES as shipped, generated from the shipped data. Speaker codes: `n` console (CONTROL), `a` the learner, `v` Rox, `f` Dusty. `BONUS:` marks optional missions. Player-facing tabs read BRIEFING / CONSOLE / MANUAL / SURVEY / FIRMWARE.

## 0. Chapter-Wide Decisions

- Era: about 2.8 to 1.8 billion years ago, around the Great Oxidation (about 2.4 to 2.1 billion years ago). Crisis: banded iron formations record oxygen in the sea long before the air filled with it. Where did free oxygen come from, and why did it take so long?
- Anchor people: Preston Cloud (banded iron formations and early oxygen, 1960s to 1970s); James Farquhar and colleagues (the odd sulfur-isotope signal, 2000); Lynn Margulis (endosymbiosis, 1967). System unlocked: **Oxygen & ozone** (Hub gauge 6).
- Signature console toy: **OXYGEN LEDGER**, one mode per file (Iron Bands, Sources & Sinks, Methane, Ozone). Dials: oxygen source (cyanobacteria + burial, × today), iron sink (× standard), volcanic-gas sink (× standard). RUN 1 BILLION YEARS draws oxygen (log scale, superscript axis labels 10⁻¹ to 10⁻⁷) and surface temperature from 2.8 to 1.8 billion years ago, with the goal band 0.2% to 5% of today (0.002 to 0.05 PAL) shaded. Readouts: oxygen at end, coldest temperature, fastest rise, ozone shield. Animation runs only in a short burst while the run plays.
- A normal mission passes when oxygen ends inside 0.002 to 0.05 PAL without rising too fast.
- BREAK ONE RULE (BONUS, M4 in VI.1 to VI.3): REMOVE ALL IRON FROM THE OCEAN. Oxygen jumps at once and methane collapses; the player commits the coldest surface temperature reached, in °C.
- STORM MODE (BONUS, VI.4 M4): raise the oxygen source until oxygen ends at or above 50% of today (0.5 PAL), so the ozone shield is in place; commit the oxygen at 1.8 billion years ago as a percentage of today.
- Field Survey flagship: **Read the Rock Core** (VI.4). Put six jumbled core layers in time order, oldest at the bottom, and pin the Great Oxidation at the depth where the odd sulfur signal switches off.
- Cold cases: *Snowball Escape* (opened in V.4) stays open; the Huronian freeze is framed as a dress rehearsal for it.
- Art: `assets/art/ch6/`, 28 panels (p1 to p24, a1 to a4) plus bespoke opening `open.jpg` and closing `close.jpg` eye-candy art. Character rule (Alex, Dec 23): only Avi has straight blue hair (red sweater); Rox is the girl with a short dark bob, olive shirt and headset; Dusty is the messy brown-haired intern in a white lab coat. During the finish pass VI.1-P5 (`p3.jpg`, a second blue-haired boy) and VI.2-P5 (`p7.jpg`, a second Rox) were redrawn so each shows only Avi, Rox and Dusty.
- Chapter landing page: opening eye-candy hero, then four story cards with each story title and its panel thumbnail, then the Checkride card with the closing vista (v1.7 layout).
- Deep Time Control navy palette, 16 px minimum font, landscape-first with the portrait rotate prompt, audio skipped.

## 1. File Map

| File | Title | Question | Console mode | Field Survey |
|---|---|---|---|---|
| VI.1 | Rust in the Rocks | Why are banded iron formations striped red and grey, and why do they stop? | OXYGEN LEDGER · Iron Bands | Bands in the Core |
| VI.2 | The First Polluters | Where did free oxygen come from, and why did it take hundreds of millions of years to build up? | OXYGEN LEDGER · Sources & Sinks | Oxygen Budget |
| VI.3 | The Methane Crash | Oxygen destroys methane. What happens to a planet's warmth? | OXYGEN LEDGER · Methane | Methane Thermometer |
| VI.4 | Learning to Breathe Poison | How did life turn a toxic gas into fuel, and how did oxygen build an ozone shield? | OXYGEN LEDGER · Ozone | Read the Rock Core (flagship) |

## 2. File VI.1 · Rust in the Rocks

**Question:** Why are banded iron formations striped red and grey, and why do they stop?  
**Hook:** Preston Cloud links the iron bands to early oxygen (1960s to 1970s).  
**Constraint:** banded iron formations are striped red and grey layers of iron-rich rock that formed in the sea, and they mostly stop forming after about 1.8 billion years ago.  

### 2.1 BRIEFING panels (6)

#### VI.1-P1 · LAB
**Art:** `assets/art/ch6/p1.jpg` · alt: The learner, Rox and Dusty stand by the big window looking at an ancient Earth with greenish oceans and bare continents
- **n:** CARBON-SILICATE CYCLE: STABLE. OXYGEN & OZONE: OFFLINE. ERA: ABOUT 2.5 BILLION YEARS AGO.
- **a:** The oceans look green. Did Dusty leave the lights on again?
- **v:** Dissolved iron. Early oceans held lots of it. Air with almost no oxygen.

#### VI.1-P2 · LAB
**Art:** `assets/art/ch6/p2.jpg` · alt: The learner holds up a banded iron rock with rusty red and dark grey stripes while Rox examines it with a magnifier and Dusty looks amazed
- **f:** A rock with stripes. Like a very slow bar code.
- **v:** Banded iron formation. Red bands of rusty iron minerals, grey bands of silica-rich rock.
- **a:** So something kept switching the iron on and off.

#### VI.1-P3 · HIST
**Art:** `assets/art/ch6/p17.jpg` · alt: A geologist in a 1960s laboratory studies slabs of striped red and grey banded iron rock
- **n:** 1960s TO 1970s. PRESTON CLOUD STUDIES BANDED IRON FORMATIONS AND THE ROCKS AROUND THEM.
- **n:** He links the iron bands to oxygen made by early life in the sea, and reads the rocks as a record of a changing atmosphere.

#### VI.1-P4 · HIST
**Art:** `assets/art/ch6/p18.jpg` · alt: A geologist stands before a tall cliff of banded iron formation with rusty red and dark grey stripes
- **n:** IRON DISSOLVES IN WATER WITHOUT OXYGEN. WHERE OXYGEN APPEARS, IRON RUSTS AND SINKS TO THE SEA FLOOR.
- **a:** So each red band is a pulse of rust?
- **v:** That is one idea. The exact rhythm is still debated. The rust itself is not.

#### VI.1-P5 · LAB
**Art:** `assets/art/ch6/p3.jpg` · alt: The learner, Rox and Dusty study a holographic cross-section of a layered banded iron formation with red and grey bands
- **v:** Some cores have hundreds of bands. Count them, then measure the thickness.
- **a:** Thickness divided by number of bands. Average band thickness.
- **f:** I counted twice. Got two answers. Both felt right.
- Hidden trilobite on this panel.

#### VI.1-P6 · LAB
**Art:** `assets/art/ch6/p4.jpg` · alt: A rusty red coast and cliffs of banded iron rock beside a greenish ancient sea under an orange-hazed sky
- **n:** BANDED IRON FORMATIONS ARE MOSTLY OLDER THAN ABOUT 1.8 BILLION YEARS. THEN THEY LARGELY STOP.
- **a:** If the bands are rust, why did the rust stop?
- **v:** Good question. It leads straight to where the oxygen came from.

### 2.2 CONSOLE · OXYGEN LEDGER · Iron Bands

- **M1 · Fill the Iron Sponge:** The oxygen source is weak, so the iron sink never fills and oxygen stays near zero. Raise the source until oxygen ends between 0.2% and 5% of today (0.002 to 0.05 PAL) without rising too fast. Then RUN.
- **M2 · Too Much Iron:** A huge iron sink soaks up every bit of oxygen. Change the source or the sinks so oxygen still reaches 0.002 to 0.05 PAL by 1.8 billion years ago.
- **M3 · Slow Rust:** Weak source, big sinks. Balance the ledger so oxygen builds up slowly into the goal band.
- **M4 (BONUS) · Break One Rule:** BONUS: switch on BREAK ONE RULE: REMOVE ALL IRON FROM THE OCEAN, then RUN. Oxygen jumps at once and methane collapses. Commit the coldest surface temperature reached, in °C.

### 2.3 FIELD SURVEY · Bands in the Core (3 min)

- Brief: A drill core cuts through a banded iron formation. Count the bands and read the total thickness, then commit the average thickness of one band in millimetres.
- Tasks: 1. Read the number of bands and the total thickness. 2. Commit the average band thickness in mm.

### 2.4 FIRMWARE NOTES (v6.1)

- **NEW:** Banded iron formations: striped red and grey iron-rich rocks formed in the sea; they mostly stop after about 1.8 billion years ago.
- **NEW:** Preston Cloud linked the iron bands to early oxygen and read them as a record of a changing atmosphere.
- **KEPT:** Chapter V: the carbon-silicate thermostat keeps the oceans liquid.

## 3. File VI.2 · The First Polluters

**Question:** Where did free oxygen come from, and why did it take hundreds of millions of years to build up?  
**Hook:** Cyanobacteria versus the sinks: iron, volcanic gases, buried carbon.  
**Constraint:** cyanobacteria release oxygen by photosynthesis, but dissolved iron and volcanic gases use it up, so oxygen only builds up in the air once those sinks run low and organic carbon is buried.  

### 3.1 BRIEFING panels (6)

#### VI.2-P1 · LAB
**Art:** `assets/art/ch6/p5.jpg` · alt: The crew watch a holographic shallow ancient sea with dome-shaped stromatolite mounds and tiny green bubbles rising
- **n:** FILE VI.1: LOGGED. QUESTION: WHERE DID FREE OXYGEN COME FROM?
- **f:** Bubbles! Underwater soda.
- **v:** Oxygen. Made by cyanobacteria, microbes that use sunlight, water and CO₂ to build food.

#### VI.2-P2 · LAB
**Art:** `assets/art/ch6/p23.jpg` · alt: Dome-shaped layered stromatolite mounds rise from clear shallow water at sunset
- **n:** STROMATOLITES: LAYERED MOUNDS BUILT BY MICROBIAL MATS. SOME ARE MORE THAN 3 BILLION YEARS OLD.
- **a:** So oxygen makers existed long before oxygen filled the air.
- **v:** Hundreds of millions of years before. So what held the oxygen back?

#### VI.2-P3 · LAB
**Art:** `assets/art/ch6/p6.jpg` · alt: Dusty holds a glass jar of rusty orange water with iron flakes settling at the bottom while Rox watches, unimpressed
- **f:** I left iron filings in water. Now it's orange. Science!
- **v:** Rust. Oxygen in the water reacted with the iron. Early oceans did the same, on a planetary scale.
- **a:** So the iron was a sponge for oxygen.

#### VI.2-P4 · LAB
**Art:** `assets/art/ch6/p8.jpg` · alt: Undersea volcanic vents on an ancient ocean floor release dark plumes into greenish water
- **n:** SINKS: DISSOLVED IRON, VOLCANIC GASES SUCH AS HYDROGEN AND HYDROGEN SULFIDE, AND ORGANIC MATTER.
- **v:** Every sink uses up oxygen. Only what is left over can build up.
- **a:** And burying dead organic matter stops it from using oxygen back up.

#### VI.2-P5 · LAB
**Art:** `assets/art/ch6/p7.jpg` · alt: Rox holds a glowing green sphere of oxygen bubbles, the learner adjusts a holographic balance scale, and Dusty holds a jar of rusty water
- **n:** CONSOLE: OXYGEN LEDGER. BALANCE SOURCES AGAINST SINKS.
- **a:** Sources on one side, sinks on the other. Keep the books, keep the planet.
- **v:** Show me the ledger.

#### VI.2-P6 · LAB
**Art:** `assets/art/ch6/p20.jpg` · alt: Rounded golden pyrite pebbles in a grey conglomerate rock, close-up
- **n:** ROUNDED PYRITE AND URANINITE GRAINS IN OLD RIVER GRAVELS: MINERALS THAT BREAK DOWN QUICKLY IN OXYGEN.
- **a:** They survived the river, so the air had almost no oxygen.
- **v:** Exactly. Evidence you can hold.

### 3.2 CONSOLE · OXYGEN LEDGER · Sources & Sinks

- **M1 · Too Fast:** A strong source and little iron: oxygen shoots up too fast for life to adapt. Slow the rise so oxygen ends in 0.002 to 0.05 PAL.
- **M2 · Small Sinks:** Small sinks let a modest source climb too fast. Retune the ledger so the rise stays gentle and oxygen ends in the goal band.
- **M3 · Big Burp Gases:** A strong source. Use the iron and volcanic-gas sinks to hold oxygen back without stopping it.
- **M4 (BONUS) · Break One Rule:** BONUS: switch on BREAK ONE RULE: REMOVE ALL IRON FROM THE OCEAN, then RUN. Oxygen jumps at once and methane collapses. Commit the coldest surface temperature reached, in °C.

### 3.3 FIELD SURVEY · Oxygen Budget (3 to 4 min)

- Brief: Cyanobacteria make oxygen; respiration, decay and other sinks use most of it. Net oxygen added = production − respiration and decay − other sinks. Commit the net oxygen added each year, in 10¹² mol/yr.
- Tasks: 1. Read production, respiration and decay, and the other sinks. 2. Commit the net oxygen added each year.

### 3.4 FIRMWARE NOTES (v6.2)

- **NEW:** Cyanobacteria release oxygen by photosynthesis: CO₂ + H₂O → CH₂O + O₂.
- **NEW:** Sinks: dissolved iron, volcanic gases and organic matter. Oxygen builds up only when sources beat sinks and organic carbon is buried.

## 4. File VI.3 · The Methane Crash

**Question:** Oxygen destroys methane. What happens to a planet's warmth?  
**Hook:** The Great Oxidation and the Huronian glaciation, about 2.4 to 2.1 billion years ago.  
**Constraint:** methane is a strong greenhouse gas, and oxygen destroys it, so a rise in oxygen can cool the planet.  

### 4.1 BRIEFING panels (6)

#### VI.3-P1 · LAB
**Art:** `assets/art/ch6/p9.jpg` · alt: The crew look out of the big window at an ancient Earth wrapped in thick orange methane haze
- **n:** FILE VI.2: LOGGED. QUESTION: WHAT HAPPENS WHEN OXYGEN MEETS METHANE?
- **a:** Orange sky. That's methane haze, right? Methane is a strong greenhouse gas.
- **v:** Yes. Early Earth may have stayed warm partly thanks to methane.

#### VI.3-P2 · LAB
**Art:** `assets/art/ch6/p10.jpg` · alt: A hulking grinning brute made of ice boulders leans on a console and frosts it while the crew react
- **n:** CAMEO: THE SNOWBALL. "CHILL."
- **f:** He frosted my mug. My cocoa is now a popsicle.
- **v:** Oxygen reacts with methane and removes it. Less methane, less warmth.

#### VI.3-P3 · LAB
**Art:** `assets/art/ch6/p11.jpg` · alt: The learner and Rox study a holographic Earth almost covered in white ice while Dusty wears a woolly hat and scarf
- **n:** HURONIAN GLACIATION, ABOUT 2.4 TO 2.1 BILLION YEARS AGO: GLACIAL DEPOSITS ON SEVERAL CONTINENTS.
- **a:** Right around the Great Oxidation. That timing is suspicious.
- **v:** Suspicious is a start. Check the evidence.

#### VI.3-P4 · LAB
**Art:** `assets/art/ch6/p12.jpg` · alt: An ancient glacial landscape with scattered boulders on scratched rock and ice cliffs in the distance
- **f:** Dropstones. Rocks dropped by melting ice into mud. So, ice sheets.
- **v:** ...Huh. Correct, Dusty.
- **a:** Two in a row. Someone check the logs.

#### VI.3-P5 · LAB
**Art:** `assets/art/ch6/a1.jpg` · alt: The crew examine a long rock drill core with magnifiers, showing golden grains, striped bands, red sandstone and grey glacial rubble
- **v:** Read the core from bottom to top: oldest first. Round pyrite, banded iron, then glacial deposits and red beds.
- **a:** The freeze comes after the oxygen arrives.
- **n:** GREAT OXIDATION: ABOUT 2.4 TO 2.1 BILLION YEARS AGO.

#### VI.3-P6 · LAB
**Art:** `assets/art/ch6/p16.jpg` · alt: Layered red sandstone cliffs and red desert rock under a clear blue sky
- **n:** RED BEDS: SANDSTONES STAINED RED BY IRON OXIDE FORMED IN AIR WITH OXYGEN.
- **a:** Red rocks on land mean oxygen in the air.
- **v:** And the planet warmed again. The thermostat, from Chapter V, rebuilt the blanket with CO₂.

### 4.2 CONSOLE · OXYGEN LEDGER · Methane

- **M1 · Methane Crash:** Oxygen rises fast, methane collapses and the planet freezes hard. Slow the rise so oxygen ends in 0.002 to 0.05 PAL without a runaway jump.
- **M2 · Keep the Methane?:** A weak source never fills the sinks, so nothing changes. Bring oxygen into the goal band: some methane loss is fine if the rise is gentle.
- **M3 · Gentle Oxidation:** Strong source, small iron sink. Find settings that end in the goal band with no fast jump.
- **M4 (BONUS) · Break One Rule:** BONUS: switch on BREAK ONE RULE: REMOVE ALL IRON FROM THE OCEAN, then RUN. Oxygen jumps at once and methane collapses. Commit the coldest surface temperature reached, in °C.

### 4.3 FIELD SURVEY · Methane Thermometer (3 to 4 min)

- Brief: Methane left = 1 ÷ [1 + (O ÷ 10⁻⁵)^1.5], where O is oxygen in PAL (share of today). Losing methane removes up to 20 °C of warmth. Commit the cooling from methane loss, in °C.
- Tasks: 1. Find the share of methane left at the given oxygen level. 2. Commit the cooling from methane loss in °C.

### 4.4 FIRMWARE NOTES (v6.3)

- **NEW:** Oxygen destroys methane, a strong greenhouse gas, so rising oxygen can cool the planet.
- **NEW:** Great Oxidation: about 2.4 to 2.1 billion years ago, close in time to the Huronian glaciation.

## 5. File VI.4 · Learning to Breathe Poison

**Question:** How did life turn a toxic gas into fuel, and how did oxygen build an ozone shield?  
**Hook:** Margulis argues that cells swallowed oxygen-using bacteria (1967), against years of rejection; ozone blocks ultraviolet.  
**Constraint:** some microbes learned to use oxygen to release energy from food, and oxygen high in the atmosphere forms ozone, which blocks ultraviolet light.  

### 5.1 BRIEFING panels (6)

#### VI.4-P1 · LAB
**Art:** `assets/art/ch6/p13.jpg` · alt: The learner, Rox and Dusty look at a glowing holographic cutaway of a large cell with a smaller bean-shaped bacterium inside
- **n:** FILE VI.3: LOGGED. QUESTION: HOW DID LIFE LEARN TO USE OXYGEN?
- **a:** Oxygen damages cells. So how did life end up breathing it?
- **v:** Some microbes evolved ways to use oxygen to release energy from food. Later, other cells took them in.

#### VI.4-P2 · HIST
**Art:** `assets/art/ch6/p21.jpg` · alt: A woman biologist in the late 1960s looks through a microscope at cells, determined, with blank papers on the desk
- **n:** 1967. LYNN MARGULIS ARGUES THAT CELLS WITH A NUCLEUS GAINED MITOCHONDRIA AND CHLOROPLASTS BY SWALLOWING BACTERIA.
- **n:** Mitochondria release energy using oxygen. Chloroplasts carry out photosynthesis.

#### VI.4-P3 · HIST
**Art:** `assets/art/ch6/p22.jpg` · alt: The same woman biologist sits with arms folded beside a tall pile of returned manuscripts, resolute
- **n:** HER PAPER WAS TURNED DOWN MANY TIMES BEFORE IT WAS PUBLISHED. LATER EVIDENCE, INCLUDING DNA, SUPPORTED THE IDEA.
- **a:** Rejected, and still right.
- **v:** Evidence decided it, not the count of rejections.

#### VI.4-P4 · HIST
**Art:** `assets/art/ch6/p24.jpg` · alt: A cutaway view of a single cell containing green chloroplasts and bean-shaped mitochondria
- **n:** ENDOSYMBIOSIS: ONE CELL LIVING INSIDE ANOTHER, BOTH BENEFITING.
- **f:** A cell with a roommate that pays rent in energy.
- **v:** Close enough, Dusty.

#### VI.4-P5 · LAB
**Art:** `assets/art/ch6/p14.jpg` · alt: The learner, Rox and Dusty watch a holographic Earth surrounded by a thin glowing blue-violet shell high in its atmosphere
- **n:** OZONE: THREE OXYGEN ATOMS. IT FORMS HIGH IN THE ATMOSPHERE ONCE OXYGEN IS PRESENT, AND BLOCKS ULTRAVIOLET.
- **a:** So oxygen built its own shield.
- **v:** An effective ozone layer needs roughly 1% of today's oxygen. Remember that for STORM MODE.

#### VI.4-P6 · LAB
**Art:** `assets/art/ch6/p15.jpg` · alt: The crew by the big window look at today's Earth with deep blue oceans and white clouds, Rox with a small smile
- **n:** OXYGEN & OZONE: STABLE. GAUGE 6 ONLINE.
- **f:** So life polluted the planet, froze it, then learned to breathe the pollution.
- **v:** And built a shield. Next: winds and currents.

### 5.2 CONSOLE · OXYGEN LEDGER · Ozone

- **M1 · Close the Ledger:** Weak source, big iron sink. Balance the ledger so oxygen ends in 0.002 to 0.05 PAL without rising too fast.
- **M2 · Oxygen Overshoot:** Strong source: oxygen overshoots the goal band. Bring it back into 0.002 to 0.05 PAL.
- **M3 · The Long Wait:** Huge iron sink. Adjust source and sinks so oxygen still arrives in the goal band by 1.8 billion years ago.
- **M4 (BONUS) · STORM MODE · Ozone Shield:** BONUS: STORM MODE. Raise the oxygen source until oxygen ends at or above 50% of today (0.5 PAL), so the ozone shield is in place. Commit the oxygen at 1.8 billion years ago, as a percentage of today.

### 5.3 FIELD SURVEY · Read the Rock Core (flagship) (5 min)

- Brief: Six core layers arrived jumbled. Put them in time order, oldest at the bottom, then pin the Great Oxidation at the depth where the odd sulfur signal switches off. Depths are measured down from the surface.
- Tasks: 1. Arrange the six layers, oldest at the bottom. 2. Commit the depth where the sulfur signal switches off.

### 5.4 FIRMWARE NOTES (v6.4)

- **NEW:** Aerobic respiration uses oxygen to release energy from food. Margulis (1967) argued mitochondria and chloroplasts began as swallowed bacteria.
- **FIX:** Ozone forms from oxygen and blocks ultraviolet. Cold Case reminder: Snowball Escape, the Huronian freeze is a dress rehearsal. Next: Chapter VII, Spinning Fluids.

## 6. SYSTEM STABLE (after VI.4)

- Rust in the rocks: banded iron formations record oxygen made by early life in the sea.
- The oxygen ledger: cyanobacteria made oxygen, iron and volcanic gases soaked it up, and oxygen rose in the Great Oxidation about 2.4 to 2.1 billion years ago, near the Huronian freeze.
- Life learned to use oxygen, and oxygen built the ozone shield that blocks ultraviolet.
- Offline: all Chapter VI files, consoles and Field Surveys are saved on this device.
- NEXT: Chapter VII · Spinning Fluids. ROX ASKS for Chapter VI is open.

## 7. FIELD NOTES · Chapter VI entries (6)

- **VI.1 · DOESN'T ADD UP · Rust in striped rocks:** Banded iron formations are striped red and grey. The red bands are rust that settled on the sea floor, and the bands mostly stop after about 1.8 billion years ago.
- **VI.1 · VERIFIED · Preston Cloud:** Cloud linked the iron bands to oxygen made by early life and read the rocks as a record of a changing atmosphere.
- **VI.2 · DOESN'T ADD UP · Oxygen makers, late oxygen:** Cyanobacteria existed hundreds of millions of years before oxygen filled the air. Sinks such as dissolved iron and volcanic gases held it back.
- **VI.2 · VERIFIED · The oxygen ledger:** Net oxygen = made − used back − sinks. Burying organic carbon lets oxygen build up.
- **VI.3 · VERIFIED · Methane crash:** Oxygen destroys methane, a strong greenhouse gas. The Great Oxidation, about 2.4 to 2.1 billion years ago, lines up with the Huronian freeze.
- **VI.4 · VERIFIED · Breathing poison:** Life learned to use oxygen for energy, and oxygen built the ozone shield that blocks ultraviolet. Margulis argued in 1967 that mitochondria began as swallowed bacteria.

## 8. CORE SAMPLES · Chapter VI records (3)

#### CS6-1 · FIELD NOTE · The Sulfur Signal (opens when VI.2 closes)
- Art `assets/art/ch6/p19.jpg`: a geochemist in a laboratory holds a small rock core sample beside a mass spectrometer with glowing abstract displays
  - **n:** In 2000 James Farquhar and colleagues found an odd sulfur-isotope pattern in rocks older than about 2.4 billion years.
  - **n:** The pattern needs ultraviolet light reaching the lower air, so it disappears once oxygen and ozone arrive.
- Art `assets/art/ch6/a1.jpg`: the crew examine a long rock drill core with magnifiers
  - **a:** So the switch-off is a timestamp for oxygen.
  - **n:** STATUS: FILED.
- Cross-link: Farquhar 2000: an odd sulfur-isotope pattern that switches off when oxygen arrives.

#### CS6-2 · FIELD NOTE · Margulis's Rejections (opens when VI.4 closes)
- Art `assets/art/ch6/a4.jpg`: an old stack of returned manuscript envelopes and blank letters on a wooden desk beside a brass microscope and a lamp
  - **n:** Lynn Margulis argued that complex cells gained mitochondria and chloroplasts by swallowing bacteria.
  - **n:** The paper was turned down many times before publication. Later evidence, including DNA, supported the idea.
- Art `assets/art/ch6/p22.jpg`: a woman biologist sits with arms folded beside a tall pile of returned manuscripts, resolute
  - **v:** Evidence decided it, not the count of rejections.
  - **n:** STATUS: FILED.
- Cross-link: The endosymbiosis paper was turned down many times before it was published in 1967.

#### CS6-3 · COLD CASE · Snowball Escape (opens when VI.4 closes)
- Art `assets/art/ch6/a3.jpg`: Dusty and Rox study a holographic frozen Earth with small glowing volcanic plumes breaking through the ice while the learner watches
  - **n:** CASE: what if ice covers the planet and weathering stops?
  - **a:** The Huronian freeze came right after oxygen rose. Earth got out of that one.
- Art `assets/art/ch6/p11.jpg`: the learner and Rox study a holographic Earth almost covered in white ice
  - **v:** How Earth escapes a global freeze stays open until Chapter VIII.
  - **n:** STATUS: OPEN.
- Cross-link: Opened in V.4. Reminder in VI.4: the Huronian freeze is a dress rehearsal. Closes in Chapter VIII.

## 9. PLANET MANUAL · Chapter VI cards (23)

| Card | File | Kind | Title | Plain text | Equation | BONUS |
|---|---|---|---|---|---|---|
| c6.bif | VI.1 | record | Banded iron formations | Striped red and grey iron-rich rocks formed in the sea; the red bands are rich in iron oxides. They mostly stop forming after about 1.8 billion years ago. |  |  |
| c6.rust | VI.1 | record | Iron and oxygen | Iron dissolves in water without oxygen. Where oxygen appears, iron rusts and sinks to the sea floor. |  |  |
| c6.cloud | VI.1 | record | Preston Cloud | From the 1960s to the 1970s, Preston Cloud linked banded iron formations to oxygen made by early life and read the rocks as a record of a changing atmosphere. |  |  |
| c6.avg | VI.1 | law | Average band thickness | Total thickness divided by the number of bands. | `d = \dfrac{\text{total thickness}}{\text{number of bands}}` |  |
| c6.pyrite | VI.1 | record | Rounded pyrite grains | Rounded pyrite and uraninite grains in old river gravels break down quickly in oxygen, so their survival shows the air held almost no oxygen. |  |  |
| c6.cyano | VI.2 | record | Cyanobacteria | Cyanobacteria release oxygen as a waste product of photosynthesis: CO₂ + H₂O → CH₂O + O₂. |  |  |
| c6.strom | VI.2 | record | Stromatolites | Layered mounds built by microbial mats; some are more than 3 billion years old, long before oxygen filled the air. |  |  |
| c6.sinks | VI.2 | record | Oxygen sinks | Dissolved iron, volcanic gases such as hydrogen and hydrogen sulfide, and organic matter use up oxygen. |  |  |
| c6.net | VI.2 | law | Net oxygen | Oxygen added = oxygen made − oxygen used back by respiration and decay − other sinks. | `\text{net} = \text{made} - \text{used back} - \text{sinks}` |  |
| c6.burial | VI.2 | record | Buried carbon | Burying organic carbon keeps it from reacting with oxygen, so oxygen can build up. |  |  |
| c6.fill | VI.2 | method | Filling today's air | Today's air holds about 3.7 × 10¹⁹ mol of oxygen. Time = amount ÷ net rate. | `t = \dfrac{\text{oxygen in today's air}}{\text{net rate}}` |  |
| c6.methane | VI.3 | record | Methane and oxygen | Methane is a strong greenhouse gas. Oxygen leads to its destruction, so rising oxygen can cool the planet. |  |  |
| c6.methf | VI.3 | law | Methane left | Share of the early methane left at oxygen level O (PAL). | `f = \dfrac{1}{1 + (O/10^{-5})^{1.5}}` |  |
| c6.goe | VI.3 | record | Great Oxidation | Oxygen rose in the air about 2.4 to 2.1 billion years ago. |  |  |
| c6.huron | VI.3 | record | Huronian glaciation | Glacial deposits on several continents, about 2.4 to 2.1 billion years ago, close in time to the Great Oxidation. |  |  |
| c6.redbeds | VI.3 | record | Red beds | Sandstones stained red by iron oxide formed on land in air with oxygen. |  |  |
| c6.cool | VI.3 | law | Cooling from methane loss | Losing all the methane removes about 20 °C of warmth. | `\Delta T = 20\,^{\circ}\text{C} \times (1 - f)` |  |
| c6.aerobic | VI.4 | record | Breathing oxygen | Aerobic respiration uses oxygen to release energy from food. |  |  |
| c6.margulis | VI.4 | record | Margulis, 1967 | Lynn Margulis argued that mitochondria and chloroplasts began as bacteria living inside other cells. Her paper was turned down many times before publication; later evidence supported it. |  |  |
| c6.endo | VI.4 | record | Endosymbiosis | One cell living inside another, both benefiting. |  |  |
| c6.ozone | VI.4 | record | Ozone shield | Ozone, three oxygen atoms, forms high in the atmosphere once oxygen is present and absorbs ultraviolet light. An effective shield needs roughly 1% of today's oxygen. |  |  |
| c6.sulfur | VI.4 | record | The sulfur signal | An odd sulfur-isotope pattern in rocks older than about 2.4 billion years switches off when oxygen arrives (Farquhar, 2000). |  | BONUS |
| c6.snowball | VI.4 | record | Snowball Escape: reminder | The Huronian freeze is a dress rehearsal for Snowball Earth. How Earth escapes a global freeze is a question for Chapter VIII. |  |  |

## 10. Badge Audit (Chapter VI)

| Card | Kind | VECTOR badge? |
|---|---|---|
| c6.bif | record | No |
| c6.rust | record | No |
| c6.cloud | record | No |
| c6.avg | law | No |
| c6.pyrite | record | No |
| c6.cyano | record | No |
| c6.strom | record | No |
| c6.sinks | record | No |
| c6.net | law | No |
| c6.burial | record | No |
| c6.fill | method | No |
| c6.methane | record | No |
| c6.methf | law | No |
| c6.goe | record | No |
| c6.huron | record | No |
| c6.redbeds | record | No |
| c6.cool | law | No |
| c6.aerobic | record | No |
| c6.margulis | record | No |
| c6.endo | record | No |
| c6.ozone | record | No |
| c6.sulfur | record | No |
| c6.snowball | record | No |

**Result: 0 VECTOR badges in Chapter VI** (23 cards audited).

## 11. Items for Alex's review

- Character redraws in this finish pass: VI.1-P5 (`p3.jpg`) had a fourth figure, a second blue-haired boy in a lab coat; VI.2-P5 (`p7.jpg`) had a fourth figure, a second Rox. Both now show exactly Avi, Rox and Dusty.
- The Hub marked Chapter VI CLOSED and its system STABLE before any play, because the chapter requirements list stopped at Chapter V. Fixed in `assets/js/store.js`.
- The hidden Tier 4 name on every Checkride showed as empty boxes (a shading character missing from the fonts). It now shows "• • • • • •" on all chapters.
- The Read the Rock Core survey cut off long layer notes at the right edge; notes now wrap.
- Lower parts of the VI.4 survey and the landing-page closing card sit below the fold at 1180×820 until scrolled, as in earlier chapters.
