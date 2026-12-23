/* Chapter V copy: story panels, file headers, FIRMWARE NOTES, SYSTEM STABLE card. Learner name is substituted at render time. */
(function(root){
  function P(id, n, type, img, alt, lines, tri) { var p = { id: id, n: n, type: type, img: img, alt: alt, lines: lines.map(function (x) { return { s: x[0], t: x[1] }; }) }; if (tri) p.trilobite = tri; return p; }
  var D = {
 "lessons": {
  "1": { "title": "The Faint Young Sun", "q": "A Sun 25 to 30% dimmer, yet liquid water for billions of years. Where did the warmth come from?",
    "hook": "Sagan and Mullen pose the faint young Sun paradox (1972).",
    "constraint": "the young Sun was about 25 to 30% fainter than today, so bare rock at Earth's distance would have been far below freezing, yet ancient rocks record liquid water." },
  "2": { "title": "Rocks That Breathe In", "q": "How does rain plus rock remove CO₂ from the air?",
    "hook": "Ebelmen describes weathering as a CO₂ sink (1845); Urey writes the reaction (1952).",
    "constraint": "rainwater carries dissolved CO₂, and that weak acid slowly dissolves silicate rock, locking the carbon away as carbonate." },
  "3": { "title": "The Slow Loop", "q": "Volcanoes out, carbonates in, subduction back down, the ocean buffering in between: how long is one lap?",
    "hook": "The carbon-silicate cycle over hundreds of thousands of years.",
    "constraint": "carbon leaves the air through weathering and returns through volcanoes, and one lap of the surface carbon takes a few hundred thousand years." },
  "4": { "title": "Closing the Faint Sun Case", "q": "Warmer means faster weathering means less CO₂. Is that a thermostat?",
    "hook": "BONUS: Walker, Hays and Kasting describe the negative feedback (1981). A Dimmer Sun closes; Rox says something personal.",
    "constraint": "weathering speeds up when the planet warms and slows when it cools, so CO₂ adjusts to keep the surface near the liquid-water range." }
 },
 "story": {
  "1": [
   P("V.1-P1", 1, "LAB", "p1.jpg", "The learner, Rox and Dusty stand by the big window looking at a young Earth under a small, dim orange Sun", [
    ["n", "ATMOSPHERE & RADIATION: STABLE. CARBON-SILICATE CYCLE: OFFLINE. COLD CASE ON FILE: A DIMMER SUN."],
    ["a", "Chapter IV left us a cold case. Young Sun, dimmer lamp, warm room."],
    ["v", "Then open the file. Evidence first."]]),
   P("V.1-P2", 2, "HIST", "p13.jpg", "Two astronomers stand at an office window at sunset, thinking", [
    ["n", "1972. CARL SAGAN AND GEORGE MULLEN ASK WHY EARLY EARTH WAS NOT FROZEN."],
    ["n", "Models of stars say the young Sun was about 25 to 30% fainter than today. With today's air, the oceans should have frozen."]]),
   P("V.1-P3", 3, "HIST", "p14.jpg", "Sagan and Mullen stand at a desk with a globe and a warm lamp, blank papers laid out", [
    ["n", "SAGAN AND MULLEN SUGGEST EARLY EARTH HAD MORE GREENHOUSE GAS, PERHAPS AMMONIA OR METHANE, TO MAKE UP THE MISSING SUNLIGHT."],
    ["a", "So the blanket was thicker. But who kept it thick for billions of years without cooking the planet later?"],
    ["v", "That is the better question. Hold it."]]),
   P("V.1-P4", 4, "LAB", "p3.jpg", "The crew examine a holographic slab of ancient rock with ripple marks", [
    ["f", "Old rocks with ripple marks. So, waves. So, liquid water. So, not frozen."],
    ["v", "Ripple marks and rounded pebbles in rocks more than 3 billion years old. Water was flowing."],
    ["a", "Dusty got one right. Mark the date."]], { x: 0.9, y: 0.08, w: 0.08, h: 0.1 }),
   P("V.1-P5", 5, "LAB", "p2.jpg", "The learner points at a glowing patch of liquid ocean on a holographic icy Earth while Dusty, in a scarf, points too", [
    ["a", "At 74% sunlight, bare-rock Earth would sit near 236 K. That's about −37 °C."],
    ["f", "I did the maths too. Mine said minus forty. Close enough?"],
    ["v", "No. Units and rounding, Dusty. But the conclusion holds: something kept the planet warm."]]),
   P("V.1-P6", 6, "LAB", "p4.jpg", "The crew gather around a console with a glowing round dial", [
    ["n", "CONSOLE: THERMOSTAT. KEEP THE OCEANS LIQUID ACROSS 4 BILLION YEARS."],
    ["a", "A thermostat? Like the one Dusty keeps setting to 'tropical'."],
    ["v", "Like that, but run by rocks. Find out how."]])
  ],
  "2": [
   P("V.2-P1", 1, "LAB", "p5.jpg", "Rain falls outside the window while the crew watch a holographic hillside where rain runs over rock", [
    ["n", "FILE V.1: LOGGED. QUESTION: WHERE DOES CO₂ GO?"],
    ["f", "Rain. Finally, weather that matters."],
    ["v", "Rain matters more than you think. Rain is where CO₂ starts leaving the air."]]),
   P("V.2-P2", 2, "LAB", "p6.jpg", "The learner holds up a grey rock while Rox explains, with a holographic raindrop and molecule shapes between them", [
    ["a", "CO₂ dissolves in rain and makes it a weak acid. Carbonic acid."],
    ["v", "And weak acid, over long times, dissolves silicate rock. Calcium and magnesium come loose, and the carbon rides along in the rivers as bicarbonate."],
    ["f", "Rocks breathe in. Creepy. I like it."]]),
   P("V.2-P3", 3, "HIST", "p15.jpg", "A 19th-century mining engineer examines wet rock samples at a table, a blank notebook beside him", [
    ["n", "1845. JACQUES-JOSEPH ÉBELMEN, A FRENCH MINING ENGINEER, STUDIES HOW ROCKS ROT AND DISSOLVE."],
    ["n", "He proposes that weathering of silicate rocks removes carbon dioxide from the air, and that volcanoes put it back."]]),
   P("V.2-P4", 4, "HIST", "p16.jpg", "A mid-century chemist in a laboratory holds a piece of rock and a piece of limestone", [
    ["n", "1952. HAROLD UREY WRITES THE REACTION: CALCIUM SILICATE PLUS CO₂ GIVES CALCIUM CARBONATE PLUS SILICA."],
    ["n", "The carbon that the rain carried ends up as limestone and chalk on the sea floor."]]),
   P("V.2-P5", 5, "LAB", "p18.jpg", "Rain streams down a steep mountain slope of grey rock into a rushing river", [
    ["a", "So mountains are good for this? More fresh rock, more rain, faster breathing in."],
    ["v", "Yes. Uplift exposes fresh silicate, and warm, wet places weather faster. Remember that for later."]]),
   P("V.2-P6", 6, "LAB", "p19.jpg", "Layered pale limestone cliffs beside a turquoise sea", [
    ["n", "CARBONATE ROCK HOLDS FAR MORE CARBON THAN THE AIR AND OCEANS COMBINED."],
    ["a", "So the cliffs are old air."],
    ["v", "Old air, stored. Next: how it gets back out."]])
  ],
  "3": [
   P("V.3-P1", 1, "LAB", "p8.jpg", "The crew watch a holographic loop of glowing arrows linking a volcano, mountains, the ocean and the sea floor", [
    ["n", "FILE V.2: LOGGED. QUESTION: HOW LONG IS ONE LAP OF THE CARBON LOOP?"],
    ["a", "Volcanoes out, weathering in, sea floor down. A loop."],
    ["f", "Like a hockey shift. Out, around, back to the bench."]]),
   P("V.3-P2", 2, "LAB", "p7.jpg", "Big Burp, a bloated bubbling volcanic gas-bag with lava cracks, bursts up through a floor vent while the crew react", [
    ["n", "CAMEO: BIG BURP ARRIVES."],
    ["f", "Excuse me?"],
    ["a", "He said it, not me."],
    ["v", "Volcanoes and metamorphism return CO₂ to the air. Without that return, weathering would drain the air of carbon."]]),
   P("V.3-P3", 3, "HIST", "p20.jpg", "Ancient volcanic islands erupt with glowing lava and ash under a dim orange sun", [
    ["n", "VOLCANOES RELEASE ON THE ORDER OF 7 × 10¹² MOLES OF CO₂ PER YEAR. WEATHERING REMOVES ABOUT THE SAME, OVER LONG AVERAGES."],
    ["a", "Balanced books. Mostly."]]),
   P("V.3-P4", 4, "LAB", "p9.jpg", "Dusty points at a cutaway holographic Earth showing a slab sinking into the mantle beneath a volcano", [
    ["v", "Carbonate on the sea floor rides the plates down at subduction zones. Heat and pressure release CO₂, and volcanoes above send it back up."],
    ["f", "So the sea floor is a conveyor belt for old air."],
    ["v", "...Huh. Yes."]]),
   P("V.3-P5", 5, "LAB", "p20.jpg", "Ancient volcanic islands erupt with glowing lava and ash under a dim orange sun", [
    ["a", "Surface carbon is about 3.3 × 10¹⁸ moles. Divided by 7 × 10¹² moles a year, that's roughly 470,000 years a lap."],
    ["v", "A few hundred thousand years. Slow for us, quick next to 4 billion years."],
    ["f", "It's only a little bit of a billion."]]),
   P("V.3-P6", 6, "LAB", "p4.jpg", "The crew gather around a console with a glowing round dial", [
    ["n", "NEXT: IS THE LOOP A THERMOSTAT?"],
    ["a", "A loop that balances is nice. A loop that corrects itself is better."],
    ["v", "Show me which one it is."]])
  ],
  "4": [
   P("V.4-P1", 1, "LAB", "p10.jpg", "The learner touches a glowing wall-mounted thermostat shaped like a small Earth while Rox watches with arms folded", [
    ["n", "FILE V.3: LOGGED. QUESTION: DOES THE LOOP CORRECT ITSELF?"],
    ["a", "If Earth warms, weathering speeds up, CO₂ drops, and it cools back. If it cools, weathering slows, CO₂ builds, and it warms back."],
    ["v", "Say it once more, with the sign of the feedback."]]),
   P("V.4-P2", 2, "HIST", "p17.jpg", "Three scientists gather around a globe in an office, a chalkboard with abstract curves behind them", [
    ["n", "BONUS: 1981. JAMES WALKER, PAUL HAYS AND JAMES KASTING DESCRIBE THE NEGATIVE FEEDBACK BETWEEN CLIMATE AND CO₂."],
    ["n", "Warmer and wetter means faster weathering and less CO₂. The loop pushes back against change."]]),
   P("V.4-P3", 3, "LAB", "a2.jpg", "A young Earth seen from space, mostly ocean, under a smaller, dimmer orange Sun", [
    ["a", "So under a faint young Sun, weathering was slow, CO₂ built up, and the thicker blanket made up for the dimmer Sun."],
    ["v", "And as the Sun brightened, weathering sped up and CO₂ slowly fell. The oceans stayed liquid."],
    ["n", "COLD CASE CLOSED: A DIMMER SUN. A THICKER BLANKET, TRIMMED BY THE THERMOSTAT AS THE SUN BRIGHTENED."]]),
   P("V.4-P4", 4, "LAB", "p11.jpg", "Rox and the learner sit by the big window looking at Earth in warm light, Rox with a small half-smile", [
    ["v", "You argued that from the rocks and the rates, not from the answer. I noticed."],
    ["a", "Was that a compliment?"],
    ["v", "It was an observation. Don't get used to it."],
    ["f", "I'm putting it in the log."]]),
   P("V.4-P5", 5, "LAB", "a3.jpg", "The learner and Rox look at a holographic Earth almost covered in white ice", [
    ["n", "NEW COLD CASE: SNOWBALL ESCAPE. WHAT IF THE THERMOSTAT OVERSHOOTS COLD AND ICE COVERS THE PLANET?"],
    ["a", "If ice covers the rocks, weathering stops. Who turns the heating back on?"],
    ["v", "Good question. It stays open until Chapter VIII."]]),
   P("V.4-P6", 6, "LAB", "a4.jpg", "Earth from orbit today, blue oceans and white clouds, calm and balanced", [
    ["n", "CARBON-SILICATE CYCLE: STABLE. GAUGE 5 ONLINE."],
    ["f", "So the planet has a thermostat, and it's made of rain and rocks."],
    ["v", "And volcanoes, and moving plates. Next: oxygen."]])
  ]
 },
 "firmware": {
  "v5.1": [
   { "k": "NEW", "t": "Faint young Sun: the young Sun was about 25 to 30% fainter, about 74% of today's brightness 4 billion years ago." },
   { "k": "NEW", "t": "Sagan and Mullen (1972) posed the paradox: early Earth had liquid water despite the faint Sun." },
   { "k": "KEPT", "t": "Chapter IV: the blanket. Greenhouse gases slow infrared from escaping." }
  ],
  "v5.2": [
   { "k": "NEW", "t": "Silicate weathering: CO₂ in rain dissolves silicate rock; rivers carry the carbon as bicarbonate." },
   { "k": "NEW", "t": "Urey reaction: CaSiO₃ + CO₂ → CaCO₃ + SiO₂. Ébelmen (1845) saw weathering as a CO₂ sink; Urey wrote the reaction (1952)." }
  ],
  "v5.3": [
   { "k": "NEW", "t": "Carbon-silicate cycle: volcanoes release CO₂, weathering removes it, subduction carries carbonate down and volcanoes return it." },
   { "k": "NEW", "t": "One lap: surface carbon ÷ volcanic flux ≈ 3.3 × 10¹⁸ mol ÷ 7 × 10¹² mol/yr ≈ 470,000 years." }
  ],
  "v5.4": [
   { "k": "NEW", "t": "Thermostat: warmer means faster weathering means less CO₂. A negative feedback (Walker, Hays and Kasting, 1981)." },
   { "k": "FIX", "t": "Cold Case closed: A Dimmer Sun. Cold Case opened: Snowball Escape. Next: Chapter VI, The Oxygen Revolution." }
  ]
 },
 "stable": [
  "The faint young Sun: about 74% as bright 4 billion years ago, yet early Earth had liquid water.",
  "The thermostat: silicate weathering removes CO₂ faster when the planet is warmer, while volcanoes and subduction return it, keeping the oceans liquid for billions of years.",
  "Offline: all Chapter V files, consoles and Field Surveys are saved on this device.",
  "NEXT: Chapter VI · The Oxygen Revolution. ROX ASKS for Chapter V is open."
 ]
};
  root.RTP_CH5_DATA = D;
})(typeof window !== 'undefined' ? window : globalThis);
