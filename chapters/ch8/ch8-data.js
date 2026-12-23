/* Chapter VIII copy: story panels, file headers, FIRMWARE NOTES, SYSTEM STABLE card. Learner name is substituted at render time. */
(function(root){
  function P(id, n, type, img, alt, lines, tri) { var p = { id: id, n: n, type: type, img: img, alt: alt, lines: lines.map(function (x) { return { s: x[0], t: x[1] }; }) }; if (tri) p.trilobite = tri; return p; }
  var D = {
 "lessons": {
  "1": { "title": "Boulders in the Wrong Place", "q": "Giant boulders and scratched bedrock far from any glacier: what moved them?",
    "hook": "Agassiz argues for an ice age (1837) and is met with ridicule before the evidence wins.",
    "constraint": "only moving ice can carry huge boulders hundreds of kilometres and scratch bedrock in straight parallel grooves." },
  "2": { "title": "Wobble, Tilt, Stretch", "q": "Three orbital rhythms change where sunlight falls. Can they pace ice ages?",
    "hook": "Croll's early idea and Milanković's decades of hand calculation (1941), confirmed in seafloor mud (1976).",
    "constraint": "eccentricity (~100 kyr), tilt (~41 kyr) and precession (~23 kyr) add together to set summer sunlight at high northern latitudes." },
  "3": { "title": "Reading Ice", "q": "How do air bubbles and water isotopes in ice cores record hundreds of thousands of years of climate?",
    "hook": "Deep Antarctic cores show CO₂ and temperature rising and falling together. The Sudden Chill Cold Case closes.",
    "constraint": "trapped bubbles hold old air, and the ratio of heavy to light water molecules in the ice records the temperature when the snow fell." },
  "4": { "title": "Snowball Earth", "q": "Ice reflects sunlight, which makes more ice. Did the runaway really reach the equator, and how did the planet escape?",
    "hook": "Kirschvink names the Snowball Earth (1992); Hoffman's team reads the cap carbonates (1998). Snowball Escape Cold Case closes.",
    "constraint": "ice reflects sunlight, so cooling makes more ice, which reflects more: a runaway that only volcanic CO₂ can break." }
 },
 "story": {
  "1": [
   P("VIII.1-P1", 1, "LAB", "p1.jpg", "Avi, Rox and Dusty at the big window looking at an alpine valley with a giant boulder sitting alone on the meadow", [
    ["n", "OCEAN & AIR CIRCULATION: STABLE. ICE & ORBITAL CYCLES: OFFLINE. ERA: THE LAST 2.6 MILLION YEARS, AND A DEEP FREEZE 700 MILLION YEARS AGO."],
    ["a", "That boulder is the size of a house. Who carried it there?"],
    ["v", "Good question. People argued about it for a century."]]),
   P("VIII.1-P2", 2, "HIST", "p2.jpg", "Louis Agassiz in 1830s dress standing beside a huge erratic boulder in a mountain valley", [
    ["n", "1837. LOUIS AGASSIZ ARGUES THAT HUGE BOULDERS FAR FROM THE MOUNTAINS WERE CARRIED BY VAST ICE SHEETS: AN ICE AGE."],
    ["f", "An ice age? Sounds like a wild guess."],
    ["v", "It did to many at the time. A claim is only as good as the evidence for it."]]),
   P("VIII.1-P3", 3, "HIST", "p3.jpg", "A naturalist examining bedrock scratched with long parallel grooves beside a glacier", [
    ["n", "GLACIERS LEAVE CLUES: STRAIGHT, PARALLEL SCRATCHES ON BEDROCK, AND ROCKS DROPPED FAR FROM WHERE THEY FORMED."],
    ["a", "Rivers tumble rocks and round them off. These scratches are straight and all run the same way."],
    ["v", "Ice drags rocks along its base like sandpaper, and it can carry boulders that no river could move."]]),
   P("VIII.1-P4", 4, "LAB", "p4.jpg", "Rox points at slabs of scratched bedrock on a lab table while Dusty looks through a magnifier and Avi watches", [
    ["v", "Match the boulder to its bedrock. This granite only exists in the northern highlands, 300 km away."],
    ["f", "So something carried it 300 km uphill? Not me."],
    ["a", "Ice flowing from north to south. The scratches point the same way."]], { x: 0.9, y: 0.88, w: 0.07, h: 0.1 }),
   P("VIII.1-P5", 5, "LAB", "p5.jpg", "A holographic glacier slowly pushing a huge boulder down a valley", [
    ["n", "A GLACIER FLOWS SLOWLY, BUT IT NEVER STOPS PUSHING. OVER THOUSANDS OF YEARS IT MOVES ROCK ACROSS CONTINENTS."],
    ["a", "Slow, patient, and very strong."],
    ["v", "And when the ice melts, it drops its load right where it stops. That is how the boulder got here."]]),
   P("VIII.1-P6", 6, "LAB", "p6.jpg", "The crew seen from behind at the window, looking at Earth with great ice sheets over the northern continents", [
    ["n", "EVIDENCE FROM BOULDERS, SCRATCHES AND RIDGES OF RUBBLE SHOWS ICE SHEETS ONCE COVERED MUCH OF NORTH AMERICA AND NORTHERN EUROPE."],
    ["f", "So Agassiz was right. Eventually."],
    ["v", "The ridicule faded once the evidence piled up. Next question: what starts and ends an ice age?"]])
  ],
  "2": [
   P("VIII.2-P1", 1, "LAB", "p7.jpg", "A holographic ellipse of Earth's orbit with the axis tilted and wobbling, watched by the crew", [
    ["n", "FILE VIII.1: LOGGED. QUESTION: THREE ORBITAL RHYTHMS CHANGE WHERE SUNLIGHT FALLS. CAN THEY PACE ICE AGES?"],
    ["a", "The orbit is not a perfect circle, and the axis leans."],
    ["v", "And both change slowly, in cycles of tens of thousands of years."]]),
   P("VIII.2-P2", 2, "HIST", "p8.jpg", "Milutin Milanković at a desk covered with sheets of hand calculations, 1941", [
    ["n", "CROLL PROPOSED IN THE 1860s THAT ORBITAL CHANGES DRIVE ICE AGES. MILANKOVIĆ SPENT DECADES ON HAND CALCULATIONS, PUBLISHED IN 1941."],
    ["f", "Decades of sums by hand. My calculator would cry."],
    ["v", "He computed how summer sunlight at high northern latitudes changed over hundreds of thousands of years."]]),
   P("VIII.2-P3", 3, "LAB", "p9.jpg", "Avi at a drum kit with three glowing rhythm rings pulsing at different speeds", [
    ["n", "THREE DRUM TRACKS: ECCENTRICITY, THE STRETCH OF THE ORBIT (~100 KYR); TILT (~41 KYR); PRECESSION, THE WOBBLE (~23 KYR)."],
    ["a", "Three drummers, three tempos. Together they make one beat."],
    ["v", "Adding waves like that is called superposition. Line up the quiet parts and summers get cold."]]),
   P("VIII.2-P4", 4, "HIST", "p10.jpg", "Oceanographers of the 1970s lifting a long seafloor sediment core on a research ship", [
    ["n", "1976. OCEANOGRAPHERS READ SEAFLOOR MUD CORES. THE ICE-VOLUME RECORD HOLDS RHYTHMS OF ABOUT 100, 41 AND 23 THOUSAND YEARS."],
    ["a", "The same three periods Milanković calculated."],
    ["v", "A prediction made with pencil and paper, checked against mud from the ocean floor."]]),
   P("VIII.2-P5", 5, "LAB", "p11.jpg", "The crew examine a banded seafloor mud core on a lab bench", [
    ["n", "COOL SUMMERS ARE THE KEY: WINTER SNOW SURVIVES THE SUMMER, SO ICE SHEETS GROW YEAR AFTER YEAR."],
    ["f", "So ice ages are about summers that fail, not winters that bite?"],
    ["v", "That is the idea. The ice grows when summer sunlight at 65° north is low."]]),
   P("VIII.2-P6", 6, "LAB", "p12.jpg", "A holographic northern ice sheet spreading over the continents", [
    ["n", "CONSOLE: ORBIT DIALS. SHIFT THE THREE TRACKS TO START AND END AN ICE AGE ON CUE."],
    ["a", "Small changes in orbit, big changes in ice."],
    ["v", "The orbit paces the ice. Feedbacks, like ice reflecting sunlight, make the swings bigger."]])
  ],
  "3": [
   P("VIII.3-P1", 1, "LAB", "p13.jpg", "A drill rig on the Antarctic plateau with long cylinders of ice core laid out on the snow", [
    ["n", "FILE VIII.2: LOGGED. QUESTION: HOW DO AIR BUBBLES AND WATER ISOTOPES IN ICE CORES RECORD THE PAST?"],
    ["f", "Antarctica. I packed three scarves and I'm still cold."],
    ["v", "Snow falls here and never melts. Layer on layer, it squeezes into ice, trapping time."]]),
   P("VIII.3-P2", 2, "HIST", "p14.jpg", "Antarctic ice-core scientists lifting a long ice core from a drill barrel", [
    ["n", "DEEP ANTARCTIC CORES REACH BACK ABOUT 800,000 YEARS, THROUGH EIGHT CYCLES OF ICE AGES AND WARM SPELLS."],
    ["a", "Eight ice ages in one core."],
    ["v", "And each layer holds two kinds of evidence."]]),
   P("VIII.3-P3", 3, "LAB", "p15.jpg", "A clear ice core full of tiny trapped air bubbles", [
    ["n", "BUBBLES: AS SNOW TURNS TO ICE, AIR IS TRAPPED. THE BUBBLES HOLD SAMPLES OF ANCIENT AIR, INCLUDING ITS CO₂."],
    ["a", "Bottled air from an ice age."],
    ["v", "Measure it, and you know how much CO₂ was in the air when that ice formed."]]),
   P("VIII.3-P4", 4, "LAB", "p16.jpg", "A holographic ice core beside a glowing snowflake crystal showing heavy and light water molecules", [
    ["n", "ISOTOPES: COLD SNOW HAS FEWER HEAVY WATER MOLECULES. THE RATIO OF HEAVY TO LIGHT WATER IN THE ICE RECORDS TEMPERATURE."],
    ["f", "Heavy water? Sounds like a gym for molecules."],
    ["v", "In cold air, heavy molecules fall out as snow sooner, so less of them reach Antarctica."]]),
   P("VIII.3-P5", 5, "LAB", "p17.jpg", "A meltwater flood pouring into the North Atlantic while a glowing conveyor ribbon stalls", [
    ["n", "COLD CASE: THE SUDDEN CHILL. ABOUT 12,900 YEARS AGO THE NORTH ATLANTIC REGION COOLED SHARPLY, JUST AS THE WORLD WAS WARMING."],
    ["a", "The ice cores show the dip. CO₂ kept rising, but the north got colder."],
    ["v", "The leading suspect: a flood of fresh meltwater made the surface less dense, so sinking slowed and the conveyor stalled. Less heat reached the north."]]),
   P("VIII.3-P6", 6, "LAB", "p18.jpg", "The crew close a cold case over a holographic frozen folder", [
    ["n", "COLD CASE CLOSED: THE SUDDEN CHILL. EVIDENCE POINTS TO MELTWATER SLOWING THE OCEAN CONVEYOR. SCIENTISTS STILL DEBATE THE DETAILS."],
    ["f", "Case closed, with a footnote."],
    ["v", "Honest science keeps the footnote. Next: could ice ever cover the whole planet?"]])
  ],
  "4": [
   P("VIII.4-P1", 1, "LAB", "p19.jpg", "A round Snowball Earth seen from space, white from pole to pole", [
    ["n", "FILE VIII.3: LOGGED. QUESTION: DID ICE ONCE REACH THE EQUATOR, AND HOW DID THE PLANET ESCAPE?"],
    ["a", "A white planet. All ice."],
    ["v", "Ice reflects sunlight. More ice, more reflection, more cooling, more ice. A runaway."]]),
   P("VIII.4-P2", 2, "LAB", "p20.jpg", "The Snowball, a round frosty character, sits on a frosted tropical beach while Avi, Rox and Dusty react", [
    ["n", "TROUBLEMAKER: THE SNOWBALL. \"NICE BEACH. MIND IF I FREEZE IT?\""],
    ["f", "Even the palm trees are shivering."],
    ["v", "Glacial rocks lie under tropical rocks from about 720 to 635 million years ago. Ice reached low latitudes."]]),
   P("VIII.4-P3", 3, "HIST", "p21.jpg", "Joseph Kirschvink in the early 1990s examining desert rocks with glacial scratches", [
    ["n", "1992. JOSEPH KIRSCHVINK NAMES THE SNOWBALL EARTH AND ASKS HOW LIFE AND THE OCEANS SURVIVED UNDER THE ICE."],
    ["a", "He also noticed the magnetic clues that put those glacial rocks near the equator."],
    ["v", "A bold idea. It needed more evidence."]]),
   P("VIII.4-P4", 4, "HIST", "p22.jpg", "Paul Hoffman and a colleague examining a thick cap carbonate layer lying on glacial rubble", [
    ["n", "1998. PAUL HOFFMAN'S TEAM READS THE CAP CARBONATES: THICK CARBONATE LAYERS LYING DIRECTLY ON GLACIAL RUBBLE."],
    ["f", "Carbonate on top of glacier junk. Odd neighbours."],
    ["v", "It fits a sudden thaw after a long freeze, when CO₂-rich air and warm seas laid down carbonate fast."]]),
   P("VIII.4-P5", 5, "LAB", "p23.jpg", "Big Burp, a gas-bag character, belches volcanic gas over a frozen ocean while Avi, Rox and Dusty watch", [
    ["n", "COLD CASE: SNOWBALL ESCAPE. VOLCANOES KEEP RELEASING CO₂. UNDER ICE, RAIN AND WEATHERING CANNOT REMOVE IT, SO IT BUILDS UP."],
    ["n", "CAMEO: BIG BURP. \"I'VE BEEN SAVING THIS ONE FOR A FEW MILLION YEARS.\""],
    ["v", "Once CO₂ is high enough, the greenhouse warming beats the reflection of the ice, and the thaw is swift."]]),
   P("VIII.4-P6", 6, "LAB", "p24.jpg", "The crew calm at the window, looking at a thawed Earth at sunrise", [
    ["n", "ICE & ORBITAL CYCLES: STABLE. GAUGE 8 ONLINE. COLD CASE CLOSED: SNOWBALL ESCAPE."],
    ["a", "Wobbles pace the ice, and feedbacks decide how far it goes."],
    ["v", "Gauge 8 online. Next stop: the final chapter."]])
  ]
 },
 "firmware": {
  "v8.1": [
   { "k": "NEW", "t": "Glacial erratics: boulders carried far from their bedrock source by ice." },
   { "k": "NEW", "t": "Striations: straight parallel scratches cut in bedrock by rocks dragged under a glacier, showing ice-flow direction." },
   { "k": "KEPT", "t": "Chapter VII: the ocean conveyor moves heat around the planet." }
  ],
  "v8.2": [
   { "k": "NEW", "t": "Milanković cycles: eccentricity (~100 kyr), tilt (~41 kyr), precession (~23 kyr)." },
   { "k": "NEW", "t": "Superposition: the three rhythms add to set summer sunlight at 65° N. Seafloor mud confirmed the pacing in 1976." }
  ],
  "v8.3": [
   { "k": "NEW", "t": "Ice cores: trapped bubbles hold ancient air; water isotopes record temperature." },
   { "k": "FIX", "t": "Cold Case closed: The Sudden Chill. Meltwater slowed the ocean conveyor." }
  ],
  "v8.4": [
   { "k": "NEW", "t": "Ice-albedo feedback: ice reflects sunlight, so cooling makes more ice. Pushed far enough, it runs away to a Snowball." },
   { "k": "FIX", "t": "Cold Case closed: Snowball Escape. Volcanic CO₂ builds up while weathering is frozen off, until the ice melts." }
  ]
 },
 "stable": [
  "Boulders in the wrong place: erratics and striations show that ice sheets once covered much of the northern continents.",
  "Wobble, tilt, stretch: three orbital rhythms add up to pace summer sunlight at 65° N and the growth of ice sheets.",
  "Reading ice and Snowball Earth: ice cores record temperature and CO₂; ice-albedo runaway can freeze the planet, and volcanic CO₂ breaks the ice.",
  "Offline: all Chapter VIII files, consoles and Field Surveys are saved on this device.",
  "NEXT: the final chapter. ROX ASKS for Chapter VIII is open."
 ]
};
  root.RTP_CH8_DATA = D;
})(typeof window !== 'undefined' ? window : globalThis);
