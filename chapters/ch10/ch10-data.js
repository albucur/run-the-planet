/* Chapter X copy: story panels, file headers, FIRMWARE NOTES, SYSTEM STABLE card. Learner name is substituted at render time.
   exhibit: optional interactive in-room chart drawn by assets/js/ch10-charts.js. */
(function(root){
  function P(id, n, type, img, alt, lines, exhibit) { var p = { id: id, n: n, type: type, img: img, alt: alt, lines: lines.map(function (x) { return { s: x[0], t: x[1] }; }) }; if (exhibit) p.exhibit = exhibit; return p; }
  var D = {
 "lessons": {
  "1": { "title": "One Coupled Engine", "q": "Are Earth's nine systems separate machines, or one engine?",
    "hook": "Nine gauges came online across Chapters I to IX. Tonight they are read together.",
    "constraint": "each system leans on others: interior heat drives the dynamo and the plates, plates feed the thermostat, life built the ozone, ice reflects sunlight." },
  "2": { "title": "Kill One System", "q": "What cascades when one pillar is pulled out of Earth's engine?",
    "hook": "Switch off one system and touch nothing else. Whatever else moves, moved because of coupling.",
    "constraint": "every cascade has its own speed, from days for the atmosphere to millions of years for the plates and the thermostat." },
  "3": { "title": "Cascades & Thresholds", "q": "Why does single-dial thinking fail on a coupled planet?",
    "hook": "Fast loops, slow loops, and thresholds between them.",
    "constraint": "feedbacks couple across timescales from days to hundreds of millions of years, and measurements catch which loop moved." },
  "4": { "title": "Unfinished Blueprints", "q": "What does Earth science still not know?",
    "hook": "A good engineer marks what is not yet known on the drawing.",
    "constraint": "honest science lists its open questions: the inner core, clouds and particles, plate tectonics on Earth but not Venus, abrupt ice-age jumps, the origin of life." }
 },
 "story": {
  "1": [
   P("X.1-P1", 1, "LAB", "p1.jpg", "Avi, Rox and Marie's hologram in Deep Time Control beneath a hovering Earth ringed by nine glowing system nodes; a row of nine small dials lines the console",
    [["n","NINE SYSTEMS ONLINE. CLOCK AND INTERIOR HEAT. CORE AND DYNAMO. PLATE TECTONICS. ATMOSPHERE AND RADIATION. CARBON-SILICATE CYCLE. OXYGEN AND OZONE. OCEAN AND AIR CIRCULATION. ICE AND ORBITAL CYCLES. OPEN-SYSTEM FEEDBACKS."],["v","Nine gauges, {NAME}. Tonight we stop reading them one at a time."],["a","Are they nine machines, or one?"]]),
   P("X.1-P2", 2, "LAB", "p3.jpg", "A glowing cutaway of Earth's molten core on a pedestal in the control room, with the Moon above the planet outside the window",
    [["n","SYSTEM I · CLOCK AND INTERIOR HEAT. RADIOGENIC HEAT AND LEFTOVER HEAT FROM EARTH'S FORMATION KEEP THE MANTLE SLOWLY MOVING."],["m","The heat inside is the fuel. Everything that moves rock, from the core outward, spends it."],["a","So the clock from Chapter I is also the engine's fuel gauge."]]),
   P("X.1-P3", 3, "LAB", "p33.jpg", "A cutaway Earth seen from the control room: the glowing core wrapped in blue magnetic field lines that arc out into space",
    [["n","SYSTEM II · CORE AND DYNAMO. FLOW IN THE LIQUID OUTER CORE GENERATES THE MAGNETIC FIELD."],["v","The dynamo needs the core to keep stirring, and the stirring needs heat escaping into the mantle. System II leans on System I."],["f","Even the magnetic field has a landlord."]]),
   P("X.1-P4", 4, "HIST", "p5.jpg", "A volcanic landscape with glowing lava flows running toward the sea under a dark sky, the Moon overhead",
    [["n","SYSTEM III · PLATE TECTONICS. MANTLE CONVECTION MOVES THE PLATES. VOLCANOES RETURN BURIED CARBON TO THE AIR."],["m","Plates need a hot, slowly creeping mantle. And every eruption is a delivery of gas from the deep Earth to the sky."]]),
   P("X.1-P5", 5, "HIST", "p8.jpg", "The limb of Earth at sunrise from orbit, a thin glowing band of atmosphere along the horizon",
    [["n","SYSTEM IV · ATMOSPHERE AND RADIATION. SUNLIGHT IN, INFRARED OUT. THE AIR HOLDS PRESSURE AND ABSORBS PART OF THE OUTGOING HEAT."],["v","The atmosphere is supplied from below by volcanoes, shielded from above by the magnetic field, and changed by life."],["a","Three neighbours already."]]),
   P("X.1-P6", 6, "HIST", "p9.jpg", "A great spiral storm and sweeping ocean currents seen from the control room window, Earth curving below",
    [["n","SYSTEM VII · OCEAN AND AIR CIRCULATION. WINDS AND CURRENTS CARRY HEAT FROM THE TROPICS TOWARD THE POLES."],["m","Circulation needs an atmosphere and an ocean to move. It also decides where rain falls, and rain is what weathers rock."]]),
   P("X.1-P7", 7, "HIST", "p12.jpg", "A bright living coast seen from the window: green islands, turquoise reefs and shallow seas under scattered clouds",
    [["n","SYSTEMS V AND VI · THE CARBON-SILICATE THERMOSTAT, AND OXYGEN AND OZONE."],["v","Weathering draws CO₂ down faster when it is warm and wet. Life released the oxygen that built the ozone layer. The thermostat, the air and the biosphere trade constantly."],["a","And ice, System VIII, reflects sunlight back and changes how much heat stays."]]),
   P("X.1-P8", 8, "LAB", "p16.jpg", "The crew gathered around a floating holographic Earth wrapped in orbiting glowing icons linked by fine lines",
    [["s","If everything links to everything, can we ever say what causes what?"],["v","We can, by pulling one link and watching which others move, and how fast. That is what the console is for."],["a","One coupled engine. Let's see the links."],["n","CONSOLE: KILL ONE SYSTEM · COUPLED ENGINE."]], "couple")
  ],
  "2": [
   P("X.2-P1", 1, "LAB", "p17.jpg", "Rox, Avi and a colleague lean over a console where a small glowing Earth floats beside a larger orange holographic core",
    [["v","Here is the rule of the console. Pick one system and switch it off. Nothing else is touched by hand."],["a","Then whatever else changes, changed because of the coupling."],["f","Like pulling one drum out of the kit and hearing the song wobble."]]),
   P("X.2-P2", 2, "LAB", "p34.jpg", "A cutaway Earth with its glowing core and sweeping magnetic field lines, seen through the control room window",
    [["n","TEST 1 · SWITCH OFF SYSTEM II, THE DYNAMO."],["v","The field does not vanish in a day. The core takes thousands of years to lose it. After that the solar wind reaches deeper into the upper air."],["m","Mars lost most of its global field long ago. Its atmosphere is thin today. The stripping took a very long time, and how much the field mattered is still studied."]]),
   P("X.2-P3", 3, "HIST", "p20.jpg", "The rust-red disc of Mars filling the window, with a thin haze along its edge",
    [["a","So killing the dynamo does not kill the planet overnight."],["v","No. Cascades have speeds. The magnetic shield is a slow link to the air, not a switch."]]),
   P("X.2-P4", 4, "HIST", "p18.jpg", "A glowing orange core surrounded by blue magnetic field lines arcing around the planet, a bright sun at the left",
    [["n","TEST 2 · SWITCH OFF SYSTEM III, PLATE TECTONICS."],["m","Volcanoes stop returning buried carbon to the air. Rain and weathering keep removing CO₂. Over millions of years the thermostat runs short of supply."],["s","So the plates are part of the climate system?"],["v","On million-year timescales, yes. That is Chapter V's thermostat, fed by Chapter III's plates."]]),
   P("X.2-P5", 5, "HIST", "p19.jpg", "Green and violet aurora curtains shimmering over a snowy lake and pine forest at night",
    [["n","THE AURORA: WHERE SOLAR PARTICLES, GUIDED BY THE MAGNETIC FIELD, MEET THE UPPER ATMOSPHERE."],["f","Pretty. Also a live readout of the shield."]]),
   P("X.2-P6", 6, "LAB", "p6.jpg", "The crew studies a holographic Earth sliced open, its glowing interior and a rising plume visible inside the transparent globe",
    [["n","TEST 3 · SWITCH OFF SYSTEM IV, THE ATMOSPHERE."],["v","Now the cascade is fast. Pressure and the greenhouse effect go within days to years. Liquid water cannot stay on the surface. The water cycle stops."],["a","Same console, same kind of pull, completely different clock."]]),
   P("X.2-P7", 7, "HIST", "p24.jpg", "A white, ice-covered Snowball Earth seen from the control room window",
    [["n","SYSTEM VIII · ICE AND ORBITAL CYCLES. ICE REFLECTS SUNLIGHT, SO MORE ICE MEANS MORE COOLING."],["m","Ice is a feedback with a threshold. In the Snowball Earth episodes, ice may have spread until nearly the whole planet was covered, and volcanic CO₂ slowly built up until it melted."],["s","A threshold: push far enough and the system jumps to a different state."]]),
   P("X.2-P8", 8, "LAB", "p27.jpg", "Three crew members lean over a glowing globe of Earth with clouds, while a larger Earth hangs behind them",
    [["v","Pull any pillar and the other eight answer, each on its own clock."],["a","Then the interesting question is not only what breaks, but how fast."],["n","CONSOLE: KILL ONE SYSTEM · PILLARS."]], "cascade")
  ],
  "3": [
   P("X.3-P1", 1, "LAB", "p28.jpg", "The crew holds a beam of coloured light that runs from red through the spectrum to green across the control room, a globe hovering at the right",
    [["n","PLANETARY CLOCKS. SOME LINKS ACT IN DAYS. OTHERS TAKE HUNDREDS OF MILLIONS OF YEARS."],["v","Weather changes in days. Ocean circulation shifts over decades to centuries. Ice sheets grow over thousands of years. The mantle turns over in hundreds of millions."]]),
   P("X.3-P2", 2, "HIST", "p7.jpg", "Deep-sea hydrothermal vents glowing orange along a dark ocean ridge, mineral chimneys rising from the sea floor",
    [["n","AT THE SEA FLOOR, HOT WATER CARRIES HEAT AND DISSOLVED METALS FROM INSIDE EARTH INTO THE OCEAN."],["m","Interior heat, tectonics, ocean chemistry and life meet in one place. Boundaries between systems are lines we draw for convenience."]]),
   P("X.3-P3", 3, "HIST", "p10.jpg", "A stormy mountain range with steam and glowing lava vents beneath heavy clouds",
    [["n","MOUNTAINS RISE WHERE PLATES COLLIDE. RAIN, ICE AND RIVERS WEAR THEM DOWN, AND WEATHERING OF FRESH ROCK DRAWS CO₂ FROM THE AIR."],["a","Uplift and erosion, pushing against each other."]]),
   P("X.3-P4", 4, "HIST", "p11.jpg", "A frozen mountain landscape with glaciers and ice cliffs along the curve of the planet",
    [["n","ICE-ALBEDO FEEDBACK. COOLING GROWS ICE, ICE REFLECTS MORE SUNLIGHT, AND THE COOLING GROWS."],["v","A feedback can amplify a small push. That is why single-dial thinking fails: the dial you turn is answered by other dials."]], "ice"),
   P("X.3-P5", 5, "HIST", "p13.jpg", "A green river delta and wetlands seen from the window, channels winding toward a shallow sea",
    [["n","THE WATER CYCLE LINKS OCEAN, AIR, ICE, LAND AND LIFE. WATER VAPOUR IS ALSO THE LARGEST GREENHOUSE GAS."],["m","Move water, and you move heat, clouds, ice and weathering all at once."]]),
   P("X.3-P6", 6, "LAB", "p22.jpg", "A gyroscope-like instrument on a pedestal in the control room, a bright beam of sunlight striking Earth beyond the window",
    [["n","MEASUREMENTS CATCH THE FEEDBACKS. SATELLITES TRACK ICE, SEA LEVEL, RADIATION IN AND RADIATION OUT."],["s","So we do not have to guess which loop moved. We can watch the energy budget."],["v","Watch it, with error bars. Chapter IX."]], "budget"),
   P("X.3-P7", 7, "LAB", "p23.jpg", "Avi, a crew member and Rox study a small glowing globe on the console, Earth large behind them",
    [["a","Fast loops, slow loops, and thresholds between them."],["v","And every loop has a timescale. Put them on one axis and the planet makes more sense."],["n","CONSOLE: KILL ONE SYSTEM · CLOCKS."]], "times")
  ],
  "4": [
   P("X.4-P1", 1, "LAB", "p30.jpg", "Avi sits at a desk lamp writing in a notebook, Earth visible through the window behind",
    [["n","FILE X.4 · UNFINISHED BLUEPRINTS. STATUS: STILL OPEN."],["v","A good engineer marks what is not yet known on the drawing. So does a good scientist."],["a","What don't we know?"]]),
   P("X.4-P2", 2, "LAB", "p4.jpg", "Three crew members gather around a glowing orange sphere hovering above the console table",
    [["n","STILL OPEN · THE INNER CORE."],["m","Seismic waves show the solid inner core. Whether it turns slightly faster than the mantle, and by how much, is still debated. What sets the timing of magnetic reversals is not settled either."]]),
   P("X.4-P3", 3, "HIST", "p14.jpg", "The thin blue line of the atmosphere along Earth's horizon at dawn, seen from the control room",
    [["n","STILL OPEN · CLOUDS AND PARTICLES."],["v","Clouds can reflect sunlight and trap heat. Tiny airborne particles seed cloud droplets. Exactly how much they warm or cool the planet remains one of the largest uncertainties."]]),
   P("X.4-P4", 4, "HIST", "p26.jpg", "A barren grey cratered surface stretching to the horizon beneath the window, no air, no water, no life",
    [["n","STILL OPEN · WHY PLATES HERE?"],["s","Venus is nearly Earth's size. Why does Earth have plate tectonics and Venus does not?"],["m","Water in the rocks, temperature and the strength of the crust are all suspects. There is no agreed answer yet."],["a","And a world without air or water shows what the systems give us."]]),
   P("X.4-P5", 5, "LAB", "p32.jpg", "A close view of Earth from orbit, white cloud swirls over blue ocean",
    [["n","STILL OPEN · ABRUPT JUMPS. DURING THE LAST ICE AGE, GREENLAND WARMED BY ABOUT 10 °C WITHIN DECADES, AGAIN AND AGAIN: DANSGAARD–OESCHGER EVENTS."],["v","Ocean circulation and sea ice are suspected triggers. The exact mechanism is still open."]], "do"),
   P("X.4-P6", 6, "HIST", "p31.jpg", "Three figures seen from behind, looking out at Earth through the great window",
    [["n","STILL OPEN · THE ORIGIN OF LIFE."],["m","We know life was here at least 3.5 billion years ago. How chemistry became the first living cells is not known."],["f","Deep-sea vents, warm ponds, ice... everyone has a favourite."]]),
   P("X.4-P7", 7, "LAB", "p2.jpg", "The crew holds a beam of light that shifts from red through the spectrum to green across the control room",
    [["s","Then how can we trust any of it?"],["v","Because we can say what we know, how well we know it, and what would change our minds. Science is the belief in the ignorance of experts."],["a","Nine systems, one engine, and a blueprint still being drawn."],["n","ALL NINE GAUGES: STABLE. BLUEPRINT: STILL OPEN."]])
  ]
 },
 "firmware": {
  "v10.1": [
   { "k": "NEW", "t": "One coupled engine: the nine systems of Chapters I–IX lean on each other." },
   { "k": "KEPT", "t": "Chapter IX: open-system feedbacks and error bars." }
  ],
  "v10.2": [
   { "k": "NEW", "t": "Kill one system: pull one pillar and the other eight answer, each on its own clock." },
   { "k": "NEW", "t": "Thresholds: ice-albedo feedback can push the planet into a different state, as in Snowball Earth." }
  ],
  "v10.3": [
   { "k": "NEW", "t": "Timescales: days for weather, decades to centuries for circulation, hundreds of millions of years for the mantle." },
   { "k": "NEW", "t": "Measurements catch feedbacks: satellites track ice, sea level and radiation in and out." }
  ],
  "v10.4": [
   { "k": "NEW", "t": "Still open: inner-core rotation, dynamo reversals, cloud and particle effects, why Earth has plates and Venus does not." },
   { "k": "NEW", "t": "Still open: abrupt Dansgaard–Oeschger jumps and the origin of life. Science is the belief in the ignorance of experts." }
  ]
 },
 "stable": [
  "One coupled engine: the nine systems of Chapters I–IX lean on each other.",
  "Kill one system: pull one pillar and the others answer, each at its own speed.",
  "Cascades and thresholds: feedbacks couple fast and slow loops; measurements catch which loop moved.",
  "Unfinished blueprints: honest science lists what is still open.",
  "Offline: all Chapter X files, consoles and Field Surveys are saved on this device.",
  "All ten chapters are open. ROX ASKS for Chapter X is the capstone checkride."
 ]
};
  root.RTP_CH10_DATA = D;
})(typeof window !== 'undefined' ? window : globalThis);
