/* Run the Planet · Chapter VIII shared library (pure: no DOM; loads in node for tests/verify_answers.py).
   ORBIT DIALS and the Chapter VIII surveys. Seeded with RTP_CH1.rng.
   Orbital rhythms as three drum tracks: eccentricity (~100 kyr), tilt/obliquity (~41 kyr), precession (~23 kyr).
   65 deg N summer sunlight (W/m^2): Q(t) = Q0 + A_e a_e cos(2 pi t/100 + p_e) + A_o a_o cos(2 pi t/41 + p_o) + A_p a_p cos(2 pi t/23 + p_p).
   Ice-albedo energy balance (global mean): S/4 (1 - albedo(T)) = A - g ln(CO2/CO2_ref) + B T,
   albedo(T) = 0.52 for T <= -12 C, 0.30 for T >= 0 C, linear between. Two stable states (warm, snowball) give hysteresis. */
(function (root) {
  'use strict';
  var L1 = root.RTP_CH1;
  var C = {
    Q0: 480, A_e: 6, A_o: 14, A_p: 24, P_e: 100, P_o: 41, P_p: 23,
    ice_age_below: 456, end_above: 504,
    S0: 1361, A_olr: 205, B_olr: 2.0, g_co2: 5.35,
    alb_ice: 0.52, alb_warm: 0.30, alb_fixed: 0.30, T_cold: -12, T_warm: 0,
    snow_below_C: -15, escape_co2: 32,
    agassiz_year: 1837, milankovic_year: 1941, mud_year: 1976, kirschvink_year: 1992, hoffman_year: 1998, alvarez_year: 1980
  };
  var TRACKS = ['e', 'o', 'p'];
  function rad(d) { return d * Math.PI / 180; }
  function rr(x, d) { var p = Math.pow(10, d); return Math.round(x * p) / p; }

  /* ---------- orbital sinusoids ---------- */
  function track(k, t, amp, phDeg) { return C['A_' + k] * amp * Math.cos(2 * Math.PI * t / C['P_' + k] + rad(phDeg)); }
  /* s: {ae, ao, ap amplitudes 0..1, pe, po, pp phases in degrees}; t in kyr */
  function insol(t, s) {
    return C.Q0 + track('e', t, s.ae, s.pe) + track('o', t, s.ao, s.po) + track('p', t, s.ap, s.pp);
  }
  function curve(s, t0, t1, dt) { var out = []; for (var t = t0; t <= t1 + 1e-9; t += dt) out.push([rr(t, 3), insol(t, s)]); return out; }
  /* northern ice-sheet size index 0..1 from summer sunlight (cool summers let winter snow survive) */
  function iceFromQ(q) { return Math.max(0, Math.min(1, (C.Q0 + 4 - q) / 48)); }

  /* ---------- ice-albedo energy balance ---------- */
  function albedo(T, fb) {
    if (!fb) return C.alb_fixed;
    if (T <= C.T_cold) return C.alb_ice;
    if (T >= C.T_warm) return C.alb_warm;
    return C.alb_ice + (C.alb_warm - C.alb_ice) * (T - C.T_cold) / (C.T_warm - C.T_cold);
  }
  function absorbed(T, fb, F) { return C.S0 / 4 * (1 - albedo(T, fb)) + (F || 0); }
  function outgoing(T, co2) { return C.A_olr - C.g_co2 * Math.log(co2) + C.B_olr * T; }
  /* relax T from a starting branch; F = extra forcing W/m^2 (orbital / solar), co2 in multiples of today */
  function settle(T0, co2, fb, F) {
    var T = T0;
    for (var i = 0; i < 6000; i++) T += 0.05 * (absorbed(T, fb, F) - outgoing(T, co2));
    return T;
  }
  function stateName(T) { return T < C.snow_below_C ? 'snowball' : (T < 5 ? 'cold' : 'warm'); }
  /* o: {co2, fb (false = BREAK ONE RULE), F, start: 'warm'|'snow'} */
  function ebm(o) {
    o = o || {};
    var co2 = o.co2 === undefined ? 1 : o.co2, fb = o.fb !== false, F = o.F || 0;
    var T = settle(o.start === 'snow' ? -60 : 20, co2, fb, F);
    return { T: T, albedo: albedo(T, fb), state: fb ? stateName(T) : (T < 5 ? 'cold' : 'warm'), fb: fb, co2: co2 };
  }
  /* hysteresis loop: sweep F down then up, record T */
  function hysteresis(fb, co2) {
    var down = [], up = [], T = 20, F;
    for (F = 10; F >= -60; F -= 2) { T = settle(T, co2 || 1, fb, F); down.push([F, T]); }
    for (F = -60; F <= 40; F += 2) { T = settle(T, co2 || 1, fb, F); up.push([F, T]); }
    return { down: down, up: up };
  }

  /* ---------- ORBIT DIALS missions ----------
     kind 'ice' (low Q at the cue), 'end' (high Q at the cue), 'snow' (snowball then escape),
     'rule' (Break One Rule: feedback off), 'storm' (STORM MODE, BONUS: Mid-Pleistocene Transition). */
  var MISSIONS = {};
  var CUES = { 1: [60, 130], 2: [90, 170], 3: [45, 210], 4: [110, 150] };
  var STARTS = {
    1: [{ ae: 1, ao: 1, ap: 1, pe: 0, po: 150, pp: 60 }, { ae: 1, ao: 1, ap: 1, pe: 0, po: 20, pp: 200 }],
    2: [{ ae: 1, ao: 1, ap: 1, pe: 90, po: 200, pp: 10 }, { ae: 1, ao: 1, ap: 1, pe: 180, po: 60, pp: 300 }],
    3: [{ ae: 1, ao: 1, ap: 1, pe: 30, po: 100, pp: 120 }, { ae: 1, ao: 1, ap: 1, pe: 270, po: 330, pp: 40 }],
    4: [{ ae: 1, ao: 1, ap: 1, pe: 200, po: 190, pp: 80 }, { ae: 1, ao: 1, ap: 1, pe: 60, po: 250, pp: 90 }]
  };
  for (var f = 1; f <= 4; f++) {
    MISSIONS[f + '-M1'] = { kind: 'ice', cue: CUES[f][0], start: STARTS[f][0] };
    MISSIONS[f + '-M2'] = { kind: 'end', cue: CUES[f][1], start: STARTS[f][1] };
    MISSIONS[f + '-M3'] = { kind: 'snow', start: { co2: 1, cool: 0 } };
    MISSIONS[f + '-M4'] = f === 4 ? { kind: 'storm' } : { kind: 'rule', start: { co2: 1, cool: 0 } };
  }
  function clone(o) { var r = {}; for (var k in o) r[k] = o[k]; return r; }
  /* Snowball scenario, stepped: stage 0 start (warm), 1 snowball reached, 2 escaped.
     set: {cool: cooling forcing magnitude 0..60 W/m^2, co2, rule: feedback off}
     Physics: cooling past the warm-branch limit triggers runaway glaciation; once frozen, weathering stops and
     volcanic CO2 builds up until the snowball branch disappears and the ice melts. */
  function snowRun(set) {
    var fb = !set.rule;
    var cool = set.cool || 0, co2 = set.co2 || 1;
    var a = ebm({ co2: 1, fb: fb, F: -cool, start: 'warm' });
    var snowed = a.state === 'snowball';
    var b = snowed ? ebm({ co2: co2, fb: fb, F: 0, start: 'snow' }) : a;
    return { afterCool: a, afterCO2: b, snowed: snowed, escaped: snowed && b.state === 'warm', fb: fb };
  }
  function verdict(key, set) {
    var m = MISSIONS[key];
    if (m.kind === 'ice' || m.kind === 'end') {
      var q = insol(m.cue, set);
      if (m.kind === 'ice') return { q: q, ok: q <= C.ice_age_below, ice: iceFromQ(q) };
      return { q: q, ok: q >= C.end_above, ice: iceFromQ(q) };
    }
    var r = snowRun(set);
    if (m.kind === 'rule') return { run: r, ok: !r.fb && !r.snowed && (set.cool || 0) >= 40 };
    return { run: r, ok: r.snowed && r.escaped };
  }
  var SOLVE = {};
  Object.keys(MISSIONS).forEach(function (k) {
    var m = MISSIONS[k];
    if (m.kind === 'ice' || m.kind === 'end') {
      /* grid search for a phase setting that meets the goal */
      var best = null, bestQ = m.kind === 'ice' ? 1e9 : -1e9;
      for (var pe = 0; pe < 360; pe += 5) for (var po = 0; po < 360; po += 5) for (var pp = 0; pp < 360; pp += 5) {
        var s = { ae: 1, ao: 1, ap: 1, pe: pe, po: po, pp: pp }, q = insol(m.cue, s);
        if (m.kind === 'ice' ? q < bestQ : q > bestQ) { bestQ = q; best = s; }
      }
      SOLVE[k] = best;
    } else if (m.kind === 'rule') SOLVE[k] = { co2: 1, cool: 50, rule: true };
    else if (m.kind === 'snow') SOLVE[k] = { co2: 64, cool: 40, rule: false };
    else SOLVE[k] = { pick: 'skip' };
  });

  /* ---------- survey generators ---------- */
  var SV = {};
  /* VIII.1 Erratic Detective: boulders carried from an up-ice source; striations and the source direction give ice-flow direction. */
  var ROCKS = [
    { rock: 'red granite', src: 'northern highlands' }, { rock: 'white quartzite', src: 'northern ridge' },
    { rock: 'dark basalt', src: 'northern plateau' }, { rock: 'banded gneiss', src: 'northern shield' }
  ];
  var DIRS = ['north to south', 'north-east to south-west', 'north-west to south-east'];
  SV.VIII1 = function (seed) {
    var R = L1.rng(seed * 83 + 47);
    var rk = ROCKS[Math.floor(R() * ROCKS.length)];
    var di = Math.floor(R() * DIRS.length);
    var dist = 10 * (5 + Math.floor(R() * 40));
    var nB = 3 + Math.floor(R() * 4);
    return { rock: rk.rock, source: rk.src, dir: DIRS[di], dirIndex: di, distKm: dist, boulders: nB,
      answer: { carrier: 'glacier ice', flow: DIRS[di] },
      why: 'The ' + rk.rock + ' boulders match bedrock in the ' + rk.src + ', ' + dist + ' km away, and the scratches on the bedrock run the same way: ice flowing ' + DIRS[di] + ' carried them.' };
  };
  /* VIII.2 Three-Track Rhythm: a synthetic record dominated by one orbital period; read the spacing of peaks. */
  SV.VIII2 = function (seed) {
    var R = L1.rng(seed * 89 + 53);
    var ks = ['e', 'o', 'p'], k = ks[Math.floor(R() * 3)];
    var per = C['P_' + k], ph = R() * 2 * Math.PI;
    var pts = [];
    for (var t = 0; t <= 300; t += 2) {
      var v = Math.cos(2 * Math.PI * t / per + ph) + 0.06 * Math.sin(2 * Math.PI * t / 7 + ph * 2);
      pts.push([t, rr(v, 3)]);
    }
    /* peaks */
    var peaks = [];
    for (var i = 1; i < pts.length - 1; i++) if (pts[i][1] > pts[i - 1][1] && pts[i][1] >= pts[i + 1][1] && pts[i][1] > 0.5) {
      if (peaks.length && pts[i][0] - peaks[peaks.length - 1] < 0.5 * per) { if (pts[i][1] > pts[peaks[peaks.length - 1] / 2][1]) peaks[peaks.length - 1] = pts[i][0]; }
      else peaks.push(pts[i][0]);
    }
    return { track: k, period: per, points: pts, peaks: peaks, cycles: peaks.length > 1 ? peaks.length - 1 : 0,
      names: { e: 'eccentricity (~100 kyr)', o: 'tilt (~41 kyr)', p: 'precession (~23 kyr)' } };
  };
  /* VIII.3 Bubble and Isotope Log: ice-core deuterium (temperature proxy) and trapped-air CO2 move together;
     a sudden cold dip marks the meltwater chill. Read the values at marked depths. */
  SV.VIII3 = function (seed) {
    var R = L1.rng(seed * 97 + 59);
    var pts = [], n = 160;
    var chillAt = 0.12 + R() * 0.06; // fraction of record (age), near the deglaciation
    for (var i = 0; i <= n; i++) {
      var a = i / n * 800; // kyr before present
      var d = -440 + 22 * Math.sin(2 * Math.PI * a / 100 + 0.6) + 8 * Math.sin(2 * Math.PI * a / 41) + 5 * Math.sin(2 * Math.PI * a / 23 + 1);
      var dip = -14 * Math.exp(-Math.pow((a / 800 - chillAt) / 0.012, 2));
      d += dip;
      var co2 = 240 + (d + 440) * 1.25;
      pts.push([rr(a, 1), rr(d, 2), rr(co2, 1)]);
    }
    var marks = [];
    var idxs = [Math.floor(n * 0.02), Math.round(n * chillAt), 25 + Math.floor(R() * 30), 80 + Math.floor(R() * 60)];
    idxs.forEach(function (ix, j) { var p = pts[ix]; marks.push({ id: 'ABCD'[j], age: p[0], dD: p[1], co2: p[2] }); });
    var cold = marks[1], warm = marks[0];
    return { points: pts, marks: marks, chillAge: rr(chillAt * 800, 1),
      answer: { coldMark: 'B', warmMark: 'A', together: 'yes' },
      coldD: cold.dD, warmD: warm.dD };
  };
  /* VIII.4 Build the Record (flagship): ice core, seafloor sediment core, computed orbital curve on one timeline.
     Cross-calibrate (shift the sediment core), then tag each marked feature: orbital, ocean-circulation, other. */
  SV.VIII4 = function (seed) {
    var R = L1.rng(seed * 101 + 61);
    var shift = 2 + Math.floor(R() * 7); // kyr the sediment depth scale is offset by
    var ph = R() * 1.2;
    function orbit(a) { return Math.cos(2 * Math.PI * a / 41 + ph) + 0.7 * Math.cos(2 * Math.PI * a / 23 + 2 * ph) + 0.3 * Math.cos(2 * Math.PI * a / 100); }
    function ice(a) { return orbit(a) - 1.6 * Math.exp(-Math.pow((a - 12.9) / 0.9, 2)) + 0.6 * Math.exp(-Math.pow((a - 8.2) / 0.5, 2)) * -1; }
    function sed(a) { return orbit(a) + 0.1 * Math.sin(a); }
    var orb = [], ic = [], sd = [];
    for (var a = 0; a <= 140; a += 1) { orb.push([a, rr(orbit(a), 3)]); ic.push([a, rr(ice(a), 3)]); sd.push([a, rr(sed(a), 3)]); }
    var feats = [
      { id: 'F1', age: 12.9, tag: 'ocean', why: 'A sharp cold dip seen in the ice core but not in the orbital curve: meltwater slowed the ocean conveyor.' },
      { id: 'F2', age: 0, tag: 'orbital', why: '' },
      { id: 'F3', age: 0, tag: 'orbital', why: '' },
      { id: 'F4', age: 8.2, tag: 'ocean', why: 'A brief cold dip about 8,200 years ago, absent from the orbital curve: another meltwater pulse slowed the conveyor.' },
      { id: 'F5', age: 74, tag: 'other', why: 'A short, sharp spike from a volcanic ash layer: not orbital and not ocean circulation.' }
    ];
    /* orbital features: maxima of the orbital curve between 20 and 135 kyr */
    var maxima = [];
    for (var j = 21; j < 135; j++) if (orb[j][1] > orb[j - 1][1] && orb[j][1] >= orb[j + 1][1]) maxima.push(j);
    var m1 = maxima[Math.floor(R() * Math.max(1, Math.floor(maxima.length / 2)))], m2 = maxima[Math.min(maxima.length - 1, Math.floor(maxima.length / 2) + Math.floor(R() * Math.ceil(maxima.length / 2)))];
    feats[1].age = m1; feats[1].why = 'A warm peak that appears in the ice core, the sediment core and the orbital curve at the same time: paced by the orbit.';
    feats[2].age = m2; feats[2].why = 'Another peak shared by all three records: paced by the orbit.';
    return { shift: shift, orbit: orb, ice: ic, sed: sd, feats: feats,
      tags: { orbital: 'orbital', ocean: 'ocean-circulation', other: 'other' } };
  };

  root.RTP_CH8 = { C: C, TRACKS: TRACKS, track: track, insol: insol, curve: curve, iceFromQ: iceFromQ,
    albedo: albedo, absorbed: absorbed, outgoing: outgoing, settle: settle, ebm: ebm, hysteresis: hysteresis,
    MISSIONS: MISSIONS, SOLVE: SOLVE, snowRun: snowRun, verdict: verdict, SV: SV, clone: clone };
})(typeof window !== 'undefined' ? window : globalThis);
