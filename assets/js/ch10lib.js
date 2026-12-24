/* Run the Planet · Chapter X shared library (pure: no DOM; loads in node for tests).
   KILL ONE SYSTEM: a stylised coupled-planet model of the nine planetary systems studied in Chapters I-IX.
   Each system has a health 0..1. Coupling links pull each system toward a weighted function of the others:
     dh_j/dt = (target_j - h_j) / tau_j,   target_j = prod_i  h_i ^ W[i][j]   (links into j).
   Time is integrated on a log axis from "now" to hundreds of millions of years.
   Switching a system off pins its health to 0 (kill) or to a partial level (perturb).
   System IX (open-system feedbacks) is the set of stabilising feedbacks: weakening it scales how hard
   every push lands, and it also stands for the clean measurements that let us see the others.
   Values are stylised for reasoning about coupling and timescales, not a forecast. */
(function (root) {
  'use strict';
  var SYS = [
    { id: 1, rn: 'I', ch: 'Clock & interior heat', short: 'Interior heat', role: 'Radiogenic and leftover heat drive mantle convection and keep the core liquid enough to stir.' },
    { id: 2, rn: 'II', ch: 'Core & dynamo', short: 'Dynamo', role: 'Motion in the liquid outer core generates the magnetic field that deflects the solar wind.' },
    { id: 3, rn: 'III', ch: 'Plate tectonics', short: 'Tectonics', role: 'Moving plates recycle crust, build mountains, drive volcanism and expose fresh rock.' },
    { id: 4, rn: 'IV', ch: 'Atmosphere & radiation', short: 'Atmosphere', role: 'The air holds pressure, carries heat and absorbs infrared; sunlight in, infrared out.' },
    { id: 5, rn: 'V', ch: 'Carbon-silicate cycle', short: 'Thermostat', role: 'Volcanoes add CO₂; rain and rock weathering remove it, faster when it is warm.' },
    { id: 6, rn: 'VI', ch: 'Oxygen & ozone', short: 'Oxygen & ozone', role: 'Life releases oxygen; ozone high in the air absorbs most ultraviolet light.' },
    { id: 7, rn: 'VII', ch: 'Ocean & air circulation', short: 'Circulation', role: 'Winds and currents, steered by spin, move heat and water from the tropics toward the poles.' },
    { id: 8, rn: 'VIII', ch: 'Ice & orbital cycles', short: 'Ice & orbits', role: 'Ice reflects sunlight; slow orbital cycles pace the ice ages. The Moon steadies the tilt.' },
    { id: 9, rn: 'IX', ch: 'Open-system feedbacks', short: 'Feedbacks', role: 'Water vapour, clouds, ice and the oceans answer every push, and clean measurements reveal them.' }
  ];
  /* W[i][j]: how strongly system j depends on system i (0..1). */
  var W = [
    [0, 0.45, 0.60, 0.10, 0.30, 0, 0, 0, 0],
    [0, 0, 0, 0.35, 0, 0.10, 0, 0, 0],
    [0, 0, 0, 0.25, 0.70, 0.10, 0.20, 0.15, 0],
    [0, 0, 0.15, 0, 0.40, 0.50, 0.60, 0.30, 0],
    [0, 0, 0, 0.35, 0, 0.10, 0, 0.20, 0],
    [0, 0, 0, 0.05, 0, 0, 0, 0, 0],
    [0, 0, 0, 0.10, 0.15, 0.10, 0, 0.35, 0],
    [0, 0, 0, 0.05, 0.05, 0, 0.15, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0]
  ];
  var TAU = [3e8, 2e4, 5e7, 30, 5e5, 2e3, 1e3, 2e4, 1e3];
  var KILL_TAU = [3e8, 2e4, 3e7, 5, 3e5, 20, 50, 5e3, 1];
  var TIMES = [
    { y: 0, label: 'NOW' }, { y: 1 / 365, label: 'DAYS' }, { y: 1, label: 'YEARS' }, { y: 100, label: 'CENTURIES' },
    { y: 1e4, label: '10,000 YEARS' }, { y: 1e6, label: '1 MILLION YEARS' }, { y: 1e7, label: '10 MILLION YEARS' }, { y: 1e8, label: '100 MILLION YEARS' }
  ];
  var FB_GAIN = [1.0, 0.85, 0.65, 0.4];
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function levelHealth(l) { return l >= 3 ? 0 : l === 2 ? 0.35 : l === 1 ? 0.7 : 1; }

  function run(off, tEnd) {
    off = off || [];
    var h = [1, 1, 1, 1, 1, 1, 1, 1, 1];
    var pin = [];
    for (var i = 0; i < 9; i++) pin.push(off[i] ? levelHealth(off[i]) : null);
    var fb = FB_GAIN[off[8] ? off[8] : 0];
    var steps = 900, out = [{ t: 0, h: h.slice() }];
    var tMax = Math.max(tEnd || 1e8, 1e-3);
    var t0 = 1 / 3650, u0 = Math.log10(t0), u1 = Math.log10(tMax + t0);
    for (var s = 1; s <= steps; s++) {
      var ua = u0 + (u1 - u0) * (s - 1) / steps, ub = u0 + (u1 - u0) * s / steps;
      var ta = Math.pow(10, ua) - t0, tb = Math.pow(10, ub) - t0, dt = tb - ta;
      var nh = h.slice();
      for (var j = 0; j < 9; j++) {
        if (j === 8) continue;
        if (pin[j] !== null) { nh[j] = h[j] + (pin[j] - h[j]) * (1 - Math.exp(-dt / KILL_TAU[j])); continue; }
        var target = 1;
        for (var k = 0; k < 9; k++) {
          if (k === j || k === 8) continue;
          var w = W[k][j]; if (!w) continue;
          var eff = 1 - (1 - h[k]) * (0.55 + 0.45 * fb);
          target *= Math.pow(clamp(eff, 0.02, 1), w);
        }
        target = 1 - (1 - target) * (1.25 - 0.25 * fb);
        target = clamp(target, 0, 1);
        nh[j] = h[j] + (target - h[j]) * (1 - Math.exp(-dt / TAU[j]));
      }
      h = nh;
      h[8] = pin[8] !== null ? h[8] + (pin[8] - h[8]) * (1 - Math.exp(-dt / KILL_TAU[8])) : 1;
      out.push({ t: tb, h: h.slice() });
    }
    return out;
  }
  function at(series, y) {
    var best = series[0];
    for (var i = 0; i < series.length; i++) { if (series[i].t <= y) best = series[i]; else break; }
    return best.h.slice();
  }
  function snapshot(off, y) { return at(run(off, Math.max(y, 1e-3) * 1.0001 + 1e-3), y); }
  function strained(h, thr) { thr = thr || 0.75; var n = 0; for (var i = 0; i < 8; i++) if (h[i] < thr) n++; return n; }
  function statusWord(x) { return x >= 0.9 ? 'STEADY' : x >= 0.75 ? 'SHIFTED' : x >= 0.45 ? 'STRAINED' : x >= 0.15 ? 'FAILING' : 'OFFLINE'; }
  function cascadeTimes(k) {
    var off = []; off[k - 1] = 3;
    var sr = run(off, 1e8), res = [];
    for (var j = 0; j < 9; j++) {
      if (j === k - 1) continue;
      var when = null;
      for (var i = 0; i < sr.length; i++) if (sr[i].h[j] < 0.75) { when = sr[i].t; break; }
      res.push({ sys: j + 1, when: when, end: sr[sr.length - 1].h[j] });
    }
    return res;
  }
  var NOTES = {
    1: 'Interior heat fades only over hundreds of millions of years. As the mantle cools, plate motion and volcanism slow, and the carbon supply to the air falls.',
    2: 'Without the dynamo the magnetic shield fades over thousands of years. The solar wind then strips the upper atmosphere slowly, over very long times, as Mars shows.',
    3: 'Without plate tectonics, volcanoes stop returning buried carbon to the air. Weathering keeps drawing CO₂ down, mountains erode flat, and the thermostat loses its supply.',
    4: 'Without the atmosphere, pressure and the greenhouse effect vanish within days to years. Liquid water cannot last on the surface, and the water cycle stops.',
    5: 'Without the carbon-silicate thermostat, nothing balances volcanic CO₂ against weathering. Over millions of years the climate drifts with whatever the volcanoes and rocks happen to do.',
    6: 'Without oxygen and ozone, ultraviolet light reaches the surface within years. Land life is hit first; the oceans change more slowly.',
    7: 'Without circulation, heat stays in the tropics and the poles cool within decades to centuries. Ocean life loses the nutrients that rising deep water brings up.',
    8: 'Without steady ice and a steady tilt, sunlight reflected by ice and the seasons themselves swing. Over tens of thousands of years the climate lurches between extremes.',
    9: 'Weakening the feedbacks does not remove a part of the planet; it removes the answers. Every push lands harder, and without clean measurements we cannot see which loop moved.'
  };

  var MISSIONS = {
    '1-M1': { kind: 'pick', sys: 2, t: 3, answer: 'shield', title: 'Pull the magnetic shield',
      opts: [['shield', 'The shield fades over thousands of years; the atmosphere is stripped only slowly, over very long times'], ['instant', 'The atmosphere blows away within days'], ['nothing', 'Nothing else changes, because the core is sealed off'], ['ocean', 'The oceans freeze within a year']] },
    '1-M2': { kind: 'pick', sys: 3, t: 5, answer: 'supply', title: 'Stop the plates',
      opts: [['supply', 'Volcanoes stop feeding CO₂ back to the air while weathering keeps drawing it down'], ['more', 'CO₂ builds up quickly because volcanoes erupt more'], ['spin', 'Earth stops spinning'], ['field', 'The magnetic field switches off at once']] },
    '1-M3': { kind: 'count', sys: 4, t: 4, title: 'Remove the air' },
    '1-M4': { kind: 'pick', sys: 9, t: 4, answer: 'harder', title: 'BONUS: weaken the feedbacks',
      opts: [['harder', 'Every push lands harder, because the loops that answered it are weaker'], ['same', 'Nothing changes, because feedbacks are only labels'], ['cooler', 'The planet always cools when feedbacks weaken'], ['stops', 'The planet stops turning']] },
    '2-M1': { kind: 'pick', sys: 6, t: 2, answer: 'uv', title: 'Lose the ozone',
      opts: [['uv', 'Ultraviolet light reaches the surface within years, and land life is hit first'], ['dark', 'The surface goes dark because ozone makes sunlight'], ['core', 'The core cools faster'], ['plates', 'The plates stop moving within a year']] },
    '2-M2': { kind: 'pick', sys: 7, t: 3, answer: 'poles', title: 'Stop the conveyor',
      opts: [['poles', 'Heat stays in the tropics and the poles cool over decades to centuries'], ['even', 'Heat spreads more evenly than before'], ['tides', 'The tides stop'], ['oxygen', 'Oxygen doubles']] },
    '2-M3': { kind: 'count', sys: 3, t: 6, title: 'Count the cascade' },
    '2-M4': { kind: 'compare', sys: 4, sys2: 2, t: 2, answer: 'air', title: 'BONUS: which cascade is faster?',
      opts: [['air', 'Removing the atmosphere reaches the surface far sooner than losing the dynamo'], ['dynamo', 'Losing the dynamo reaches the surface far sooner than removing the atmosphere'], ['same', 'Both reach the surface at the same speed'], ['neither', 'Neither affects the surface']] },
    '3-M1': { kind: 'pick', sys: 1, t: 7, answer: 'slow', title: 'Let the interior cool',
      opts: [['slow', 'Over hundreds of millions of years the mantle cools, plates slow and volcanism fades'], ['days', 'The surface freezes within days'], ['faster', 'Plates speed up as the interior cools'], ['none', 'Interior heat has no link to the surface']] },
    '3-M2': { kind: 'pick', sys: 8, t: 4, answer: 'lurch', title: 'Unsteady ice and tilt',
      opts: [['lurch', 'Reflected sunlight and the seasons swing, and over tens of thousands of years the climate lurches'], ['flat', 'Seasons disappear and nothing else changes'], ['spin', 'The day gets longer at once'], ['ocean', 'The ocean conveyor reverses every day']] },
    '3-M3': { kind: 'count', sys: 5, t: 6, title: 'Thermostat off' },
    '3-M4': { kind: 'compare', sys: 6, sys2: 1, t: 3, answer: 'ozone', title: 'BONUS: fast loop or slow loop?',
      opts: [['ozone', 'Losing ozone changes the surface within years; losing interior heat takes hundreds of millions of years'], ['heat', 'Losing interior heat changes the surface within years'], ['same', 'Both act on the same timescale'], ['neither', 'Neither changes the surface']] },
    '4-M1': { kind: 'open', answer: 'core', title: 'STILL OPEN: the inner core',
      opts: [['core', 'How fast the inner core turns relative to the mantle, and what sets the timing of magnetic reversals'], ['age', 'Whether Earth is older than 4 billion years'], ['round', 'Whether Earth is round'], ['orbit', 'Whether Earth orbits the Sun']] },
    '4-M2': { kind: 'open', answer: 'plates', title: 'STILL OPEN: why plates?',
      opts: [['plates', 'Why Earth has plate tectonics while Venus, a similar-sized planet, does not'], ['moon', 'Whether Earth has a moon'], ['water', 'Whether Earth has oceans'], ['iron', "Whether Earth's core is mostly iron"]] },
    '4-M3': { kind: 'open', answer: 'clouds', title: 'STILL OPEN: clouds and particles',
      opts: [['clouds', 'Exactly how much clouds and tiny airborne particles warm or cool the planet'], ['rain', 'Whether clouds are made of water'], ['sun', 'Whether the Sun gives off light'], ['wind', 'Whether wind moves air']] },
    '4-M4': { kind: 'open', answer: 'life', title: 'BONUS: STILL OPEN: the origin of life',
      opts: [['life', 'How chemistry on the early Earth became the first living cells'], ['cells', 'Whether living things are made of cells'], ['dna', 'Whether DNA carries genetic information'], ['fossils', 'Whether fossils exist']] }
  };

  function evaluate(key, st) {
    var m = MISSIONS[key]; st = st || {};
    var res = { ok: false, why: '' };
    if (m.kind === 'open') { res.ok = st.pick === m.answer; res.why = res.ok ? '' : 'pick'; return res; }
    if (m.kind === 'compare') {
      var seen = st.seen || {};
      if (!seen[m.sys] || !seen[m.sys2]) { res.why = 'see'; return res; }
      res.ok = st.pick === m.answer; res.why = res.ok ? '' : 'pick'; return res;
    }
    if (!(st.off && st.off[m.sys - 1] === 3)) { res.why = 'kill'; return res; }
    if ((st.t || 0) < m.t) { res.why = 'time'; return res; }
    var h = snapshot(st.off, TIMES[m.t].y);
    res.h = h; res.count = strained(h);
    if (m.kind === 'count') {
      if (st.count === null || st.count === undefined || st.count === '') { res.why = 'count'; return res; }
      res.ok = Math.abs(+st.count - res.count) < 0.5; res.why = res.ok ? '' : 'count'; return res;
    }
    res.ok = st.pick === m.answer; res.why = res.ok ? '' : 'pick'; return res;
  }
  function solution(key) {
    var m = MISSIONS[key], st = { off: [0, 0, 0, 0, 0, 0, 0, 0, 0], t: m.t || 0, pick: null, count: null, seen: {} };
    if (m.kind === 'open') { st.pick = m.answer; return st; }
    if (m.kind === 'compare') { st.seen[m.sys] = 1; st.seen[m.sys2] = 1; st.off[m.sys - 1] = 3; st.pick = m.answer; return st; }
    st.off[m.sys - 1] = 3;
    if (m.kind === 'count') st.count = strained(snapshot(st.off, TIMES[m.t].y));
    else st.pick = m.answer;
    return st;
  }

  root.RTP_CH10 = { SYS: SYS, W: W, TAU: TAU, TIMES: TIMES, NOTES: NOTES, MISSIONS: MISSIONS,
    run: run, at: at, snapshot: snapshot, strained: strained, statusWord: statusWord, cascadeTimes: cascadeTimes,
    evaluate: evaluate, solution: solution, levelHealth: levelHealth };
})(typeof window !== 'undefined' ? window : globalThis);
