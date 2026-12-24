/* Run the Planet · Chapter IX shared library (pure: no DOM; loads in node for tests).
   ENSEMBLE LAB: a simple open-planet energy-balance model with adjustable feedbacks.
   Two boxes: surface+mixed layer T (anomaly, °C) and deep ocean Td.
     C dT/dt  = F(t) - lambda T - gamma (T - Td)
     Cd dTd/dt = gamma (T - Td)
   F(t) = co2sens * 5.35 ln(CO2(t)/280) + land * L(t) + volc * V(t) + sol * S(t)
   lambda = 3.7 / sensitivity, sensitivity = warming (°C) per doubling of CO2 at equilibrium.
   All series are stylised reconstructions for reasoning about uncertainty, not a forecast. */
(function (root) {
  'use strict';
  var C = {
    co2_pre: 280, co2_2025: 425, f2x: 3.7, gamma: 0.7, Csurf: 8, Cdeep: 106,
    t_start: 1000, t_end: 2125, dt: 0.25,
    laki: 1783, tambora: 1815, maunder0: 1645, maunder1: 1715
  };
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function rr(x, d) { var p = Math.pow(10, d); return Math.round(x * p) / p; }

  /* ---------- drivers (stylised) ---------- */
  function co2(t) {
    if (t <= 1850) return 280 + 2 * Math.sin(t / 90);
    if (t <= 1958) return 285 + (315 - 285) * (t - 1850) / 108;
    if (t <= 2025) { var u = (t - 1958) / 67; return 315 + (425 - 315) * Math.pow(u, 1.45); }
    return 425 * Math.pow(2, (t - 2025) / 70);
  }
  function landUse(t) { // 0..1 index of cleared land, mostly after 1700
    if (t < 1500) return 0.05 * (t - 1000) / 500;
    return clamp(0.05 + 0.95 * (t - 1500) / 400, 0, 1);
  }
  function bump(t, t0, w) { var x = (t - t0) / w; return t < t0 ? 0 : Math.exp(-x) ; }
  function volcano(t) {
    var v = 0;
    v -= 3.2 * bump(t, 1257, 2.0);          // Samalas
    v -= 2.4 * bump(t, 1452, 1.8);
    v -= 2.0 * bump(t, 1600, 1.6);
    v -= 2.6 * bump(t, 1783, 2.2);           // Laki
    v -= 3.6 * bump(t, 1815.3, 2.0);         // Tambora
    v -= 1.8 * bump(t, 1883, 1.5);
    v -= 1.5 * bump(t, 1991.5, 1.5);
    // small background variability
    v += 0.18 * Math.sin(t * 0.37) * Math.cos(t * 0.113);
    return v;
  }
  function solar(t) {
    var s = 0.35 * Math.sin(t / 33) + 0.2 * Math.sin(t / 11.3 + 1);
    if (t >= 1280 && t <= 1350) s -= 0.5;                 // Wolf minimum
    if (t >= C.maunder0 && t <= C.maunder1) s -= 0.9;     // Maunder minimum
    if (t >= 1790 && t <= 1830) s -= 0.6;                 // Dalton minimum
    return s;
  }
  function internalVar(t) { return 0.08 * Math.sin(t / 9.7) + 0.05 * Math.sin(t / 3.3 + 2); }

  /* p: {sens (°C per doubling), cloud (-1..1 modifier added to sensitivity), ocean (deep-ocean mixing factor 0.2..3),
        volc (0..2), solar (0..2), land (-1..1 W/m2 at full clearing), co2sens (0..1.5 multiplier), rule (feedbacks off)} */
  function defaults() { return { sens: 3.0, ocean: 1.0, volc: 1.0, solar: 1.0, land: -0.2, co2sens: 1.0, rule: false }; }
  function forcing(t, p, future) {
    var c = co2(t);
    if (future && t > 2025) c = co2(t);
    var f = p.co2sens * 5.35 * Math.log(c / 280);
    f += p.land * landUse(t);
    var nat = t <= 2025 ? 1 : 0; // natural shocks only in the past/present record
    f += nat * (p.volc * volcano(t) + p.solar * solar(t));
    return f;
  }
  function lambda(p) {
    var s = clamp(p.sens, 0.6, 8);
    return C.f2x / s;
  }
  /* returns array of [year, T] annual samples from t_start to t_end (or toYear) */
  function run(p0, toYear) {
    var p = Object.assign(defaults(), p0 || {});
    if (p.rule) p.co2sens = 0; // BREAK ONE RULE: CO2 radiative forcing switched off
    var T = 0, Td = 0, out = [], tEnd = toYear || C.t_end, dt = C.dt, next = C.t_start;
    var g = C.gamma * clamp(p.ocean, 0.1, 4);
    var lam = lambda(p);
    for (var t = C.t_start; t <= tEnd + 1e-9; t += dt) {
      if (t >= next - 1e-9) { out.push([rr(t, 2), T + (t <= 2025 ? internalVar(t) : 0)]); next += 1; }
      var F = forcing(t, p);
      var dT = (F - lam * T - g * (T - Td)) / C.Csurf;
      var dTd = g * (T - Td) / C.Cdeep;
      T += dT * dt; Td += dTd * dt;
    }
    return out;
  }
  function at(series, year) {
    var i = Math.round(year - series[0][0]); i = clamp(i, 0, series.length - 1); return series[i][1];
  }
  /* reference "record": a hidden planet with fixed parameters plus the stylised swings */
  var TRUTH = { sens: 3.0, ocean: 1.0, volc: 1.0, solar: 1.0, land: -0.2, co2sens: 1.0 };
  var RECORD = null;
  function record() { if (!RECORD) RECORD = run(TRUTH, 2025); return RECORD; }
  function rmse(series, y0, y1) {
    var R = record(), s = 0, n = 0;
    // compare anomalies relative to the 1850-1900 mean so offsets don't dominate
    function base(sr) { var b = 0, m = 0; for (var y = 1850; y <= 1900; y++) { b += at(sr, y); m++; } return b / m; }
    var b1 = base(series), b2 = base(R);
    for (var y = y0; y <= y1; y++) { var d = (at(series, y) - b1) - (at(R, y) - b2); s += d * d; n++; }
    return Math.sqrt(s / n);
  }
  /* ensemble: vary sensitivity and ocean mixing across plausible ranges, keep members that fit the past */
  function ensemble(p0, tol) {
    var out = [];
    var sens = [1.8, 2.4, 3.0, 3.6, 4.4], oc = [0.5, 1.0, 1.8];
    sens.forEach(function (s) { oc.forEach(function (o) {
      var p = Object.assign({}, defaults(), p0 || {}, { sens: s, ocean: o });
      var sr = run(p);
      var e = rmse(sr, 1600, 2025);
      out.push({ p: p, series: sr, fit: e, ok: e <= (tol || 0.12), end: at(sr, 2125) });
    }); });
    return out;
  }

  /* ---------- missions ----------
     Each file IX.n has M1..M4. Targets are fixed (not seeded) so the Demo solution is reproducible. */
  var WINDOWS = { old: [1600, 1850], modern: [1958, 2025], all: [1600, 2025] };
  var TOL = 0.1;
  function anomaly2025(series) { var b = 0; for (var y = 1850; y <= 1900; y++) b += at(series, y); return at(series, 2025) - b / 51; }
  function spread2125(p0, tol) { var e = ensemble(p0, tol).filter(function (x) { return x.ok; }); if (!e.length) return 0; var v = e.map(function (x) { return x.end; }); return Math.max.apply(null, v) - Math.min.apply(null, v); }
  var MISSIONS = {};
  for (var f = 1; f <= 4; f++) {
    MISSIONS[f + '-M1'] = { kind: 'fit', win: f === 3 ? ['modern'] : f === 4 ? ['all'] : ['old'], par: 6 };
    MISSIONS[f + '-M2'] = { kind: 'fit', win: f === 3 ? ['old', 'modern'] : ['modern'], par: 8 };
    MISSIONS[f + '-M3'] = { kind: 'fan', win: ['all'], par: 8 };
    MISSIONS[f + '-M4'] = { kind: f === 4 ? 'storm' : 'rule', win: ['all'], par: 3 };
  }
  var START = { sens: 1.2, ocean: 2.5, volc: 0.2, solar: 0.2, land: 0.4, co2sens: 0.4, rule: false };
  function evaluate(key, p) {
    var m = MISSIONS[key], q = Object.assign({}, defaults(), START, p || {});
    var sr = run(q);
    var errs = {};
    ['old', 'modern', 'all'].forEach(function (w) { errs[w] = rmse(sr, WINDOWS[w][0], WINDOWS[w][1]); });
    var ok;
    if (m.kind === 'fit') ok = m.win.every(function (w) { return errs[w] <= TOL; });
    else if (m.kind === 'rule') ok = !!q.rule && errs.old <= 0.12;
    else ok = errs.all <= TOL;
    return { ok: ok, errs: errs, series: sr, spread: spread2125(q, 0.12), a2025: anomaly2025(sr), rule: !!q.rule };
  }
  root.RTP_CH9 = { MISSIONS: MISSIONS, WINDOWS: WINDOWS, TOL: TOL, START: START, evaluate: evaluate, spread2125: spread2125, anomaly2025: anomaly2025,
    C: C, co2: co2, landUse: landUse, volcano: volcano, solar: solar, run: run, at: at, record: record,
    rmse: rmse, ensemble: ensemble, defaults: defaults, TRUTH: TRUTH, lambda: lambda, forcing: forcing };
})(typeof window !== 'undefined' ? window : globalThis);
