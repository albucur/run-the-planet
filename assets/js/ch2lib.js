/* Run the Planet · Chapter II shared library (pure: no DOM; loads in node for tests/verify_answers.py).
   Seismic rays (constant-speed mantle model), the DYNAMO toy model, survey generators. Seeded with RTP_CH1.rng. */
(function (root) {
  'use strict';
  var L1 = root.RTP_CH1;
  var C = {
    R_earth_km: 6371, R_core_km: 3480, R_inner_km: 1220, cmb_depth_km: 2891,
    vp_mantle: 10, vs_mantle: 5.8, vp_outer: 9, vp_inner: 11,
    shadow_S_deg: 103, shadow_P_from_deg: 103, shadow_P_to_deg: 143,
    mu0: 1.25663706212e-6, sigma_core: 6e5, U_core: 5e-4, L_core: 2.26e6,
    B_earth_uT: 50, day_s: 86164, mars_day_s: 88642, year_s: 3.15576e7,
    mars_R_km: 3390, mars_pressure_frac: 0.006, reversal_kyr: 780, reversal_duration_kyr: 5
  };
  var D2R = Math.PI / 180;
  var P = {
    /* constant-speed mantle: the ray that grazes the core leaves the surface at angular distance 2 acos(rc/R) */
    shadowDeg: function (rc, R) { return 2 * Math.acos(rc / (R || C.R_earth_km)) / D2R; },
    coreFromShadow: function (deg, R) { return (R || C.R_earth_km) * Math.cos(deg * D2R / 2); },
    travelS: function (deltaDeg, v, R) { return 2 * (R || C.R_earth_km) * Math.sin(deltaDeg * D2R / 2) / v; },
    snell: function (i1deg, v1, v2) { var s = Math.sin(i1deg * D2R) * v2 / v1; return s >= 1 ? 90 : Math.asin(s) / D2R; },
    critical: function (v1, v2) { return v1 >= v2 ? 90 : Math.asin(v1 / v2) / D2R; },
    Rm: function (sigma, U, Lc) { return C.mu0 * sigma * U * Lc; },
    dipoleRatio: function (r1, r2) { return Math.pow(r1 / r2, 3); },
    omega: function (periodS) { return 2 * Math.PI / periodS; },
    coolingRatio: function (Ra, Rb) { return Ra / Rb; }   // surface/volume = 3/R, so cooling rate scales as 1/R
  };

  /* ---------------- DYNAMO toy model ----------------
     Controls are multiples of Earth today: spin s (0..2), core heat flow h (0..1.5), conductivity c (0.2..1.5).
     Drive D = s * h * c. Field (Earth = 1) B = sqrt(D / D0) when D >= Dc, else 0 (dynamo needs D above a critical value).
     Threshold for a working shield: B >= BTH. Frozen core: h = 0, D = 0. */
  var DY = { D0: 1.0, Dc: 0.15, BTH: 0.6, YEARS: 1e9, STEPS: 240 };
  function drive(s, h, c, frozen) { return frozen ? 0 : s * h * c; }
  function field(D) { return D < DY.Dc ? 0 : Math.sqrt(D / DY.D0); }
  /* one run: returns time series. storm: per-step storm strength (seeded). reversal: {at, len} fraction of the run, field dips during it. */
  function run(o) {
    var R = L1.rng(o.seed || 1), n = DY.STEPS, out = [], atm = 1, held = 0, below = 0, minB = 9, t;
    var storms = []; for (var i = 0; i < n; i++) storms.push(0.6 + 0.8 * R());
    for (i = 0; i < n; i++) {
      t = (i + 0.5) / n;
      var s = o.spinAt ? o.spinAt(t) : o.spin, h = o.heatAt ? o.heatAt(t) : o.heat, c = o.cond;
      var B = field(drive(s, h, c, o.frozen));
      if (o.reversal && t >= o.reversal.at && t < o.reversal.at + o.reversal.len) B = B * (o.reversal.dip === undefined ? 0.3 : o.reversal.dip);
      var shield = Math.min(1, B / DY.BTH);
      var loss = (1 - shield) * 0.55 * storms[i] / n * (o.stormBoost && o.reversal && t >= o.reversal.at && t < o.reversal.at + o.reversal.len ? o.stormBoost : 1);
      atm = Math.max(0, atm - loss);
      if (B >= DY.BTH) held++; else below++;
      minB = Math.min(minB, B);
      out.push({ t: t, B: B, atm: atm, storm: storms[i] });
    }
    return { series: out, atm: atm, heldFrac: held / n, below: below, minB: minB, B0: field(drive(o.spin, o.heat, o.cond, o.frozen)) };
  }
  /* smallest drive that keeps B >= threshold */
  function driveFor(B) { return B * B * DY.D0; }

  /* ---------------- surveys (seeded) ---------------- */
  var SV = {};
  /* II.1 Find the Core: hidden core radius; straight-ray shadow edge; stations at angular distances */
  SV.II1 = function (seed) {
    var R = L1.rng(seed * 7 + 2), rc = Math.round(3150 + R() * 650), edge = P.shadowDeg(rc);
    return { rc: rc, edge: edge, R: C.R_earth_km, vp: C.vp_mantle, vs: C.vs_mantle };
  };
  /* II.2 Wind the Dynamo: hidden flow speed, find Rm */
  SV.II2 = function (seed) {
    var R = L1.rng(seed * 11 + 5), U = (2 + Math.round(R() * 8)) * 1e-4, sig = (4 + Math.round(R() * 4)) * 1e5;
    return { U: U, sigma: sig, L: C.L_core, Rm: P.Rm(sig, U, C.L_core) };
  };
  /* II.3 lava stack: polarity sequence with ages */
  SV.II3 = function (seed) {
    var R = L1.rng(seed * 13 + 1), n = 7, layers = [], pol = R() < 0.5 ? 1 : -1, age = 0;
    for (var i = 0; i < n; i++) { if (i && R() < 0.45) pol = -pol; age += Math.round(80 + R() * 220); layers.push({ i: i, pol: pol, ageKa: age, thick: Math.round(4 + R() * 12) }); }
    var flips = 0; for (i = 1; i < n; i++) if (layers[i].pol !== layers[i - 1].pol) flips++;
    return { layers: layers, flips: flips };
  };
  /* II.4 Mars or Earth: cooling timescale ratio = R ratio (surface/volume ~ 1/R) */
  SV.II4 = function (seed) {
    var R = L1.rng(seed * 17 + 3), rp = Math.round(2400 + R() * 2600);
    return { Rp: rp, Re: C.R_earth_km, ratio: C.R_earth_km / rp, tEarthGyr: 4 + R() * 4 };
  };

  root.RTP_CH2 = { C: C, P: P, DY: DY, drive: drive, field: field, run: run, driveFor: driveFor, SV: SV };
})(typeof window !== 'undefined' ? window : globalThis);
