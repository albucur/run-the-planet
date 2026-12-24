/* Chapter IX copy: story panels, file headers, FIRMWARE NOTES, SYSTEM STABLE card. Learner name is substituted at render time.
   exhibit: optional interactive in-room chart drawn by assets/js/ch9-charts.js. */
(function(root){
  function P(id, n, type, img, alt, lines, exhibit) { var p = { id: id, n: n, type: type, img: img, alt: alt, lines: lines.map(function (x) { return { s: x[0], t: x[1] }; }) }; if (exhibit) p.exhibit = exhibit; return p; }
  var D = {
 "lessons": {
  "1": { "title": "Always Part of the Planet", "q": "Was Earth untouched until factories?",
    "hook": "Soren arrives certain that nature was in balance until the industrial age.",
    "constraint": "humans have reshaped landscapes, animals and air for tens of thousands of years; people change nature partly because surviving in it demands it." },
  "2": { "title": "The Restless Holocene", "q": "Did climate sit still during recorded human history?",
    "hook": "Even after the Ice Age, the baseline kept moving, inside human memory.",
    "constraint": "natural swings (volcanoes, solar changes, ocean shifts, orbital cycles) moved climate for centuries at a time; separating a new signal from that moving baseline is the hard part." },
  "3": { "title": "Clean Measurements, Open Systems", "q": "What can a clean measurement prove, and what can it not settle?",
    "hook": "Patterson's lead in Greenland ice and Keeling's curve are clean records. Ice cores also show temperature and CO₂ moving with lags.",
    "constraint": "Earth is an open, coupled system: sunlight, oceans, water vapour, clouds, ice, volcanoes and land all feed back on each other." },
  "4": { "title": "Error Bars vs. Creed", "q": "How far ahead can a model see, and when does a hypothesis become a creed?",
    "hook": "Soren shows a single clean line for sea level in 2250. A Navy meteorologist hedges a forecast 72 hours out.",
    "constraint": "uncertainty grows with the forecast horizon, and honest science reports it." }
 },
 "story": {
  "1": [
   P("IX.1-P1", 1, "LAB", "p1.jpg", "Soren steps into Deep Time Control with a tablet while Rox turns from a console, Avi looks up and Dusty waves; Marie's faint hologram stands by the window",
    [["s", "I'm Soren, Planetary Auditor. I've brought the record. It shows a planet that was stable and pure until the smokestacks arrived."],
     ["v", "Welcome, Soren. Pull up a chair. We like records here. We also like checking them."],
     ["f", "I audited the snack locker once. It did not go well."]]),
   P("IX.1-P2", 2, "HIST", "p2.jpg", "Pleistocene Australia: a Diprotodon and giant kangaroos in open woodland, with distant fires and smoke across the savanna at dusk",
    [["n", "AUSTRALIA, ABOUT 45,000–50,000 YEARS AGO. PEOPLE ARRIVE ON A CONTINENT OF GIANT ANIMALS."],
     ["n", "WITHIN A FEW THOUSAND YEARS MOST OF THE MEGAFAUNA, INCLUDING DIPROTODON, ARE GONE. FIRE-STICK BURNING RESHAPES THE LANDSCAPE. HOW MUCH WAS HUNTING, FIRE OR THE DRYING CLIMATE IS STILL DEBATED."]]),
   P("IX.1-P3", 3, "HIST", "p3.jpg", "Ice Age mammoth steppe: a herd of woolly mammoths crossing snowy grassland while fur-clad hunters crouch behind rocks around a small campfire",
    [["n", "NORTH AMERICA AND EURASIA, NEAR THE END OF THE LAST ICE AGE. MAMMOTHS, MASTODONS, GIANT SLOTHS, SABRE-TOOTHED CATS."],
     ["m", "Most of these giants vanish as humans spread and the ice retreats. Two big changes at once. Sorting out their shares is real scientific work, not a slogan."]]),
   P("IX.1-P4", 4, "HIST", "p4.jpg", "Ancient Mediterranean hillside: workers felling tall cedars with axes beside stacked logs and a ship being built on the shore",
    [["n", "THE ANCIENT MEDITERRANEAN: CEDAR FORESTS CUT FOR SHIPS, TEMPLES AND FARMLAND."],
     ["a", "Forests gone, thousands of years before any factory."]]),
   P("IX.1-P5", 5, "HIST", "p5.jpg", "Roman lead and silver smelting works at night: stone furnaces glowing orange, workers at bellows, smoke rising into a starry sky",
    [["n", "ROMAN LEAD AND SILVER SMELTING SENDS LEAD DUST INTO THE AIR. IT SETTLES ON GREENLAND AND IS FROZEN INTO THE ICE, LAYER BY LAYER, 2,000 YEARS AGO."],
     ["n", "WE WILL MEET THAT ICE AGAIN IN IX.3."]]),
   P("IX.1-P6", 6, "HIST", "p6.jpg", "A stark winter wilderness: a small turf-and-timber hut at the edge of a dark snowy forest, firelight glowing in the doorway",
    [["s", "But surely untouched nature was gentle and kind."],
     ["m", "Untouched nature is indifferent. Untreated water, a small infected cut, one failed harvest, a freeze with no fuel: any of these could kill."],
     ["a", "So people changed the land partly because staying alive meant changing it."]]),
   P("IX.1-P7", 7, "HIST", "p7.jpg", "A huge weathered mammoth skeleton half-buried in melting snow beside a retreating glacier, with a small band of hunters walking away in the distance",
    [["n", "AFTER THE GIANTS: BONES, OLD CAMPFIRES AND POLLEN IN LAKE MUD ARE THE EVIDENCE. EACH RECORDS PART OF THE STORY."],
     ["v", "When two causes overlap, hunting and a warming climate, the honest answer can be \"both, in shares we are still measuring\"."]]),
   P("IX.1-P8", 8, "LAB", "p8.jpg", "Soren, Rox, Avi and Dusty around a floating holographic timeline with small glowing icons of a mammoth, a flame, a tree and a metal ingot",
    [["s", "I accept the record. Humans were never outside nature."],
     ["v", "Good. Now hold on to that. Next we ask whether the climate itself ever sat still."],
     ["n", "CONSOLE: ENSEMBLE LAB · FOOTPRINT."]], "holocene")
  ],
  "2": [
   P("IX.2-P1", 1, "HIST", "p9.jpg", "London Thames Frost Fair at winter twilight: skaters on thick river ice, striped booths, an ox roasting on a spit, the dome of St Paul's",
    [["n", "LONDON, WINTERS BETWEEN THE 1600s AND 1814. THE THAMES FREEZES SOLID. FROST FAIRS: TENTS, SKATING, AN OX ROASTED ON THE ICE."],
     ["a", "A whole fair on a river? In London?"],
     ["v", "Several times. The last was in 1814. Later the river was changed too: new bridges, embankments, a faster flow."]], "holocene"),
   P("IX.2-P2", 2, "HIST", "p10.jpg", "Benjamin Franklin at a tall window in winter Paris, looking out at snow-covered streets under a reddish-grey haze",
    [["n", "JUNE 1783: THE LAKI FISSURE IN ICELAND OPENS AND POURS OUT SULPHUR GASES FOR EIGHT MONTHS. A DRY FOG SPREADS OVER EUROPE."],
     ["n", "THE WINTER OF 1783–84 IS BRUTALLY COLD. IN PARIS, BENJAMIN FRANKLIN WONDERS IN WRITING WHETHER THE HAZE AND THE COLD ARE CONNECTED."]]),
   P("IX.2-P3", 3, "HIST", "p11.jpg", "New England, June 1816: snow falling on green crops and a farmhouse garden while a farmer and children look up in disbelief",
    [["n", "APRIL 1815: TAMBORA, INDONESIA, ONE OF THE LARGEST ERUPTIONS IN RECORDED HISTORY."],
     ["n", "1816: SNOW IN JUNE IN NEW ENGLAND, FAILED HARVESTS ACROSS EUROPE AND NORTH AMERICA. A VOLCANO ON THE OTHER SIDE OF THE WORLD."]]),
   P("IX.2-P4", 4, "HIST", "p12.jpg", "A Norse farm in southern Greenland around AD 1100: turf longhouse, green pasture, sheep, a fjord with distant drift ice",
    [["n", "AROUND AD 950–1250: NORSE SETTLERS FARM IN GREENLAND."],
     ["s", "So parts of the north were mild enough for farming, with no factories at all."]]),
   P("IX.2-P5", 5, "HIST", "p13.jpg", "An Alpine village in the Little Ice Age: a huge glacier tongue advancing down the valley toward wooden chalets while villagers watch",
    [["n", "LATER, GLACIERS ADVANCE IN THE ALPS, AND NORSE GREENLAND IS ABANDONED."],
     ["v", "And notice: those swings were regional in different ways. That is part of what makes attribution hard."]]),
   P("IX.2-P6", 6, "HIST", "p14.jpg", "Abandoned Norse ruins in southern Greenland in a cold autumn, crumbling turf walls, sea ice in the fjord",
    [["n", "WHY THE NORSE LEFT IS DEBATED: COOLING, TRADE, SOIL, AND CHOICES ALL PLAY A PART."],
     ["a", "So even a ruin is not a simple thermometer."]]),
   P("IX.2-P7", 7, "HIST", "p15.jpg", "Green Sahara about 7,000 years ago: a lush oasis with lake, hippos, giraffes and acacias, and ochre rock art of swimmers and cattle on a cliff",
    [["n", "ABOUT 7,000 YEARS AGO THE SAHARA WAS GREEN: LAKES, HIPPOS, CROCODILES, CATTLE HERDERS. THEIR ROCK ART STILL SHOWS IT."],
     ["m", "The cause is the orbital wobble from Chapter VIII: northern summers got more sunlight, and the monsoon reached farther north. Then the wobble moved on, and the desert returned."]], "holocene"),
   P("IX.2-P8", 8, "LAB", "p16.jpg", "Crew debate: Rox overlays a second glowing line on a holographic wavy temperature line while Avi, Dusty and Soren compare",
    [["a", "If the baseline is always moving, how do you tell a new push from the old swings?"],
     ["v", "That is the right question. You need long records, several of them, and honest error bars."],
     ["s", "And a model that can reproduce the swings first."],
     ["f", "I reproduced a swing once. On a rope. Into a pond."],
     ["n", "CONSOLE: ENSEMBLE LAB · NATURAL SWINGS."]], "holocene")
  ],
  "3": [
   P("IX.3-P1", 1, "HIST", "p17.jpg", "Clair Patterson in the 1960s in a white clean-room suit examining a translucent Greenland ice-core cylinder under an inspection lamp",
    [["n", "CHAPTER I PROMISED A SECOND FIGHT. HERE IT IS. CLAIR PATTERSON, WHO DATED EARTH, NOW MEASURES LEAD IN GREENLAND ICE."],
     ["n", "TO SEE TINY AMOUNTS HE MUST KEEP EVERY TRACE OF OUTSIDE LEAD OUT OF HIS LAB, AS HE DID IN THE 1950s."]]),
   P("IX.3-P2", 2, "LAB", "p18.jpg", "A long glowing holographic Greenland ice core floating across Deep Time Control, with a faint amber band and a brighter band near one end, examined by the crew and Soren",
    [["v", "Look: a small lead rise in Roman times, a fall after Rome, then a steep climb in the twentieth century."],
     ["a", "So the ice remembers Roman smelters and modern engines."],
     ["s", "A clean measurement with a clear fingerprint. I like it."],
     ["n", "LEADED PETROL IS LATER PHASED OUT, AND MEASURED LEAD IN PEOPLE'S BLOOD FALLS."]], "lead"),
   P("IX.3-P3", 3, "HIST", "p19.jpg", "Charles Keeling at night on the dark lava slopes of Mauna Loa under Pacific stars, adjusting a glass sampling flask beside an analyser",
    [["n", "1958: CHARLES DAVID KEELING BEGINS MEASURING CARBON DIOXIDE AT MAUNA LOA, FAR FROM CITIES."],
     ["n", "THE RECORD SHOWS A YEARLY WIGGLE, THE NORTHERN FORESTS BREATHING IN AND OUT, RIDING ON A STEADY RISE: ABOUT 315 PARTS PER MILLION THEN, OVER 420 TODAY."]], "keeling"),
   P("IX.3-P4", 4, "LAB", "p20.jpg", "Earth from space with sunbeams, glowing ocean conveyor currents, cloud decks, a volcano plume, ice and forests",
    [["s", "Then CO₂ is the planet's thermostat."],
     ["v", "It is a real player. You saw in Chapter IV how it absorbs infrared. But it is one part of an open system."],
     ["m", "Sunlight varies. Oceans store and move heat over centuries. Water vapour is the largest greenhouse gas. Clouds can cool or warm. Volcanoes shade. Land use changes how much light the ground reflects. All of these feed back on each other."]]),
   P("IX.3-P5", 5, "HIST", "p21.jpg", "Antarctic ice-core drilling station: scientists in red parkas lift a long ice core beside a drill rig and dome under a pale polar sky",
    [["n", "ANTARCTIC ICE CORES FROM VOSTOK AND EPICA REACH BACK ABOUT 800,000 YEARS."],
     ["n", "COMING OUT OF ICE AGES, THE TEMPERATURE OFTEN RISES CENTURIES BEFORE CO₂ FOLLOWS, AS WARMING OCEANS RELEASE GAS. CO₂ THEN ACTS AS A FEEDBACK THAT AMPLIFIES THE WARMING. CAUSE AND EFFECT RUN BOTH WAYS."]], "icecore"),
   P("IX.3-P6", 6, "HIST", "p22.jpg", "Ordovician glacial sea about 445 million years ago: ice along a barren shore, trilobites and nautiloids in clear shallow water",
    [["n", "ABOUT 445 MILLION YEARS AGO, AN ICE AGE GRIPS EARTH WHILE CO₂ IS ESTIMATED AT SEVERAL THOUSAND PARTS PER MILLION, MANY TIMES TODAY'S LEVEL."],
     ["s", "So the relationship is not a single dial."],
     ["v", "Not a single dial. Not irrelevant either. The interesting part is working out how much each factor does, and how sure we are."]], "deeptime"),
   P("IX.3-P7", 7, "LAB", "p23.jpg", "Soren and Rox face each other across a holographic diagram of coupled feedback loops around a small glowing Earth, with Avi and Dusty watching",
    [["v", "Pull one loop, and the others move. That is what \"coupled\" means."],
     ["s", "Then how do you ever isolate one cause?"],
     ["a", "Maybe you don't isolate it. Maybe you measure how strongly each loop answers."],
     ["n", "CONSOLE: ENSEMBLE LAB · COUPLED EARTH."]], "deeptime")
  ],
  "4": [
   P("IX.4-P1", 1, "LAB", "p24.jpg", "Soren presents a floating holographic curve rising smoothly into a single clean line while Rox, Avi and Dusty look on skeptically",
    [["s", "Here is the sea level at the Maldives in 2250. The model is clear."],
     ["a", "Clear like a straight line. Where are the error bars?"],
     ["v", "Let's put it next to a different forecast."]]),
   P("IX.4-P2", 2, "HIST", "p25.jpg", "Navy meteorologist on an aircraft carrier bridge at dusk briefing officers and pilots around a chart table with storm radar and a widening forecast cone",
    [["n", "A NAVY METEOROLOGIST BRIEFS A CARRIER GROUP BEFORE A CRITICAL MISSION. THE FORECAST IS 72 HOURS OUT."],
     ["n", "HE HEDGES: THE STORM'S TRACK SITS INSIDE A CONE THAT WIDENS WITH EVERY HOUR, BECAUSE THE ATMOSPHERE IS A CHAOTIC FLUID."]], "cone"),
   P("IX.4-P3", 3, "LAB", "p26.jpg", "A split hologram: a jittery day-to-day trace on the left and a smoother long-term average curve with a shaded band on the right, with Soren gesturing",
    [["s", "But climate is not weather. Predicting Tuesday's rain is hard; predicting that next winter will be colder than next summer is easy."],
     ["v", "Fair point, and a good one. Averages can be more predictable than single days."],
     ["a", "So the question isn't \"can we predict anything\", it's \"how well, how far, and with what error bar\"."]], "cone"),
   P("IX.4-P4", 4, "HIST", "p27.jpg", "A living Maldives coral atoll from the air with a turquoise lagoon and reef rim, and an underwater cutaway of growing coral and moving sand",
    [["n", "CORAL ATOLLS ARE LIVING LANDFORMS. REEFS GROW, WAVES MOVE SAND, ISLANDS SHIFT, GROW OR SHRINK."],
     ["m", "Sea level is measured against land that is itself moving. A good forecast has to include both."]]),
   P("IX.4-P5", 5, "LAB", "p28.jpg", "The crew and Soren around a holographic chart of model lines, with glowing dials along the console",
    [["v", "Over a century, models must guess things we don't measure well: how clouds will change, how the deep ocean mixes heat, and what technology and choices people will make."],
     ["s", "Small honest changes inside the error bars, and the fan spreads wide."],
     ["f", "My forecast for dinner has error bars too. Large ones."]], "cone"),
   P("IX.4-P6", 6, "LAB", "p29.jpg", "A quiet moment at the window: Soren holds his tablet half closed, thoughtful, with Rox, Avi and Dusty beside him and Earth at the day-night line",
    [["m", "A writer once warned that when a scientific idea turns into a creed, with an Eden, a sin, a prophecy and a heresy, it stops being science."],
     ["s", "And science is the belief in the ignorance of experts."],
     ["v", "Exactly. Real science lives on error bars, on tests that could prove it wrong, and on the nerve to say \"we don't know yet\"."],
     ["a", "So I don't have to pick a side tonight. I have to check the evidence."],
     ["n", "GAUGE 9: OPEN-SYSTEM FEEDBACKS: ONLINE."]])
  ]
 },
 "firmware": {
  "v9.1": [
   { "k": "NEW", "t": "Human footprint before industry: megafauna losses, fire-stick burning, forest clearing, Roman lead in Greenland ice." },
   { "k": "KEPT", "t": "Chapter VIII: ice cores and orbital cycles record past climates." }
  ],
  "v9.2": [
   { "k": "NEW", "t": "Holocene swings: Green Sahara, Medieval warmth, Little Ice Age, Laki 1783, Tambora 1815." },
   { "k": "NEW", "t": "Baseline: a climate record always moves; separating a new push from old swings needs long records and error bars." }
  ],
  "v9.3": [
   { "k": "NEW", "t": "Clean measurements: Patterson's lead in ice; Keeling's CO₂ curve with its yearly wiggle." },
   { "k": "NEW", "t": "Ice-core lags: coming out of ice ages, temperature often leads CO₂ by centuries; CO₂ then amplifies the warming." }
  ],
  "v9.4": [
   { "k": "NEW", "t": "Forecast horizon: uncertainty grows with lead time; ensembles show the spread between model runs." },
   { "k": "NEW", "t": "Science vs. creed: a claim stays scientific while it carries error bars and can be tested." }
  ]
 },
 "stable": [
  "Always part of the planet: people changed landscapes, animals and air long before factories.",
  "The restless Holocene: climate swung for centuries at a time within human history.",
  "Clean measurements, open systems: precise records exist, and Earth couples many feedbacks.",
  "Error bars vs. creed: forecasts carry uncertainty that grows with the horizon.",
  "Offline: all Chapter IX files, consoles and Field Surveys are saved on this device.",
  "NEXT: Chapter X. ROX ASKS for Chapter IX is open."
 ]
};
  root.RTP_CH9_DATA = D;
})(typeof window !== 'undefined' ? window : globalThis);
