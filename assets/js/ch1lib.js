/* Run the Planet · Chapter I shared library (pure: no DOM needed; loads in node for tests/verify_answers.py) */
(function (root) {
  'use strict';
  var C = {
    year_s: 3.15576e7, G: 6.674e-11, M_earth: 5.972e24, R_earth: 6.371e6, A_earth: 5.10e14, M_BSE: 4.0e24,
    Q_earth: 47e12, q_mean: 0.092, q_cont: 0.065, q_ocean: 0.101, H_rad_earth: 20e12,
    kappa_rock: 1.0e-6, kappa_kelvin: 1.18e-6, k_rock: 3.0, rho_rock: 3300, c_rock: 1000,
    kelvin_T0_F: 7000, kelvin_G_F_per_ft: 1 / 50, T_surface_F: 32,
    thalf_U238: 4.468e9, lambda_U238: 1.55125e-10, thalf_U235: 7.038e8, lambda_U235: 9.8485e-10,
    thalf_Th232: 1.405e10, thalf_K40: 1.248e9, U238_U235: 137.88,
    h_U: 9.8e-5, h_Th: 2.6e-5, h_K: 3.5e-9, BSE_U: 20e-9, BSE_Th: 80e-9, BSE_K: 240e-6,
    H_granite: 2.5e-6, CDT_206_204: 9.307, CDT_207_204: 10.294,
    age_earth: 4.54e9, age_earth_err: 0.05e9, age_patterson: 4.55e9, age_patterson_err: 0.07e9,
    age_CAI: 4.567e9, age_jack_hills: 4.404e9, age_acasta: 4.03e9, thalf_C14: 5730,
    share_U238: 0.3826, share_U235: 0.0168, share_Th232: 0.4260, share_K40: 0.1746,
    E_bind_dT: 37500, crust_d_km: 22, T_melt_1890s_C: 1200, mantle_flow_C: 1350, flow_lid_km: 50
  };
  function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function rng(seed) { var r = mulberry32((seed | 0) * 2654435761 + 12345); r(); r(); return r; }
  function uni(R, a, b) { return a + (b - a) * R(); }
  function pick(R, arr) { return arr[Math.floor(R() * arr.length) % arr.length]; }
  function shuffle(R, arr) { var a = arr.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function sig(x, n) { if (!isFinite(x) || x === 0) return x; var p = Math.pow(10, (n || 3) - 1 - Math.floor(Math.log10(Math.abs(x)))); return Math.round(x * p) / p; }
  var LN2 = Math.LN2;

  var P = {
    FtoC: function (F) { return (F - 32) * 5 / 9; }, CtoF: function (c) { return c * 9 / 5 + 32; },
    ft_m: 0.3048,
    kappa: function (k, rho, c) { return k / (rho * c); },
    kelvinAgeS: function (dT, kappa, G) { return dT * dT / (Math.PI * kappa * G * G); },  // G in K/m
    gradAt: function (dT, kappa, tS) { return dT / Math.sqrt(Math.PI * kappa * tS); },
    skin: function (kappa, tS) { return Math.sqrt(kappa * tS); },
    lam: function (th) { return LN2 / th; },
    halfLeft: function (m0, n) { return m0 * Math.pow(0.5, n); },
    fracLeft: function (t, th) { return Math.pow(0.5, t / th); },
    dpRatio: function (t, th) { return Math.pow(2, t / th) - 1; },
    dpAge: function (dp, th) { return th * Math.log(1 + dp) / LN2; },
    dpAgeLam: function (dp, lam) { return Math.log(1 + dp) / lam; },
    r206: function (tYr) { return Math.exp(C.lambda_U238 * tYr) - 1; },
    r207: function (tYr) { return Math.exp(C.lambda_U235 * tYr) - 1; },
    slope: function (tYr) { return (1 / C.U238_U235) * (Math.exp(C.lambda_U235 * tYr) - 1) / (Math.exp(C.lambda_U238 * tYr) - 1); },
    slopeToAge: function (S) { var lo = 1e7, hi = 8e9; for (var i = 0; i < 200; i++) { var m = (lo + hi) / 2; if (P.slope(m) < S) lo = m; else hi = m; } return (lo + hi) / 2; },
    heatFlowTW: function (q, A) { return q * (A || C.A_earth) / 1e12; },
    crustQ: function (H, dM) { return H * dM; },
    radPower: function (U, Th, K, M) { M = M || C.M_BSE; return M * (U * C.h_U + Th * C.h_Th + K * C.h_K); },
    pastFactor: function (tau, th) { return Math.pow(2, tau / th); },
    uraniumPast: function (tau) { var a = C.share_U238, b = C.share_U235; return (a * Math.pow(2, tau / C.thalf_U238) + b * Math.pow(2, tau / C.thalf_U235)) / (a + b); },
    allPast: function (tau, sh) { sh = sh || [C.share_U238, C.share_U235, C.share_Th232, C.share_K40]; var th = [C.thalf_U238, C.thalf_U235, C.thalf_Th232, C.thalf_K40]; var s = 0, n = 0; for (var i = 0; i < 4; i++) { s += sh[i] * Math.pow(2, tau / th[i]); n += sh[i]; } return s / n; },
    storedLife: function (M, c, dT, Q, H) { return M * c * dT / (Q - H); },
    Ebind: function (M, R) { return 3 * C.G * M * M / (5 * R); }
  };

  /* ---------- Kelvin reference numbers (asserted by tests) ---------- */
  var K = {};
  K.dT = P.FtoC(C.kelvin_T0_F) - P.FtoC(C.T_surface_F);         // 3871.1 K
  K.G = (5 / 9) / (50 * P.ft_m);                                // K/m (1 °F per 50 ft)
  K.ageS = P.kelvinAgeS(K.dT, C.kappa_kelvin, K.G);
  K.ageMyr = K.ageS / C.year_s / 1e6;                           // 96.4
  K.grad454 = P.gradAt(K.dT, C.kappa_kelvin, 4.54e9 * C.year_s) * 1e3;  // K/km 5.31
  K.dTfactor = (K.G * 1e3) / K.grad454;                         // 6.86
  K.kappaFactor = K.dTfactor * K.dTfactor;                      // ~47
  K.skin100 = P.skin(C.kappa_kelvin, 1e8 * C.year_s) / 1e3;     // 61 km
  K.skinAtAge = P.skin(C.kappa_kelvin, K.ageS) / 1e3;           // ~60 km
  K.T0needC = K.dT * K.dTfactor;

  /* ---------- Furnace model (I.2) ---------- */
  var FURNACE_DEFAULT = { mode: 'furnace', retainFrac: 0.10, U_ppb: 20, Th_ppb: 80, K_ppm: 240, flow: false, lidKm: 100, ironSink: false, radio: 'off', noRad: false, graniteKm: 0 };
  function furnaceH(tau, U, Th, Kp) {
    var PU = C.M_BSE * U * 1e-9 * C.h_U, PTh = C.M_BSE * Th * 1e-9 * C.h_Th, PK = C.M_BSE * Kp * 1e-6 * C.h_K;
    var s5 = C.share_U235 / (C.share_U235 + C.share_U238);
    return PU * ((1 - s5) * Math.pow(2, tau / C.thalf_U238) + s5 * Math.pow(2, tau / C.thalf_U235)) + PTh * Math.pow(2, tau / C.thalf_Th232) + PK * Math.pow(2, tau / C.thalf_K40);
  }
  function furnaceRun(s, toYears) {
    s = Object.assign({}, FURNACE_DEFAULT, s || {});
    var age = toYears || 4.54e9, out = { curve: [] };
    var radOn = !s.noRad && s.radio !== 'off';
    var Hnow = radOn ? furnaceH(0, s.U_ppb, s.Th_ppb, s.K_ppm) : 0;
    var T0 = Math.min(4000, 273 + s.retainFrac * C.E_bind_dT + (s.ironSink ? 1000 : 0));
    out.T0 = T0;
    if (!s.flow) {
      // Kelvin half-space (conduction only) + optional radioactive crust (22 km at granite-like level scaled by the pucks)
      var dT = T0 - 273, kap = C.kappa_kelvin, k = C.k_rock;
      var Hc = (radOn && s.radio === 'crust') ? C.H_granite * (furnaceH(0, s.U_ppb, s.Th_ppb, s.K_ppm) / furnaceH(0, 20, 80, 240)) : 0;
      var qrad = Hc * C.crust_d_km * 1e3;
      var tS = age * C.year_s, qcool = k * P.gradAt(dT, kap, tS);
      out.TW = (qcool + qrad) * C.A_earth / 1e12;
      out.radShare = (qcool + qrad) > 0 ? qrad / (qcool + qrad) : 0;
      out.mantleK = 273 + dT * 0; out.mantleK = T0; // interior of a half-space stays at its start temperature below the skin
      out.qradCrust = qrad; out.Gcool = qcool / k * 1e3;
      var Gm = K.G * 1e3, Grad = qrad / k * 1e3;
      out.ageFactor = Grad < Gm ? Math.pow(Gm / (Gm - Grad), 2) : Infinity;
      out.kelvinAgeMyr = Grad < Gm ? P.kelvinAgeS(K.dT, C.kappa_kelvin, (Gm - Grad) / 1e3) / C.year_s / 1e6 : Infinity;
      out.T4400 = 273 + dT * 0.02; out.T4000 = out.T4400; // thin skin: the surface freezes within a few Myr
      out.lamp4400 = true; out.lamp4000 = true; out.warming = false;
      out.lampTW = Math.abs(out.TW - 47) <= 4.7;
      for (var i = 1; i <= 40; i++) { var tt = age * i / 40; out.curve.push([tt, (k * P.gradAt(dT, kap, tt * C.year_s) + qrad) * C.A_earth / 1e12, T0]); }
      return out;
    }
    var Mc = C.M_BSE * 1200, A = C.A_earth, kk = C.k_rock, lid = s.lidKm * 1e3, dt = 1e6;
    var T = T0, maxT = T0, step = 0, n = Math.round(age / dt);
    for (var j = 0; j < n; j++) {
      var tau = 4.54e9 - j * dt, H = radOn ? furnaceH(tau, s.U_ppb, s.Th_ppb, s.K_ppm) : 0;
      var Q = A * kk * (T - 273) / lid;
      T += (H - Q) * dt * C.year_s / Mc;
      if (T > maxT) maxT = T;
      if (j === 139) out.T4400 = T;
      if (j === 539) out.T4000 = T;
      if (j % 113 === 0) out.curve.push([(j + 1) * dt, Q / 1e12, T]);
    }
    var Qn = A * kk * (T - 273) / lid;
    var Hn = radOn ? furnaceH(4.54e9 - age, s.U_ppb, s.Th_ppb, s.K_ppm) : 0;
    out.TW = Qn / 1e12; out.radShare = Hn / Qn; out.mantleK = T; out.maxT = maxT;
    out.warming = maxT > T0 + 150 || T > T0;
    out.lamp4400 = out.T4400 !== undefined && out.T4400 < 2400 && !out.warming;
    out.lamp4000 = out.T4000 !== undefined && out.T4000 < 2300 && s.lidKm >= 35 && !out.warming;
    out.lampTW = Math.abs(out.TW - 47) <= 4.7;
    out.ageFactor = Infinity; out.kelvinAgeMyr = Infinity;
    return out;
  }
  var FURNACE_REF = {
    m1Factor: furnaceRun({ radio: 'crust' }).ageFactor,               // ~4.0
    strutt_d_km: C.q_cont / C.H_granite / 1e3,                          // 26 km
    bulkTW: P.radPower(C.BSE_U, C.BSE_Th, C.BSE_K) / 1e12,              // 19.5 TW
    E_bind: P.Ebind(C.M_earth, C.R_earth),
    E_bind_dT: P.Ebind(C.M_earth, C.R_earth) / (C.M_earth * C.c_rock),
    U235_45: P.pastFactor(4.5e9, C.thalf_U235), U238_45: P.pastFactor(4.5e9, C.thalf_U238),
    storedLife47: P.storedLife(C.M_earth, C.c_rock, 3000, 47e12, 0) / C.year_s / 1e9,
    winSolution: { retainFrac: 0.05, lidKm: 40, flow: true, radio: 'mantle', U_ppb: 20, Th_ppb: 80, K_ppm: 240, ironSink: false }
  };

  /* ---------- HALF-LIFE CLOCK: Zircon mode ---------- */
  function zirconGrains(seed, opts) {
    opts = opts || {}; var R = rng(seed * 7 + 3);
    var t = uni(R, 1.2e9, 3.6e9), f = uni(R, 0.18, 0.4), leaky = Math.floor(R() * 3), gs = [];
    for (var i = 0; i < 3; i++) {
      var ti = t * (1 + (i === leaky ? 0 : (R() - 0.5) * 0.004));
      var a = P.r206(ti), b = P.r207(ti);
      if (i === leaky) { a *= (1 - f); b *= (1 - f); }
      if (opts.acceptLead) { a += 0.06; b += 0.06 * 15.5 / 1.0 * 0.0; b += 0.9; }
      gs.push({ r206_238: a, r207_235: b, leaky: i === leaky, tTrue: ti });
    }
    var good = gs.filter(function (g) { return !g.leaky; });
    var mean = good.reduce(function (s, g) { return s + g.tTrue; }, 0) / good.length;
    return { t: t, f: f, leaky: leaky, grains: gs, goodAge: mean };
  }
  function lumpedAge(tYr) {
    // Holmes's handicap: all uranium treated as one clock with the 238U half-life
    var U8 = C.U238_U235, U5 = 1;
    var D = U8 * (Math.exp(C.lambda_U238 * tYr) - 1) + U5 * (Math.exp(C.lambda_U235 * tYr) - 1);
    return P.dpAge(D / (U8 + U5), C.thalf_U238);
  }

  /* ---------- HALF-LIFE CLOCK: Clean Room mode ---------- */
  var CLEAN = {
    tTrue: 4.55e9, contam: { x: 18.6, y: 14.6 },
    samples: [
      { id: 'cd', name: 'Canyon Diablo troilite', mu: 0, ng: 400 },
      { id: 'm1', name: 'Stony meteorite A', mu: 10, ng: 60 },
      { id: 'm2', name: 'Stony meteorite B', mu: 25, ng: 45 },
      { id: 'm3', name: 'Stony meteorite C', mu: 45, ng: 35 },
      { id: 'sed', name: 'Ocean sediment (Earth)', mu: 9.2, ng: 300, earth: true }
    ],
    sources: { air: 18, dust: 12, glass: 15, reagents: 25, people: 10 },
    cards: [
      { id: 'air', name: 'Filter the air', src: 'air', f: 0.03, cost: 2 },
      { id: 'acid', name: 'Re-distil acids', src: 'reagents', f: 0.02, cost: 3 },
      { id: 'wash', name: 'Acid-wash vessels', src: 'glass', f: 0.03, cost: 2 },
      { id: 'suit', name: 'Suit up', src: 'people', f: 0.05, cost: 1 },
      { id: 'leach', name: 'Leach outer surface', src: 'dust', f: 0.05, cost: 2 }
    ]
  };
  function n204(ng, x, y) { return ng / (1 + x + y + 36); }
  function cleanTrue(s) { var e8 = Math.exp(C.lambda_U238 * CLEAN.tTrue) - 1, e5 = Math.exp(C.lambda_U235 * CLEAN.tTrue) - 1; return { x: C.CDT_206_204 + s.mu * e8, y: C.CDT_207_204 + s.mu / C.U238_U235 * e5 }; }
  function cleanBlank(cards, dirty, door) {
    var b = 0, srcs = CLEAN.sources;
    for (var k in srcs) { var v = srcs[k] * (dirty ? 2 : 1); CLEAN.cards.forEach(function (c) { if (c.src === k && cards.indexOf(c.id) >= 0) v *= c.f; }); b += v; }
    return door ? b * 20 : b;
  }
  function cleanBlankBySource(cards, dirty) {
    var out = {}; for (var k in CLEAN.sources) { var v = CLEAN.sources[k] * (dirty ? 2 : 1); CLEAN.cards.forEach(function (c) { if (c.src === k && cards.indexOf(c.id) >= 0) v *= c.f; }); out[k] = v; } return out;
  }
  function cleanMeasure(seed, cards, dirty, door, run) {
    var R = rng(seed * 13 + (door ? 977 * (run || 1) : 0)), blank = cleanBlank(cards, dirty, door), cx = CLEAN.contam.x, cy = CLEAN.contam.y;
    return CLEAN.samples.map(function (s) {
      var tr = cleanTrue(s), jb = blank * (door ? uni(R, 0.4, 1.6) : (1 + (R() - 0.5) * 0.06));
      var ns = n204(s.ng, tr.x, tr.y), nb = n204(jb, cx, cy);
      return { id: s.id, x: (ns * tr.x + nb * cx) / (ns + nb), y: (ns * tr.y + nb * cy) / (ns + nb), ngMeas: s.ng + jb, trueX: tr.x, trueY: tr.y, blankNg: jb, ng: s.ng };
    });
  }
  function cleanCorrect(m, subNg) {
    var cx = CLEAN.contam.x, cy = CLEAN.contam.y;
    return m.map(function (p) {
      var nT = n204(p.ngMeas, p.x, p.y), nb = n204(Math.min(subNg, p.ngMeas * 0.95), cx, cy), ns = Math.max(nT - nb, 1e-9);
      return { id: p.id, x: (nT * p.x - nb * cx) / ns, y: (nT * p.y - nb * cy) / ns };
    });
  }
  function runBlankMeasure(seed, cards, dirty, door, run) { var R = rng(seed * 31 + (run || 1) * 101); var b = cleanBlank(cards, dirty, door); return b * (1 + (R() - 0.5) * (door ? 1.2 : 0.3)); }
  function lsq(pts) { var n = pts.length, sx = 0, sy = 0, sxx = 0, sxy = 0; pts.forEach(function (p) { sx += p.x; sy += p.y; sxx += p.x * p.x; sxy += p.x * p.y; }); var m = (n * sxy - sx * sy) / (n * sxx - sx * sx); return { slope: m, icpt: (sy - m * sx) / n }; }

  /* ---------- Field Surveys ---------- */
  var SURVEY = {};
  SURVEY.I1 = function (seed) {
    var R = rng(seed * 101 + 1), kappa = uni(R, 0.8e-6, 1.2e-6), c0 = uni(R, 1.6, 2.0);
    var a = c0 * Math.sqrt(kappa) * Math.sqrt(C.year_s);  // m per sqrt(year)
    var yrs = shuffle(R, [0.5, 1, 2, 3, 4, 6, 8, 10]).slice(0, 5).sort(function (p, q) { return p - q; });
    var bad = 1 + Math.floor(R() * 3), vent = { x: uni(R, 0.25, 0.75), y: uni(R, 0.3, 0.7) };
    var rd = yrs.map(function (t, i) {
      var th = a * Math.sqrt(t) * (1 + (R() - 0.5) * 0.012); if (i === bad) th *= 0.62;
      var pos = i === bad ? vent : { x: uni(R, 0.12, 0.88), y: uni(R, 0.15, 0.85) };
      return { t: t, th: th, map: pos, bad: i === bad };
    });
    var depth = Math.round(uni(R, 90, 130));
    return { seed: seed, kappa: kappa, c0: c0, a: a, readings: rd, bad: bad, vent: vent, depth: depth, tTrue: Math.pow(depth / a, 2) };
  };
  SURVEY.I2 = function (seed) {
    var R = rng(seed * 103 + 2), qm = uni(R, 25, 35), D = uni(R, 8, 12), st = [];
    var Hs = shuffle(R, [1.0, 1.6, 2.2, 2.9, 3.6, 4.3, 5.0]).slice(0, 5);
    Hs.forEach(function (H, i) { var k = Math.round(uni(R, 2.4, 3.6) * 10) / 10; var q = qm + D * H * (1 + (R() - 0.5) * 0.01); st.push({ H: H, k: k, q: q, G: q / k, pos: { x: 0.12 + 0.19 * i, y: uni(R, 0.25, 0.75) } }); });
    var H6 = Math.round(uni(R, 1.2, 4.8) * 10) / 10;
    return { seed: seed, qm: qm, D: D, stations: st, H6: H6, q6: qm + D * H6 };
  };
  SURVEY.I3 = function (seed) {
    var R = rng(seed * 107 + 3), t = uni(R, 1.0e9, 3.5e9), f = uni(R, 0.2, 0.45), crack = Math.floor(R() * 3), gs = [];
    for (var i = 0; i < 3; i++) {
      var ti = i === crack ? t : t * (1 + (R() - 0.5) * 0.006);
      var core = { r206: P.r206(ti), r207: P.r207(ti) };
      if (i === crack) { core.r206 *= (1 - f); core.r207 *= (1 - f); }
      var rim = { r206: core.r206 * 0.72, r207: core.r207 * 0.72 };
      gs.push({ core: core, rim: rim, cracked: i === crack, t: ti });
    }
    var good = gs.filter(function (g) { return !g.cracked; });
    var age = (good[0].t + good[1].t) / 2, spread = Math.max(Math.abs(good[0].t - good[1].t) / 2, 2e6);
    return { seed: seed, t: t, f: f, crack: crack, grains: gs, age: age, spread: spread, halfLife: C.thalf_U238 };
  };
  SURVEY.I4 = function (seed) {
    var R = rng(seed * 109 + 4), t = uni(R, 4.50e9, 4.58e9), e8 = Math.exp(C.lambda_U238 * t) - 1, e5 = Math.exp(C.lambda_U235 * t) - 1, st = [];
    var mus = shuffle(R, [3, 8, 14, 21, 30, 38, 47]).slice(0, 5);
    mus.forEach(function (mu) { var x = C.CDT_206_204 + mu * e8, y = C.CDT_207_204 + mu / C.U238_U235 * e5; st.push({ mu: mu, x: x, y: y, rind: { x: 18.6, y: 15.0 }, pos: { x: uni(R, 0.1, 0.9), y: uni(R, 0.2, 0.8) } }); });
    return { seed: seed, t: t, stones: st, slope: P.slope(t) };
  };
  SURVEY.leach = function (stone, steps, bagged) {
    var bias = bagged ? 0 : 0.03; var tx = stone.x + (18.6 - stone.x) * bias, ty = stone.y + (15.0 - stone.y) * bias;
    var w = Math.pow(0.45, steps); return { x: tx + (stone.rind.x - tx) * w * 0.9, y: ty + (stone.rind.y - ty) * w * 0.9, plateauX: tx, plateauY: ty };
  };

  /* ---------- registry + win hooks ---------- */
  var QZ = root.RTP_QZ || { items: {}, register: function (o) { this.items[o.id] = Object.assign(this.items[o.id] || {}, o); return o; }, get: function (id) { return this.items[id]; }, list: function () { var s = this; return Object.keys(s.items).map(function (k) { return s.items[k]; }); } };
  root.RTP_QZ = QZ;
  root.RTP_CH1 = { C: C, P: P, K: K, rng: rng, mulberry32: mulberry32, uni: uni, pick: pick, shuffle: shuffle, sig: sig,
    furnaceRun: furnaceRun, FURNACE_DEFAULT: FURNACE_DEFAULT, FURNACE_REF: FURNACE_REF, furnaceH: furnaceH,
    zirconGrains: zirconGrains, lumpedAge: lumpedAge, CLEAN: CLEAN, cleanTrue: cleanTrue, cleanBlank: cleanBlank, cleanBlankBySource: cleanBlankBySource,
    cleanMeasure: cleanMeasure, cleanCorrect: cleanCorrect, runBlankMeasure: runBlankMeasure, lsq: lsq, SURVEY: SURVEY };
  var TARGETS = {
    I1: { M1: { ageMyr: K.ageMyr, tol: 0.10, par: 3, T0C: P.FtoC(C.kelvin_T0_F), GKkm: K.G * 1e3, kappa: C.kappa_kelvin },
          M2: { atYears: 4.54e9, gradKkm: K.grad454, measuredKkm: K.G * 1e3, dTfactor: K.dTfactor, kappaFactor: K.kappaFactor, tol: 0.10, par: 2 },
          M3: { T0C: C.T_melt_1890s_C, ageMinMyr: 20, ageMaxMyr: 40, kappaMin: 0.8e-6, kappaMax: 1.5e-6, GMin: 20, GMax: 37, skinTol: 0.15, par: 3 },
          M4: { answer: 'flow', maxWrong: 2, flowGradKkm: (C.mantle_flow_C - 0) / C.flow_lid_km } },
    I2: { M1: { factor: FURNACE_REF.m1Factor, tol: 0.25, par: 1 }, M2: { TW: 47, tol: 0.10, shareTolPts: 5, par: 3 }, M3: { par: 4 },
          M4: { d_km: FURNACE_REF.strutt_d_km, tol: 0.05, q_mWm2: C.q_cont * 1e3, H_uWm3: C.H_granite * 1e6 } },
    I3: { tol3: 0.01, tol2: 0.03, tol1: 0.05, par: { M1: 4, M2: 5, M3: 6, M4: 6 } },
    I4: { tTrue: 4.55e9, tol3: 0.01, tol2: 0.02, tol1: 0.05, cdTol: 0.02, budget: 10, budgetM4: 5, parCards: 3, parLine: 5, parBudget: 8 }
  };
  root.RTP_CH1.TARGETS = TARGETS;
})(typeof window !== 'undefined' ? window : globalThis);
