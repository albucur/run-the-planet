# Run the Planet · Chapter III Script: "Moving Plates"

**Owner:** Alex Bucur · **Learner:** the learner-name parameter (default "Avi") · **Status:** AS-BUILT record of the Chapter III `v1.4` build on the box (uncommitted, unpublished), written for Alex's morning review. Same format as `ch1-script.md` and `ch2-script.md`.
**Date:** Wednesday, Dec 23, 2026 (ET) · **Source of truth:** the shipped Chapter III files (`chapters/ch3/ch3-data.js`, `chapters/ch3/platedriver.js`, `chapters/ch3/surveys.js`, `assets/js/deck-data-ch3.js`, `assets/js/ch3-extras.js`).

> **How to read this file.** Panel copy, toy and Field Survey specs, PLANET MANUAL cards, FIRMWARE NOTES, FIELD NOTES and CORE SAMPLES as shipped. Speaker codes: `n` console (CONTROL), `a` the learner, `v` Rox, `f` Dusty, `m` MARIE (Marie Tharp's hologram, new in Chapter III). `BONUS:` marks the optional fourth console mission. Internal file name `lesson.js` is code only; player-facing tabs read BRIEFING / CONSOLE / MANUAL / SURVEY / FIRMWARE.

## 0. Chapter-Wide Decisions

- System: **Plate tectonics** (Hub gauge 3). Four files III.1 to III.4; a file closes when the briefing is logged, console missions M1 to M3 are passed and the Field Survey earns at least one star (same rule as Chapters I and II).
- Signature console toy: **PLATE DRIVER**, one mode per file (Drift, Rift, Stripes, Subduction). Three plates A (west), B (east), C (south), each driven by a ridge push and a slab pull slider (0 to 10). RUN 100 MILLION YEARS; BREAK ONE RULE: LOCK THE PLATES; STORM MODE in III.3 M4.
- Model (`assets/js/ch3lib.js`): plate speed = ridge-push efficiency × push + slab-pull efficiency × pull (A: 0.5 / 1.0, B: 0.8 / 0.3, C: 0.4 / 0.9); 1 cm/yr = 10 km/Myr; continents cannot overlap. Needed speeds to rebuild Pangaea in 100 Myr: A 3.5, B 3.5, C 1.5 cm/yr. Target reached when the worst miss is ≤ 250 km (≤ 120 km for 3 stars); stars also depend on force changes (≤ 9 → 3 stars). Locked plates: volcano lines quiet, CO₂ reaches 1.9 × today after 100 Myr. STORM MODE: ocean width = line weakness × rift pull × 400 km; LINE 2 OLD SUTURE with pull 6.0 opens 2,400 km (target ≥ 1,500 km).
- Field Survey flagship: **Rebuild Pangaea** (III.1).
- Cold cases: Wegener's Missing Mechanism opens in III.1 and closes in III.3; Kelvin's Age Puzzle (from Chapter I) closes in III.4.
- Art: `assets/art/ch3/`. `p12.jpg` and `p26.jpg` are intentionally unused (art defects); `p24.jpg` is also unreferenced.
- Deep Time Control navy palette, 16 px minimum font, landscape-first with the portrait rotate prompt, audio skipped.

## 1. File Map

| File | Title | Question | Console mode | Field Survey |
|---|---|---|---|---|
| III.1 | The Puzzle That Fit Too Well | Coastlines, fossils and rocks match across oceans. What moved? | PLATE DRIVER · Drift | Rebuild Pangaea (flagship) |
| III.2 | Mapping the Dark Floor | Turn echo-sounding depths into a map of a floor no one has seen. | PLATE DRIVER · Rift | Read the Echo |
| III.3 | Stripes on the Seafloor | Why does the seafloor carry a magnetic barcode, mirrored on both sides of the ridge? | PLATE DRIVER · Stripes | Measure the Stripes |
| III.4 | Where Plates Go to Die | If new floor is made at ridges, where does old floor go? | PLATE DRIVER · Subduction | Trace the Slab |

## 2. File III.1 · The Puzzle That Fit Too Well

**Question:** Coastlines, fossils and rocks match across oceans. What moved?  
**Hook:** Wegener's continental drift (1912 to 1915) has the evidence and no engine; he dies on the Greenland ice in 1930. Cold Case opens.  
**Constraint:** the matching coastlines, fossils, rock belts and glacial scratches are real, but no known force in Wegener's time was strong enough to move continents.

### 2.1 BRIEFING panels (7)

#### III.1-P1 · LAB
**Art:** `assets/art/ch3/p1.jpg` · alt: Deep Time Control: the learner points at South America and Africa on the globe while Rox and Dusty look on
- **n:** CORE & DYNAMO: STABLE. PLATE TECTONICS: OFFLINE. THE CONTINENTS: SUSPICIOUSLY PUZZLE-SHAPED.
- **a:** Look at South America and Africa. The bulge of one fits the dent of the other. That is not a coincidence, that is a jigsaw.
- **f:** I love jigsaws. I once finished one with three pieces left over. They were from a different jigsaw.

#### III.1-P2 · LAB
**Art:** `assets/art/ch3/p2.jpg` · alt: Two glowing puzzle pieces shaped like South America and Africa drift together over a holographic table
- **v:** Good eye. Now ask the harder question: if they fit, what pulled them apart?
- **a:** Maybe they were joined and something moved them.
- **v:** Maybe. Hold that. A detective needs more than one clue.

#### III.1-P3 · HIST
**Art:** `assets/art/ch3/p17.jpg` · alt: Alfred Wegener in 1912 gestures at a wall map of the Atlantic
- **n:** MARBURG, GERMANY, 1912. ALFRED WEGENER, A METEOROLOGIST, NOTICES THE SAME FIT AND STARTS COLLECTING EVIDENCE.
- **n:** By 1915 he argues that the continents were once joined in one supercontinent and have since drifted apart. He calls it continental drift.

#### III.1-P4 · HIST
**Art:** `assets/art/ch3/p18.jpg` · alt: Museum cases with matching fossil skeletons and fern fossils
- **n:** THE CLUES: MESOSAURUS, A SMALL FRESHWATER REPTILE, TURNS UP IN BRAZIL AND IN SOUTH AFRICA. THE FERN GLOSSOPTERIS APPEARS ON FIVE SOUTHERN LANDS.
- **n:** Old mountain belts in Scotland and Norway line up with the Appalachians. Glacial scratches on now-tropical rocks point outward from one ancient ice sheet.

#### III.1-P5 · LAB
**Art:** `assets/art/ch3/p3.jpg` · alt: Rox and the learner study a paper map with matching rock bands, Dusty peers through a magnifying glass
- **f:** Okay, but could the fossils just have walked across?
- **v:** Across an ocean? Mesosaurus could not swim that far, and fern seeds do not float across oceans.
- **a:** And land bridges that sank without a trace are a lot of bridges.
- **v:** So the lands were joined. Now: what moved them?

#### III.1-P6 · HIST
**Art:** `assets/art/ch3/p20.jpg` · alt: Alfred Wegener in a fur parka on the Greenland ice beside a weather balloon and sled dogs
- **n:** WEGENER HAD THE EVIDENCE, BUT NOT THE ENGINE. HE SUGGESTED TIDES AND THE PLANET'S SPIN. PHYSICISTS SHOWED THOSE FORCES ARE FAR TOO WEAK.
- **n:** WITHOUT A MECHANISM, MOST GEOLOGISTS SET DRIFT ASIDE. IN 1930 WEGENER DIED ON A RESCUE CROSSING OF THE GREENLAND ICE. THE CASE GOES COLD.

#### III.1-P7 · LAB
**Art:** `assets/art/ch3/p4.jpg` · alt: A holographic globe of the joined supercontinent with white glacial scratches fanning over the southern lands
- **n:** COLD CASE OPENED: WEGENER'S MISSING MECHANISM.
- **a:** So the puzzle fits, the pieces match, and nobody knows what pushed them.
- **v:** Right. To find the engine, we have to look where nobody could look in 1915. Under the ocean.

### 2.2 CONSOLE · PLATE DRIVER · Drift Mode

| Mission | Target |
|---|---|
| M1 · Close the Atlantic | Drive plates A and B to meet within 100 Myr, ≤ 20 cm/yr. Par 3. |
| M2 · Rebuild Pangaea | Bring A, B and C to the ghost outlines within 100 Myr, ≤ 20 cm/yr. Par 3. |
| M3 · Budget Rebuild | Same Pangaea with few force changes. Par 3. |
| M4 · Break One Rule (`BONUS:`) | LOCK THE PLATES, run 100 Myr, commit CO₂ reached (× today): 1.9. |

Demo / Professor solver: A push 0.0 / pull 3.5, B push 0.63 / pull 10.0, C push 0.0 / pull 1.67 (speeds 3.5, 3.5, 1.5 cm/yr). Test hook: `window.RTP_TOY_PLATEDRIVER = { mission(id), state(), answers(), solve() }`. Map animates only during a run.

### 2.3 FIELD SURVEY III.1 · Rebuild Pangaea

Five continents (South America, Africa, India, Antarctica, Australia) start scattered and rotated. Drag each continent and rotate it (↺/↻ 5° and 15° buttons) until it sits on its dashed gold outline. Four clue types are checked live (fossils, rock belts, glacial scratches, magnetic latitude); a clue that disagrees shows ✘. 3 stars: worst position miss ≤ 26 and rotation miss ≤ 10°; 2 stars ≤ 39 and ≤ 16°; 1 star ≤ 57 and ≤ 25°.

### 2.4 PLANET MANUAL cards (III.1)

| Card | Kind | Title | Plain | Equation | LITE | DEEP |
|---|---|---|---|---|---|---|
| c3.fit | record | The puzzle fit | South America's bulge fits Africa's coast. The fit of continental edges, not just shorelines, hinted they were once joined. |  | yes | yes |
| c3.fossils | record | Fossils across oceans | Mesosaurus fossils occur in Brazil and South Africa; Glossopteris fern fossils occur on all southern continents. |  | yes | yes |
| c3.belts | record | Rock belts and glacial scratches | Old mountain belts and glacial scratches line up when the continents are joined. |  | yes | yes |
| c3.wegener | record | Wegener's continental drift | Wegener (1912 to 1915) proposed that the continents were once joined and drifted apart, but had no convincing mechanism. |  | yes | yes |

### 2.5 FIRMWARE NOTES v3.1

- **NEW:** Matching coastlines, fossils (Mesosaurus, Glossopteris), rock belts and glacial scratches show the continents were once joined.
- **NEW:** Wegener's continental drift (1912 to 1915) had the evidence but no mechanism. Cold Case opened: Wegener's Missing Mechanism.
- **KEPT:** Chapter II: lava locks in the magnetic field direction.

## 3. File III.2 · Mapping the Dark Floor

**Question:** Turn echo-sounding depths into a map of a floor no one has seen.  
**Hook:** Marie Tharp finds the rift valley down the Mid-Atlantic Ridge (early 1950s) and is first dismissed. Marie enters as guide.  
**Constraint:** nobody can see the ocean floor. The only data are echo-sounding depths: depth = sound speed × echo time ÷ 2.

### 3.1 BRIEFING panels (7)

#### III.2-P1 · LAB
**Art:** `assets/art/ch3/p5.jpg` · alt: A cyan hologram of Marie Tharp appears in Deep Time Control and unrolls a glowing ocean-floor map
- **n:** OCEAN FLOOR: UNMAPPED. A NEW SIGNAL: INCOMING.
- **m:** Let's look at the floor.
- **f:** Who is the glowing lady?
- **m:** Marie. I spent years drawing a place nobody had ever seen.

#### III.2-P2 · HIST
**Art:** `assets/art/ch3/p21.jpg` · alt: A 1950s research ship on the Atlantic with an echo sounder unrolling a paper strip
- **n:** AFTER WORLD WAR II, RESEARCH SHIPS CROSS THE OCEANS SENDING SOUND PULSES DOWN AND TIMING THE ECHO. SOUND TRAVELS ABOUT 1,500 METRES PER SECOND IN SEAWATER.
- **n:** DEPTH = SOUND SPEED × ECHO TIME ÷ 2. MILLIONS OF DEPTHS, ONE LONG WIGGLY LINE AT A TIME.

#### III.2-P3 · HIST
**Art:** `assets/art/ch3/p22.jpg` · alt: Marie Tharp in the early 1950s plots depth profiles onto a large map of the Atlantic
- **n:** LAMONT, EARLY 1950s. WOMEN WERE NOT ALLOWED ON THE SHIPS, SO MARIE THARP WORKED ASHORE, TURNING THOSE PROFILES INTO MAPS BY HAND.
- **n:** She lines up profile after profile, west to east, and draws the shape of the floor between them.

#### III.2-P4 · HIST
**Art:** `assets/art/ch3/p23.jpg` · alt: Close view of Marie Tharp tracing a deep valley down the middle of an underwater ridge
- **n:** AGAIN AND AGAIN, THE PROFILES SHOW A DEEP NOTCH RIGHT ON THE CREST OF THE MID-ATLANTIC RIDGE.
- **n:** THARP SEES A RIFT VALLEY: THE RIDGE IS BEING PULLED APART. HER COLLEAGUE BRUCE HEEZEN FIRST CALLS IT GIRL TALK.

#### III.2-P5 · LAB
**Art:** `assets/art/ch3/p6.jpg` · alt: Rox traces the central valley of a holographic Atlantic ridge while the learner watches from the right
- **a:** Why would a valley sit on top of a mountain range?
- **m:** Because the top is splitting. Pull a chocolate bar apart and the break opens along the middle.
- **v:** And later earthquake maps showed quakes lining up exactly along that valley. The rift was real.

#### III.2-P6 · LAB
**Art:** `assets/art/ch3/p7.jpg` · alt: The learner and Dusty hold echo-sounding strips above a 3D relief model of the ocean floor
- **f:** So a line of depths becomes a landscape.
- **m:** Every landscape needs a mapmaker who believes the data over the fashion.
- **a:** Wegener had clues on land. You found a clue on the floor.

#### III.2-P7 · LAB
**Art:** `assets/art/ch3/p8.jpg` · alt: Marie's hologram smiles wryly as Rox gestures toward her and the learner looks on
- **m:** By 1977 our panorama showed the whole ocean floor, ridges running around the planet like the seam on a baseball.
- **v:** A seam means the cover is made of pieces. Next: how do you prove the pieces are moving?

### 3.2 CONSOLE · PLATE DRIVER · Rift Mode

| Mission | Target |
|---|---|
| M1 · Pull Toward the Middle | Drive A and B toward Pangaea using slab pull as the main driver. |
| M2 · Map and Move | Rebuild Pangaea with slab pull and ridge push, ≤ 20 cm/yr. |
| M3 · Slow and Steady | Rebuild Pangaea with no plate faster than 5 cm/yr. |
| M4 · Break One Rule (`BONUS:`) | LOCK THE PLATES, run 100 Myr, commit CO₂ (× today): 1.9. |

Demo / Professor solver: A push 0.0 / pull 3.5, B push 0.63 / pull 10.0, C push 0.0 / pull 1.67 (speeds 3.5, 3.5, 1.5 cm/yr). Test hook: `window.RTP_TOY_PLATEDRIVER = { mission(id), state(), answers(), solve() }`. Map animates only during a run.

### 3.3 FIELD SURVEY III.2 · Read the Echo

An echo-sounding profile of 41 samples across the Mid-Atlantic Ridge. Commit the depth of the marked ping (depth = 1,500 m/s × echo time ÷ 2) and tap the rift valley, the deep notch on the ridge crest. 3 stars: depth within 2% and rift within 1 sample.

### 3.4 PLANET MANUAL cards (III.2)

| Card | Kind | Title | Plain | Equation | LITE | DEEP |
|---|---|---|---|---|---|---|
| c3.echo | law | Echo sounding | A sound pulse travels to the seafloor and back. Depth = sound speed × echo time ÷ 2; sound travels about 1,500 m/s in seawater. | `d = \dfrac{v t}{2}` | yes | yes |
| c3.ridge | record | The Mid-Atlantic Ridge | A vast underwater mountain chain runs down the Atlantic. Tharp found a rift valley along its crest, a sign it is pulled apart. |  | yes | yes |
| c3.tharp | record | Marie Tharp's maps | Tharp plotted echo-sounding profiles into maps of the unseen Atlantic floor (early 1950s) and was first dismissed. |  | yes | yes |

### 3.5 FIRMWARE NOTES v3.2

- **NEW:** Echo sounding: depth = v t / 2, with v about 1,500 m/s in seawater.
- **NEW:** Marie Tharp mapped the Mid-Atlantic Ridge and its central rift valley (early 1950s), a sign the ridge is pulled apart.

## 4. File III.3 · Stripes on the Seafloor

**Question:** Why does the seafloor carry a magnetic barcode, mirrored on both sides of the ridge?  
**Hook:** Hess proposes seafloor spreading (1962); Vine and Matthews read the stripes (1963). Wegener's Cold Case closes.  
**Constraint:** the stripes are symmetric about the ridge and record magnetic reversals whose ages are known from lava on land.

### 4.1 BRIEFING panels (7)

#### III.3-P1 · LAB
**Art:** `assets/art/ch3/p9.jpg` · alt: A holographic seafloor with mirrored magnetic stripes on both sides of a glowing central ridge
- **n:** SEAFLOOR: MAPPED. NEW PATTERN: STRIPES.
- **a:** The floor looks like a barcode. And the left side is a mirror of the right.
- **m:** Magnetic surveys found exactly that: bands where the rock's magnetism is normal, then reversed, then normal again.

#### III.3-P2 · HIST
**Art:** `assets/art/ch3/p25.jpg` · alt: Harry Hess at Princeton sketches an ocean-floor cross-section on a chalkboard
- **n:** PRINCETON, 1960 TO 1962. HARRY HESS, A NAVY RESERVE OFFICER WHO HAD ECHO-SOUNDED THE PACIFIC, PROPOSES SEAFLOOR SPREADING.
- **n:** New floor forms at the ridge, moves away on both sides, and sinks back down at the trenches. He calls his essay geopoetry.

#### III.3-P3 · LAB
**Art:** `assets/art/ch3/p10.jpg` · alt: Rox points into a glowing rift while Dusty holds up a lava lamp
- **f:** Geopoetry? Is that allowed?
- **v:** Hess knew it was a big idea with no proof yet. Poetry is allowed when the evidence is still on its way.
- **a:** So where is the proof?

#### III.3-P4 · HIST
**Art:** `assets/art/ch3/p27.jpg` · alt: Fred Vine and Drummond Matthews examine strips of magnetic survey records in Cambridge, 1963
- **n:** CAMBRIDGE, 1963. FRED VINE AND DRUMMOND MATTHEWS PUT TWO IDEAS TOGETHER: SPREADING, AND THE MAGNETIC FIELD FLIPPING FROM CHAPTER II.
- **n:** Lava rising at the ridge cools and locks in the field direction. As the floor moves away, it carries a tape recording of every flip, mirrored on both sides.

#### III.3-P5 · HIST
**Art:** `assets/art/ch3/p28.jpg` · alt: The ocean floor beside a ridge with alternating magnetic stripes mirrored on both sides
- **n:** THE STRIPES ARE A TAPE RECORDER AND A SPEEDOMETER. STRIPE WIDTH DIVIDED BY THE TIME IT RECORDS GIVES THE SPREADING RATE.
- **n:** THE ATLANTIC SPREADS AT ABOUT 2.5 CENTIMETRES A YEAR IN TOTAL, ABOUT AS FAST AS YOUR FINGERNAILS GROW.

#### III.3-P6 · LAB
**Art:** `assets/art/ch3/p11.jpg` · alt: The learner reaches toward glowing lava rising in a ridge crest that feeds new seafloor to both sides
- **a:** So the continents did not plough through the ocean floor. The floor carried them, like a moving walkway at the airport.
- **m:** Or like the ice resurfacer: new ice laid down, old ice scraped away.
- **n:** COLD CASE CLOSED: WEGENER'S MISSING MECHANISM. SEAFLOOR SPREADING, READ FROM THE MAGNETIC STRIPES.

#### III.3-P7 · LAB
**Art:** `assets/art/ch3/p19.jpg` · alt: A small expedition camp on the vast Greenland ice sheet under a pale Arctic sky
- **v:** Wegener was right about the motion and wrong only about the engine. The engine was under the sea all along.
- **a:** Okay, but if new floor is made at ridges, where does the old floor go? Earth is not getting bigger.

### 4.2 CONSOLE · PLATE DRIVER · Stripes Mode

| Mission | Target |
|---|---|
| M1 · Stripe Speedometer | Drive the plates and watch the mirrored stripes; rebuild Pangaea. |
| M2 · Mirror Image | Rebuild Pangaea while the stripes stay mirrored about the ridge. |
| M3 · Budget Rebuild | Rebuild Pangaea with few force changes. |
| M4 · STORM MODE · Rift the Supercontinent (`BONUS:`) | Pick the weak line (LINE 2 OLD SUTURE) and open a new ocean ≥ 1,500 km wide. |

Demo / Professor solver: A push 0.0 / pull 3.5, B push 0.63 / pull 10.0, C push 0.0 / pull 1.67 (speeds 3.5, 3.5, 1.5 cm/yr). Test hook: `window.RTP_TOY_PLATEDRIVER = { mission(id), state(), answers(), solve() }`. Map animates only during a run.

### 4.3 FIELD SURVEY III.3 · Measure the Stripes

Read the width of a normal-polarity stripe on one side of the ridge and the duration it records; commit the half-spreading rate = width ÷ duration (cm/yr). 3 stars within 3%, 2 within 8%, 1 within 20%.

### 4.4 PLANET MANUAL cards (III.3)

| Card | Kind | Title | Plain | Equation | LITE | DEEP |
|---|---|---|---|---|---|---|
| c3.stripes | record | Magnetic stripes | The seafloor carries bands of normal and reversed magnetism, mirrored on both sides of the ridge. |  | yes | yes |
| c3.hess | record | Seafloor spreading | Hess (1962): new seafloor forms at ridges, moves away and sinks at trenches. |  | yes | yes |
| c3.vine | record | Vine and Matthews | Vine and Matthews (1963) explained the stripes: spreading floor records magnetic reversals. |  | yes | yes |
| c3.halfrate | law | Half-spreading rate | Distance from the ridge divided by the age of the floor gives the half-spreading rate. | `v_{1/2} = \dfrac{d}{t}` | yes | yes |
| c3.fullrate | law | Full spreading rate | Both sides together: twice the half-rate. The Atlantic spreads about 2.5 cm/yr in total. | `v = \dfrac{2d}{t}` | yes | yes |
| c3.paleomag | law | Magnetic inclination and latitude | The dip of the locked-in field gives the latitude where a rock formed. STACK LINK: paleomagnetism. | `\tan I = 2\tan\lambda` | yes | yes |

### 4.5 FIRMWARE NOTES v3.3

- **NEW:** Hess (1962): seafloor spreading. Vine and Matthews (1963): magnetic stripes mirrored across the ridge.
- **NEW:** Half-spreading rate = distance from the ridge / age of the floor.
- **FIX:** Cold Case closed: Wegener's Missing Mechanism. Continents ride on moving plates.

## 5. File III.4 · Where Plates Go to Die

**Question:** If new floor is made at ridges, where does old floor go?  
**Hook:** Trenches, deep earthquakes and volcano arcs. Mantle convection plus radioactive heat closes Kelvin's Age Puzzle.  
**Constraint:** Earth is not growing, so new floor made at ridges must be balanced by old floor returned to the mantle.

### 5.1 BRIEFING panels (6)

#### III.4-P1 · LAB
**Art:** `assets/art/ch3/p13.jpg` · alt: A holographic cross-section of an ocean trench with a dipping line of earthquake dots and volcanoes above
- **n:** SEAFLOOR SPREADING: CONFIRMED. QUESTION: WHERE DOES OLD FLOOR GO?
- **m:** Follow the earthquakes. Near trenches they start shallow and get deeper the farther inland you go.
- **a:** Like a ramp going down. Something is sliding under something.

#### III.4-P2 · LAB
**Art:** `assets/art/ch3/p14.jpg` · alt: A holographic globe shows a volcanic arc beside a trench; Rox points and Dusty wears a toy volcano hat
- **v:** That something is the old ocean plate. It bends down into the mantle. We call that subduction.
- **f:** Sub-duct. Like a duck going under?
- **v:** Close enough, Dusty. Water carried down with the slab helps melt the mantle above it, and volcanoes rise in an arc beside the trench.

#### III.4-P3 · LAB
**Art:** `assets/art/ch3/a2.jpg` · alt: A cutaway of Earth with mantle convection rising under a ridge and sinking at a trench
- **a:** Rising at ridges, sinking at trenches. That is convection, like the lava lamp.
- **m:** With a twist: the sinking slab is heavy and cold, so slab pull is the strongest driver. Ridge push helps.
- **v:** And the heat that keeps the mantle churning comes largely from radioactivity, the furnace from Chapter I.

#### III.4-P4 · LAB
**Art:** `assets/art/ch3/p15.jpg` · alt: The Bolide streaks past the window of Deep Time Control while the crew reacts
- **n:** CAMEO: THE BOLIDE PASSES THE WINDOW.
- **f:** Incoming!
- **a:** Not today. You are about 66 million years early.
- **v:** Focus. Kelvin's old puzzle is still open in the drawer.

#### III.4-P5 · HIST
**Art:** `assets/art/ch3/a1.jpg` · alt: Alfred Wegener presents continental drift to sceptical older geologists
- **n:** KELVIN ASSUMED EARTH COOLS LIKE A SOLID BALL LOSING HEAT ONLY BY CONDUCTION.
- **a:** But a convecting mantle stirs heat upward, and radioactivity keeps adding more. So Earth cools much more slowly than Kelvin thought.
- **n:** COLD CASE CLOSED: KELVIN'S AGE PUZZLE. RADIOACTIVE HEAT PLUS MANTLE CONVECTION.

#### III.4-P6 · LAB
**Art:** `assets/art/ch3/p16.jpg` · alt: The crew celebrates as the plate tectonics gauge lights up and Marie rolls up her glowing map
- **n:** PLATE TECTONICS: STABLE. GAUGE 3 ONLINE.
- **m:** Continents ride on plates. Plates are born at ridges and recycled at trenches.
- **a:** And the whole thing is a slow conveyor powered from below. Best engine in the solar system.

### 5.2 CONSOLE · PLATE DRIVER · Subduction Mode

| Mission | Target |
|---|---|
| M1 · Slab Pull | Slab pull is the strongest driver; rebuild Pangaea. |
| M2 · Trench Lines | Rebuild Pangaea and keep every subduction zone active (each plate gets some slab pull). |
| M3 · Balance the Budget | Rebuild Pangaea with few force changes and no collisions. |
| M4 · Break One Rule (`BONUS:`) | LOCK THE PLATES: volcano lines quiet, carbon stops recycling, thermostat drifts (preview of Chapter V). Commit CO₂ (× today): 1.9. |

Demo / Professor solver: A push 0.0 / pull 3.5, B push 0.63 / pull 10.0, C push 0.0 / pull 1.67 (speeds 3.5, 3.5, 1.5 cm/yr). Test hook: `window.RTP_TOY_PLATEDRIVER = { mission(id), state(), answers(), solve() }`. Map animates only during a run.

### 5.3 FIELD SURVEY III.4 · Trace the Slab

Deep earthquakes plotted by depth and distance inland from the trench. Set the gold dip line onto the quakes and commit the slab dip (tan dip = depth ÷ distance). 3 stars: dip within 2° and line within 3°.

### 5.4 PLANET MANUAL cards (III.4)

| Card | Kind | Title | Plain | Equation | LITE | DEEP |
|---|---|---|---|---|---|---|
| c3.trench | record | Trenches | Deep, narrow ocean trenches mark where old ocean floor bends down into the mantle. The deepest is about 10.9 km. |  | yes | yes |
| c3.subduction | record | Subduction | Old ocean plate sinks at a trench. Earthquakes deepen along the sinking slab. |  | yes | yes |
| c3.dip | law | Slab dip | Tangent of the dip = depth ÷ horizontal distance from the trench. | `\tan\theta = \dfrac{\text{depth}}{\text{distance}}` | yes | yes |
| c3.arcs | record | Volcano arcs | Water carried down by the slab helps melt the mantle above, building volcano arcs beside trenches. |  | yes | yes |
| c3.iso | law | Isostasy | Crust floats on the mantle. A higher block has a deeper root: b = h ρ_c / (ρ_m − ρ_c). | `b = \dfrac{h\rho_c}{\rho_m - \rho_c}` | yes | yes |
| c3.conv | record | Mantle convection | Hot mantle rises under ridges and cold slabs sink at trenches. STACK LINK: convection. |  | yes | yes |
| c3.heat | record | Radioactive heat | Radioactive decay supplies much of Earth's internal heat and helps keep the mantle churning. STACK LINK: heat flow. |  | yes | yes |
| c3.kelvin | record | Kelvin's Age Puzzle closed | Radioactive heat plus mantle convection shows Kelvin's conduction-only cooling age was far too short. |  | yes | yes |
| c3.forces | record | Slab pull and ridge push | Slab pull from the cold sinking plate is the strongest driver; ridge push adds to it. |  | yes | yes |
| c3.plates | record | Plate tectonics | Earth's outer shell is broken into plates that move a few centimetres a year, carrying the continents. |  | yes | yes |

### 5.5 FIRMWARE NOTES v3.4

- **NEW:** Subduction: old ocean floor sinks at trenches; deep earthquakes trace the slab and volcano arcs form above it.
- **NEW:** Mantle convection, heated largely by radioactivity, drives plate motion together with slab pull and ridge push.
- **FIX:** Cold Case closed: Kelvin's Age Puzzle. Next: Chapter IV, The Blanket.

## 6. SYSTEM STABLE (after III.4)

- Plates: rigid slabs of lithosphere that move a few centimetres a year. New ocean floor forms at mid-ocean ridges and is recorded by mirrored magnetic stripes; old floor sinks at trenches, where deep earthquakes and volcano arcs mark subduction.
- Engine: mantle convection, heated largely by radioactive decay, plus slab pull and ridge push. This closes Wegener's Missing Mechanism and Kelvin's Age Puzzle.
- Offline: all Chapter III files, consoles and Field Surveys are saved on this device.
- NEXT: Chapter IV · The Blanket. ROX ASKS for Chapter III is open.

## 7. AVI'S FIELD NOTES · Chapter III entries (6)

- **III.1 · DOESN'T ADD UP · A puzzle with no one pushing:** Coastlines, fossils, rock belts and glacial scratches all say the continents were once joined. But Wegener had no force strong enough to move them.
- **III.1 · VERIFIED · Many clues, one picture:** Mesosaurus, Glossopteris, matching mountain belts and glacial scratches agree: the southern lands were joined in one supercontinent.
- **III.2 · VERIFIED · Sound measures the unseen floor:** Echo sounding: depth = v t / 2, with sound at about 1,500 m/s in seawater. Marie Tharp turned millions of depths into a map and found the rift valley on the Mid-Atlantic Ridge.
- **III.3 · DOESN'T ADD UP · A barcode on the seabed:** Magnetic stripes run parallel to the ridge and mirror each other on both sides. They record reversals of the field as new lava cooled.
- **III.3 · VERIFIED · Spreading closes the case:** Hess proposed seafloor spreading (1962); Vine and Matthews read the stripes (1963). Half-spreading rate = distance from the ridge / age. Wegener’s missing mechanism is found.
- **III.4 · VERIFIED · Old floor goes down:** Old ocean floor sinks at trenches. Deep earthquakes trace the slab, and volcano arcs rise above it. Mantle convection, fed largely by radioactive heat, closes Kelvin’s Age Puzzle.

## 8. CORE SAMPLES · Chapter III records (3)

#### CS3-1 · COLD CASE · Wegener's Missing Mechanism (opens when III.1 closes)
- Art `assets/art/ch3/a1.jpg`: Alfred Wegener presenting continental drift to rows of sceptical older geologists
  - **n:** CASE: the continents fit and share fossils, rocks and glacial scars, yet nobody could say what moved them.
  - **n:** WEGENER (1912 to 1915): continental drift. His proposed forces, tides and spin, were far too weak.
- Art `assets/art/ch3/p28.jpg`: magnetic stripes mirrored on both sides of a mid-ocean ridge
  - **m:** Lead: the ocean floor is made at ridges and carries the continents. The magnetic stripes record the motion.
  - **n:** STATUS: CLOSED IN III.3.
- Cross-link: Opens in III.1. Closes in III.3 with seafloor spreading and magnetic stripes.

#### CS3-2 · COLD CASE · Kelvin's Age Puzzle (opens when III.4 closes)
- Art `assets/art/ch3/a2.jpg`: a cutaway of Earth with mantle convection rising under a ridge and sinking at a trench
  - **n:** CASE: Kelvin’s cooling ball gave tens of millions of years. Geology needed far more.
  - **v:** Kelvin assumed cooling by conduction only, with no new heat.
- Art `assets/art/ch3/p13.jpg`: a subduction zone cross-section with deep earthquakes and volcanoes
  - **a:** Radioactivity adds heat, and a convecting mantle moves heat differently from a solid ball. Both of Kelvin’s assumptions fail.
  - **n:** STATUS: CLOSED.
- Cross-link: Opened in Chapter I. Closes in III.4: radioactive heat plus mantle convection.

#### CS3-3 · FIELD NOTE · The Map That Was Painted (opens when III.2 closes)
- Art `assets/art/ch3/a3.jpg`: Marie Tharp and colleagues in a studio with a large painted panorama of the world ocean floor
  - **n:** In 1977 Marie Tharp and Bruce Heezen published a painted panorama of the whole ocean floor, with artist Heinrich Berann.
  - **n:** Ridges, rift valleys and trenches appeared as one connected planet-wide system. The floor could finally be seen.
- Art `assets/art/ch3/a4.jpg`: close view of the painted Mid-Atlantic Ridge with its central rift valley
  - **m:** A map is an argument. Ours said: the floor is young at the ridges and old at the edges.
  - **n:** STATUS: FILED.
- Cross-link: Tharp and Heezen’s 1977 world ocean floor panorama.

## 9. Badge Audit (Chapter III)

| Card | Kind | VECTOR badge? |
|---|---|---|
| c3.fit | record | No |
| c3.fossils | record | No |
| c3.belts | record | No |
| c3.wegener | record | No |
| c3.echo | law | No |
| c3.ridge | record | No |
| c3.tharp | record | No |
| c3.stripes | record | No |
| c3.hess | record | No |
| c3.vine | record | No |
| c3.halfrate | law | No |
| c3.fullrate | law | No |
| c3.paleomag | law | No |
| c3.trench | record | No |
| c3.subduction | record | No |
| c3.dip | law | No |
| c3.arcs | record | No |
| c3.iso | law | No |
| c3.conv | record | No |
| c3.heat | record | No |
| c3.kelvin | record | No |
| c3.forces | record | No |
| c3.plates | record | No |

**Result: 0 VECTOR badges in Chapter III** (23 cards audited).

## 10. Items for Alex's review

- `assets/art/ch3/p12.jpg` and `p26.jpg` unused (art defects, as instructed); `p24.jpg` is also unreferenced.
- MARIE (Marie Tharp's hologram) joins the cast from III.2.
- Story tone, toy feel and survey clarity: see STATUS.md v1.4 section.
