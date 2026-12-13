**MILESTONE 0 · CONCEPT PROPOSAL**

**Run the Planet**

Earth, Climate & Deep Time

An interactive deep-time and Earth-science adventure for Avram (14). One rocky world, 4.5 billion years, nine planetary systems to keep stable.


| **Prepared for** | Alex Bucur (GitHub: albucur) |
|---|---|
| **Player** | Avram, 14 |
| **Date** | Sunday, Dec 13, 2026 (ET) |
| **Status** | Draft for approval. Proposal only: no scripts, code or art yet. |
| **Stack position** | Third floor of the science stack, after Build the Suit (physics), Matter Kitchen (chemistry) and Keep It Alive (biology). |


| **M0 APPROVAL GATE** This document asks Alex to approve the concept and answer the numbered open questions in Section 7 (reply by number; any item left unanswered takes the recommended default). Nothing else is produced in M0. Chapter scripts, app code and art begin only after Alex approves. The next milestone, M1, is limited to one Style Swatch and the character model sheets. |
|---|

**Contents**

1. Executive Summary & Concept Note

2. Cast Architecture & Model-Sheet Prompts

3. Chapter Map, Lessons, Toys & Field Surveys (I to IX + Finale)

4. ROX ASKS Checkrides, Tier Ladder & Animated Splash

5. Anchor-Text Recommendation

6. Engineering, Offline Typesetting, QA & Publishing

7. Open Questions for Alex (reply by number)


## 1. Executive Summary & Concept Note

**Run the Planet** (Earth, Climate & Deep Time) is an interactive deep-time and Earth-science adventure for Avram (14). He takes the night shift at **Deep Time Control** , a mission-control room with a huge window onto a living globe, and his job sounds simple: keep one rocky world habitable for 4.5 billion years. Every chapter is a planetary crisis he has to understand from first principles before he is allowed to fix it.

It is the third floor of one continuous science stack. Build the Suit gave him the physics, Matter Kitchen the chemistry, Keep It Alive the biology. Run the Planet is where all three run at once, on a whole planet, across deep time. Every place where an earlier app's idea does the heavy lifting gets an explicit **STACK LINK** bridge.

This document is Milestone 0: concept, cast, chapter map, checkride system, anchor-text choice and engineering commitments, for Alex's approval. No scripts, code or art are produced until Alex approves M0 and answers the open questions in Section 7.


### 1.1 The unifying artifact: CONTROL

**Planetary Control & Deep-Time Dashboard (“CONTROL”).** The hub of the app is a single dashboard for a single planet. Avram keeps one rocky world habitable across 4.5 billion years.

- **The globe.** A rotating painted Earth at the centre of the dashboard, always showing the planet at the moment the deep-time dial points to.
- **The deep-time dial.** A logarithmic dial from about 10 days (weather) out to 4.5 billion years (the age of the Earth). Each tick is a factor of ten, so a thunderstorm and a supercontinent fit on one control.
- **One gauge per planetary system.** Nine gauges, one per chapter: (1) Clock & interior heat, (2) Core & dynamo, (3) Plate tectonics, (4) Atmosphere & radiation balance, (5) Carbon-silicate thermostat, (6) Oxygen & ozone, (7) Ocean & air circulation, (8) Ice & orbital cycles, (9) Human-era feedbacks. Each starts flickering amber and turns to SYSTEM STABLE when its chapter is complete.
- **The stamp.** Passing a chapter's Tier 3 checkride stamps that gauge HABITABILITY CERTIFIED. Nine stamps and a clean ALL-UP TEST finish the game.

### 1.2 First principles, zero rote


| **Principle** | **What it means in every lesson** |
|---|---|
| **Derive, then name.** | Avram meets the constraint and works out the mechanism before he gets the official term. The word arrives as a label for something he already understands. |
| **Mechanisms, not metaphors.** | No "the Earth has a fever". Energy in, energy out, the reaction that consumes CO2, the iron that rusts. Analogies (drums, volleyball) are flagged as analogies, then dropped for the real thing. |
| **Constraints first.** | Every lesson opens with a hard number or a paradox: the Sun was about 30% dimmer, so why was there liquid water? A 20-million-year-old Earth cannot hold the fossil record, so what is wrong with the physics? |
| **History as debugging.** | Scientists are shown getting it wrong, being dismissed, arguing, measuring again. Kelvin's age of the Earth was a bug report; Wegener shipped a feature with no mechanism; Tharp found the rift and was told it was chatter. |
| **Never dumb down.** | Real logs, real exponentials, real fourth powers. Heavy math stays in, flagged in data only (heavy: 1 with a heavyNote) so Alex can see the load; it is never labelled "hard" on screen. |
| **Facts and agency, no doom.** | The planet has survived snowballs, hothouses, oxygen crashes and asteroid strikes, and the record shows how. Present-day climate is treated as measurement, physics and history, with no partisan policy positions. |


| **COPY GUARDRAILS (apply to every word, image and data file)** **Facts and agency, no doom.** No partisan policy positions anywhere. **Teen-safe always.** Rox is about 17, a peer examiner: never romantic, flirty or sexualised. **Original only.** No franchise names, product brands, logos or look-alikes. **BONUS: alone** is the internal cue for enrichment items. Copy is paraphrased; nothing is quoted at length. |
|---|


### 1.3 One continuous science stack: STACK LINK bridges

Every time an earlier app’s idea carries the load, a STACK LINK card names it and links back, so Avram sees one science, not three subjects.


| **From** | **Idea carried over** | **Where it powers Run the Planet** |
|---|---|---|
| Build the Suit (physics) | Radioactivity and half-life | I: radiometric clocks and internal heat; helps close Kelvin's age puzzle |
| Build the Suit (physics) | Faraday induction, the dynamo | II: the self-sustaining geodynamo and the magnetic shield |
| Build the Suit (physics) | Planck and Maxwell: thermal radiation | IV: energy balance, infrared escape, greenhouse effect |
| Build the Suit (physics) | Newton and the Coriolis effect | II and VII: organised core flow, trade winds, 30° deserts, storm spin |
| Build the Suit (physics) | Kepler orbits, Milanković cycles | VIII: orbital pacing of the ice ages |
| Matter Kitchen (chemistry) | Weathering reactions | V: rocks that pull CO2 out of the air |
| Matter Kitchen (chemistry) | Carbonate equilibria and pH | V and IX: ocean buffering; the ocean carbon sink today |
| Matter Kitchen (chemistry) | The carbon cycle | V, VIII, IX: slow thermostat, Snowball escape, measured carbon budget |
| Keep It Alive (biology) | Cyanobacteria, photosynthesis | VI: the first oxygen producers |
| Keep It Alive (biology) | The Great Oxidation | VI: oxygen, ozone and the first big freeze |
| Keep It Alive (biology) | Endosymbiosis (Lynn Margulis) | VI: cells that learned to breathe the new poison |


### 1.4 Proposed terminology mapping

*Patterns are reused from Build the Suit; its physics content and art are not.*


| **Build the Suit** | **Run the Planet (proposed)** |
|---|---|
| VERA (dry teen lab partner) | Rox (about 17, Examiner and Lab Partner) |
| Sidekick role (new) | Dusty Moraine (about 19, Intern) |
| Geo (ghost guide) | Marie (Marie Tharp's hologram), from Chapter III |
| Comic troublemakers | The Snowball, Hothouse, Big Burp, The Bolide |
| Inventor's lab and the suit | Deep Time Control and the CONTROL dashboard |
| Suit part per chapter | Planetary system gauge per chapter |
| Tabs: STORY / TOY / SOURCE CODE / FIELD TEST / PATCH NOTES | STORY / TOY / PLANET MANUAL / Field Survey / FIRMWARE NOTES |
| LITE / DEEP CODE | LITE / DEEP MANUAL |
| Lab Archive | CORE SAMPLES |
| VERA ASKS (checkride) | ROX ASKS |
| OVERDRIVE (expert missions) | STORM MODE (marked BONUS) |
| Suit part ONLINE | SYSTEM STABLE |
| Checkride certificate | HABITABILITY CERTIFIED |
| Tiers: Moon / Mars / Earth / Jupiter | Local Weather / Ice Age / Supercontinent / Snowball Earth |
| Suit Boosters (planned shelf) | DEEP CORE (proposed booster shelf) |
| Professor Mode | Professor / Demo Mode |
| pw-vNN / PW_BUILD / pw.v1 | rtp-vN / RTP_BUILD / rtp.v1 |


### 1.5 Visual direction: “Deep Time Control” (Style Swatch preview for M1)

- **Family.** Anime and game-cinematic painted style, the same family as Build the Suit, so the apps feel like one universe. Original designs only: no franchise look-alikes, no brands, no logos, no readable text in images.
- **Set.** Deep Time Control: a dim mission-control room, curved consoles, and one enormous window onto a living globe that fills half the frame. The night side glows with lava in early eras, auroras in Chapter II, white ice in Chapter VIII.
- **Palette.** Warm against cool: deep ocean blues and night-side indigo against terracotta, lava orange and sunrise gold. Ice is blue-white, never grey. Life is a restrained green that appears late and feels earned.
- **Cutaways.** Planetary cross-sections are luminous and readable: glowing core, banded mantle, thin bright crust, a halo of atmosphere. Clear enough to teach from with no labels in the painting (labels live in HTML on top).
- **M1 deliverable.** One Style Swatch (Deep Time Control interior with the globe) plus the model sheets in Section 2, for Alex's approval before any panel art.

## 2. Cast Architecture & Model-Sheet Prompts


### 2.1 Cast table


| **Character** | **Role and age** | **Silhouette** | **Catchphrase** | **Arc and rules** |
|---|---|---|---|---|
| **Rox** | About 17. Examiner and Lab Partner (peer, never romantic) | Headset, rolled-up field shirt, rock hammer on belt, globe tablet. Examiner look on ROX ASKS only: glasses low, hair pinned up, clipboard. | "Show me the energy budget." / "Units, Avram." | Gatekeeper who signs nothing off unearned; first personal line mid-game (Chapter V); a first honest "...Huh." when Avram out-reasons her. Rare half-smile once per chapter; exactly one full smile, at the Finale. Full expression range. |
| **Dusty Moraine** | About 19. Intern | Oversized lab coat, field boots, sticky notes all over a desk globe. | "It's only a little bit of a billion." | Mixes up weather and climate, or millions and billions, with visible in-world damage (a glacier in the break room). Lovable, occasionally right, and those moments land as real wins. |
| **Marie (Marie Tharp's hologram)** | Ghost / Guide, introduced in Chapter III | Calm, wry, pencil behind her ear, unrolls a glowing ocean-floor map. | "Let's look at the floor." | Arrives when the ocean floor matters. Glitches into contour lines for about 300 ms when she jokes (a single still frame under reduced motion). Alternative: Alfred Wegener as guide; either way Wegener is Chapter III's historical star. |
| **Avram** | 14. Player | Canonical face from the two refs in albucur/physics-workshop: refs/avram-arena-drums.png and refs/avram-bunk-stretch.png. | Drum and volleyball analogies, swagger, self-deprecation. | From button-masher to the one person who can run the whole planet with every system understood. |
| **The Snowball** | Troublemaker | Hulking, grinning ice-boulder brute who frosts everything he leans on. | "Chill." | Ice-albedo runaway in person. Stars in Chapter VIII (Wobbles and Ice); cameos in Ice Age and Snowball Earth checkrides. |
| **Hothouse** | Troublemaker | Steaming, swaggering showboat with a glass-dome head full of fog. | "Is it warm in here, or is it me? It's me." | Runaway greenhouse; stars in Chapters IV and V. |
| **Big Burp** | Troublemaker | Bloated, bubbling volcanic gas-bag with lava cracks. | "Excuse me. For a million years." | Volcanic CO2 pulses; stars in Chapter V (THERMOSTAT runs) and returns for the Snowball escape in Chapter VIII. |
| **The Bolide** | Troublemaker | Cocky flaming space rock trailing a streak of fire. | "Incoming!" | Impacts: Chapter I's Moon-forming hit; an encore as a BONUS CORE SAMPLE (the end-Cretaceous strike) in Chapter VIII. |
| **Running gag** | Hidden trilobite | One tiny trilobite hidden in each chapter's art or UI. | Rox, deadpan: "Found it. Moving on." | Tapping it logs it on CONTROL; finding all ten is a BONUS badge. |


| **ROX: STANDING RULES** Peer examiner and lab partner, about 17. Dry, sharp, fair; full expression range (eye-roll, stern, sceptical, facepalm, smug, tick-of-approval). One rare half-smile per chapter; exactly one full smile in the whole game, at the Finale. Never romantic, flirty or sexualised, in words or in art. Examiner look (glasses low, hair pinned up, clipboard) appears on ROX ASKS screens only. |
|---|


### 2.2 Draft model-sheet prompts (for M1 approval)

Each prompt asks for a four-view reference sheet with no text, labels or words, and warm/cool lighting. **Lab sheets** and **historical-only sheets** are kept strictly separate: lab art that shows Avram always passes both canonical Avram refs; historical-only sheets (including Marie’s hologram) never receive the Avram refs, so his face cannot leak onto historical figures.


#### Rox, default lab look

*Lab sheet*


| Character model sheet, four views (front, three-quarter, side, back) of the same original teenage girl, about 17, on a plain warm-grey background. Anime and game-cinematic painted style. Practical field-geologist look: wireless headset, rolled-up long-sleeve field shirt, sturdy trousers, field boots, rock hammer in a belt loop, a round globe tablet in one hand. Modest, practical, age-appropriate clothing and a non-sexualised pose. Neutral, confident expression, plus a small expression strip: eye-roll, stern, sceptical, facepalm, smug, tick-of-approval, rare half-smile. Warm key light from the left, cool rim light from the right. No text, no labels, no words, no letters, no numbers, no logos, no watermark. |
|---|


#### Rox, Examiner look (ROX ASKS only)

*Lab sheet*


| Same character as the default Rox sheet, same face and proportions, four views. Examiner look: glasses worn low on the nose, hair pinned up, clipboard held against her chest, headset around the neck. Composed, evaluating expression, never flirtatious. Plain warm-grey background, warm key light, cool rim light. No text, no labels, no words, no letters, no numbers, no logos, no watermark. |
|---|


#### Dusty Moraine

*Lab sheet*


| Character model sheet, four views of an original young man, about 19, lanky and cheerful. Oversized white lab coat with sleeves too long, field boots, messy hair, a small desk globe covered in blank coloured sticky notes under one arm. Expression strip: proud, confused, panicked, sheepish, triumphant. Anime and game-cinematic painted style, plain warm-grey background, warm key light, cool rim light. No text, no labels, no words, no letters, no numbers, no logos, no watermark. |
|---|


#### Marie, Marie Tharp's hologram

*Historical-only sheet (never pass Avram refs)*


| Character model sheet, four views of a translucent blue-gold hologram of a mid-century woman cartographer in her thirties, an original stylised portrait inspired by period photographs of Marie Tharp: short practical 1950s hairstyle, cardigan over a blouse, pencil behind her ear, unrolling a long glowing ocean-floor relief map. Calm, wry expression. One extra pose: her outline breaking into topographic contour lines. Anime and game-cinematic painted style, plain dark navy background, soft warm glow against cool blue. No text, no labels, no words, no letters, no numbers, no logos, no watermark. |
|---|


#### The Snowball

*Troublemaker sheet*


| Character model sheet, four views of an original comic-book troublemaker: a hulking, grinning brute made of packed snow and blue-white glacier ice, frost breath, icicle eyebrows, frost spreading from his feet. Playful menace, comic-book-city tone, never frightening. Anime and game-cinematic painted style, plain warm-grey background, warm key light, cool rim light. No text, no labels, no words, no letters, no numbers, no logos, no watermark. |
|---|


#### Hothouse

*Troublemaker sheet*


| Character model sheet, four views of an original comic-book troublemaker: a swaggering showboat with a clear glass-dome head full of swirling fog, a terracotta suit, heat shimmer around him, smug grin visible through the fog. Comic-book-city tone. Anime and game-cinematic painted style, plain warm-grey background, warm key light, cool rim light. No text, no labels, no words, no letters, no numbers, no logos, no watermark. |
|---|


#### Big Burp

*Troublemaker sheet*


| Character model sheet, four views of an original comic-book troublemaker: a bloated, bubbling volcanic gas-bag creature of dark basalt with glowing lava cracks, puffing clouds of grey gas, cheeks always about to burst. Gross-funny, never frightening. Anime and game-cinematic painted style, plain warm-grey background, warm key light, cool rim light. No text, no labels, no words, no letters, no numbers, no logos, no watermark. |
|---|


#### The Bolide

*Troublemaker sheet*


| Character model sheet, four views of an original comic-book troublemaker: a cocky, grinning space rock wreathed in flame with a long streak of fire behind him, cratered pitted surface, arms crossed. Comic-book-city tone. Anime and game-cinematic painted style, plain dark indigo background, warm fire light, cool rim light. No text, no labels, no words, no letters, no numbers, no logos, no watermark. |
|---|


## 3. Chapter Map, Lessons, Toys & Field Surveys

Nine chapters walk forward through deep time, each a planetary crisis that unlocks one system gauge on CONTROL, followed by the Chapter X Finale. Lessons (“files”) open in any order within an open chapter. Each file carries the tabs STORY · TOY · PLANET MANUAL · Field Survey · FIRMWARE NOTES. (Option to merge Chapter VI into Chapter V is raised in Open Question 4.)


### 3.1 Master table


| **Ch** | **Working title** | **Planetary crisis** | **Anchor people** | **System unlocked** | **Stack links** | **Lessons** |
|---|---|---|---|---|---|---|
| I | **How Old, How Hot?** | How do you date a planet, and why did the best physicist of his age get it wrong by a factor of 100? | Lord Kelvin, Clair Patterson, Arthur Holmes | Clock & interior heat | Radioactivity; gravitational energy | 4 |
| II | **The Engine Room** | Why does a planet have a magnetic field, and what happens when it dies? | William Gilbert, Bernard Brunhes, Motonori Matuyama, Inge Lehmann | Core & dynamo | Faraday dynamo; Coriolis; wave refraction | 4 |
| III | **Moving Plates** | Why do continents fit like a puzzle, and what moves them? | Alfred Wegener (star), Marie Tharp, Harry Hess, Fred Vine and Drummond Matthews | Plate tectonics | Convection; heat flow; paleomagnetism | 4 |
| IV | **The Blanket** | How can an invisible gas warm a planet? Why is Venus hell and Mars frozen? | Eunice Foote, John Tyndall, Svante Arrhenius | Atmosphere & radiation balance | Planck and Maxwell radiation; Stefan-Boltzmann law | 4 |
| V | **The Thermostat** | The faint young Sun should have frozen the oceans. What kept them liquid for billions of years? | Carl Sagan and George Mullen; BONUS: James Walker | Carbon-silicate thermostat | Weathering; carbonate equilibria; the carbon cycle | 4 |
| VI | **The Oxygen Revolution** | Life poisoned its own air. How did the planet survive the Great Oxidation? | Preston Cloud; Lynn Margulis (STACK LINK) | Oxygen & ozone | Cyanobacteria; photosynthesis; endosymbiosis | 4 |
| VII | **Spinning Fluids** | Why do winds bend, deserts sit at 30°, and the ocean run a conveyor belt? | George Hadley, Gaspard-Gustave de Coriolis, Henry Stommel, Wallace Broecker | Ocean & air circulation | Newton and Coriolis; heat transport; density | 4 |
| VIII | **Wobbles and Ice** | Why does Earth swing between ice ages every 100,000 years, and did it once freeze pole to pole? | Louis Agassiz, Milutin Milanković, Joseph Kirschvink, Paul Hoffman | Ice & orbital cycles | Kepler orbits; Milanković cycles; albedo | 4 |
| IX | **The Human Era** | How do you measure a planet's breath, and what happens when one species becomes a geological force? | Charles David Keeling, Clair Patterson (lead), Paul Crutzen | Human-era feedbacks | Carbon cycle; carbonate chemistry; isotopes | 4 |
| X | **Finale** | Run the whole planet at once | All of the above | All nine gauges | Everything | 3 events |


| **RECOMMENDATION: FIELD SURVEYS FROM CHAPTER I** Build the Suit added Field Tests only from Chapter II and paid for it in retrofit work. Run the Planet builds a Field Survey into every chapter from Chapter I: a 3 to 5 minute multi-variable synthesis challenge with no multiple choice (dials, drags, placements, plans), scored in stars, optional for completion but needed for three stars. |
|---|


### 3.2 Cold Cases across chapters

CORE SAMPLES records that open as unsolved puzzles in one chapter and close later, so Avram feels the history as a detective thread.


| **Cold Case** | **Opens** | **Closes** | **What closes it** |
|---|---|---|---|
| **Kelvin’s Age Puzzle** | I.1 | III.4 | Radioactive heat (I.2) plus mantle convection (III.4) |
| **Mars’s Missing Air** | II.4 | IV | A lost shield plus radiation balance on a small, cold world |
| **Wegener’s Missing Mechanism** | III.1 | III.3 | Seafloor spreading and magnetic stripes |
| **A Dimmer Sun** | IV | V.4 | Greenhouse gases held by the weathering thermostat |
| **Snowball Escape** | V | VIII.4 | Volcanic CO2 builds up while weathering is frozen |
| **The Sudden Chill** | VII.3 | VIII.3 | Ice-sheet meltwater stalls the ocean conveyor |


### Chapter I: How Old, How Hot?

**Era:** 4.56 to 4.0 billion years ago  ·  **Crisis:** How do you date a planet, and why did the best physicist of his age get it wrong by a factor of 100?

**Anchor people:** Lord Kelvin, Clair Patterson, Arthur Holmes  ·  **System unlocked:** Clock & interior heat  ·  **Troublemaker:** The Bolide

**STACK LINK:** Radioactivity; gravitational energy


#### Lessons (files, open selection)


| **File** | **Title** | **Core constraint or question** | **Historical drama and hook** |
|---|---|---|---|
| I.1 | **The Age Bug** | If Earth started molten and only cooled, how old can it be? | Kelvin's 1862 cooling calculation gives tens of millions of years; geologists and Darwin need far more. The physics looks airtight. Cold Case opens. |
| I.2 | **Clocks in the Crystals** | How can a half-life turn a rock into a stopwatch? | Holmes dates rocks by radioactivity (1913); Patterson gets 4.55 billion years from meteorite lead (1956) after scrubbing his lab of lead contamination. |
| I.3 | **Falling Into Shape** | Where does the heat come from that melts a newborn planet? | Accretion and the iron catastrophe: heavy iron sinks, releases energy, and builds the core. |
| I.4 | **The Moon-Forming Hit** | What collision makes a Moon this big and this dry? | The giant-impact idea (1975 to 1976): The Bolide's first and biggest appearance. |


#### Signature toy: COOLING BALL


| **Core mechanic** | Cool a molten planet with and without radioactive heating: set starting temperature, rock conductivity and heat-producing elements, then let the clock run. |
|---|---|
| **Real goal (can fail)** | Match today's surface heat flow and the ages of the oldest rocks (about 4.0 billion years) and oldest grains (about 4.4 billion years) in one run. |
| **Par and stars** | Stars for matching both targets within tolerance with the fewest parameter changes. |
| **STORM MODE** | BONUS: rerun Kelvin's own 1862 inputs and find the single assumption that breaks his answer. |
| **Break One Rule** | Remove radioactivity: the planet runs out of heat in tens of millions of years, which is exactly Kelvin's number. |


#### Field Survey

Date the Zircon: three mineral grains with uranium-lead ratios, one cracked and leaky. Avram plots them, rejects the leaker with a reason, and reports an age with an error bar and the half-life he used.


#### CORE SAMPLES and Cold Cases

- Kelvin's Age Puzzle (Cold Case: opens here, closes in Chapter III once radioactive heat and mantle convection are both in hand).
- Patterson's Clean Room: hunting lead contamination for an age measurement (his second fight returns in Chapter IX).
- Jack Hills zircons: grains about 4.4 billion years old that hint at early liquid water.

#### Heavy-math hot spots (heavy: 1 with heavyNote, in data only)

- Exponential decay and logarithms: t = ln(N0/N) / λ.
- Gravitational binding energy (3GM²/5R) for accretion heat.
- Kelvin's diffusion scaling: cooling depth grows with the square root of time.

### Chapter II: The Engine Room

**Era:** About 4.2 billion years ago onward  ·  **Crisis:** Why does a planet have a magnetic field, and what happens when it dies?

**Anchor people:** William Gilbert, Bernard Brunhes, Motonori Matuyama, Inge Lehmann  ·  **System unlocked:** Core & dynamo  ·  **Troublemaker:** Hothouse (cameo)

**STACK LINK:** Faraday dynamo; Coriolis; wave refraction


#### Lessons (files, open selection)


| **File** | **Title** | **Core constraint or question** | **Historical drama and hook** |
|---|---|---|---|
| II.1 | **Listening Through the Planet** | How do you see a core 2,900 km down that no one can visit? | Earthquake waves bend and vanish in shadow zones; Lehmann finds the solid inner core from faint arrivals (1936). |
| II.2 | **The Self-Winding Dynamo** | Moving liquid iron, a spinning planet and a seed field: what keeps the field from dying? | From Gilbert's model Earth (1600) to a dynamo that powers itself. |
| II.3 | **Flipped Compass** | Why do some old lavas point the wrong way? | Brunhes (1906) and Matuyama (1929) find reversed rocks and are doubted for decades. |
| II.4 | **What Happened to Mars?** | A small planet loses its dynamo. What happens to its air and water? | Mars as the control experiment Earth never had to run. |


#### Signature toy: DYNAMO


| **Core mechanic** | Spin, heat and conduct a fluid core: set rotation rate, core heat flow and conductivity to keep the magnetic shield up while the solar wind blows. |
|---|---|
| **Real goal (can fail)** | Hold field strength above the threshold for a billion simulated years of solar storms; atmosphere loss is tracked live. |
| **Par and stars** | Stars for atmosphere retained and fewest field collapses. |
| **STORM MODE** | BONUS: ride out a field reversal mid-storm without dropping below the threshold. |
| **Break One Rule** | Freeze the core: the dynamo stops, the shield fades, and the atmosphere bleeds away like Mars. |


#### Field Survey

Find the Core: place five seismometers on the globe, read P and S arrival times from one quake, map the shadow zone and estimate the core's radius.


#### CORE SAMPLES and Cold Cases

- Lehmann's Boxes: thousands of seismic records sorted by hand on cards in cardboard boxes.
- Aurora Report: what the northern lights are actually showing you.
- Mars's Missing Air (Cold Case: opens here, closes in Chapter IV with radiation balance).

#### Heavy-math hot spots (heavy: 1 with heavyNote, in data only)

- Snell's-law refraction of seismic rays through layered spheres.
- Magnetic Reynolds number (order of magnitude only).

### Chapter III: Moving Plates

**Era:** About 3 billion years ago to today  ·  **Crisis:** Why do continents fit like a puzzle, and what moves them?

**Anchor people:** Alfred Wegener (star), Marie Tharp, Harry Hess, Fred Vine and Drummond Matthews  ·  **System unlocked:** Plate tectonics  ·  **Troublemaker:** The Bolide (cameo)

**STACK LINK:** Convection; heat flow; paleomagnetism


#### Lessons (files, open selection)


| **File** | **Title** | **Core constraint or question** | **Historical drama and hook** |
|---|---|---|---|
| III.1 | **The Puzzle That Fit Too Well** | Coastlines, fossils and rocks match across oceans. What moved? | Wegener's continental drift (1912 to 1915) has the evidence and no engine; he dies on the Greenland ice in 1930. Cold Case opens. |
| III.2 | **Mapping the Dark Floor** | Turn echo-sounding depths into a map of a floor no one has seen. | Marie Tharp finds the rift valley down the Mid-Atlantic Ridge (early 1950s) and is first dismissed. Marie enters as guide. |
| III.3 | **Stripes on the Seafloor** | Why does the seafloor carry a magnetic barcode, mirrored on both sides of the ridge? | Hess proposes seafloor spreading (1962); Vine and Matthews read the stripes (1963). Wegener's Cold Case closes. |
| III.4 | **Where Plates Go to Die** | If new floor is made at ridges, where does old floor go? | Trenches, deep earthquakes and volcano arcs. Mantle convection plus radioactive heat closes Kelvin's Age Puzzle. |


#### Signature toy: PLATE DRIVER


| **Core mechanic** | Set ridge push and slab pull on each plate; volcano and earthquake lines appear wherever the physics demands them. |
|---|---|
| **Real goal (can fail)** | Rebuild a supercontinent in the time allowed, matching a target map, with physically possible plate speeds. |
| **Par and stars** | Stars for map match and fewest force changes. |
| **STORM MODE** | BONUS: rift the supercontinent along the right weak line and open a new ocean. |
| **Break One Rule** | Lock the plates: volcano lines go quiet, carbon stops recycling, and the thermostat gauge drifts (a STACK LINK preview of Chapter V). |


#### Field Survey

Rebuild Pangaea: five continents and four kinds of clue (matching fossils, rock belts, glacial scratches, magnetic latitude). Drag and rotate until every clue lines up; contradictions are flagged live.


#### CORE SAMPLES and Cold Cases

- Wegener's Missing Mechanism (Cold Case: opens III.1, closes III.3).
- Kelvin's Age Puzzle (Cold Case: closes III.4, opened in Chapter I).
- The Map That Was Painted: Tharp and Heezen's 1977 world ocean floor panorama.

#### Heavy-math hot spots (heavy: 1 with heavyNote, in data only)

- Spreading rate from stripe width and reversal age.
- Isostasy: floating crust as a density balance.

### Chapter IV: The Blanket

**Era:** 4 billion years ago to today  ·  **Crisis:** How can an invisible gas warm a planet? Why is Venus hell and Mars frozen?

**Anchor people:** Eunice Foote, John Tyndall, Svante Arrhenius  ·  **System unlocked:** Atmosphere & radiation balance  ·  **Troublemaker:** Hothouse

**STACK LINK:** Planck and Maxwell radiation; Stefan-Boltzmann law


#### Lessons (files, open selection)


| **File** | **Title** | **Core constraint or question** | **Historical drama and hook** |
|---|---|---|---|
| IV.1 | **Why Isn't Earth Minus 18?** | Sunlight in, infrared out. Balance them and you get a frozen planet. What's missing? | Fourier (1820s) notices the Earth is too warm for its distance from the Sun. |
| IV.2 | **Foote's Jars** | Two glass jars in the sun, one with ordinary air and one with CO2. Which warms more, and why does it matter? | Eunice Foote's 1856 experiment, read to a scientific meeting by a man on her behalf. |
| IV.3 | **Tyndall's Tube** | Why do CO2 and water vapour block infrared when nitrogen and oxygen let it through? | Tyndall measures infrared absorption gas by gas (1859). |
| IV.4 | **Hell and the Deep Freeze** | Same Sun, three planets. Why is Venus hotter than Mercury and Mars colder than its distance predicts? | Arrhenius does the first CO2 sums by hand (1896). |


#### Signature toy: ENERGY BALANCE


| **Core mechanic** | Set albedo and greenhouse strength for Venus, Earth and Mars; sunlight in and infrared out are drawn as live arrows. |
|---|---|
| **Real goal (can fail)** | Hit a target surface temperature on all three planets with physically possible settings. |
| **Par and stars** | Stars for hitting all three targets with the fewest dial moves. |
| **STORM MODE** | BONUS: find the setting where Venus tips into a runaway greenhouse. |
| **Break One Rule** | Make the atmosphere transparent to infrared: all three planets drop to their bare-rock temperatures (Earth to about minus 18 °C). |


#### Field Survey

Mystery Planet: given a star's brightness, the planet's distance, its cloud cover and its measured infrared glow, deduce albedo and greenhouse strength and decide whether liquid water is possible, with units throughout.


#### CORE SAMPLES and Cold Cases

- Eunice Foote's Paper: rediscovered over a century later.
- Mars's Missing Air (Cold Case: closes here, opened in Chapter II).
- A Dimmer Sun (Cold Case: opens here as a teaser, the young Sun was 25 to 30% dimmer; closes in Chapter V).

#### Heavy-math hot spots (heavy: 1 with heavyNote, in data only)

- Stefan-Boltzmann fourth root for effective temperature.
- One-layer greenhouse model: surface = 2^(1/4) × effective temperature.
- Logarithmic CO2 forcing (DEEP MANUAL).

### Chapter V: The Thermostat

**Era:** 4 billion years ago to today (the slow cycle)  ·  **Crisis:** The faint young Sun should have frozen the oceans. What kept them liquid for billions of years?

**Anchor people:** Carl Sagan and George Mullen; BONUS: James Walker  ·  **System unlocked:** Carbon-silicate thermostat  ·  **Troublemaker:** Big Burp and Hothouse

**STACK LINK:** Weathering; carbonate equilibria; the carbon cycle


#### Lessons (files, open selection)


| **File** | **Title** | **Core constraint or question** | **Historical drama and hook** |
|---|---|---|---|
| V.1 | **The Faint Young Sun** | A Sun 25 to 30% dimmer, yet liquid water for billions of years: where did the warmth come from? | Sagan and Mullen pose the paradox (1972). |
| V.2 | **Rocks That Breathe In** | How does rain plus rock remove CO2 from the air? | Ebelmen describes weathering as a CO2 sink (1845); Urey writes the reaction (1952). |
| V.3 | **The Slow Loop** | Volcanoes out, carbonates in, subduction back down, the ocean buffering in between: how long is one lap? | The carbon-silicate cycle over hundreds of thousands of years. |
| V.4 | **Closing the Faint Sun Case** | Warmer means faster weathering means less CO2. Is that a thermostat? | BONUS: Walker, Hays and Kasting describe the negative feedback (1981). A Dimmer Sun Cold Case closes; Rox's first personal line. |


#### Signature toy: THERMOSTAT


| **Core mechanic** | Tune volcanism, weathering and the amount and position of continents while the Sun brightens and Big Burp throws volcanic pulses. |
|---|---|
| **Real goal (can fail)** | Keep the oceans liquid across 4 billion years of a brightening Sun, without overshooting into ice or a hothouse. |
| **Par and stars** | Stars for time in the liquid-water band and smallest overshoot. |
| **STORM MODE** | BONUS: run the thermostat with all land at the poles, then explain the failure. |
| **Break One Rule** | Stop plate tectonics: no fresh rock, no volcanic return, and the thermostat jams. |


#### Field Survey

Diagnose a Hothouse: a 5-million-year record of CO2, temperature and weathering. Identify the trigger, estimate recovery time, and name the feedback that brought it back.


#### CORE SAMPLES and Cold Cases

- Ebelmen's Notebook: a mining engineer who saw the thermostat a century early.
- A Dimmer Sun (Cold Case: closes here, opened in Chapter IV).
- Snowball Escape (Cold Case: opens here as a question, what if the thermostat overshoots cold? Closes in Chapter VIII).

#### Heavy-math hot spots (heavy: 1 with heavyNote, in data only)

- Carbonate equilibria and pH (two coupled equilibria).
- Temperature dependence of weathering rate (exponential).
- Feedback time constant.

### Chapter VI: The Oxygen Revolution

**Era:** About 2.5 to 2.0 billion years ago  ·  **Crisis:** Life poisoned its own air. How did the planet survive the Great Oxidation?

**Anchor people:** Preston Cloud; Lynn Margulis (STACK LINK)  ·  **System unlocked:** Oxygen & ozone  ·  **Troublemaker:** The Snowball (first cameo)

**STACK LINK:** Cyanobacteria; photosynthesis; endosymbiosis


#### Lessons (files, open selection)


| **File** | **Title** | **Core constraint or question** | **Historical drama and hook** |
|---|---|---|---|
| VI.1 | **Rust in the Rocks** | Why are banded iron formations striped red and grey, and why do they stop? | Cloud links the iron bands to early oxygen (1960s to 1970s). |
| VI.2 | **The First Polluters** | Where did free oxygen come from, and why did it take hundreds of millions of years to build up? | Cyanobacteria versus the sinks: iron, volcanic gases, buried carbon. |
| VI.3 | **The Methane Crash** | Oxygen destroys methane. What happens to a planet's warmth? | The Great Oxidation and the Huronian glaciation, about 2.4 to 2.1 billion years ago. |
| VI.4 | **Learning to Breathe Poison** | How did life turn a toxic gas into fuel, and how did oxygen build an ozone shield? | Margulis argues that cells swallowed oxygen-using bacteria (1967), against years of rejection; ozone blocks ultraviolet. |


#### Signature toy: OXYGEN LEDGER


| **Core mechanic** | Balance oxygen sources (photosynthesis, organic carbon burial) against sinks (dissolved iron, volcanic gases) on a running ledger. |
|---|---|
| **Real goal (can fail)** | Reach a stable oxygen level that avoids both a poisoned world (oxygen too fast for life to adapt) and a frozen one (methane crashed too fast). |
| **Par and stars** | Stars for timing accuracy and temperature kept in band. |
| **STORM MODE** | BONUS: reach modern oxygen levels with the ozone shield intact the whole way. |
| **Break One Rule** | Remove all iron from the ocean: oxygen jumps at once, methane collapses and the ice gauge spikes. |


#### Field Survey

Read the Rock Core: arrange six layers (rounded pyrite grains, banded iron, red beds, glacial deposits, two sulfur-isotope signals) into a timeline and pin the Great Oxidation within a 100-million-year window.


#### CORE SAMPLES and Cold Cases

- The Sulfur Signal: an odd sulfur-isotope pattern that switches off when oxygen arrives (Farquhar, 2000).
- Margulis's Rejections: the endosymbiosis paper turned down many times before publication.
- Snowball Escape (Cold Case reminder: the Huronian freeze is a dress rehearsal).

#### Heavy-math hot spots (heavy: 1 with heavyNote, in data only)

- Redox mass balance (electron bookkeeping).
- Isotope delta notation.

### Chapter VII: Spinning Fluids

**Era:** Every day, and over thousands of years  ·  **Crisis:** Why do winds bend, deserts sit at 30°, and the ocean run a conveyor belt?

**Anchor people:** George Hadley, Gaspard-Gustave de Coriolis, Henry Stommel, Wallace Broecker  ·  **System unlocked:** Ocean & air circulation  ·  **Troublemaker:** Hothouse (cameo, El Niño heatwave)

**STACK LINK:** Newton and Coriolis; heat transport; density


#### Lessons (files, open selection)


| **File** | **Title** | **Core constraint or question** | **Historical drama and hook** |
|---|---|---|---|
| VII.1 | **Why Winds Bend** | On a spinning planet, why does anything moving north or south appear to curve? | Coriolis works out the sideways effect for rotating machinery (1835); it turns out to steer every storm. |
| VII.2 | **Trade Winds and the 30° Deserts** | Hot air rises at the equator. Where does it come down, and why is the ground there so dry? | Hadley explains the trade winds (1735); the great deserts line up along about 30° north and south. |
| VII.3 | **The Ocean Conveyor** | Cold, salty water sinks near the poles. What drives a current that takes about a thousand years to go round? | Stommel's box model finds two stable states (1961); Broecker names the great ocean conveyor (1987). Cold Case opens. |
| VII.4 | **When the Pacific Sloshes** | Why do trade winds sometimes weaken, and how does that move rain across half the planet? | Gilbert Walker's Southern Oscillation (1920s) and Bjerknes's El Niño link (1969). Dusty's weather-versus-climate mix-up finally gets fixed on screen. |


#### Signature toy: SPIN TABLE


| **Core mechanic** | Set a planet's rotation rate and its equator-to-pole heating; circulation cells, deserts and rain belts form live on the globe. |
|---|---|
| **Real goal (can fail)** | Place deserts and rain belts to match a target climate map on an unknown planet. |
| **Par and stars** | Stars for map match with the fewest setting changes. |
| **STORM MODE** | BONUS: spin a giant planet fast enough to form many bands, then explain why. |
| **Break One Rule** | Stop the rotation: one giant cell runs from equator to pole, the 30° deserts vanish and storms stop spinning. |


#### Field Survey

Forecast an El Niño Year: given sea-surface temperatures, trade-wind strength and thermocline depth across the Pacific, predict the rainfall shift on four coasts and its timing, with a one-line mechanism for each.


#### CORE SAMPLES and Cold Cases

- Hadley's Overlooked Paper: a 1735 explanation ignored for decades.
- Why London Is Milder Than Labrador: ocean heat transport at the same latitude.
- The Sudden Chill (Cold Case: opens VII.3, a cold snap about 12,900 years ago; closes in Chapter VIII).

#### Heavy-math hot spots (heavy: 1 with heavyNote, in data only)

- Coriolis parameter f = 2Ω sin φ.
- Angular momentum conservation on a rotating sphere.
- Seawater density from temperature and salinity (linearised).

### Chapter VIII: Wobbles and Ice

**Era:** The last 2.6 million years, and 720 to 635 million years ago  ·  **Crisis:** Why does Earth swing between ice ages every 100,000 years, and did it once freeze pole to pole?

**Anchor people:** Louis Agassiz, Milutin Milanković, Joseph Kirschvink, Paul Hoffman  ·  **System unlocked:** Ice & orbital cycles  ·  **Troublemaker:** The Snowball

**STACK LINK:** Kepler orbits; Milanković cycles; albedo


#### Lessons (files, open selection)


| **File** | **Title** | **Core constraint or question** | **Historical drama and hook** |
|---|---|---|---|
| VIII.1 | **Boulders in the Wrong Place** | Giant boulders and scratched bedrock far from any glacier: what moved them? | Agassiz argues for an ice age (1837) and is met with ridicule before the evidence wins. |
| VIII.2 | **Wobble, Tilt, Stretch** | Three orbital rhythms change where sunlight falls. Can they pace ice ages? | Croll's early idea and Milanković's decades of hand calculation (1941), confirmed in seafloor mud (1976). |
| VIII.3 | **Reading Ice** | How do air bubbles and water isotopes in ice cores record 800,000 years of climate? | Deep Antarctic cores show CO2 and temperature rising and falling together. The Sudden Chill Cold Case closes (meltwater stalls the conveyor). |
| VIII.4 | **Snowball Earth** | Ice reflects sunlight, which makes more ice. Did the runaway really reach the equator, and how did the planet escape? | Kirschvink names the Snowball Earth (1992); Hoffman's team reads the cap carbonates (1998). Snowball Escape Cold Case closes: volcanic CO2 builds until the ice breaks. |


#### Signature toy: ORBIT DIALS


| **Core mechanic** | Tune eccentricity, tilt and precession (played as three drum tracks of about 100,000, 41,000 and 23,000 years) to shape summer sunlight at high northern latitudes. |
|---|---|
| **Real goal (can fail)** | Start and end an ice age on cue, then trigger a Snowball and escape it with volcanic CO2. |
| **Par and stars** | Stars for timing accuracy and fewest dial moves. |
| **STORM MODE** | BONUS: explain the switch from 41,000-year to 100,000-year ice ages about a million years ago. |
| **Break One Rule** | Turn off the ice-albedo feedback: orbital nudges barely move the ice, and no Snowball can form. |


#### Field Survey

Build the Record: put an ice core, a seafloor sediment core and the computed orbital curve on one timeline, cross-calibrate them, and tag each feature as orbital, ocean-circulation or something else, with a reason.


#### CORE SAMPLES and Cold Cases

- Snowball Escape (Cold Case: closes here, opened in Chapter V).
- The Sudden Chill (Cold Case: closes here, opened in Chapter VII).
- BONUS: The Bolide's Encore, the end-Cretaceous impact and the iridium layer (Alvarez, 1980).

#### Heavy-math hot spots (heavy: 1 with heavyNote, in data only)

- Superposition of sinusoids (orbital forcing).
- Insolation at 65° N (latitude and tilt geometry).
- Hysteresis in an energy-balance model with temperature-dependent albedo.

### Chapter IX: The Human Era

**Era:** 1950s to today  ·  **Crisis:** How do you measure a planet's breath, and what happens when one species becomes a geological force?

**Anchor people:** Charles David Keeling, Clair Patterson (lead), Paul Crutzen  ·  **System unlocked:** Human-era feedbacks  ·  **Troublemaker:** Dusty Moraine (comic relief only)

**STACK LINK:** Carbon cycle; carbonate chemistry; isotopes


#### Lessons (files, open selection)


| **File** | **Title** | **Core constraint or question** | **Historical drama and hook** |
|---|---|---|---|
| IX.1 | **Keeling's Curve** | What does it take to measure a trace gas so carefully that the planet's breathing shows? | Keeling starts at Mauna Loa in 1958: a seasonal wiggle on a steady rise, from about 315 ppm then to over 420 ppm today. |
| IX.2 | **Patterson's Second Fight** | How do you prove where the lead in the air, the ice and our bodies came from? | Patterson measures industrial lead in Greenland ice and in people (1960s); leaded petrol is phased out and blood lead falls. |
| IX.3 | **The Hole and the Repair** | How can a spray-can chemical destroy ozone 20 km up, and how fast can a shield heal? | Crutzen (1970), Molina and Rowland (1974), the Antarctic ozone hole (1985), a worldwide phase-out from 1987, and a shield now measured healing. Nobel Prize 1995. |
| IX.4 | **A Species as a Geological Force** | Where does the carbon go: how much stays in the air, how much do ocean and land take up, and how do we know? | Crutzen proposes the name Anthropocene (2000); isotopes fingerprint fossil carbon. |


#### Signature toy: CONTROL ROOM


| **Core mechanic** | Run emissions, ocean and land sinks, and timing on a live carbon budget; a second panel replays the ozone repair as a worked success story. |
|---|---|
| **Real goal (can fail)** | Hit a stabilisation target for atmospheric CO2 by a set date, with the sinks responding realistically. |
| **Par and stars** | Stars for hitting the target with the smoothest path and fewest changes. |
| **STORM MODE** | BONUS: replay the ozone repair from the 1974 warning to measured recovery, with the real time lags. |
| **Break One Rule** | Switch off the ocean sink: the same emissions raise CO2 far faster, showing how much work the ocean already does. |


#### Field Survey

Audit the Planet's Breath: three independent lines of evidence (the CO2 record and its seasonal swing, the carbon-isotope fingerprint of fossil carbon, ocean pH measurements). Attribute the rise to its source, stating which line rules out which alternative.


#### CORE SAMPLES and Cold Cases

- Keeling's Calibration: how his reference-gas discipline became the global standard.
- The Lead in the Ice: Patterson's Greenland measurements.
- The Hole Over Antarctica: a ground team's 1985 finding, double-checked against satellite data.

#### Heavy-math hot spots (heavy: 1 with heavyNote, in data only)

- Carbon budget accumulation and the airborne fraction.
- Carbon-isotope mass balance (fossil fingerprint).
- Ozone-loss chain reactions (counting only, no rate laws).

### Chapter X: Finale

The last chapter has no new system. Avram runs the whole planet at once.


| **Event** | **How it works** |
|---|---|
| **KILL ONE SYSTEM** | Avram switches off one system of his choice (interior heat, dynamo, plates, radiation balance, thermostat, oxygen and ozone, circulation, ice and orbit, or human-era feedbacks), lays out the dominoes across deep time on a timeline, then runs it. He has 3 undo tokens and must defend his final prediction in one sentence. Rox grades the causal chain, not the vocabulary. |
| **ALL-UP TEST** | A ROX ASKS checkride drawing on every chapter, with questions that cross systems (for example: stop the rotation, then predict where the deserts and the ice sheets end up). Passing earns the last stamp and Rox's one full smile. |
| **UNFINISHED BLUEPRINTS** | Every card marked BONUS: questions working Earth scientists still argue about (what started plate tectonics, why the ice-age rhythm switched, how the first oxygen rise behaved). The final card reads STILL OPEN. |


### Optional booster shelf (name proposal)

**DEEP CORE** (recommended), with **FIELD ANNEX** as the alternative. It is an optional shelf on CONTROL where any lesson that playtesting finds too hard can move off the main path without being lost. Stretch lessons stay required unless Alex moves one; no weapon names.


## 4. ROX ASKS Checkrides, Tier Ladder & Animated Splash

Each chapter ends with ROX ASKS, a checkride in which Rox, in her Examiner look, tests whether Avram can use the chapter’s mechanisms, not recite them. The tier ladder climbs in timescale, not difficulty labels.


### 4.1 Tier ladder


| **Tier** | **Name** | **Timescale** | **What it tests** | **Per run** | **Pass** |
|---|---|---|---|---|---|
| Tier 1 | Local Weather | About 10 days | Recognise and apply one mechanism in his own hands | 5 | 4 |
| Tier 2 | Ice Age | 100,000 years | Combine two mechanisms, or run one iteratively | 4 | 3 |
| Tier 3 | Supercontinent | 300 million years | Creative setups plus limits and hidden assumptions. Passing stamps HABITABILITY CERTIFIED | 3 | 2 |
| Tier 4 | Snowball Earth | 700 million years ago | CLOAKED until a perfect Tier 3. Limits of the model: Rox argues back, Avram defends or concedes | 3 | 2 |


### 4.2 Question formats


| **Code** | **Format** | **How it plays** |
|---|---|---|
| tools | **PICK YOUR TOOLS** | Choose the right principles from a tray (with decoys), then compute. |
| commit | **COMMIT THEN SEE** | Lock a prediction first; then the simulation runs. |
| bug | **FIND THE BUG** | A worked solution (often Dusty's) with one wrong step to find and fix. |
| plan | **PLAN THE SURVEY** | Order the steps of an investigation, leave out decoys, then do the numeric part. |
| mc | **MULTIPLE CHOICE (rare)** | Exactly five options: the answer plus four traps (close but no cigar; true but irrelevant; special case passed off as general; goofy, dismissed dryly by Rox). |
| argue | **ROX ARGUES BACK (Tier 4)** | Rox challenges his answer; he defends it with a reason or concedes the model's limit. |


### 4.3 Rules

- **Pools.** Each tier draws from a pool 1.5 to 2 times the run size, about 30 items per chapter, so a retry is a fresh draw, not a memory test. Numbers are randomised within stated ranges from a seeded generator.
- **Fuel and hints.** Each run has a fuel bar; a hint costs fuel, and an answer after a hint scores half credit.
- **Units are mandatory.** A right number with a missing or wrong unit is marked wrong, with Rox's dry note.
- **200-seed sanity.** The test suite recomputes every numeric item over 200 seeds: finite, positive where it must be, believable magnitude, consistent units.
- **Heavy-math flagging.** Any item needing logs, fourth roots, multi-step exponentials or coupled equilibria carries heavy: 1 and a heavyNote in data, for Alex's review. Nothing on screen labels it.
- **Answer gate.** tests/verify_answers.py re-derives every answer with sympy and must pass before any build is saved.
- **Coverage.** Every format appears at least once in each chapter pool, and PLAN THE SURVEY at least twice.

### 4.4 Animated tier splash spec

- **Length and tech.** About 2.5 seconds of pure HTML and Canvas: zero video files, zero external libraries.
- **Motion.** A deep-time spiral zooms out logarithmically to the tier's timescale while continents drift and ice advances: clouds race for Local Weather, ice sheets pulse for Ice Age, continents merge for Supercontinent, and the globe freezes white for Snowball Earth.
- **Skip.** A visible SKIP → button plus tap, Space, Enter or Esc, from the first frame.
- **Reduced motion.** Under prefers-reduced-motion, a single still frame of the tier's globe, then straight in.

## 5. Anchor-Text Recommendation

The app does not depend on any book. An anchor text is an optional shared read for Alex and Avram alongside the chapters.


| **Candidate** | **Verdict** | **Strengths** | **Limits** |
|---|---|---|---|
| **Robert Hazen, The Story of Earth (2012)** | Recommended: optional spine | Earth's history as rocks and life evolving together; tracks the chapter arc closely; strong on minerals, oxygen and deep time. | Lighter on climate physics and the human era; those chapters lean on primary history. |
| **Bill Bryson, A Short History of Nearly Everything (2003)** | Good companion | Funny and human; rich scientist stories (Patterson, Wegener, Kelvin). | Covers all of science, so Earth content is thin and dated in places. |
| **Peter Brannen, The Ends of the World (2017)** | Supporting read (Ch V, VIII) | Vivid, rigorous account of deep-time crises and their carbon causes. | Extinction-focused; tone needs balancing toward agency. |
| **Donald Canfield, Oxygen: A Four Billion Year History (2014)** | Strong for Ch VI | Authoritative on the Great Oxidation from a working geochemist. | Narrow scope; denser prose for a 14-year-old. |
| **No anchor book** | Viable | Full freedom of structure; history and science from primary sources. | No shared text for Alex and Avram to read alongside. |


| **ANCHOR-TEXT NOTES** Whatever the choice, all copy is paraphrased in our own words, with no long quotations (the repository is public). BONUS: alone is Alex's internal cue on enrichment items; nothing else marks them. If the anchor is read on Kindle, the bot works only from what Alex shares; zero credentials are stored anywhere. |
|---|


## 6. Engineering, Offline Typesetting, QA & Publishing


| **Commitment** | **Detail** |
|---|---|
| **Repository and hosting** | albucur/run-the-planet on GitHub Pages at https://albucur.github.io/run-the-planet/index.html. No build step; .nojekyll kept. |
| **Platform** | 100% static and offline-first (service worker); iPad Safari, landscape-first with portrait kept. html{font-size:114%}, touch targets of at least 44 px, zero horizontal overflow at four viewports. |
| **Math typesetting** | KaTeX plus mhchem vendored in assets/vendor/katex/; zero external CDN requests, verified online and offline. |
| **Answer verification** | tests/verify_answers.py (sympy) re-derives every answer; 200-seed sanity on every numeric item. |
| **Visual QA** | Playwright gate at four viewports: no overflow, no clipped text, touch-target sizes, every tab reachable. |
| **Badge audit** | Strict: the VECTOR badge appears only on genuinely vector cards. |
| **Professor / Demo Mode** | SHA-256 hash-only passcodes in code; passcodes are never printed or stored. SHOW ANSWERS and PLUG THEM IN for review. |
| **Versioning** | rtp-vN cache name and RTP_BUILD label bumped together every release; save key rtp.v1. |
| **Art safety** | Dual art backup (repository plus persistent store). Lab art always passes both canonical Avram refs; historical-only sheets never do. |
| **Release** | Clean-clone release overlay; archive plus SHA-256 saved in the store; a short CloudAgent run publishes only after Alex's explicit "publish". |


### 6.1 Milestone plan


| **Milestone** | **Deliverable** | **Gate** |
|---|---|---|
| **M0** | This concept proposal | Alex approves and answers the open questions |
| **M1** | Style Swatch plus model sheets | Alex approves the look and the cast |
| **M2** | Engine shell, CONTROL hub, Chapter I complete with Field Survey | Alex and Avram playtest on iPad |
| **M3 onward** | One chapter per milestone, each with its ROX ASKS pool | Playtest; publish on Alex's word |
| **Final** | Chapter X Finale, ALL-UP TEST, polish | Alex's final sign-off |


## 7. Open Questions for Alex (reply by number)

*Reply with the number and a word (for example “2 Wegener, 11 FIELD ANNEX”). Any item left unanswered takes the recommended default.*


| **1** | **Keep the single-planet dashboard (CONTROL) as the hub artifact?** **Recommend & default:** Yes. |
|---|---|
| **2** | **Ghost guide: Marie Tharp or Alfred Wegener?** **Recommend & default:** Marie Tharp, introduced in Chapter III, with Wegener as Chapter III's historical star. |
| **3** | **Anchor book: none, The Story of Earth (Hazen), or another?** **Recommend & default:** Hazen as optional spine. |
| **4** | **Nine chapters as proposed (plus Finale), or merge Chapter VI (Oxygen Revolution) into Chapter V (The Thermostat)?** **Recommend & default:** Keep all nine chapters plus Finale, so the Great Oxidation gets its own crisis and toy. |
| **5** | **Checkride tier names: Local Weather, Ice Age, Supercontinent, Snowball Earth, or another ladder?** **Recommend & default:** Keep as proposed. |
| **6** | **Tone for Chapter IX (The Human Era): confirm "facts and agency, no doom", and how much present-day policy to include?** **Recommend & default:** Physics, measurement and history only; no partisan policy positions. |
| **7** | **Repository slug albucur/run-the-planet and public visibility on GitHub Pages?** **Recommend & default:** albucur/run-the-planet, public. |
| **8** | **Build Field Surveys from Chapter I onward (avoiding Build the Suit's Chapter I retrofit debt)?** **Recommend & default:** Yes, from Chapter I. |
| **9** | **Confirm the UI terminology table (Rox, Dusty Moraine, PLANET MANUAL, CORE SAMPLES, FIRMWARE NOTES, STORM MODE, SYSTEM STABLE, HABITABILITY CERTIFIED), or tweak any names?** **Recommend & default:** Confirm as proposed. |
| **10** | **Reuse the two canonical Avram reference images (refs/avram-arena-drums.png and refs/avram-bunk-stretch.png) from albucur/physics-workshop?** **Recommend & default:** Yes. |
| **11** | **Name for the optional stretch-lesson booster shelf, if playtesting moves a hard lesson off the main path?** **Recommend & default:** DEEP CORE. |
| **12** | **Approve M0 and green-light M1 (Style Swatch plus model sheets only)?** **Recommend & default:** Yes, once items 1 to 11 are answered. |


| **NEXT STEP** On Alex’s approval, M1 produces only the Deep Time Control Style Swatch and the model sheets in Section 2.2, for review before any chapter work begins. |
|---|

