/* Run the Planet · Chapter IV shared library (pure: no DOM; loads in node for tests/verify_answers.py).
   Radiation balance for ENERGY BALANCE, Mystery Planet and the Chapter IV surveys. Seeded with RTP_CH1.rng. */
(function (root) {
  'use strict';
  var L1 = root.RTP_CH1;
  var C = {
    sigma: 5.670374419e-8,      // Stefan-Boltzmann constant, W/m²/K⁴
    S0: 1361,                   // solar constant at 1 AU, W/m²
    zero_C_K: 273.15,
    d_venus_AU: 0.723, d_earth_AU: 1, d_mars_AU: 1.524, d_mercury_AU: 0.387,
    albedo_venus: 0.75, albedo_earth: 0.30, albedo_mars: 0.25,
    T_venus_K: 737, T_earth_K: 288, T_mars_K: 210,
    runaway_limit_W_m2: 300,    // absorbed sunlight above which a wet planet can tip into a runaway greenhouse
    forcing_coeff: 5.35,        // CO₂ forcing ΔF = 5.35 ln(C/C₀), W/m²
    co2_today_ppm: 420,
    foote_air_F: 108, foote_co2_F: 125,   // Foote 1856: ordinary air 108 °F, CO₂ jar 125 °F in the sun
    young_sun_fraction: 0.72    // young Sun about 70 to 75% as bright as today
  };
  var PLANETS = {
    V: { id: 'V', name: 'VENUS', d: C.d_venus_AU, albedo: C.albedo_venus, targetC: 464, col: '#f2d27a' },
    E: { id: 'E', name: 'EARTH', d: C.d_earth_AU, albedo: C.albedo_earth, targetC: 15, col: '#5ec8ff' },
    M: { id: 'M', name: 'MARS', d: C.d_mars_AU, albedo: C.albedo_mars, targetC: -63, col: '#e0704a' }
  };
  var IDS = ['V', 'E', 'M'];
  var P = {
    insolation: function (dAU, lum) { return C.S0 * (lum === undefined ? 1 : lum) / (dAU * dAU); },
    absorbed: function (S, A) { return S * (1 - A) / 4; },
    teff: function (S, A) { return Math.pow(S * (1 - A) / 4 / C.sigma, 0.25); },
    fluxFromT: function (T) { return C.sigma * Math.pow(T, 4); },
    /* greenhouse layers n: surface gets (1 + n) times the outgoing flux; n = 1 is the one-layer model, Ts = 2^(1/4) Teff */
    tsurf: function (Teff, n) { return Math.pow(1 + n, 0.25) * Teff; },
    layersFrom: function (Ts, Teff) { return Math.pow(Ts / Teff, 4) - 1; },
    albedoFromGlow: function (S, F) { return 1 - 4 * F / S; },
    toC: function (K) { return K - C.zero_C_K; },
    toK: function (c) { return c + C.zero_C_K; },
    fToC: function (F) { return (F - 32) * 5 / 9; },
    forcing: function (ratio) { return C.forcing_coeff * Math.log(ratio); },
    oneLayerFactor: Math.pow(2, 0.25)
  };
  function planetTeff(id, A, lum) { var p = PLANETS[id]; return P.teff(P.insolation(p.d, lum), A === undefined ? p.albedo : A); }
  function planetState(id, A, n, transparent, lum) {
    var p = PLANETS[id], S = P.insolation(p.d, lum), te = P.teff(S, A), nn = transparent ? 0 : n;
    var ts = P.tsurf(te, nn);
    return { S: S, absorbed: P.absorbed(S, A), teff: te, ts: ts, tsC: P.toC(ts), layers: nn };
  }
  function layersForTarget(id, A) { var p = PLANETS[id]; return P.layersFrom(P.toK(p.targetC), planetTeff(id, A)); }
  function runaway(id, A, n, lum) {
    if (id !== 'V') return false;
    return P.absorbed(P.insolation(PLANETS.V.d, lum), A) > C.runaway_limit_W_m2 && n >= 1;
  }

  /* ---------------- ENERGY BALANCE ----------------
     Greenhouse slider G (0..100): layers n = 1.2 G on Venus, n = 0.02 G on Earth and Mars, so one dial style fits
     a 100-layer Venus blanket and a thin Mars blanket. */
  var EB = {
    kG: { V: 1.2, E: 0.02, M: 0.02 },
    start: { V: { A: 0.75, G: 0 }, E: { A: 0.30, G: 0 }, M: { A: 0.25, G: 0 } },
    tolC: 3, par: 8, twoStar: 14, A_MIN: 0, A_MAX: 0.95
  };
  EB.layers = function (id, G) { return EB.kG[id] * G; };
  EB.Gfor = function (id, A) { return layersForTarget(id, A) / EB.kG[id]; };
  EB.state = function (id, set, transparent) { return planetState(id, set.A, EB.layers(id, set.G), transparent); };
  EB.solution = function () {
    var out = {};
    IDS.forEach(function (id) { var A = PLANETS[id].albedo; out[id] = { A: A, G: Math.round(EB.Gfor(id, A) * 10) / 10 }; });
    return out;
  };
  EB.startCopy = function () { return JSON.parse(JSON.stringify(EB.start)); };

  /* ---------------- survey generators ---------------- */
  var SV = {};
  function rr(x, d) { var p = Math.pow(10, d); return Math.round(x * p) / p; }
  /* IV.1 Balance the Budget: sunlight and albedo given, commit the effective temperature (bare-rock temperature) */
  SV.IV1 = function (seed) {
    var R = L1.rng(seed * 37 + 11);
    var S = Math.round(900 + R() * 1500), A = rr(0.15 + R() * 0.5, 2);
    var absorbed = P.absorbed(S, A), te = P.teff(S, A);
    return { S: S, A: A, absorbed: absorbed, teff: te, teffC: P.toC(te), oneLayer: P.tsurf(te, 1) };
  };
  /* IV.2 Foote's Jars: two jars warm in the sun; commit the extra warming of the CO₂ jar */
  SV.IV2 = function (seed) {
    var R = L1.rng(seed * 41 + 13);
    var t0 = Math.round(68 + R() * 10), air = Math.round(t0 + 18 + R() * 10), extra = Math.round(8 + R() * 14);
    var co2 = air + extra;
    return { start: t0, air: air, co2: co2, extra: extra, airRise: air - t0, co2Rise: co2 - t0, extraC: extra * 5 / 9, shadeAir: Math.round(t0 + 6 + R() * 3) };
  };
  /* IV.3 Tyndall's Tube: detector readings with and without gas; commit the absorbed share and name the gas type */
  SV.IV3 = function (seed) {
    var R = L1.rng(seed * 43 + 17);
    var gases = [
      { name: 'dry air (N₂ + O₂)', kind: 'pass', abs: 0.0 },
      { name: 'oxygen', kind: 'pass', abs: 0.0 },
      { name: 'nitrogen', kind: 'pass', abs: 0.0 },
      { name: 'carbon dioxide', kind: 'catch', abs: 0.0 },
      { name: 'water vapour', kind: 'catch', abs: 0.0 },
      { name: 'methane', kind: 'catch', abs: 0.0 }
    ];
    var pick = gases[Math.floor(R() * gases.length)];
    var I0 = Math.round(80 + R() * 20);
    var share = pick.kind === 'pass' ? rr(R() * 0.02, 3) : rr(0.25 + R() * 0.6, 3);
    var I = Math.round(I0 * (1 - share));
    return { gas: pick.name, kind: pick.kind, I0: I0, I: I, absorbedShare: (I0 - I) / I0, transmittedShare: I / I0 };
  };
  /* IV.4 Mystery Planet (flagship): star brightness, distance, cloud cover and infrared glow -> albedo, greenhouse, liquid water? */
  SV.IV4 = function (seed) {
    var R = L1.rng(seed * 47 + 19);
    var lum = rr(0.6 + R() * 0.9, 2), d = rr(0.5 + R() * 1.4, 2), A = rr(0.1 + R() * 0.55, 2), n = rr(0.05 + R() * 2.95, 2);
    var S = P.insolation(d, lum), F = P.absorbed(S, A), te = P.teff(S, A), ts = P.tsurf(te, n);
    F = rr(F, 1);
    var A2 = P.albedoFromGlow(S, F), te2 = Math.pow(F / C.sigma, 0.25), ts2 = P.tsurf(te2, n);
    var liquid = ts2 >= 273.15 && ts2 <= 373.15;
    var verdict = liquid ? 'liquid' : (ts2 < 273.15 ? 'frozen' : 'steam');
    return { lum: lum, d: d, albedo: A2, layers: n, S: S, glow: F, teff: te2, ts: ts2, tsC: P.toC(ts2), liquid: liquid, verdict: verdict, clouds: Math.round(A2 * 100) };
  };

  root.RTP_CH4 = { C: C, P: P, PLANETS: PLANETS, IDS: IDS, EB: EB, SV: SV,
    planetTeff: planetTeff, planetState: planetState, layersForTarget: layersForTarget, runaway: runaway };
})(typeof window !== 'undefined' ? window : globalThis);
