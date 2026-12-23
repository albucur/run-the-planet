/* ROX ASKS shared configuration (all chapters). */
(function (root) {
  'use strict';
  root.RTP_RIDE_CONFIG = {
    fuel: 100, hintCost: 25, hintCap: 0.5,
    weights: { gate: 0.4, parts: 0.6 },           // items with numeric parts: tool/commit/bug/plan gate 40%, numbers 60%
    splash: { ms: 2500, fadeIn: 300, zoomEnd: 2100 },
    tierYears: { 1: 10 / 365.25, 2: 1e5, 3: 3e8, 4: 7e8 }, // spiral zooms from "now" (1 day) to the tier's timescale
    guard: { minN: 1, minC: 1, minArgueT4: 1 },
    unitsLine: 'Units, {LEARNER}.'
  };
})(window);
