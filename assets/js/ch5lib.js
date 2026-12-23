/* Run the Planet · Chapter V shared library (pure: no DOM; loads in node for tests/verify_answers.py).
   Carbon-silicate thermostat model for the THERMOSTAT console and the Chapter V surveys. Seeded with RTP_CH1.rng.
   Time tau: billions of years since 4.0 billion years ago (0 = 4.0 Ga ago, 4 = today). */
(function (root) {
  'use strict';
  var L1 = root.RTP_CH1;
  var C = {
    sigma: 5.670374419e-8,
    S0: 1361,
    albedo: 0.30,
    sun_age_start_Gyr: 0.57,     // age of the Sun 4.0 billion years ago (Sun age today about 4.57 Gyr)
    sun_age_today_Gyr: 4.57,
    gough: 0.4,                 // Gough (1981): L(t) = 1 / (1 + 0.4 (1 - t / 4.57 Gyr))
    greenhouse_today_K: 33,     // surface minus effective temperature today
    sensitivity_K: 8,           // warming per doubling of CO2 (with water-vapour and ice feedbacks)
    co2_today_ppm: 280,         // pre-industrial reference: 1 PAL = 280 ppm
    weather_T_scale_C: 13.6,    // weathering rate doubles roughly every 9.4 °C
    weather_co2_exp: 0.3,       // direct CO2 dependence of weathering
    response_Gyr: 0.3,          // console response time (slowed so recovery is visible on a 4-billion-year chart)
    ice_albedo_max: 0.25,
    pole_albedo_extra: 0.06,
    band_lo_C: 0, band_hi_C: 35,
    burp_factor: 8,
    volcanic_flux_Tmol_yr: 7,   // volcanic + metamorphic CO2 release today, about 7 x 10^12 mol/yr
    surface_carbon_Tmol: 3.3e6, // atmosphere + ocean + biosphere + soils carbon, about 3.3 x 10^18 mol
    ebelmen_year: 1845, urey_year: 1952, sagan_year: 1972, walker_year: 1981
  };
  var POS = { eq: 1.3, mix: 1.0, pole: 0.06 };
  function lum(tau) { var age = C.sun_age_start_Gyr + tau; return 1 / (1 + C.gough * (1 - age / C.sun_age_today_Gyr)); }
  function lumAtAgeGa(ga) { var tau = 4.0 - ga; return lum(tau); }
  function teff(Lv, A) { return Math.pow(C.S0 * Lv * (1 - A) / 4 / C.sigma, 0.25); }
  function temps(co2, Lv, A0) {
    var A = A0, Tc = 0, Te = 0;
    for (var i = 0; i < 8; i++) {
      Te = teff(Lv, A);
      Tc = Te + C.greenhouse_today_K + C.sensitivity_K * Math.log2(Math.max(co2, 1e-9)) - 273.15;
      A = A0 + C.ice_albedo_max * Math.min(1, Math.max(0, (-Tc) / 15));
    }
    return { T: Tc, A: A, teff: Te };
  }
  function A0of(pos) { return C.albedo + (pos === 'pole' ? C.pole_albedo_extra : 0); }
  function weathering(T, co2, land, pos) { return land * POS[pos] * Math.exp(T / C.weather_T_scale_C) * Math.pow(co2, C.weather_co2_exp); }
  function volcanic(V) { return V * Math.exp(15 / C.weather_T_scale_C); }
  function eqco2(V, land, pos) {
    var lo = 1e-6, hi = 1e8, A0 = A0of(pos);
    for (var i = 0; i < 100; i++) {
      var m = Math.sqrt(lo * hi), T = temps(m, lum(0), A0).T;
      var f = weathering(T, m, land, pos) - volcanic(V);
      if (f > 0) hi = m; else lo = m;
    }
    return Math.sqrt(lo * hi);
  }
  /* o: {V, land, pos, plates (false = BREAK ONE RULE), burps: [[tau, factor]...], startCO2 } */
  function simulate(o) {
    o = o || {};
    var V = o.V === undefined ? 1 : o.V, land = o.land === undefined ? 1 : o.land, pos = o.pos || 'mix';
    var plates = o.plates !== false, burps = o.burps || [], dt = 0.002, A0 = A0of(pos);
    var co2 = o.startCO2 === undefined ? eqco2(V, land, pos) : o.startCO2;
    var out = [], t = 0;
    while (t <= 4.0001) {
      var Lv = lum(t), s = temps(co2, Lv, A0);
      var W = weathering(s.T, co2, land, pos);
      var Vv = plates ? volcanic(V) : 0;
      out.push({ t: t, T: s.T, co2: co2, A: s.A, lum: Lv, W: W, Vv: Vv, teff: s.teff });
      co2 = Math.max(1e-6, co2 + (Vv - W) * dt / C.response_Gyr);
      for (var b = 0; b < burps.length; b++) if (t < burps[b][0] && burps[b][0] <= t + dt) co2 *= burps[b][1];
      t += dt;
    }
    return out;
  }
  function score(series) {
    var inb = 0, mn = Infinity, mx = -Infinity, over = 0, ice = 0, hot = 0;
    series.forEach(function (p) {
      if (p.T >= C.band_lo_C && p.T <= C.band_hi_C) inb++;
      if (p.T < C.band_lo_C) ice++; if (p.T > C.band_hi_C) hot++;
      mn = Math.min(mn, p.T); mx = Math.max(mx, p.T);
      over = Math.max(over, C.band_lo_C - p.T, p.T - C.band_hi_C);
    });
    var n = series.length;
    return { frac: inb / n, minT: mn, maxT: mx, overshoot: Math.max(0, over), iceFrac: ice / n, hotFrac: hot / n,
      startT: series[0].T, endT: series[n - 1].T, startCO2: series[0].co2, endCO2: series[n - 1].co2 };
  }
  var BURPS = [[1.2, C.burp_factor], [2.8, C.burp_factor]];
  /* Console missions. pass: liquid-band share needed. */
  var MISSIONS = {
    '1-M1': { burps: [], pos: null, rule: false, pass: 0.995, start: { V: 0.2, land: 1.0, pos: 'mix' } },
    '1-M2': { burps: [], pos: null, rule: false, pass: 0.995, start: { V: 4.6, land: 0.4, pos: 'mix' } },
    '1-M3': { burps: BURPS, pos: null, rule: false, pass: 0.995, start: { V: 2.0, land: 0.6, pos: 'mix' } },
    '1-M4': { burps: [], pos: null, rule: true, pass: 0, start: { V: 1.0, land: 1.0, pos: 'mix' } },
    '2-M1': { burps: [], pos: null, rule: false, pass: 0.995, start: { V: 0.5, land: 2.0, pos: 'mix' } },
    '2-M2': { burps: BURPS, pos: null, rule: false, pass: 0.995, start: { V: 1.0, land: 0.5, pos: 'mix' } },
    '2-M3': { burps: BURPS, pos: null, rule: false, pass: 0.995, start: { V: 3.0, land: 0.5, pos: 'eq' } },
    '2-M4': { burps: [], pos: null, rule: true, pass: 0, start: { V: 1.0, land: 1.0, pos: 'mix' } },
    '3-M1': { burps: BURPS, pos: null, rule: false, pass: 0.995, start: { V: 1.0, land: 1.0, pos: 'mix' } },
    '3-M2': { burps: [], pos: null, rule: true, pass: 0, start: { V: 1.0, land: 1.0, pos: 'mix' } },
    '3-M3': { burps: BURPS, pos: null, rule: false, pass: 0.995, start: { V: 2.6, land: 0.5, pos: 'mix' } },
    '3-M4': { burps: BURPS, pos: null, rule: false, pass: 0.995, start: { V: 0.4, land: 1.6, pos: 'mix' } },
    '4-M1': { burps: BURPS, pos: null, rule: false, pass: 0.995, start: { V: 3.0, land: 0.6, pos: 'eq' } },
    '4-M2': { burps: [], pos: null, rule: false, pass: 0.995, start: { V: 0.2, land: 1.2, pos: 'mix' } },
    '4-M3': { burps: BURPS, pos: null, rule: false, pass: 0.995, start: { V: 2.2, land: 0.6, pos: 'mix' } },
    '4-M4': { burps: [], pos: 'pole', rule: false, storm: true, pass: 0, start: { V: 1.0, land: 1.0, pos: 'pole' } }
  };
  function runMission(key, set) {
    var m = MISSIONS[key];
    var pos = m.pos || set.pos || 'mix';
    var plates = m.rule ? !set.rule : true;   // rule switched on = plates stopped
    var s = simulate({ V: set.V, land: set.land, pos: pos, plates: plates, burps: m.burps });
    return { series: s, score: score(s), plates: plates, pos: pos };
  }
  /* Demo solutions: settings that pass each mission. */
  var SOLVE = {
    '1-M1': { V: 1.0, land: 1.0, pos: 'mix' }, '1-M2': { V: 1.0, land: 1.0, pos: 'mix' }, '1-M3': { V: 1.0, land: 1.6, pos: 'mix' },
    '1-M4': { V: 1.0, land: 1.0, pos: 'mix', rule: true, commit: null },
    '2-M1': { V: 1.0, land: 1.0, pos: 'mix' }, '2-M2': { V: 1.0, land: 1.6, pos: 'mix' }, '2-M3': { V: 1.0, land: 1.5, pos: 'mix' },
    '2-M4': { V: 1.0, land: 1.0, pos: 'mix', rule: true },
    '3-M1': { V: 1.0, land: 1.6, pos: 'mix' }, '3-M2': { V: 1.0, land: 1.0, pos: 'mix', rule: true }, '3-M3': { V: 1.0, land: 1.6, pos: 'mix' },
    '3-M4': { V: 1.0, land: 1.3, pos: 'mix' },
    '4-M1': { V: 1.0, land: 1.6, pos: 'mix' }, '4-M2': { V: 1.0, land: 1.0, pos: 'mix' }, '4-M3': { V: 1.0, land: 1.6, pos: 'mix' },
    '4-M4': { V: 1.0, land: 1.0, pos: 'pole', explain: 'weathering' }
  };

  /* ---------------- survey generators ---------------- */
  var SV = {};
  function rr(x, d) { var p = Math.pow(10, d); return Math.round(x * p) / p; }
  /* V.1 The Dim Sun Test: age given; commit the Sun's brightness then as a share of today, and the bare-rock temperature */
  SV.V1 = function (seed) {
    var R = L1.rng(seed * 53 + 23);
    var ga = rr(2.5 + R() * 1.5, 1);
    var Lv = lumAtAgeGa(ga), A = 0.30;
    var te = teff(Lv, A);
    return { ageGa: ga, lum: Lv, lumPct: Lv * 100, albedo: A, teff: te, teffC: te - 273.15, todayTeff: teff(1, A) };
  };
  /* V.2 Weathering Budget: river load of dissolved rock; commit the CO2 locked away per year by the Urey reaction */
  SV.V2 = function (seed) {
    var R = L1.rng(seed * 59 + 29);
    var ca = rr(4 + R() * 12, 1);           // dissolved calcium carried by rivers, 10^12 mol/yr
    var mg = rr(2 + R() * 6, 1);            // dissolved magnesium, 10^12 mol/yr
    var cations = ca + mg;
    var co2 = 2 * cations;                  // CaSiO3 + 2CO2 + H2O -> Ca2+ + 2HCO3- + SiO2 ; then Ca2+ + 2HCO3- -> CaCO3 + CO2 + H2O
    return { ca: ca, mg: mg, cations: cations, co2: co2, co2Today: 2 * C.volcanic_flux_Tmol_yr };
  };
  /* V.3 One Lap of the Loop: reservoir and flux; commit the residence time */
  SV.V3 = function (seed) {
    var R = L1.rng(seed * 61 + 31);
    var res = rr(2.6e6 + R() * 1.4e6, -4);   // Tmol
    var flux = rr(5 + R() * 5, 1);           // Tmol/yr
    return { reservoir: res, flux: flux, years: res / flux, kyr: res / flux / 1000 };
  };
  /* V.4 Diagnose a Hothouse (flagship): 5-million-year record of CO2, temperature and weathering.
     Trigger: volcanic pulse (CO2 and T jump together, weathering follows) or weathering collapse (weathering drops first). */
  SV.V4 = function (seed) {
    var R = L1.rng(seed * 67 + 37);
    var trig = R() < 0.5 ? 'volcanic' : 'weathering';
    var peak = rr(3 + R() * 5, 1);           // peak CO2 in PAL
    var tauMyr = rr(0.25 + R() * 0.45, 2);   // e-folding recovery time, Myr
    var tTrig = 1.0;
    var pts = [];
    for (var i = 0; i <= 50; i++) {
      var t = i * 0.1;                       // Myr
      var co2, T, W;
      if (t < tTrig) { co2 = 1; }
      else {
        var x = t - tTrig;
        co2 = 1 + (peak - 1) * Math.exp(-x / tauMyr);
      }
      T = 15 + C.sensitivity_K * Math.log2(co2);
      if (trig === 'volcanic') W = Math.pow(co2, 0.5) * Math.exp((T - 15) / 13.6) / Math.exp(0) ;
      else W = t < tTrig ? 1 : (t < tTrig + 0.3 ? 0.35 : Math.pow(co2, 0.5) * Math.exp((T - 15) / 13.6));
      pts.push({ t: rr(t, 2), co2: rr(co2, 3), T: rr(T, 2), W: rr(W, 3) });
    }
    var recov = tauMyr * Math.log((peak - 1) / 0.1);   // time until the excess CO2 falls to 0.1 PAL
    var peakT = 15 + C.sensitivity_K * Math.log2(peak);
    return { trigger: trig, peak: peak, tauMyr: tauMyr, recoveryMyr: recov, peakT: peakT, warming: peakT - 15, points: pts, tTrig: tTrig };
  };

  root.RTP_CH5 = { C: C, POS: POS, lum: lum, lumAtAgeGa: lumAtAgeGa, teff: teff, temps: temps, eqco2: eqco2,
    simulate: simulate, score: score, BURPS: BURPS, MISSIONS: MISSIONS, SOLVE: SOLVE, runMission: runMission,
    weathering: weathering, volcanic: volcanic, SV: SV };
})(typeof window !== 'undefined' ? window : globalThis);
