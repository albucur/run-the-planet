/* Run the Planet · Chapter VII shared library (pure: no DOM; loads in node for tests/verify_answers.py).
   Spinning-fluids model for the SPIN TABLE console and the Chapter VII surveys. Seeded with RTP_CH1.rng.
   Rotation rate R in units of Earth's spin (1 = Earth). Equator-to-pole heating H (1 = Earth).
   Hadley-cell edge (the dry sinking zone, the desert latitude) sits near 30 deg x H^0.25 / sqrt(R).
   Circulation cells per hemisphere: 3 on Earth; faster spin gives more, narrower cells; stopped spin gives one giant cell.
   Coriolis parameter f = 2 Omega sin(lat). Seawater density (linearised): rho = 1027 - 0.15 (T - 10) + 0.78 (S - 35). */
(function (root) {
  'use strict';
  var L1 = root.RTP_CH1;
  var C = {
    omega_earth_rad_s: 7.2921e-5,
    desert_earth_deg: 30,
    heat_power: 0.25,
    cells_earth: 3,
    match_tol_deg: 3,
    stopped_below: 0.05,
    giant_bands_goal: 10,
    jet_earth_m_s: 30,
    conveyor_years: 1000,
    rho0: 1027, t0: 10, s0: 35, alpha: 0.15, beta: 0.78,
    coriolis_year: 1835, hadley_year: 1735, stommel_year: 1961, broecker_year: 1987, bjerknes_year: 1969
  };
  function rad(d) { return d * Math.PI / 180; }
  function coriolis(latDeg, R) { return 2 * C.omega_earth_rad_s * (R === undefined ? 1 : R) * Math.sin(rad(latDeg)); }
  function density(T, S) { return C.rho0 - C.alpha * (T - C.t0) + C.beta * (S - C.s0); }
  /* angular momentum per kg of air moving with the planet at latitude phi, relative to a pole-to-equator trip:
     u = Omega R cos(phi) (zonal speed of the ground) ; conserved angular momentum about the axis: (u + Omega a cos phi) a cos phi */
  function zonalFromRest(latStart, latEnd, R) {
    var Om = C.omega_earth_rad_s * (R === undefined ? 1 : R), a = 6.371e6;
    var c0 = Math.cos(rad(latStart)), c1 = Math.cos(rad(latEnd));
    return Om * a * (c0 * c0 - c1 * c1) / c1;
  }
  function desertLat(Rr, H) { return C.desert_earth_deg * Math.pow(H, C.heat_power) / Math.sqrt(Rr); }
  function cellsOf(Rr, giant) {
    var n = Math.round(C.cells_earth * Math.sqrt(Rr) * (giant ? 1.25 : 1));
    return Math.max(1, Math.min(giant ? 14 : 9, n));
  }
  /* o: {R rotation, H heating, stop (BREAK ONE RULE), giant (STORM MODE planet)} */
  function climate(o) {
    o = o || {};
    var Rr = o.R === undefined ? 1 : o.R, H = o.H === undefined ? 1 : o.H;
    if (o.stop || Rr < C.stopped_below) {
      return { stopped: true, cells: 1, desert: null, rainEq: 0, rainMid: null, bands: 0, stormsSpin: false, jet: 0 };
    }
    var d = Math.min(85, desertLat(Rr, H));
    var cells = cellsOf(Rr, false);
    return { stopped: false, cells: cells, desert: d, rainEq: 0, rainMid: Math.min(88, d + 28),
      bands: cells * 2, stormsSpin: true, jet: C.jet_earth_m_s * Math.sqrt(Rr) };
  }
  /* Console missions. kind: 'map' (match target), 'rule' (Break One Rule), 'storm' (STORM MODE). */
  var MISSIONS = {
    '1-M1': { kind: 'map', start: { R: 0.4, H: 1.0 }, target: { R: 1.0, H: 1.0 } },
    '1-M2': { kind: 'map', start: { R: 1.8, H: 1.6 }, target: { R: 0.6, H: 1.0 } },
    '1-M3': { kind: 'map', start: { R: 0.5, H: 0.4 }, target: { R: 2.0, H: 1.2 } },
    '1-M4': { kind: 'rule', start: { R: 1.0, H: 1.0 } },
    '2-M1': { kind: 'map', start: { R: 2.2, H: 0.6 }, target: { R: 1.0, H: 1.4 } },
    '2-M2': { kind: 'map', start: { R: 0.3, H: 1.8 }, target: { R: 1.6, H: 0.8 } },
    '2-M3': { kind: 'map', start: { R: 1.4, H: 1.9 }, target: { R: 0.5, H: 1.5 } },
    '2-M4': { kind: 'rule', start: { R: 1.0, H: 1.0 } },
    '3-M1': { kind: 'map', start: { R: 0.6, H: 0.5 }, target: { R: 2.4, H: 1.0 } },
    '3-M2': { kind: 'map', start: { R: 2.6, H: 1.2 }, target: { R: 0.8, H: 0.6 } },
    '3-M3': { kind: 'map', start: { R: 0.4, H: 1.2 }, target: { R: 1.3, H: 1.8 } },
    '3-M4': { kind: 'rule', start: { R: 1.0, H: 1.0 } },
    '4-M1': { kind: 'map', start: { R: 1.9, H: 0.4 }, target: { R: 0.7, H: 1.3 } },
    '4-M2': { kind: 'map', start: { R: 0.3, H: 0.7 }, target: { R: 1.1, H: 0.5 } },
    '4-M3': { kind: 'map', start: { R: 2.5, H: 1.7 }, target: { R: 1.8, H: 1.0 } },
    '4-M4': { kind: 'storm', giant: true, start: { R: 1.0, H: 1.0 } }
  };
  Object.keys(MISSIONS).forEach(function (k) {
    var m = MISSIONS[k];
    if (m.target) { var t = climate({ R: m.target.R, H: m.target.H }); m.targetDesert = t.desert; m.targetCells = t.cells; }
  });
  function runMission(key, set) {
    var m = MISSIONS[key];
    var c = climate({ R: set.R, H: set.H, stop: m.kind === 'rule' && !!set.rule, giant: !!m.giant });
    return { climate: c, kind: m.kind, target: m.targetDesert, targetCells: m.targetCells };
  }
  function verdict(key, res) {
    var m = MISSIONS[key];
    if (m.kind === 'storm') return res.climate.bands >= C.giant_bands_goal ? 'ok' : 'few';
    if (m.kind === 'rule') return res.climate.stopped ? 'ok' : 'spinning';
    if (res.climate.stopped) return 'stopped';
    var e = Math.abs(res.climate.desert - m.targetDesert);
    if (e > C.match_tol_deg) return res.climate.desert < m.targetDesert ? 'low' : 'high';
    if (res.climate.cells !== m.targetCells) return 'cells';
    return 'ok';
  }
  var SOLVE = {
    '1-M4': { R: 1.0, H: 1.0, rule: true }, '2-M4': { R: 1.0, H: 1.0, rule: true }, '3-M4': { R: 1.0, H: 1.0, rule: true },
    '4-M4': { R: 3.0, H: 1.0 }
  };
  Object.keys(MISSIONS).forEach(function (k) { if (MISSIONS[k].target) SOLVE[k] = { R: MISSIONS[k].target.R, H: MISSIONS[k].target.H }; });

  /* ---------------- survey generators ---------------- */
  var SV = {};
  function rr(x, d) { var p = Math.pow(10, d); return Math.round(x * p) / p; }
  /* VII.1 Bend the Wind: latitude and wind speed; commit the Coriolis parameter f = 2 Omega sin(lat), in 10^-5 /s. */
  SV.VII1 = function (seed) {
    var R = L1.rng(seed * 67 + 37);
    var lat = 5 * (2 + Math.floor(R() * 16));
    var speed = 5 + 5 * Math.floor(R() * 6);
    var f = coriolis(lat, 1);
    return { lat: lat, speed: speed, f: f, f1e5: f * 1e5, accel: f * speed };
  };
  /* VII.2 Find the Desert Belt: rotation and heating of an unknown planet; commit the desert latitude. */
  SV.VII2 = function (seed) {
    var R = L1.rng(seed * 71 + 39);
    var rot = rr(0.4 + R() * 2.2, 2), H = rr(0.5 + R() * 1.3, 2);
    return { rot: rot, heat: H, desert: Math.min(85, desertLat(rot, H)), cells: cellsOf(rot, false) };
  };
  /* VII.3 Weigh the Seawater: T and S; commit the density from the linearised formula. */
  SV.VII3 = function (seed) {
    var R = L1.rng(seed * 73 + 41);
    var T = rr(-1.5 + R() * 28, 1), S = rr(32 + R() * 6, 1);
    return { T: T, S: S, rho: density(T, S) };
  };
  /* VII.4 Forecast an El Nino Year (flagship): Pacific SST anomaly (east), trade-wind strength, thermocline depth.
     Predict rainfall change on four coasts: Peru/Ecuador, Australia/Indonesia, California, western Pacific islands;
     timing (months after onset) and one mechanism. */
  var COASTS = [
    { id: 'peru', name: 'Peru and Ecuador coast' },
    { id: 'aus', name: 'Australia and Indonesia' },
    { id: 'cal', name: 'California coast' },
    { id: 'wpac', name: 'Western Pacific islands' }
  ];
  SV.VII4 = function (seed) {
    var R = L1.rng(seed * 79 + 43);
    var kind = R() < 0.6 ? 'nino' : 'nina';
    var sst = kind === 'nino' ? rr(0.8 + R() * 2.2, 1) : -rr(0.8 + R() * 1.8, 1);
    var wind = kind === 'nino' ? rr(40 + R() * 35, 0) : rr(110 + R() * 30, 0);   // % of normal trade-wind strength
    var thermoW = kind === 'nino' ? rr(110 + R() * 50, 0) : rr(150 + R() * 50, 0); // west thermocline depth, m
    var thermoE = kind === 'nino' ? rr(60 + R() * 50, 0) : rr(20 + R() * 25, 0);   // east thermocline depth, m
    var ans = kind === 'nino'
      ? { peru: 'wetter', aus: 'drier', cal: 'wetter', wpac: 'drier' }
      : { peru: 'drier', aus: 'wetter', cal: 'drier', wpac: 'wetter' };
    var onset = 3 + Math.floor(R() * 4);       // month index of onset (0 = Jan)
    var peak = (onset + 6 + Math.floor(R() * 3)) % 12; // peak around the end of the year
    return { kind: kind, sst: sst, wind: wind, thermoW: thermoW, thermoE: thermoE, coasts: COASTS, answer: ans,
      onset: onset, peak: peak, monthsToPeak: (peak - onset + 12) % 12,
      mech: kind === 'nino'
        ? 'Weak trade winds let warm water spread east, so rain follows the warm water to the central and eastern Pacific.'
        : 'Strong trade winds pile warm water in the west, so rain stays over the western Pacific and the east stays cool and dry.' };
  };

  root.RTP_CH7 = { C: C, coriolis: coriolis, density: density, zonalFromRest: zonalFromRest, desertLat: desertLat, cellsOf: cellsOf,
    climate: climate, MISSIONS: MISSIONS, SOLVE: SOLVE, runMission: runMission, verdict: verdict, SV: SV, COASTS: COASTS };
})(typeof window !== 'undefined' ? window : globalThis);
