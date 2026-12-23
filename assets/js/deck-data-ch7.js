/* PLANET MANUAL cards, Chapter VII. */
(function(root){
  'use strict';
  var add = [
  {"id": "c7.1", "ch": 7, "sub": "VII.1", "kind": "record", "title": "Coriolis effect", "plain": "On a spinning planet, moving air appears to curve sideways: to the right in the Northern Hemisphere and to the left in the Southern Hemisphere.", "eq": "", "who": "", "bonus": false},
  {"id": "c7.2", "ch": 7, "sub": "VII.1", "kind": "equation", "title": "Coriolis parameter", "plain": "f = 2Ω sin φ. It is zero at the equator and largest at the poles, so storms do not spin near the equator.", "eq": "f = 2\\Omega \\sin \\varphi", "who": "", "bonus": false},
  {"id": "c7.3", "ch": 7, "sub": "VII.1", "kind": "record", "title": "Coriolis, 1835", "plain": "Gaspard-Gustave de Coriolis worked out the sideways effect in rotating machinery. Later scientists used it to explain winds and currents.", "eq": "", "who": "", "bonus": false},
  {"id": "c7.4", "ch": 7, "sub": "VII.1", "kind": "record", "title": "Hockey rink", "plain": "A puck slid across a rink looks straight to someone standing still, but curved to someone spinning with the ice. Same path, different viewpoint.", "eq": "", "who": "", "bonus": false},
  {"id": "c7.5", "ch": 7, "sub": "VII.2", "kind": "record", "title": "Hadley cell", "plain": "Air rises near the equator, flows poleward aloft, sinks near 30° north and south, and returns toward the equator near the ground.", "eq": "", "who": "", "bonus": false},
  {"id": "c7.6", "ch": 7, "sub": "VII.2", "kind": "record", "title": "Trade winds", "plain": "The surface return flow of the Hadley cell, bent westward by the Coriolis effect.", "eq": "", "who": "", "bonus": false},
  {"id": "c7.7", "ch": 7, "sub": "VII.2", "kind": "record", "title": "Deserts at 30°", "plain": "Sinking air warms and dries, so the great deserts line up near 30° north and south.", "eq": "", "who": "", "bonus": false},
  {"id": "c7.8", "ch": 7, "sub": "VII.2", "kind": "equation", "title": "Desert latitude", "plain": "Desert latitude ≈ 30° × H^0.25 ÷ √R, where R is rotation and H is equator-to-pole heating, both compared with Earth.", "eq": "\\varphi_d \\approx 30^\\circ\\, H^{0.25}/\\sqrt{R}", "who": "", "bonus": false},
  {"id": "c7.9", "ch": 7, "sub": "VII.2", "kind": "record", "title": "Hadley, 1735", "plain": "George Hadley explained the trade winds, but his paper was largely overlooked for decades.", "eq": "", "who": "", "bonus": false},
  {"id": "c7.10", "ch": 7, "sub": "VII.3", "kind": "record", "title": "Thermohaline circulation", "plain": "Cold, salty water is dense and sinks near the poles, driving a slow deep circulation.", "eq": "", "who": "", "bonus": false},
  {"id": "c7.11", "ch": 7, "sub": "VII.3", "kind": "equation", "title": "Seawater density", "plain": "ρ = 1027 − 0.15(T − 10) + 0.78(S − 35) kg/m³. Colder and saltier water is denser.", "eq": "\\rho = 1027 - 0.15(T - 10) + 0.78(S - 35)", "who": "", "bonus": false},
  {"id": "c7.12", "ch": 7, "sub": "VII.3", "kind": "record", "title": "Stommel, 1961", "plain": "Henry Stommel's simple box model showed that the deep circulation can have two different stable states.", "eq": "", "who": "", "bonus": false},
  {"id": "c7.13", "ch": 7, "sub": "VII.3", "kind": "record", "title": "Broecker, 1987", "plain": "Wallace Broecker named the great ocean conveyor, a global loop that takes about a thousand years.", "eq": "", "who": "", "bonus": false},
  {"id": "c7.14", "ch": 7, "sub": "VII.3", "kind": "record", "title": "Sudden Chill", "plain": "About 12,900 years ago the North Atlantic region suddenly cooled. This Cold Case closes in Chapter VIII.", "eq": "", "who": "", "bonus": false},
  {"id": "c7.15", "ch": 7, "sub": "VII.4", "kind": "record", "title": "Southern Oscillation", "plain": "Gilbert Walker found in the 1920s that air pressure seesaws between the western and eastern Pacific.", "eq": "", "who": "", "bonus": false},
  {"id": "c7.16", "ch": 7, "sub": "VII.4", "kind": "record", "title": "El Niño", "plain": "The trade winds weaken, warm water and rain shift east, the Peru coast gets wet, and Australia and Indonesia get dry.", "eq": "", "who": "", "bonus": false},
  {"id": "c7.17", "ch": 7, "sub": "VII.4", "kind": "record", "title": "La Niña", "plain": "The trade winds strengthen, warm water piles up in the west, and the eastern Pacific is cooler and drier than normal.", "eq": "", "who": "", "bonus": false},
  {"id": "c7.18", "ch": 7, "sub": "VII.4", "kind": "record", "title": "Bjerknes, 1969", "plain": "Jacob Bjerknes linked El Niño to the Southern Oscillation through a feedback between the ocean and the winds.", "eq": "", "who": "", "bonus": false},
  {"id": "c7.19", "ch": 7, "sub": "VII.4", "kind": "record", "title": "Weather and climate", "plain": "Weather is what happens over days. Climate is the pattern over decades. El Niño is a climate swing lasting months.", "eq": "", "who": "", "bonus": false},
  {"id": "c7.20", "ch": 7, "sub": "VII.3", "kind": "record", "title": "London and Labrador", "plain": "London is milder than Labrador at a similar latitude because ocean currents carry warm water north-east across the Atlantic.", "eq": "", "who": "", "bonus": false}
  ];
  if (root.RTP_DECK) root.RTP_DECK.cards = root.RTP_DECK.cards.concat(add);
})(typeof window !== 'undefined' ? window : globalThis);
