# Run the Planet · Chapter VII Script: "Spinning Fluids"

**Owner:** Alex Bucur · **Learner:** the learner-name parameter (default "Avi") · **Status:** AS-BUILT record of the Chapter VII `v1.9` build on the box (committed locally, not pushed or published), written for Alex's review. Same format as `ch6-script.md`.  
**Date:** Wednesday, Dec 23, 2026 (ET) · **Source of truth:** the shipped Chapter VII files (`chapters/ch7/ch7-data.js`, `chapters/ch7/spintable.js`, `chapters/ch7/surveys.js`, `assets/js/ch7lib.js`, `assets/js/deck-data-ch7.js`, `assets/js/ch7-extras.js`).

> **How to read this file.** Panel copy, console and Field Survey specs, FIRMWARE NOTES and CORE SAMPLES as shipped, generated from the shipped data. Speaker codes: `n` console (CONTROL), `a` the learner, `v` Rox, `f` Dusty. `BONUS:` marks optional missions. Player-facing tabs read BRIEFING / CONSOLE / MANUAL / SURVEY / FIRMWARE.

## 0. Chapter-Wide Decisions

- Topic: how a spinning planet moves its air and oceans. Crisis: why winds and storms curve, why the great deserts sit near 30°, what drives the deep ocean conveyor, and how changing Pacific trade winds move rain across half the planet.
- Anchor people: Gaspard-Gustave de Coriolis (sideways effect in rotating machinery, 1835); George Hadley (trade winds, 1735); Henry Stommel (two stable conveyor states, 1961) and Wally Broecker (the great ocean conveyor, 1987); Gilbert Walker (Southern Oscillation, 1920s) and Jacob Bjerknes (El Niño link, 1969). System unlocked: **Ocean & air circulation** (Hub gauge 7).
- Signature console toy: **SPIN TABLE**, one mode per file (Coriolis, Hadley Cells, Conveyor, Pacific Slosh). Dials: rotation rate (× Earth) and equator-to-pole heating (× Earth). The planet map shows desert belts and rain belts. Model: desert latitude ≈ 30° × H^0.25 ÷ √R, with the cell count per hemisphere following from it. A map mission passes when the desert belts are within 3° of the target and the cell count matches. Static drawing only.
- BREAK ONE RULE (BONUS, M4 in VII.1 to VII.3): stop the rotation. One giant cell runs from equator to pole, the 30° deserts vanish and storms stop spinning; the player commits the number of cells between equator and pole.
- STORM MODE (BONUS, VII.4 M4): spin the giant planet faster until at least 10 bands circle it (5 cells per hemisphere), then commit the number of bands. The giant planet starts with 6 bands.
- Field Surveys: VII.1 Bend the Wind (f = 2Ω sin φ), VII.2 Find the Desert Belt, VII.3 Weigh the Seawater, VII.4 Forecast an El Niño Year (flagship).
- Cold Case: *The Sudden Chill* opens in VII.3.
- Art: `assets/art/ch7/`, 29 panels (p1 to p25, a1 to a4) plus bespoke opening `open.jpg` and closing `close.jpg` eye-candy art. Character rule (Alex, Dec 23): only Avi has straight blue hair (red sweater); Rox is the girl with a short dark bob, olive shirt and headset; Dusty is the messy brown-haired intern in a white lab coat. Lab art with Avi carries the two Avram references; historical-only scenes do not.
- Chapter landing page: opening eye-candy hero, then four story cards with each story title and its panel thumbnail, then the Checkride card with the closing vista (v1.7 layout).
- Finish-pass polish (v1.9): the STORM MODE brief no longer repeats "BONUS"; the flagship survey *Forecast an El Niño Year* is compacted to fit one 1180×820 landscape screen, both before and after submitting, with every font at 16 px or larger. A leftover write to the removed readout cards ("ro is not defined") that stopped the survey from loading was fixed.
- Deep Time Control navy palette, 16 px minimum font, landscape-first with the portrait rotate prompt, audio skipped.

## 1. File Map

| File | Title | Question | Console mode | Field Survey |
|---|---|---|---|---|
| VII.1 | Why Winds Bend | On a spinning planet, why does anything moving north or south appear to curve? | SPIN TABLE · Coriolis | Bend the Wind |
| VII.2 | Trade Winds and the 30° Deserts | Hot air rises at the equator. Where does it come down, and why is the ground there so dry? | SPIN TABLE · Hadley Cells | Find the Desert Belt |
| VII.3 | The Ocean Conveyor | Cold, salty water sinks near the poles. What drives a current that takes about a thousand years to go round? | SPIN TABLE · Conveyor | Weigh the Seawater |
| VII.4 | When the Pacific Sloshes | Why do trade winds sometimes weaken, and how does that move rain across half the planet? | SPIN TABLE · Pacific Slosh | Forecast an El Niño Year (flagship) |

## 2. File VII.1 · Why Winds Bend

**Question:** On a spinning planet, why does anything moving north or south appear to curve?  
**Hook:** Coriolis works out the sideways effect for rotating machinery (1835); it turns out to steer every storm.  
**Constraint:** on a spinning planet, moving air keeps its eastward speed while the ground beneath it spins at a different speed, so the air appears to curve sideways.  

### 2.1 BRIEFING panels (6)

#### VII.1-P1 · LAB
**Art:** `assets/art/ch7/p1.jpg` · alt: The learner, Rox and Dusty stand at the big window looking at Earth, where a great white storm spiral curls over the ocean
- **n:** OXYGEN & OZONE: STABLE. OCEAN & AIR CIRCULATION: OFFLINE. ERA: EVERY DAY, AND OVER THOUSANDS OF YEARS.
- **a:** That storm is spinning. Why doesn't the wind just blow straight?
- **v:** Because the planet under it is spinning too.

#### VII.1-P2 · LAB
**Art:** `assets/art/ch7/p2.jpg` · alt: The learner, Rox and Dusty stand around a large round spinning platform holding a small glowing globe
- **f:** I rolled a ball straight across this turntable. It curved. The turntable is haunted.
- **v:** Not haunted. You watched from the spinning platform, so the straight path looked curved.
- **a:** So the bend is in the point of view?
- Hidden trilobite on this panel.

#### VII.1-P3 · HIST
**Art:** `assets/art/ch7/p17.jpg` · alt: An engineer in an 1830s coat studies a large rotating water wheel and spinning machinery with brass gears in a workshop
- **n:** 1835. GASPARD-GUSTAVE DE CORIOLIS WORKS OUT THE SIDEWAYS EFFECT IN ROTATING MACHINERY SUCH AS WATER WHEELS.
- **n:** A century later, scientists realise the same effect steers winds and ocean currents across the whole planet.

#### VII.1-P4 · LAB
**Art:** `assets/art/ch7/p4.jpg` · alt: View from orbit of one huge spiral cyclone with a clear eye over the deep blue ocean
- **n:** CORIOLIS PARAMETER: f = 2Ω sin φ. IT IS ZERO AT THE EQUATOR AND LARGEST AT THE POLES.
- **a:** Zero at the equator? So storms near the equator don't spin.
- **v:** Right. That is why hurricanes form a few degrees away from it, never right on it.

#### VII.1-P5 · LAB
**Art:** `assets/art/ch7/p3.jpg` · alt: The learner traces glowing curved paths on a floating holographic Earth while Rox points and Dusty holds a small spinning wheel
- **v:** Air moving toward a pole keeps the eastward speed it had. The ground under it moves slower, so the air runs ahead, to the east.
- **a:** Like passing a slower skater on the outside and drifting wide.
- **n:** CONSOLE: SPIN TABLE. SET THE SPIN AND THE HEATING.

#### VII.1-P6 · LAB
**Art:** `assets/art/ch7/p25.jpg` · alt: The learner slides a hockey puck across an ice rink, leaving a glowing curved trail, while Rox and Dusty watch
- **a:** Hockey on a spinning rink. Straight shot, curved trail.
- **f:** I call it the banana slapshot.
- **v:** Call it Coriolis. Then drop the analogy and keep the physics.

### 2.2 CONSOLE · SPIN TABLE · Coriolis

- **M1 · Slow World:** This unknown planet spins slowly, so its deserts sit far from the equator. Change the rotation and the heating until your desert belts and cells match the target map (within 3°).
- **M2 · Fast and Warm:** The target planet spins slowly with normal heating. Match its desert belts and cell count.
- **M3 · Narrow Tropics:** The target has narrow circulation cells and deserts close to the equator. Match its desert belts and cell count.
- **M4 (BONUS) · Break One Rule:** BONUS: press BREAK ONE RULE to stop the rotation. One giant cell runs from equator to pole, the 30° deserts vanish and storms stop spinning. Then commit the number of cells between equator and pole.

### 2.3 FIELD SURVEY · Bend the Wind (3 min)

- Brief: Read the latitude of the site. Commit the Coriolis parameter f = 2Ω sin φ in units of 10⁻⁵ per second. Ω = 7.2921 × 10⁻⁵ per second.
- Tasks: 1. Read the latitude. 2. Commit f in 10⁻⁵ per second.

### 2.4 FIRMWARE NOTES (v7.1)

- **NEW:** Coriolis effect: on a spinning planet, moving air appears to curve sideways, to the right in the north and to the left in the south.
- **NEW:** Coriolis parameter f = 2Ω sin φ: zero at the equator, largest at the poles.
- **KEPT:** Chapter VI: oxygen built the ozone shield.

## 3. File VII.2 · Trade Winds and the 30° Deserts

**Question:** Hot air rises at the equator. Where does it come down, and why is the ground there so dry?  
**Hook:** Hadley explains the trade winds (1735); the great deserts line up along about 30° north and south.  
**Constraint:** air rises at the equator, moves poleward aloft, and sinks at about 30° north and south, where the sinking dry air makes deserts.  

### 3.1 BRIEFING panels (6)

#### VII.2-P1 · LAB
**Art:** `assets/art/ch7/p5.jpg` · alt: The crew watch a floating holographic Earth with glowing arrows of steady winds streaming toward the equator
- **n:** FILE VII.1: LOGGED. QUESTION: HOT AIR RISES AT THE EQUATOR. WHERE DOES IT COME DOWN?
- **f:** Sailors loved these winds. Steady, reliable, always blowing the same way.
- **v:** The trade winds. They blow toward the equator and bend west.

#### VII.2-P2 · HIST
**Art:** `assets/art/ch7/p18.jpg` · alt: An English gentleman scholar of the 1730s in a wig and long coat stands beside a desk globe and a model sailing ship
- **n:** 1735. GEORGE HADLEY EXPLAINS THE TRADE WINDS: AIR RISES NEAR THE EQUATOR AND FLOWS BACK TOWARD IT NEAR THE GROUND.
- **a:** And the spin bends that flow west. Trade winds.
- **v:** Rising, flowing, sinking, returning. One loop.

#### VII.2-P3 · LAB
**Art:** `assets/art/ch7/p23.jpg` · alt: Old wooden sailing ships with full white sails crossing a blue tropical ocean under steady winds and towering cumulus clouds
- **n:** TRADE WINDS CARRIED SAILING SHIPS WEST ACROSS THE TROPICAL ATLANTIC AND PACIFIC FOR CENTURIES.
- **f:** Great for going west. Terrible for getting home.
- **v:** Which is why the return routes went farther north, into the westerlies.

#### VII.2-P4 · LAB
**Art:** `assets/art/ch7/p6.jpg` · alt: Towering white equatorial thunderclouds rising over a warm tropical ocean at golden hour
- **n:** AT THE EQUATOR, WARM MOIST AIR RISES, COOLS, AND DROPS HEAVY RAIN. TROPICAL RAIN BELTS SIT THERE.
- **a:** Rising air rains. So sinking air must be dry.
- **v:** Exactly. Now find where it sinks.

#### VII.2-P5 · LAB
**Art:** `assets/art/ch7/p8.jpg` · alt: The crew around a floating holographic Earth showing glowing looped circulation cells rising at the equator
- **n:** HADLEY CELL: RISING AT THE EQUATOR, SINKING AT ABOUT 30° NORTH AND SOUTH.
- **v:** Sinking air warms and dries. Where it lands, rain is rare.
- **a:** So the deserts are where the sky comes down.

#### VII.2-P6 · LAB
**Art:** `assets/art/ch7/p7.jpg` · alt: Vast golden sand dunes and dry cracked desert ground under a blazing sun
- **n:** THE SAHARA, ARABIAN, AND AUSTRALIAN DESERTS, AND OTHERS, LINE UP NEAR 30° NORTH AND SOUTH.
- **f:** A desert made by falling air. I'd have guessed sand.
- **v:** Sand is what is left when the rain never comes.

### 3.2 CONSOLE · SPIN TABLE · Hadley Cells

- **M1 · Wide Belts:** Match the target map: desert belts and cell count, within 3°.
- **M2 · Far Deserts:** A slow spinner with strong heating. Match the target desert belts and cell count.
- **M3 · High Contrast:** Match the target desert belts and cell count, within 3°.
- **M4 (BONUS) · Break One Rule:** BONUS: press BREAK ONE RULE to stop the rotation. One giant cell runs from equator to pole, the 30° deserts vanish and storms stop spinning. Then commit the number of cells between equator and pole.

### 3.3 FIELD SURVEY · Find the Desert Belt (3 min)

- Brief: An unknown planet has a rotation rate and heating. The desert belt sits near 30° × H^0.25 ÷ √R. Commit its latitude.
- Tasks: 1. Read rotation and heating. 2. Commit the desert-belt latitude.

### 3.4 FIRMWARE NOTES (v7.2)

- **NEW:** Hadley cells: air rises at the equator and sinks at about 30° north and south.
- **NEW:** Sinking air is dry, so the great deserts line up near 30°. Faster spin makes narrower cells.

## 4. File VII.3 · The Ocean Conveyor

**Question:** Cold, salty water sinks near the poles. What drives a current that takes about a thousand years to go round?  
**Hook:** Stommel's box model finds two stable states (1961); Broecker names the great ocean conveyor (1987). Cold Case opens.  
**Constraint:** cold, salty water is dense and sinks near the poles, and that sinking pulls a slow deep current around the world's oceans.  

### 4.1 BRIEFING panels (6)

#### VII.3-P1 · LAB
**Art:** `assets/art/ch7/p9.jpg` · alt: The crew look at a floating holographic Earth wrapped in glowing looping ocean currents, warm orange at the surface and cold blue in the deep
- **n:** FILE VII.2: LOGGED. QUESTION: WHAT DRIVES A CURRENT THAT TAKES ABOUT A THOUSAND YEARS TO GO ROUND?
- **a:** The ocean has weather too? Slow weather.
- **v:** Very slow. And driven by density.

#### VII.3-P2 · HIST
**Art:** `assets/art/ch7/p19.jpg` · alt: An oceanographer of the early 1960s studies two glass tanks of water connected by tubes on a laboratory bench
- **n:** 1961. HENRY STOMMEL BUILDS A SIMPLE BOX MODEL OF THE OCEAN, WITH WARM AND COLD, FRESH AND SALTY WATER.
- **n:** The model has two stable states: the deep current can run one way, or the other.

#### VII.3-P3 · HIST
**Art:** `assets/art/ch7/p20.jpg` · alt: A scientist of the late 1980s with glasses stands beside a large globe painted with glowing looping ocean currents
- **n:** 1987. WALLACE BROECKER NAMES THE GREAT OCEAN CONVEYOR: A GLOBAL LOOP OF SURFACE AND DEEP CURRENTS.
- **a:** One loop around the whole world ocean.
- **v:** About a thousand years for a full lap.

#### VII.3-P4 · LAB
**Art:** `assets/art/ch7/p10.jpg` · alt: A cold polar sea with pale sea ice, where a dark plume of dense cold water sinks from the surface into the deep ocean
- **n:** NEAR THE POLES, WATER COOLS. SEA ICE FORMS AND LEAVES SALT BEHIND, SO THE WATER GETS COLDER AND SALTIER.
- **v:** Cold and salty means dense. Dense water sinks.
- **a:** And sinking water has to be replaced, so surface water flows in.

#### VII.3-P5 · LAB
**Art:** `assets/art/ch7/p11.jpg` · alt: The crew watch a glowing ribbon like a conveyor belt looping through the oceans, orange near the surface and blue in the deep
- **n:** DENSITY OF SEAWATER, LINEARISED: ρ = 1027 − 0.15(T − 10) + 0.78(S − 35), IN kg/m³.
- **a:** Colder adds density. Saltier adds density. Both push water down.
- **v:** Thermo for heat, haline for salt: thermohaline circulation.

#### VII.3-P6 · LAB
**Art:** `assets/art/ch7/p12.jpg` · alt: A sudden cold snap over a snowy northern landscape with frozen lakes and ice sheets under a cold blue twilight sky
- **n:** COLD CASE OPENED: THE SUDDEN CHILL. ABOUT 12,900 YEARS AGO, THE NORTH ATLANTIC REGION SUDDENLY COOLED.
- **f:** Right when the world was warming out of the ice age. Rude.
- **v:** One suspect: a flood of fresh water slowing the conveyor. The case closes in Chapter VIII.

### 4.2 CONSOLE · SPIN TABLE · Conveyor

- **M1 · Fast Conveyor Planet:** A fast spinner: narrow cells. Match the target desert belts and cell count.
- **M2 · Gentle Heating:** Match the target desert belts and cell count, within 3°.
- **M3 · Middle Ground:** Match the target desert belts and cell count, within 3°.
- **M4 (BONUS) · Break One Rule:** BONUS: press BREAK ONE RULE to stop the rotation. One giant cell runs from equator to pole, the 30° deserts vanish and storms stop spinning. Then commit the number of cells between equator and pole.

### 4.3 FIELD SURVEY · Weigh the Seawater (4 min)

- Brief: Density ρ = 1027 − 0.15(T − 10) + 0.78(S − 35) kg/m³, with T in °C and S in practical salinity units. Commit the density.
- Tasks: 1. Read temperature and salinity. 2. Commit the density in kg/m³.

### 4.4 FIRMWARE NOTES (v7.3)

- **NEW:** Thermohaline circulation: cold, salty, dense water sinks near the poles and drives a deep current.
- **NEW:** Stommel (1961) found two stable states; Broecker (1987) named the great ocean conveyor. Cold Case opened: The Sudden Chill.

## 5. File VII.4 · When the Pacific Sloshes

**Question:** Why do trade winds sometimes weaken, and how does that move rain across half the planet?  
**Hook:** Gilbert Walker's Southern Oscillation (1920s) and Bjerknes's El Niño link (1969).  
**Constraint:** when the Pacific trade winds weaken, warm water and rain shift east; when they strengthen, warm water piles up in the west.  

### 5.1 BRIEFING panels (6)

#### VII.4-P1 · LAB
**Art:** `assets/art/ch7/p13.jpg` · alt: The crew study a floating holographic Pacific Ocean seen from above, with a warm glowing pool of water in the west
- **n:** FILE VII.3: LOGGED. QUESTION: WHY DO TRADE WINDS SOMETIMES WEAKEN?
- **a:** Warm pool in the west, cool water in the east. The trade winds push warm water west.
- **v:** And that pile of warm water feeds huge rainstorms.

#### VII.4-P2 · HIST
**Art:** `assets/art/ch7/p21.jpg` · alt: A British scientist of the 1920s in a suit stands in an observatory office beside brass barometers and a large wall map
- **n:** 1920s. GILBERT WALKER FINDS THAT AIR PRESSURE SEESAWS BETWEEN THE WESTERN AND EASTERN PACIFIC: THE SOUTHERN OSCILLATION.
- **f:** A seesaw made of air. I'd ride it.
- **v:** He was trying to forecast the monsoon rains.

#### VII.4-P3 · HIST
**Art:** `assets/art/ch7/p22.jpg` · alt: A meteorologist of the late 1960s studies a large glowing wall display of the Pacific Ocean with warm and cool water regions
- **n:** 1969. JACOB BJERKNES LINKS THE SOUTHERN OSCILLATION TO EL NIÑO, THE WARMING OF THE EASTERN PACIFIC.
- **n:** Weaker winds, warmer east, which weakens the winds more: a feedback loop.

#### VII.4-P4 · LAB
**Art:** `assets/art/ch7/p14.jpg` · alt: Dusty looks puzzled holding two blank sticky notes of different colours, while Rox calmly raises a finger and the learner grins
- **f:** El Niño is just a weird week of weather, right?
- **v:** Weather is what happens over days. Climate is the pattern over decades. El Niño shifts the pattern for months to a year.
- **f:** So it's a climate swing made of weather. Got it.
- **a:** Dusty got it. Log that.

#### VII.4-P5 · LAB
**Art:** `assets/art/ch7/p15.jpg` · alt: A swaggering figure with a round glass-dome head full of fog sits beside a warm glowing Pacific hologram while the crew react
- **n:** CAMEO: HOTHOUSE. "IS IT WARM IN HERE, OR IS IT ME? IT'S ME."
- **f:** He brought the heatwave. Naturally he did.
- **v:** El Niño years often rank among the warmest years worldwide because that warm Pacific surface water releases extra heat into the air.

#### VII.4-P6 · LAB
**Art:** `assets/art/ch7/p16.jpg` · alt: The crew stand together at the big window looking at a calm Earth with Pacific cloud bands in warm golden sunrise light
- **n:** OCEAN & AIR CIRCULATION: STABLE. GAUGE 7 ONLINE.
- **a:** Spin bends the wind, wind moves the water, water moves the heat.
- **v:** And every piece follows from the spin. Next: wobbles and ice.

### 5.2 CONSOLE · SPIN TABLE · Pacific Slosh

- **M1 · Tilted Bands:** Match the target desert belts and cell count, within 3°.
- **M2 · Cool Equator:** Match the target desert belts and cell count, within 3°.
- **M3 · Banded Neighbour:** Match the target desert belts and cell count, within 3°.
- **M4 (BONUS) · STORM MODE:** BONUS: Spin the giant planet faster until at least 10 bands circle it (5 cells per hemisphere). Then commit the number of bands.

### 5.3 FIELD SURVEY · Forecast an El Niño Year (6 min)

- Brief: Read the eastern Pacific sea-surface temperature anomaly, the trade-wind strength and the thermocline depths. Decide El Niño or La Niña, then forecast wetter or drier for each coast, and the month of the peak.
- Tasks: 1. Read the Pacific data and decide El Niño or La Niña. 2. Forecast wetter or drier for all four coasts. 3. Commit the month of the peak.
- Layout (v1.9): compact rows with each choice label beside its buttons; the result box sits under the controls in the right column. At 1180×820 the whole survey, including the scored result, sits above the footer.

### 5.4 FIRMWARE NOTES (v7.4)

- **NEW:** Walker (1920s) found the Southern Oscillation; Bjerknes (1969) linked it to El Niño.
- **FIX:** Weather is days; climate is decades. El Niño and La Niña shift rain across the Pacific. Next: Chapter VIII, Wobbles and Ice.

## 6. SYSTEM STABLE card

- Why winds bend: on a spinning planet, moving air appears to curve sideways, and f = 2Ω sin φ sets how strong the bend is.
- Hadley cells: air rises at the equator and sinks near 30° north and south, where the dry sinking air makes deserts.
- The ocean conveyor and the Pacific slosh: dense polar water drives the deep circulation, and changing trade winds shift rain across the Pacific.
- Offline: all Chapter VII files, consoles and Field Surveys are saved on this device.
- NEXT: Chapter VIII · Wobbles and Ice. ROX ASKS for Chapter VII is open.

## 7. CORE SAMPLES

### CS7-1 · Hadley's Overlooked Paper (unlocks with VII.2)

Hadley explained the trade winds in 1735, but his paper was largely overlooked for decades.

- **Art:** `assets/art/ch7/a1.jpg` · alt: An old manuscript on a desk beside a candle and an antique globe
  - **n:** In 1735 George Hadley explained the trade winds using rising equatorial air and the spin of the Earth.
  - **n:** His explanation was largely overlooked for decades before it became the basis of the Hadley cell.
- **Art:** `assets/art/ch7/p18.jpg` · alt: An eighteenth-century scholar beside a desk globe and a model sailing ship
  - **a:** A good idea can wait a long time to be noticed.
  - **n:** STATUS: FILED.

### CS7-2 · Why London Is Milder Than Labrador (unlocks with VII.3)

Ocean currents carry heat north-east across the Atlantic, so London is milder than Labrador at a similar latitude.

- **Art:** `assets/art/ch7/a2.jpg` · alt: Split view: a mild green riverside in London and an icy coast in Labrador
  - **n:** London and Labrador sit at similar latitudes, yet London winters are far milder.
  - **n:** Warm ocean water carried north-east across the Atlantic releases heat into the air over north-west Europe.
- **Art:** `assets/art/ch7/a4.jpg` · alt: The crew watch a glowing warm current flowing north-east across the Atlantic on the window globe
  - **v:** The ocean moves heat, not just water.
  - **n:** STATUS: FILED.

### CS7-3 · The Sudden Chill (unlocks with VII.3)

Opened in VII.3: about 12,900 years ago the North Atlantic region suddenly cooled. The case closes in Chapter VIII.

- **Art:** `assets/art/ch7/p12.jpg` · alt: A snowy northern landscape under a cold blue sky
  - **n:** CASE: about 12,900 years ago, as the world warmed out of the last ice age, the North Atlantic region suddenly turned cold again.
  - **a:** Suspect: a flood of fresh meltwater that made the surface water less dense and slowed the sinking.
- **Art:** `assets/art/ch7/a3.jpg` · alt: The crew examine a long ice core on a lab bench
  - **v:** Ice cores keep a record of the chill. The answer waits for Chapter VIII.
  - **n:** STATUS: OPEN.

## 8. PLANET MANUAL and FIELD NOTES

- PLANET MANUAL: 20 Chapter VII cards (`assets/js/deck-data-ch7.js`), zero VECTOR badges.
- FIELD NOTES: 6 Chapter VII entries (`assets/js/ch7-extras.js`).
