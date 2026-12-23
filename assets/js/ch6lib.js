/* Run the Planet · Chapter VI shared library (pure: no DOM; loads in node for tests/verify_answers.py).
   Oxygen ledger model for the OXYGEN LEDGER console and the Chapter VI surveys. Seeded with RTP_CH1.rng.
   Time t: billions of years after 2.8 billion years ago (0 = 2.8 Ga ago, 1.0 = 1.8 Ga ago). Oxygen O in PAL (1 PAL = today's level).
   Ledger: cyanobacteria make oxygen; dissolved iron and volcanic gases soak it up until they run out; burial of organic carbon
   lets oxygen escape into the air. When oxygen rises, methane (a greenhouse gas) is destroyed. */
(function (root) {
  'use strict';
  var L1 = root.RTP_CH1;
  var C = {
    source_PAL_per_Gyr: 0.12,    // net oxygen source at 1.0 x today, in PAL per billion years
    iron_capacity_PAL: 0.03,    // oxygen the dissolved-iron sink can absorb at 1.0 x
    volc_capacity_PAL: 0.02,    // oxygen the volcanic-gas sink can absorb at 1.0 x
    volc_share: 0.6,            // share of the oxygen left after iron that volcanic gases take while they last
    start_O_PAL: 1e-7,
    warm_with_methane_C: 14,
    cold_without_methane_C: -6,
    half_methane_PAL: 1e-5,
    methane_power: 1.5,
    thermostat_Gyr: 0.1,        // CO2 thermostat restores the lost methane warmth over about 100 million years
    ice_below_C: 0,
    goal_lo_PAL: 0.002, goal_hi_PAL: 0.05,
    fast_rise_PAL_per_10Myr: 0.03,
    ozone_on_PAL: 0.01,
    storm_goal_PAL: 0.5,
    o2_half_destroy_PAL: 1e-3,
    air_O2_mol: 3.7e19,
    net_prod_Tmol_yr: 10,
    cloud_year: 1968, margulis_year: 1967, farquhar_year: 2000
  };
  function methane(O) { return 1 / (1 + Math.pow(O / C.half_methane_PAL, C.methane_power)); }
  /* o: {P source (x today), Fe iron sink size, V volcanic sink size, iron (false = BREAK ONE RULE: no iron in the ocean), storm } */
  function simulate(o) {
    o = o || {};
    var P = o.P === undefined ? 1 : o.P, FeS = o.Fe === undefined ? 1 : o.Fe, V = o.V === undefined ? 1 : o.V;
    var src = P * C.source_PAL_per_Gyr * (o.storm ? 1 : 1);
    var Fe = o.iron === false ? 0 : C.iron_capacity_PAL * FeS, Vg = C.volc_capacity_PAL * V;
    var O = C.start_O_PAL, R = 0, dt = 0.0005, t = 0, out = [];
    while (t <= 1.0 + 1e-9) {
      var M = methane(O), T = C.cold_without_methane_C + (C.warm_with_methane_C - C.cold_without_methane_C) * M + R;
      out.push({ t: t, age: 2.8 - t, O: O, M: M, T: T, Fe: Fe, Vg: Vg, ozone: O / (O + C.ozone_on_PAL) });
      var gen = src * dt;
      if (Fe > 0) { var take = Math.min(Fe, gen); Fe -= take; gen -= take; }
      if (gen > 0 && Vg > 0) { var tv = Math.min(Vg, gen * C.volc_share); Vg -= tv; gen -= tv; }
      O = Math.max(1e-8, O + gen);
      R += ((C.warm_with_methane_C - C.cold_without_methane_C) * (1 - M) - R) * dt / C.thermostat_Gyr;
      t += dt;
    }
    return out;
  }
  function score(s) {
    var n = s.length, ice = 0, mn = Infinity, mx = -Infinity, rise = 0, ironGone = null, o2rise = null, ozMin = 1, ozFormed = false;
    var w = Math.round(0.01 / 0.0005);
    for (var i = 0; i < n; i++) {
      var p = s[i];
      if (p.T < C.ice_below_C) ice++;
      mn = Math.min(mn, p.T); mx = Math.max(mx, p.T);
      var j = Math.min(n - 1, i + w);
      rise = Math.max(rise, (s[j].O - p.O) / 0.01);
      if (ironGone === null && p.Fe <= 0) ironGone = p.t;
      if (o2rise === null && p.O >= 1e-4) o2rise = p.t;
    }
    var end = s[n - 1];
    return { endO: end.O, endT: end.T, minT: mn, maxT: mx, iceFrac: ice / n, maxRise: rise, ironGoneT: ironGone, riseT: o2rise,
      startO: s[0].O, ozoneEnd: end.ozone };
  }
  /* Console missions. kind: 'ledger' (reach the goal band), 'rule' (Break One Rule), 'storm' (STORM MODE). */
  var MISSIONS = {
    '1-M1': { kind: 'ledger', start: { P: 0.2, Fe: 1.0, V: 1.0 } },
    '1-M2': { kind: 'ledger', start: { P: 0.5, Fe: 2.0, V: 1.0 } },
    '1-M3': { kind: 'ledger', start: { P: 0.2, Fe: 1.5, V: 1.5 } },
    '1-M4': { kind: 'rule', start: { P: 1.0, Fe: 1.0, V: 1.0 } },
    '2-M1': { kind: 'ledger', start: { P: 1.6, Fe: 0.5, V: 1.0 } },
    '2-M2': { kind: 'ledger', start: { P: 0.3, Fe: 0.5, V: 0.5 } },
    '2-M3': { kind: 'ledger', start: { P: 2.0, Fe: 1.0, V: 0.5 } },
    '2-M4': { kind: 'rule', start: { P: 1.0, Fe: 1.0, V: 1.0 } },
    '3-M1': { kind: 'ledger', start: { P: 2.4, Fe: 1.0, V: 1.0 } },
    '3-M2': { kind: 'ledger', start: { P: 0.4, Fe: 1.5, V: 1.0 } },
    '3-M3': { kind: 'ledger', start: { P: 1.8, Fe: 0.5, V: 1.5 } },
    '3-M4': { kind: 'rule', start: { P: 1.0, Fe: 1.0, V: 1.0 } },
    '4-M1': { kind: 'ledger', start: { P: 0.3, Fe: 1.2, V: 1.0 } },
    '4-M2': { kind: 'ledger', start: { P: 2.2, Fe: 1.5, V: 1.0 } },
    '4-M3': { kind: 'ledger', start: { P: 0.5, Fe: 2.0, V: 0.5 } },
    '4-M4': { kind: 'storm', storm: true, start: { P: 1.0, Fe: 1.0, V: 1.0 } }
  };
  function runMission(key, set) {
    var m = MISSIONS[key];
    var iron = m.kind === 'rule' ? !set.rule : true;
    var s = simulate({ P: set.P, Fe: set.Fe, V: set.V, iron: iron, storm: !!m.storm });
    return { series: s, score: score(s), iron: iron, kind: m.kind };
  }
  /* verdict for ledger missions */
  function verdict(sc) {
    if (sc.endO < C.goal_lo_PAL) return 'low';
    if (sc.endO > C.goal_hi_PAL) return 'high';
    if (sc.maxRise > C.fast_rise_PAL_per_10Myr) return 'fast';
    return 'ok';
  }
  var SOLVE = {
    '1-M1': { P: 0.5, Fe: 1.0, V: 1.0 }, '1-M2': { P: 0.5, Fe: 1.0, V: 1.0 }, '1-M3': { P: 0.5, Fe: 1.0, V: 1.0 },
    '1-M4': { P: 1.0, Fe: 1.0, V: 1.0, rule: true },
    '2-M1': { P: 0.5, Fe: 1.0, V: 1.0 }, '2-M2': { P: 0.5, Fe: 1.0, V: 1.0 }, '2-M3': { P: 0.5, Fe: 1.0, V: 1.0 },
    '2-M4': { P: 1.0, Fe: 1.0, V: 1.0, rule: true },
    '3-M1': { P: 0.5, Fe: 1.0, V: 1.0 }, '3-M2': { P: 0.5, Fe: 1.0, V: 1.0 }, '3-M3': { P: 0.5, Fe: 1.0, V: 1.0 },
    '3-M4': { P: 1.0, Fe: 1.0, V: 1.0, rule: true },
    '4-M1': { P: 0.5, Fe: 1.0, V: 1.0 }, '4-M2': { P: 0.5, Fe: 1.0, V: 1.0 }, '4-M3': { P: 0.5, Fe: 1.0, V: 1.0 },
    '4-M4': { P: 6.0, Fe: 1.0, V: 1.0 }
  };

  /* ---------------- survey generators ---------------- */
  var SV = {};
  function rr(x, d) { var p = Math.pow(10, d); return Math.round(x * p) / p; }
  /* VI.1 Bands in the Core: banded iron formation thickness and band count; commit the average band thickness in mm,
     and say whether the rock formed before or after the Great Oxidation. */
  SV.VI1 = function (seed) {
    var R = L1.rng(seed * 71 + 41);
    var bands = 20 + Math.floor(R() * 60);
    var thick = rr(0.4 + R() * 3.6, 2);         // average band thickness, mm
    var total = bands * thick / 10;             // cm
    var after = R() < 0.5;
    return { bands: bands, totalCm: total, avgMm: total * 10 / bands, after: after };
  };
  /* VI.2 Oxygen Budget: sources and sinks in 10^12 mol/yr; commit the net oxygen added per year and how long to fill today's air. */
  SV.VI2 = function (seed) {
    var R = L1.rng(seed * 73 + 43);
    var prod = rr(18 + R() * 10, 1);
    var resp = rr(8 + R() * 6, 1);
    var sinks = rr(1 + R() * 3, 1);
    var net = prod - resp - sinks;
    var years = C.air_O2_mol / 1e12 / net / 1e6;   // million years
    return { prod: prod, resp: resp, sinks: sinks, net: net, fillMyr: years };
  };
  /* VI.3 Methane Thermometer: oxygen level given; commit the methane left (share of the early level) and the cooling from methane loss. */
  SV.VI3 = function (seed) {
    var R = L1.rng(seed * 79 + 47);
    var O = Math.pow(10, rr(-6 + R() * 2.5, 2));
    var M = methane(O);
    return { O: O, methaneShare: M, cooling: (C.warm_with_methane_C - C.cold_without_methane_C) * (1 - M) };
  };
  /* VI.4 Read the Rock Core (flagship): six layers in shuffled order; arrange oldest at the bottom, and pin the
     Great Oxidation at the depth where the sulfur-isotope signal switches off. */
  var LAYERS = [
    { id: 'pyrite', name: 'Rounded pyrite and uraninite grains', note: 'river gravel; these minerals only survive without oxygen' },
    { id: 'sif_on', name: 'Mudstone with the odd sulfur signal', note: 'mass-independent sulfur isotopes: no ozone, almost no oxygen' },
    { id: 'bif', name: 'Banded iron formation', note: 'iron rusting out of the sea' },
    { id: 'sif_off', name: 'Mudstone with the sulfur signal switched off', note: 'oxygen has arrived' },
    { id: 'glacial', name: 'Glacial deposits with dropstones', note: 'the Huronian freeze' },
    { id: 'redbeds', name: 'Red beds', note: 'rust formed on land in oxygen-rich air' }
  ];
  SV.VI4 = function (seed) {
    var R = L1.rng(seed * 83 + 53);
    var order = LAYERS.map(function (l) { return l.id; });
    var sh = order.slice();
    for (var guard = 0; guard < 20; guard++) {
      sh = L1.shuffle(R, sh.slice());
      if (sh.join() !== order.join()) break;
    }
    var top = rr(20 + R() * 30, 0);           // depth of core top, m
    var depths = [], dpt = top;
    LAYERS.forEach(function (l) { var th = rr(8 + R() * 14, 0); depths.push({ id: l.id, top: dpt, bottom: dpt + th }); dpt += th; });
    var goe = depths.filter(function (d) { return d.id === 'sif_off'; })[0];
    return { shuffled: sh, correct: order, layers: LAYERS, depths: depths, goeTop: goe.top, goeBottom: goe.bottom, coreBottom: dpt };
  };

  root.RTP_CH6 = { C: C, methane: methane, simulate: simulate, score: score, verdict: verdict, MISSIONS: MISSIONS, SOLVE: SOLVE,
    runMission: runMission, SV: SV, LAYERS: LAYERS };
})(typeof window !== 'undefined' ? window : globalThis);
