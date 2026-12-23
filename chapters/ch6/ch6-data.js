/* Chapter VI copy: story panels, file headers, FIRMWARE NOTES, SYSTEM STABLE card. Learner name is substituted at render time. */
(function(root){
  function P(id, n, type, img, alt, lines, tri) { var p = { id: id, n: n, type: type, img: img, alt: alt, lines: lines.map(function (x) { return { s: x[0], t: x[1] }; }) }; if (tri) p.trilobite = tri; return p; }
  var D = {
 "lessons": {
  "1": { "title": "Rust in the Rocks", "q": "Why are banded iron formations striped red and grey, and why do they stop?",
    "hook": "Preston Cloud links the iron bands to early oxygen (1960s to 1970s).",
    "constraint": "banded iron formations are striped red and grey layers of iron-rich rock that formed in the sea, and they mostly stop forming after about 1.8 billion years ago." },
  "2": { "title": "The First Polluters", "q": "Where did free oxygen come from, and why did it take hundreds of millions of years to build up?",
    "hook": "Cyanobacteria versus the sinks: iron, volcanic gases, buried carbon.",
    "constraint": "cyanobacteria release oxygen by photosynthesis, but dissolved iron and volcanic gases use it up, so oxygen only builds up in the air once those sinks run low and organic carbon is buried." },
  "3": { "title": "The Methane Crash", "q": "Oxygen destroys methane. What happens to a planet's warmth?",
    "hook": "The Great Oxidation and the Huronian glaciation, about 2.4 to 2.1 billion years ago.",
    "constraint": "methane is a strong greenhouse gas, and oxygen destroys it, so a rise in oxygen can cool the planet." },
  "4": { "title": "Learning to Breathe Poison", "q": "How did life turn a toxic gas into fuel, and how did oxygen build an ozone shield?",
    "hook": "Margulis argues that cells swallowed oxygen-using bacteria (1967), against years of rejection; ozone blocks ultraviolet.",
    "constraint": "some microbes learned to use oxygen to release energy from food, and oxygen high in the atmosphere forms ozone, which blocks ultraviolet light." }
 },
 "story": {
  "1": [
   P("VI.1-P1", 1, "LAB", "p1.jpg", "The learner, Rox and Dusty stand by the big window looking at an ancient Earth with greenish oceans and bare continents", [
    ["n", "CARBON-SILICATE CYCLE: STABLE. OXYGEN & OZONE: OFFLINE. ERA: ABOUT 2.5 BILLION YEARS AGO."],
    ["a", "The oceans look green. Did Dusty leave the lights on again?"],
    ["v", "Dissolved iron. Early oceans held lots of it. Air with almost no oxygen."]]),
   P("VI.1-P2", 2, "LAB", "p2.jpg", "The learner holds up a banded iron rock with rusty red and dark grey stripes while Rox examines it with a magnifier and Dusty looks amazed", [
    ["f", "A rock with stripes. Like a very slow bar code."],
    ["v", "Banded iron formation. Red bands of rusty iron minerals, grey bands of silica-rich rock."],
    ["a", "So something kept switching the iron on and off."]]),
   P("VI.1-P3", 3, "HIST", "p17.jpg", "A geologist in a 1960s laboratory studies slabs of striped red and grey banded iron rock", [
    ["n", "1960s TO 1970s. PRESTON CLOUD STUDIES BANDED IRON FORMATIONS AND THE ROCKS AROUND THEM."],
    ["n", "He links the iron bands to oxygen made by early life in the sea, and reads the rocks as a record of a changing atmosphere."]]),
   P("VI.1-P4", 4, "HIST", "p18.jpg", "A geologist stands before a tall cliff of banded iron formation with rusty red and dark grey stripes", [
    ["n", "IRON DISSOLVES IN WATER WITHOUT OXYGEN. WHERE OXYGEN APPEARS, IRON RUSTS AND SINKS TO THE SEA FLOOR."],
    ["a", "So each red band is a pulse of rust?"],
    ["v", "That is one idea. The exact rhythm is still debated. The rust itself is not."]]),
   P("VI.1-P5", 5, "LAB", "p3.jpg", "The learner, Rox and Dusty study a holographic cross-section of a layered banded iron formation with red and grey bands", [
    ["v", "Some cores have hundreds of bands. Count them, then measure the thickness."],
    ["a", "Thickness divided by number of bands. Average band thickness."],
    ["f", "I counted twice. Got two answers. Both felt right."]], { x: 0.92, y: 0.86, w: 0.07, h: 0.1 }),
   P("VI.1-P6", 6, "LAB", "p4.jpg", "A rusty red coast and cliffs of banded iron rock beside a greenish ancient sea under an orange-hazed sky", [
    ["n", "BANDED IRON FORMATIONS ARE MOSTLY OLDER THAN ABOUT 1.8 BILLION YEARS. THEN THEY LARGELY STOP."],
    ["a", "If the bands are rust, why did the rust stop?"],
    ["v", "Good question. It leads straight to where the oxygen came from."]])
  ],
  "2": [
   P("VI.2-P1", 1, "LAB", "p5.jpg", "The crew watch a holographic shallow ancient sea with dome-shaped stromatolite mounds and tiny green bubbles rising", [
    ["n", "FILE VI.1: LOGGED. QUESTION: WHERE DID FREE OXYGEN COME FROM?"],
    ["f", "Bubbles! Underwater soda."],
    ["v", "Oxygen. Made by cyanobacteria, microbes that use sunlight, water and CO₂ to build food."]]),
   P("VI.2-P2", 2, "LAB", "p23.jpg", "Dome-shaped layered stromatolite mounds rise from clear shallow water at sunset", [
    ["n", "STROMATOLITES: LAYERED MOUNDS BUILT BY MICROBIAL MATS. SOME ARE MORE THAN 3 BILLION YEARS OLD."],
    ["a", "So oxygen makers existed long before oxygen filled the air."],
    ["v", "Hundreds of millions of years before. So what held the oxygen back?"]]),
   P("VI.2-P3", 3, "LAB", "p6.jpg", "Dusty holds a glass jar of rusty orange water with iron flakes settling at the bottom while Rox watches, unimpressed", [
    ["f", "I left iron filings in water. Now it's orange. Science!"],
    ["v", "Rust. Oxygen in the water reacted with the iron. Early oceans did the same, on a planetary scale."],
    ["a", "So the iron was a sponge for oxygen."]]),
   P("VI.2-P4", 4, "LAB", "p8.jpg", "Undersea volcanic vents on an ancient ocean floor release dark plumes into greenish water", [
    ["n", "SINKS: DISSOLVED IRON, VOLCANIC GASES SUCH AS HYDROGEN AND HYDROGEN SULFIDE, AND ORGANIC MATTER."],
    ["v", "Every sink uses up oxygen. Only what is left over can build up."],
    ["a", "And burying dead organic matter stops it from using oxygen back up."]]),
   P("VI.2-P5", 5, "LAB", "p7.jpg", "Rox holds a glowing green sphere of oxygen bubbles, the learner adjusts a holographic balance scale, and Dusty holds a jar of rusty water", [
    ["n", "CONSOLE: OXYGEN LEDGER. BALANCE SOURCES AGAINST SINKS."],
    ["a", "Sources on one side, sinks on the other. Keep the books, keep the planet."],
    ["v", "Show me the ledger."]]),
   P("VI.2-P6", 6, "LAB", "p20.jpg", "Rounded golden pyrite pebbles in a grey conglomerate rock, close-up", [
    ["n", "ROUNDED PYRITE AND URANINITE GRAINS IN OLD RIVER GRAVELS: MINERALS THAT BREAK DOWN QUICKLY IN OXYGEN."],
    ["a", "They survived the river, so the air had almost no oxygen."],
    ["v", "Exactly. Evidence you can hold."]])
  ],
  "3": [
   P("VI.3-P1", 1, "LAB", "p9.jpg", "The crew look out of the big window at an ancient Earth wrapped in thick orange methane haze", [
    ["n", "FILE VI.2: LOGGED. QUESTION: WHAT HAPPENS WHEN OXYGEN MEETS METHANE?"],
    ["a", "Orange sky. That's methane haze, right? Methane is a strong greenhouse gas."],
    ["v", "Yes. Early Earth may have stayed warm partly thanks to methane."]]),
   P("VI.3-P2", 2, "LAB", "p10.jpg", "A hulking grinning brute made of ice boulders leans on a console and frosts it while the crew react", [
    ["n", "CAMEO: THE SNOWBALL. \"CHILL.\""],
    ["f", "He frosted my mug. My cocoa is now a popsicle."],
    ["v", "Oxygen reacts with methane and removes it. Less methane, less warmth."]]),
   P("VI.3-P3", 3, "LAB", "p11.jpg", "The learner and Rox study a holographic Earth almost covered in white ice while Dusty wears a woolly hat and scarf", [
    ["n", "HURONIAN GLACIATION, ABOUT 2.4 TO 2.1 BILLION YEARS AGO: GLACIAL DEPOSITS ON SEVERAL CONTINENTS."],
    ["a", "Right around the Great Oxidation. That timing is suspicious."],
    ["v", "Suspicious is a start. Check the evidence."]]),
   P("VI.3-P4", 4, "LAB", "p12.jpg", "An ancient glacial landscape with scattered boulders on scratched rock and ice cliffs in the distance", [
    ["f", "Dropstones. Rocks dropped by melting ice into mud. So, ice sheets."],
    ["v", "...Huh. Correct, Dusty."],
    ["a", "Two in a row. Someone check the logs."]]),
   P("VI.3-P5", 5, "LAB", "a1.jpg", "The crew examine a long rock drill core with magnifiers, showing golden grains, striped bands, red sandstone and grey glacial rubble", [
    ["v", "Read the core from bottom to top: oldest first. Round pyrite, banded iron, then glacial deposits and red beds."],
    ["a", "The freeze comes after the oxygen arrives."],
    ["n", "GREAT OXIDATION: ABOUT 2.4 TO 2.1 BILLION YEARS AGO."]]),
   P("VI.3-P6", 6, "LAB", "p16.jpg", "Layered red sandstone cliffs and red desert rock under a clear blue sky", [
    ["n", "RED BEDS: SANDSTONES STAINED RED BY IRON OXIDE FORMED IN AIR WITH OXYGEN."],
    ["a", "Red rocks on land mean oxygen in the air."],
    ["v", "And the planet warmed again. The thermostat, from Chapter V, rebuilt the blanket with CO₂."]])
  ],
  "4": [
   P("VI.4-P1", 1, "LAB", "p13.jpg", "The learner, Rox and Dusty look at a glowing holographic cutaway of a large cell with a smaller bean-shaped bacterium inside", [
    ["n", "FILE VI.3: LOGGED. QUESTION: HOW DID LIFE LEARN TO USE OXYGEN?"],
    ["a", "Oxygen damages cells. So how did life end up breathing it?"],
    ["v", "Some microbes evolved ways to use oxygen to release energy from food. Later, other cells took them in."]]),
   P("VI.4-P2", 2, "HIST", "p21.jpg", "A woman biologist in the late 1960s looks through a microscope at cells, determined, with blank papers on the desk", [
    ["n", "1967. LYNN MARGULIS ARGUES THAT CELLS WITH A NUCLEUS GAINED MITOCHONDRIA AND CHLOROPLASTS BY SWALLOWING BACTERIA."],
    ["n", "Mitochondria release energy using oxygen. Chloroplasts carry out photosynthesis."]]),
   P("VI.4-P3", 3, "HIST", "p22.jpg", "The same woman biologist sits with arms folded beside a tall pile of returned manuscripts, resolute", [
    ["n", "HER PAPER WAS TURNED DOWN MANY TIMES BEFORE IT WAS PUBLISHED. LATER EVIDENCE, INCLUDING DNA, SUPPORTED THE IDEA."],
    ["a", "Rejected, and still right."],
    ["v", "Evidence decided it, not the count of rejections."]]),
   P("VI.4-P4", 4, "HIST", "p24.jpg", "A cutaway view of a single cell containing green chloroplasts and bean-shaped mitochondria", [
    ["n", "ENDOSYMBIOSIS: ONE CELL LIVING INSIDE ANOTHER, BOTH BENEFITING."],
    ["f", "A cell with a roommate that pays rent in energy."],
    ["v", "Close enough, Dusty."]]),
   P("VI.4-P5", 5, "LAB", "p14.jpg", "The learner, Rox and Dusty watch a holographic Earth surrounded by a thin glowing blue-violet shell high in its atmosphere", [
    ["n", "OZONE: THREE OXYGEN ATOMS. IT FORMS HIGH IN THE ATMOSPHERE ONCE OXYGEN IS PRESENT, AND BLOCKS ULTRAVIOLET."],
    ["a", "So oxygen built its own shield."],
    ["v", "An effective ozone layer needs roughly 1% of today's oxygen. Remember that for STORM MODE."]]),
   P("VI.4-P6", 6, "LAB", "p15.jpg", "The crew by the big window look at today's Earth with deep blue oceans and white clouds, Rox with a small smile", [
    ["n", "OXYGEN & OZONE: STABLE. GAUGE 6 ONLINE."],
    ["f", "So life polluted the planet, froze it, then learned to breathe the pollution."],
    ["v", "And built a shield. Next: winds and currents."]])
  ]
 },
 "firmware": {
  "v6.1": [
   { "k": "NEW", "t": "Banded iron formations: striped red and grey iron-rich rocks formed in the sea; they mostly stop after about 1.8 billion years ago." },
   { "k": "NEW", "t": "Preston Cloud linked the iron bands to early oxygen and read them as a record of a changing atmosphere." },
   { "k": "KEPT", "t": "Chapter V: the carbon-silicate thermostat keeps the oceans liquid." }
  ],
  "v6.2": [
   { "k": "NEW", "t": "Cyanobacteria release oxygen by photosynthesis: CO₂ + H₂O → CH₂O + O₂." },
   { "k": "NEW", "t": "Sinks: dissolved iron, volcanic gases and organic matter. Oxygen builds up only when sources beat sinks and organic carbon is buried." }
  ],
  "v6.3": [
   { "k": "NEW", "t": "Oxygen destroys methane, a strong greenhouse gas, so rising oxygen can cool the planet." },
   { "k": "NEW", "t": "Great Oxidation: about 2.4 to 2.1 billion years ago, close in time to the Huronian glaciation." }
  ],
  "v6.4": [
   { "k": "NEW", "t": "Aerobic respiration uses oxygen to release energy from food. Margulis (1967) argued mitochondria and chloroplasts began as swallowed bacteria." },
   { "k": "FIX", "t": "Ozone forms from oxygen and blocks ultraviolet. Cold Case reminder: Snowball Escape, the Huronian freeze is a dress rehearsal. Next: Chapter VII, Spinning Fluids." }
  ]
 },
 "stable": [
  "Rust in the rocks: banded iron formations record oxygen made by early life in the sea.",
  "The oxygen ledger: cyanobacteria made oxygen, iron and volcanic gases soaked it up, and oxygen rose in the Great Oxidation about 2.4 to 2.1 billion years ago, near the Huronian freeze.",
  "Life learned to use oxygen, and oxygen built the ozone shield that blocks ultraviolet.",
  "Offline: all Chapter VI files, consoles and Field Surveys are saved on this device.",
  "NEXT: Chapter VII · Spinning Fluids. ROX ASKS for Chapter VI is open."
 ]
};
  root.RTP_CH6_DATA = D;
})(typeof window !== 'undefined' ? window : globalThis);
