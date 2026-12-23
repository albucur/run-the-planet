/* Chapter IV copy: story panels, file headers, FIRMWARE NOTES, SYSTEM STABLE card. Learner name is substituted at render time. */
(function(root){
  function P(id, n, type, img, alt, lines, tri) { var p = { id: id, n: n, type: type, img: img, alt: alt, lines: lines.map(function (x) { return { s: x[0], t: x[1] }; }) }; if (tri) p.trilobite = tri; return p; }
  var D = {
 "lessons": {
  "1": { "title": "Why Isn't Earth Minus 18?", "q": "Sunlight in, infrared out. Balance them and you get a frozen planet. What's missing?",
    "hook": "Fourier (1820s) notices Earth is about 33 °C warmer than its distance from the Sun predicts.",
    "constraint": "in balance, a planet must send back to space exactly as much energy as it absorbs from its star, and bare rock at Earth's distance does that at about −18 °C." },
  "2": { "title": "Foote's Jars", "q": "Two glass jars in the sun, one with ordinary air and one with CO₂. Which warms more, and why does it matter?",
    "hook": "Eunice Foote's 1856 experiment, read to a scientific meeting by Joseph Henry on her behalf.",
    "constraint": "both jars get the same sunlight, so any difference in temperature must come from what is inside them." },
  "3": { "title": "Tyndall's Tube", "q": "Why do CO₂ and water vapour block infrared when nitrogen and oxygen let it through?",
    "hook": "Tyndall measures infrared absorption gas by gas (1859).",
    "constraint": "the main gases of air, nitrogen and oxygen, are almost transparent to infrared; the trace gases are not." },
  "4": { "title": "Hell and the Deep Freeze", "q": "Same Sun, three planets. Why is Venus hotter than Mercury and Mars colder than its distance predicts?",
    "hook": "Arrhenius does the first CO₂ sums by hand (1896). Mars's Missing Air closes; A Dimmer Sun opens.",
    "constraint": "Venus, Earth and Mars share one Sun, so their surface temperatures depend on distance, albedo and the thickness of each planet's blanket." }
 },
 "story": {
  "1": [
   P("IV.1-P1", 1, "LAB", "p1.jpg", "A crewmate points out at the sunlit Earth in the big window while the learner and Rox look on", [
    ["n", "PLATE TECTONICS: STABLE. ATMOSPHERE & RADIATION: OFFLINE. EARTH SURFACE: A SUSPICIOUSLY PLEASANT 15 °C."],
    ["a", "Okay, quick one. Sunlight comes in, heat goes out. Easy budget, like my allowance."],
    ["f", "My allowance also goes out faster than it comes in."]]),
   P("IV.1-P2", 2, "LAB", "p2.jpg", "A holographic Earth with a glowing atmosphere halo, golden sunlight arriving and warm heat rising away, while Dusty holds a knitted blanket", [
    ["v", "Then balance the budget. Sunlight arrives, the planet reflects some, and it glows the rest away as infrared."],
    ["a", "And if I do the maths with Earth's sunlight and Earth's reflectivity, I get..."],
    ["v", "About 255 kelvin. Minus 18 °C. A frozen world."],
    ["f", "But I checked. Outside it is not minus 18. I went outside. I checked twice."]]),
   P("IV.1-P3", 3, "HIST", "p13.jpg", "Joseph Fourier by a window at dusk, holding a small thermometer and looking out over the city", [
    ["n", "PARIS, 1820s. JOSEPH FOURIER, WHO WORKED OUT HOW HEAT FLOWS, ASKS WHY EARTH IS AS WARM AS IT IS."],
    ["n", "He estimates how warm a planet should be from the sunlight it receives, and finds Earth warmer than that estimate."]]),
   P("IV.1-P4", 4, "HIST", "p14.jpg", "Fourier at a candlelit desk with a globe and loose sheets, comparing a thermometer with the globe", [
    ["n", "FOURIER SUGGESTS THE ATMOSPHERE LETS SUNLIGHT IN MORE EASILY THAN IT LETS HEAT OUT, LIKE THE GLASS OF A HOTHOUSE."],
    ["a", "So something is holding heat in. Like a blanket that you can't see."],
    ["v", "Good. Now prove it. A guess is not a budget."]]),
   P("IV.1-P5", 5, "LAB", "p3.jpg", "The learner, Dusty and Rox gathered around a holographic frozen Earth half covered in ice", [
    ["f", "Maybe space is just warmer than we think?"],
    ["v", "Space is about 3 kelvin, Dusty. Colder than your leftovers."],
    ["a", "Then the missing 33 degrees has to come from something between the ground and space."],
    ["v", "Exactly. Show me the energy budget, with the atmosphere switched on."]]),
   P("IV.1-P6", 6, "LAB", "p4.jpg", "Dusty and Rox beside glowing thermometer bars while a knitted blanket is wrapped around a desk globe", [
    ["f", "I brought a blanket. For science."],
    ["a", "A blanket doesn't make heat. It slows heat leaving."],
    ["v", "Now that is the right idea. Next file: someone put that idea in a jar."]])
  ],
  "2": [
   P("IV.2-P1", 1, "LAB", "p5.jpg", "The learner and Rox at a bench with two glass jars in a beam of sunlight, one jar faintly amber", [
    ["n", "FILE IV.1: BALANCED. QUESTION: CAN A GAS IN A JAR HOLD HEAT?"],
    ["a", "Two jars, same sunlight. One has ordinary air, one has carbon dioxide."],
    ["v", "Same light in. So if one ends up hotter, what is different?"]]),
   P("IV.2-P2", 2, "HIST", "p15.jpg", "Eunice Foote in 1856 places glass cylinder jars with thermometers on a sunny windowsill", [
    ["n", "SENECA FALLS, NEW YORK, 1856. EUNICE FOOTE SETS GLASS CYLINDERS IN THE SUN: ONE WITH ORDINARY AIR, ONE WITH CARBONIC ACID GAS, WHICH WE NOW CALL CO₂."],
    ["n", "The CO₂ cylinder heats up more, and cools down more slowly. She also finds damp air warms more than dry air."]]),
   P("IV.2-P3", 3, "HIST", "p16.jpg", "Joseph Henry reads a paper aloud at a lectern to rows of seated scientists at an 1856 meeting", [
    ["n", "AUGUST 1856, ALBANY. WOMEN CANNOT PRESENT AT THE MEETING, SO JOSEPH HENRY READS FOOTE'S PAPER ALOUD FOR HER."],
    ["n", "Henry notes that the subject is one of her choosing. Three years later, Tyndall begins his own measurements."]]),
   P("IV.2-P4", 4, "LAB", "p6.jpg", "Dusty leans close to two jars in sunlight, the amber-tinted jar glowing warmer", [
    ["f", "The CO₂ jar is winning. Is it cheating?"],
    ["v", "It is doing physics. Sunlight passes through the glass and warms the jar. The warm jar gives off infrared, and CO₂ absorbs some of it."],
    ["a", "So the jar is a tiny planet with a thick blanket."],
    ["f", "Can I put a tiny planet in a tiny jar?"]]),
   P("IV.2-P5", 5, "LAB", "a1.jpg", "An old printed paper lies open on a wooden table under a lamp, with a magnifying glass over it", [
    ["n", "FOOTE WROTE: AN ATMOSPHERE OF THAT GAS WOULD GIVE TO OUR EARTH A HIGH TEMPERATURE."],
    ["a", "She saw it in 1856. From two jars and a sunny window."],
    ["v", "And she was right about the direction. More of that gas, warmer planet."]]),
   P("IV.2-P6", 6, "LAB", "a2.jpg", "A researcher in a library pulls an old bound journal from a shelf and opens it with surprise", [
    ["n", "FOR MORE THAN A CENTURY HER PAPER WAS LARGELY FORGOTTEN. IT WAS REDISCOVERED IN 2010 AND 2011."],
    ["a", "Lost for a hundred years and still correct. That's a clutch save."],
    ["v", "Next: why does CO₂ catch infrared when most of the air does not?"]])
  ],
  "3": [
   P("IV.3-P1", 1, "LAB", "p7.jpg", "Dusty studies a long brass tube apparatus with a glowing heat source at one end", [
    ["n", "FOOTE'S JARS: CONFIRMED. QUESTION: WHICH GASES CATCH INFRARED, AND WHY?"],
    ["f", "I looked through this tube. I saw the other end. So everything goes through?"],
    ["v", "Your eyes see visible light. Infrared is light too, just with longer wavelengths. Some gases stop it."]]),
   P("IV.3-P2", 2, "HIST", "p17.jpg", "John Tyndall adjusts a long brass tube on a laboratory bench beside a glowing heat source", [
    ["n", "LONDON, 1859. JOHN TYNDALL SENDS HEAT FROM A HOT CUBE THROUGH A BRASS TUBE FILLED WITH ONE GAS AT A TIME."],
    ["n", "A detector at the far end measures how much heat gets through."]]),
   P("IV.3-P3", 3, "HIST", "p18.jpg", "Close view of Tyndall's apparatus: a glowing hot copper cube, a polished brass tube and a detector with a galvanometer", [
    ["n", "NITROGEN AND OXYGEN LET ALMOST ALL THE HEAT PASS. WATER VAPOUR, CO₂, METHANE AND OZONE ABSORB MUCH MORE."],
    ["n", "Tyndall compares the atmosphere to a dam that holds back heat the way a dam holds back a stream."]]),
   P("IV.3-P4", 4, "LAB", "p8.jpg", "The learner and Rox watch a holographic display of floating molecules, some wiggling with motion streaks", [
    ["a", "Air is 99% nitrogen and oxygen. So the blanket is made by gases that are less than 1% of the air?"],
    ["v", "Yes. Trace gases do the heavy lifting. Ask why."],
    ["a", "Maybe because of how the molecules are built?"]], { x: 0.9, y: 0.08, w: 0.08, h: 0.1 }),
   P("IV.3-P5", 5, "LAB", "p12.jpg", "Rox, the learner and Dusty at the console with holographic planets, Dusty holding up a glowing star", [
    ["v", "N₂ and O₂ are two identical atoms. They can't change their electric balance much when they vibrate, so infrared mostly ignores them."],
    ["a", "But CO₂ and H₂O are made of different atoms. When they bend and stretch, their charge shifts, and that lets them grab infrared."],
    ["f", "So the air is mostly bouncers who let everyone through, and a few bouncers who check every ID."],
    ["v", "...Huh. That works."]]),
   P("IV.3-P6", 6, "LAB", "p9.jpg", "The learner and Dusty compare holographic planets: Venus, Earth and Mars", [
    ["n", "TYNDALL'S TUBE: LOGGED. NEXT: THREE PLANETS, ONE SUN."],
    ["a", "If a thin blanket warms Earth, what does a thick one do? And what does almost none do?"],
    ["v", "Go and look at the neighbours."]])
  ],
  "4": [
   P("IV.4-P1", 1, "LAB", "p9.jpg", "The learner and Dusty compare holographic planets: Venus, Earth and Mars", [
    ["n", "SAME SUN. THREE ROCKY WORLDS. VENUS ABOUT 464 °C. EARTH ABOUT 15 °C. MARS ABOUT −63 °C."],
    ["a", "Venus is closer to the Sun than Earth, but Mercury is closer still. So why is Venus hotter than Mercury?"],
    ["f", "Maybe Venus has a really good heater."]]),
   P("IV.4-P2", 2, "HIST", "p19.jpg", "Svante Arrhenius at a lamplit desk piled with calculation sheets, writing with a pen", [
    ["n", "STOCKHOLM, 1896. SVANTE ARRHENIUS COMPUTES, BY HAND, HOW EARTH'S TEMPERATURE WOULD CHANGE IF THE CO₂ IN THE AIR CHANGED."],
    ["n", "He estimates that halving CO₂ could cool Earth by several degrees, and doubling it could warm it by several degrees."]]),
   P("IV.4-P3", 3, "HIST", "p20.jpg", "Earth and Mars side by side in space, Earth blue and white, Mars red with polar caps", [
    ["n", "MERCURY HAS ALMOST NO AIR, SO ITS SUNLIT SIDE BAKES AND ITS NIGHT SIDE FREEZES. VENUS HAS A CRUSHING CO₂ ATMOSPHERE, ABOUT 90 TIMES EARTH'S AIR PRESSURE."],
    ["a", "So Mercury is close but bare. Venus is a bit farther but wrapped in a huge blanket."],
    ["v", "And Venus reflects most sunlight with its bright clouds. Even so, the blanket wins."]]),
   P("IV.4-P4", 4, "LAB", "p10.jpg", "Hothouse, a grinning showboat with a glass-dome head full of fog, poses beside a holographic Venus", [
    ["n", "CAMEO: HOTHOUSE ARRIVES, STEAMING."],
    ["f", "Is it warm in here, or is it you?"],
    ["a", "It's him. It's always him."],
    ["v", "Venus may once have had oceans. Warm enough, oceans evaporate, water vapour adds to the blanket, and it warms more. That feedback can run away."]]),
   P("IV.4-P5", 5, "LAB", "p11.jpg", "The learner and Dusty look at a holographic view of the Martian surface, a cold red desert with dry channels", [
    ["a", "Mars has dry river channels and lake beds, but its air is less than 1% as thick as Earth's."],
    ["v", "Chapter II left that case open: Mars lost its magnetic shield, and the solar wind helped strip its air away."],
    ["a", "Thin air, thin blanket. Mars sits close to its bare-rock temperature."],
    ["n", "COLD CASE CLOSED: MARS'S MISSING AIR. A LOST SHIELD, A THINNED BLANKET, A FROZEN WORLD."]]),
   P("IV.4-P6", 6, "LAB", "a4.jpg", "The learner and two crewmates look out at a young Earth under a smaller, dimmer orange Sun", [
    ["n", "NEW COLD CASE: A DIMMER SUN. THE YOUNG SUN WAS ABOUT 25 TO 30% FAINTER, YET EARTH HAD LIQUID WATER."],
    ["f", "A dimmer lamp and a warm room? Somebody turned up the heating."],
    ["v", "Hold that. It closes in Chapter V, with the planet's thermostat."],
    ["n", "ATMOSPHERE & RADIATION: STABLE. GAUGE 4 ONLINE."]])
  ]
 },
 "firmware": {
  "v4.1": [
   { "k": "NEW", "t": "Energy balance: absorbed sunlight S(1 − A)/4 = σT⁴, so the effective temperature Teff = [S(1 − A)/(4σ)]^(1/4)." },
   { "k": "NEW", "t": "Earth's effective temperature is about 255 K (−18 °C); the surface averages about 288 K (15 °C). The gap is about 33 °C." },
   { "k": "KEPT", "t": "Chapter III: plates move and volcanoes release carbon." }
  ],
  "v4.2": [
   { "k": "NEW", "t": "Foote (1856): a cylinder of CO₂ in the sun warmed to 125 °F, ordinary air to 108 °F, and CO₂ cooled more slowly." },
   { "k": "NEW", "t": "Joseph Henry read Foote's paper to the AAAS meeting because women could not present." }
  ],
  "v4.3": [
   { "k": "NEW", "t": "Tyndall (1859): N₂ and O₂ barely absorb infrared; water vapour, CO₂, methane and ozone absorb strongly." },
   { "k": "NEW", "t": "Molecules of different atoms change their charge balance as they vibrate, so they interact with infrared." }
  ],
  "v4.4": [
   { "k": "NEW", "t": "One-layer model: Ts = 2^(1/4) × Teff. With n layers, Ts = (1 + n)^(1/4) × Teff." },
   { "k": "NEW", "t": "Arrhenius (1896): the first hand-computed CO₂ greenhouse estimates. CO₂ forcing is logarithmic: ΔF = 5.35 ln(C/C₀) W/m²." },
   { "k": "FIX", "t": "Cold Case closed: Mars's Missing Air. Cold Case opened: A Dimmer Sun. Next: Chapter V, The Thermostat." }
  ]
 },
 "stable": [
  "Radiation balance: a planet in balance sends back as much energy as it absorbs. Teff = [S(1 − A)/(4σ)]^(1/4). For Earth that is about 255 K.",
  "The blanket: water vapour, CO₂ and other greenhouse gases absorb infrared and send some back down, lifting Earth's surface to about 288 K. Venus shows a huge blanket, Mars a thin one.",
  "Offline: all Chapter IV files, consoles and Field Surveys are saved on this device.",
  "NEXT: Chapter V · The Thermostat. ROX ASKS for Chapter IV is open."
 ]
};
  root.RTP_CH4_DATA = D;
})(typeof window !== 'undefined' ? window : globalThis);
