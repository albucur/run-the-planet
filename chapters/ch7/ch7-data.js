/* Chapter VII copy: story panels, file headers, FIRMWARE NOTES, SYSTEM STABLE card. Learner name is substituted at render time. */
(function(root){
  function P(id, n, type, img, alt, lines, tri) { var p = { id: id, n: n, type: type, img: img, alt: alt, lines: lines.map(function (x) { return { s: x[0], t: x[1] }; }) }; if (tri) p.trilobite = tri; return p; }
  var D = {
 "lessons": {
  "1": { "title": "Why Winds Bend", "q": "On a spinning planet, why does anything moving north or south appear to curve?",
    "hook": "Coriolis works out the sideways effect for rotating machinery (1835); it turns out to steer every storm.",
    "constraint": "on a spinning planet, moving air keeps its eastward speed while the ground beneath it spins at a different speed, so the air appears to curve sideways." },
  "2": { "title": "Trade Winds and the 30° Deserts", "q": "Hot air rises at the equator. Where does it come down, and why is the ground there so dry?",
    "hook": "Hadley explains the trade winds (1735); the great deserts line up along about 30° north and south.",
    "constraint": "air rises at the equator, moves poleward aloft, and sinks at about 30° north and south, where the sinking dry air makes deserts." },
  "3": { "title": "The Ocean Conveyor", "q": "Cold, salty water sinks near the poles. What drives a current that takes about a thousand years to go round?",
    "hook": "Stommel's box model finds two stable states (1961); Broecker names the great ocean conveyor (1987). Cold Case opens.",
    "constraint": "cold, salty water is dense and sinks near the poles, and that sinking pulls a slow deep current around the world's oceans." },
  "4": { "title": "When the Pacific Sloshes", "q": "Why do trade winds sometimes weaken, and how does that move rain across half the planet?",
    "hook": "Gilbert Walker's Southern Oscillation (1920s) and Bjerknes's El Niño link (1969).",
    "constraint": "when the Pacific trade winds weaken, warm water and rain shift east; when they strengthen, warm water piles up in the west." }
 },
 "story": {
  "1": [
   P("VII.1-P1", 1, "LAB", "p1.jpg", "The learner, Rox and Dusty stand at the big window looking at Earth, where a great white storm spiral curls over the ocean", [
    ["n", "OXYGEN & OZONE: STABLE. OCEAN & AIR CIRCULATION: OFFLINE. ERA: EVERY DAY, AND OVER THOUSANDS OF YEARS."],
    ["a", "That storm is spinning. Why doesn't the wind just blow straight?"],
    ["v", "Because the planet under it is spinning too."]]),
   P("VII.1-P2", 2, "LAB", "p2.jpg", "The learner, Rox and Dusty stand around a large round spinning platform holding a small glowing globe", [
    ["f", "I rolled a ball straight across this turntable. It curved. The turntable is haunted."],
    ["v", "Not haunted. You watched from the spinning platform, so the straight path looked curved."],
    ["a", "So the bend is in the point of view?"]], { x: 0.9, y: 0.88, w: 0.07, h: 0.1 }),
   P("VII.1-P3", 3, "HIST", "p17.jpg", "An engineer in an 1830s coat studies a large rotating water wheel and spinning machinery with brass gears in a workshop", [
    ["n", "1835. GASPARD-GUSTAVE DE CORIOLIS WORKS OUT THE SIDEWAYS EFFECT IN ROTATING MACHINERY SUCH AS WATER WHEELS."],
    ["n", "A century later, scientists realise the same effect steers winds and ocean currents across the whole planet."]]),
   P("VII.1-P4", 4, "LAB", "p4.jpg", "View from orbit of one huge spiral cyclone with a clear eye over the deep blue ocean", [
    ["n", "CORIOLIS PARAMETER: f = 2Ω sin φ. IT IS ZERO AT THE EQUATOR AND LARGEST AT THE POLES."],
    ["a", "Zero at the equator? So storms near the equator don't spin."],
    ["v", "Right. That is why hurricanes form a few degrees away from it, never right on it."]]),
   P("VII.1-P5", 5, "LAB", "p3.jpg", "The learner traces glowing curved paths on a floating holographic Earth while Rox points and Dusty holds a small spinning wheel", [
    ["v", "Air moving toward a pole keeps the eastward speed it had. The ground under it moves slower, so the air runs ahead, to the east."],
    ["a", "Like passing a slower skater on the outside and drifting wide."],
    ["n", "CONSOLE: SPIN TABLE. SET THE SPIN AND THE HEATING."]]),
   P("VII.1-P6", 6, "LAB", "p25.jpg", "The learner slides a hockey puck across an ice rink, leaving a glowing curved trail, while Rox and Dusty watch", [
    ["a", "Hockey on a spinning rink. Straight shot, curved trail."],
    ["f", "I call it the banana slapshot."],
    ["v", "Call it Coriolis. Then drop the analogy and keep the physics."]])
  ],
  "2": [
   P("VII.2-P1", 1, "LAB", "p5.jpg", "The crew watch a floating holographic Earth with glowing arrows of steady winds streaming toward the equator", [
    ["n", "FILE VII.1: LOGGED. QUESTION: HOT AIR RISES AT THE EQUATOR. WHERE DOES IT COME DOWN?"],
    ["f", "Sailors loved these winds. Steady, reliable, always blowing the same way."],
    ["v", "The trade winds. They blow toward the equator and bend west."]]),
   P("VII.2-P2", 2, "HIST", "p18.jpg", "An English gentleman scholar of the 1730s in a wig and long coat stands beside a desk globe and a model sailing ship", [
    ["n", "1735. GEORGE HADLEY EXPLAINS THE TRADE WINDS: AIR RISES NEAR THE EQUATOR AND FLOWS BACK TOWARD IT NEAR THE GROUND."],
    ["a", "And the spin bends that flow west. Trade winds."],
    ["v", "Rising, flowing, sinking, returning. One loop."]]),
   P("VII.2-P3", 3, "LAB", "p23.jpg", "Old wooden sailing ships with full white sails crossing a blue tropical ocean under steady winds and towering cumulus clouds", [
    ["n", "TRADE WINDS CARRIED SAILING SHIPS WEST ACROSS THE TROPICAL ATLANTIC AND PACIFIC FOR CENTURIES."],
    ["f", "Great for going west. Terrible for getting home."],
    ["v", "Which is why the return routes went farther north, into the westerlies."]]),
   P("VII.2-P4", 4, "LAB", "p6.jpg", "Towering white equatorial thunderclouds rising over a warm tropical ocean at golden hour", [
    ["n", "AT THE EQUATOR, WARM MOIST AIR RISES, COOLS, AND DROPS HEAVY RAIN. TROPICAL RAIN BELTS SIT THERE."],
    ["a", "Rising air rains. So sinking air must be dry."],
    ["v", "Exactly. Now find where it sinks."]]),
   P("VII.2-P5", 5, "LAB", "p8.jpg", "The crew around a floating holographic Earth showing glowing looped circulation cells rising at the equator", [
    ["n", "HADLEY CELL: RISING AT THE EQUATOR, SINKING AT ABOUT 30° NORTH AND SOUTH."],
    ["v", "Sinking air warms and dries. Where it lands, rain is rare."],
    ["a", "So the deserts are where the sky comes down."]]),
   P("VII.2-P6", 6, "LAB", "p7.jpg", "Vast golden sand dunes and dry cracked desert ground under a blazing sun", [
    ["n", "THE SAHARA, ARABIAN, AND AUSTRALIAN DESERTS, AND OTHERS, LINE UP NEAR 30° NORTH AND SOUTH."],
    ["f", "A desert made by falling air. I'd have guessed sand."],
    ["v", "Sand is what is left when the rain never comes."]])
  ],
  "3": [
   P("VII.3-P1", 1, "LAB", "p9.jpg", "The crew look at a floating holographic Earth wrapped in glowing looping ocean currents, warm orange at the surface and cold blue in the deep", [
    ["n", "FILE VII.2: LOGGED. QUESTION: WHAT DRIVES A CURRENT THAT TAKES ABOUT A THOUSAND YEARS TO GO ROUND?"],
    ["a", "The ocean has weather too? Slow weather."],
    ["v", "Very slow. And driven by density."]]),
   P("VII.3-P2", 2, "HIST", "p19.jpg", "An oceanographer of the early 1960s studies two glass tanks of water connected by tubes on a laboratory bench", [
    ["n", "1961. HENRY STOMMEL BUILDS A SIMPLE BOX MODEL OF THE OCEAN, WITH WARM AND COLD, FRESH AND SALTY WATER."],
    ["n", "The model has two stable states: the deep current can run one way, or the other."]]),
   P("VII.3-P3", 3, "HIST", "p20.jpg", "A scientist of the late 1980s with glasses stands beside a large globe painted with glowing looping ocean currents", [
    ["n", "1987. WALLACE BROECKER NAMES THE GREAT OCEAN CONVEYOR: A GLOBAL LOOP OF SURFACE AND DEEP CURRENTS."],
    ["a", "One loop around the whole world ocean."],
    ["v", "About a thousand years for a full lap."]]),
   P("VII.3-P4", 4, "LAB", "p10.jpg", "A cold polar sea with pale sea ice, where a dark plume of dense cold water sinks from the surface into the deep ocean", [
    ["n", "NEAR THE POLES, WATER COOLS. SEA ICE FORMS AND LEAVES SALT BEHIND, SO THE WATER GETS COLDER AND SALTIER."],
    ["v", "Cold and salty means dense. Dense water sinks."],
    ["a", "And sinking water has to be replaced, so surface water flows in."]]),
   P("VII.3-P5", 5, "LAB", "p11.jpg", "The crew watch a glowing ribbon like a conveyor belt looping through the oceans, orange near the surface and blue in the deep", [
    ["n", "DENSITY OF SEAWATER, LINEARISED: ρ = 1027 − 0.15(T − 10) + 0.78(S − 35), IN kg/m³."],
    ["a", "Colder adds density. Saltier adds density. Both push water down."],
    ["v", "Thermo for heat, haline for salt: thermohaline circulation."]]),
   P("VII.3-P6", 6, "LAB", "p12.jpg", "A sudden cold snap over a snowy northern landscape with frozen lakes and ice sheets under a cold blue twilight sky", [
    ["n", "COLD CASE OPENED: THE SUDDEN CHILL. ABOUT 12,900 YEARS AGO, THE NORTH ATLANTIC REGION SUDDENLY COOLED."],
    ["f", "Right when the world was warming out of the ice age. Rude."],
    ["v", "One suspect: a flood of fresh water slowing the conveyor. The case closes in Chapter VIII."]])
  ],
  "4": [
   P("VII.4-P1", 1, "LAB", "p13.jpg", "The crew study a floating holographic Pacific Ocean seen from above, with a warm glowing pool of water in the west", [
    ["n", "FILE VII.3: LOGGED. QUESTION: WHY DO TRADE WINDS SOMETIMES WEAKEN?"],
    ["a", "Warm pool in the west, cool water in the east. The trade winds push warm water west."],
    ["v", "And that pile of warm water feeds huge rainstorms."]]),
   P("VII.4-P2", 2, "HIST", "p21.jpg", "A British scientist of the 1920s in a suit stands in an observatory office beside brass barometers and a large wall map", [
    ["n", "1920s. GILBERT WALKER FINDS THAT AIR PRESSURE SEESAWS BETWEEN THE WESTERN AND EASTERN PACIFIC: THE SOUTHERN OSCILLATION."],
    ["f", "A seesaw made of air. I'd ride it."],
    ["v", "He was trying to forecast the monsoon rains."]]),
   P("VII.4-P3", 3, "HIST", "p22.jpg", "A meteorologist of the late 1960s studies a large glowing wall display of the Pacific Ocean with warm and cool water regions", [
    ["n", "1969. JACOB BJERKNES LINKS THE SOUTHERN OSCILLATION TO EL NIÑO, THE WARMING OF THE EASTERN PACIFIC."],
    ["n", "Weaker winds, warmer east, which weakens the winds more: a feedback loop."]]),
   P("VII.4-P4", 4, "LAB", "p14.jpg", "Dusty looks puzzled holding two blank sticky notes of different colours, while Rox calmly raises a finger and the learner grins", [
    ["f", "El Niño is just a weird week of weather, right?"],
    ["v", "Weather is what happens over days. Climate is the pattern over decades. El Niño shifts the pattern for months to a year."],
    ["f", "So it's a climate swing made of weather. Got it."],
    ["a", "Dusty got it. Log that."]]),
   P("VII.4-P5", 5, "LAB", "p15.jpg", "A swaggering figure with a round glass-dome head full of fog sits beside a warm glowing Pacific hologram while the crew react", [
    ["n", "CAMEO: HOTHOUSE. \"IS IT WARM IN HERE, OR IS IT ME? IT'S ME.\""],
    ["f", "He brought the heatwave. Naturally he did."],
    ["v", "El Niño years often rank among the warmest years worldwide because that warm Pacific surface water releases extra heat into the air."]]),
   P("VII.4-P6", 6, "LAB", "p16.jpg", "The crew stand together at the big window looking at a calm Earth with Pacific cloud bands in warm golden sunrise light", [
    ["n", "OCEAN & AIR CIRCULATION: STABLE. GAUGE 7 ONLINE."],
    ["a", "Spin bends the wind, wind moves the water, water moves the heat."],
    ["v", "And every piece follows from the spin. Next: wobbles and ice."]])
  ]
 },
 "firmware": {
  "v7.1": [
   { "k": "NEW", "t": "Coriolis effect: on a spinning planet, moving air appears to curve sideways, to the right in the north and to the left in the south." },
   { "k": "NEW", "t": "Coriolis parameter f = 2Ω sin φ: zero at the equator, largest at the poles." },
   { "k": "KEPT", "t": "Chapter VI: oxygen built the ozone shield." }
  ],
  "v7.2": [
   { "k": "NEW", "t": "Hadley cells: air rises at the equator and sinks at about 30° north and south." },
   { "k": "NEW", "t": "Sinking air is dry, so the great deserts line up near 30°. Faster spin makes narrower cells." }
  ],
  "v7.3": [
   { "k": "NEW", "t": "Thermohaline circulation: cold, salty, dense water sinks near the poles and drives a deep current." },
   { "k": "NEW", "t": "Stommel (1961) found two stable states; Broecker (1987) named the great ocean conveyor. Cold Case opened: The Sudden Chill." }
  ],
  "v7.4": [
   { "k": "NEW", "t": "Walker (1920s) found the Southern Oscillation; Bjerknes (1969) linked it to El Niño." },
   { "k": "FIX", "t": "Weather is days; climate is decades. El Niño and La Niña shift rain across the Pacific. Next: Chapter VIII, Wobbles and Ice." }
  ]
 },
 "stable": [
  "Why winds bend: on a spinning planet, moving air appears to curve sideways, and f = 2Ω sin φ sets how strong the bend is.",
  "Hadley cells: air rises at the equator and sinks near 30° north and south, where the dry sinking air makes deserts.",
  "The ocean conveyor and the Pacific slosh: dense polar water drives the deep circulation, and changing trade winds shift rain across the Pacific.",
  "Offline: all Chapter VII files, consoles and Field Surveys are saved on this device.",
  "NEXT: Chapter VIII · Wobbles and Ice. ROX ASKS for Chapter VII is open."
 ]
};
  root.RTP_CH7_DATA = D;
})(typeof window !== 'undefined' ? window : globalThis);
