/* Run the Planet · Chapter II ROX ASKS item bank (30 items). The answer gate re-derives every numeric part.
   heavy / heavyNote are data only and are NEVER rendered in the player UI. */
(function (root) {
  'use strict';
  var L = root.RTP_CH1, K = root.RTP_CH2, C = K.C, P = K.P, uni = L.uni, pick = L.pick, shuffle = L.shuffle;
  function r(x, d) { var p = Math.pow(10, d); return Math.round(x * p) / p; }
  var D2R = Math.PI / 180;
  var T = {
    shadow: { id: 'shadow', tex: 'r_c = R\\cos(\\Delta/2)' },
    shadowWrong: { id: 'shadowW', tex: 'r_c = R\\sin(\\Delta/2)' },
    chord: { id: 'chord', tex: 't = \\dfrac{2R\\sin(\\Delta/2)}{v}' },
    speed: { id: 'speed', tex: 't = \\dfrac{R\\Delta}{v}' },
    snell: { id: 'snell', tex: '\\dfrac{\\sin i_1}{v_1} = \\dfrac{\\sin i_2}{v_2}' },
    snellW: { id: 'snellW', tex: '\\dfrac{\\sin i_1}{v_2} = \\dfrac{\\sin i_2}{v_1}' },
    rm: { id: 'rm', tex: 'R_m = \\mu_0\\,\\sigma\\,U\\,L' },
    rmW: { id: 'rmW', tex: 'R_m = \\dfrac{\\mu_0\\,\\sigma}{U\\,L}' },
    dip: { id: 'dip', tex: 'B(r) \\propto \\dfrac{1}{r^3}' },
    dipW: { id: 'dipW', tex: 'B(r) \\propto \\dfrac{1}{r^2}' },
    cool: { id: 'cool', tex: '\\dfrac{\\text{rate}_1}{\\text{rate}_2} = \\dfrac{R_2}{R_1}' },
    coolW: { id: 'coolW', tex: '\\dfrac{\\text{rate}_1}{\\text{rate}_2} = \\dfrac{R_1}{R_2}' }
  };
  function tray(R, list) { return shuffle(R, list.map(function (x) { return { id: x[0].id, tex: x[0].tex, ok: !!x[1] }; })); }
  var KM = ['km', 'm', 'km/s', 's'], DEG = ['°', 'rad', 'km', 's'], SEC = ['s', 'min', 'km', 'km/s'];

  var ITEMS = [
  /* ---------- Tier 1 ---------- */
  { id: 'T1-01', tier: 1, fmt: 'mc', from: 'II.1', nc: 'C', heavy: 0, heavyNote: '', title: 'Which wave stops?',
    gen: function (R) { return { givens: {}, prompt: 'Which seismic wave cannot travel through the liquid outer core?',
      mc: { opts: shuffle(R, [{ t: 'S waves (shear)', ok: true }, { t: 'P waves (compressional)', why: 'P waves travel through liquids; they slow down but get through.' }, { t: 'Both equally' }, { t: 'Neither' }, { t: 'Only sound in air' }]) }, parts: [],
      hint: 'A liquid cannot spring back from a sideways push.', explain: 'S waves need rigidity; liquids have none.' }; } },
  { id: 'T1-02', tier: 1, fmt: 'tools', from: 'II.1', nc: 'N', heavy: 1, heavyNote: 'Uses cos of half the shadow angle: r_c = R cos(Δ/2).', title: 'Shadow ruler',
    gen: function (R) { var rc = Math.round(uni(R, 3100, 3800)), dl = P.shadowDeg(rc);
      return { givens: { rc: rc, delta: dl }, prompt: 'In the straight-ray model the S-wave shadow begins at <b>Δ = ' + dl.toFixed(1) + '°</b> from the quake. Earth\'s radius is 6,371 km. Pick your tool and find the core radius.',
        tray: tray(R, [[T.shadow, 1], [T.shadowWrong], [T.chord]]),
        parts: [{ label: 'core radius', value: rc, unit: 'km', units: KM, tol: 0.02 }],
        hint: 'The grazing ray touches the core; the angle from the centre to the tangent point is Δ/2.', explain: '\\(r_c = 6371\\cos(\\Delta/2)\\).' }; } },
  { id: 'T1-03', tier: 1, fmt: 'tools', from: 'II.1', nc: 'N', heavy: 1, heavyNote: 'Straight-ray travel time t = 2R sin(Δ/2) / v.', title: 'Chord time',
    gen: function (R) { var dl = Math.round(uni(R, 30, 100)), v = r(uni(R, 8, 12), 1);
      return { givens: { delta: dl, v: v }, prompt: 'A straight ray crosses the mantle as a chord to a station <b>' + dl + '°</b> from the quake. Average speed <b>' + v + ' km/s</b>. Find the travel time.',
        tray: tray(R, [[T.chord, 1], [T.speed], [T.shadow]]),
        parts: [{ label: 'travel time', value: P.travelS(dl, v), unit: 's', units: SEC, tol: 0.02 }],
        hint: 'Chord length = 2 R sin(Δ/2).', explain: 'Divide the chord by the speed.' }; } },
  { id: 'T1-04', tier: 1, fmt: 'commit', from: 'II.1', nc: 'C', heavy: 0, heavyNote: '', title: 'Lehmann\'s faint arrivals',
    gen: function (R) { return { givens: {}, prompt: 'In 1936 Lehmann found faint P arrivals inside the P-wave shadow zone. Commit what they revealed.',
      commit: { q: 'The faint arrivals showed…', opts: shuffle(R, [{ t: 'a solid inner core that reflects waves back into the shadow', ok: true }, { t: 'that the whole core is liquid' }, { t: 'that seismometers were broken' }]) }, parts: [],
      hint: 'Something inside the core bounced waves back.', explain: 'A solid inner core.' }; } },
  { id: 'T1-05', tier: 1, fmt: 'bug', from: 'II.1', nc: 'C', heavy: 0, heavyNote: '', title: 'Dusty\'s drill plan',
    gen: function (R) { return { givens: {}, prompt: 'Dusty plans to check the core. Tap the step where the plan breaks.',
      bug: { lines: ['Drill a hole straight down.', 'Keep drilling to 2,900 km.', 'Lower a camera and photograph the core.'], bad: 1 }, parts: [],
      hint: 'The deepest hole ever drilled is about 12 km.', explain: 'We listen instead of drilling.' }; } },
  { id: 'T1-06', tier: 1, fmt: 'mc', from: 'II.1', nc: 'C', heavy: 0, heavyNote: '', title: 'Shadow zone',
    gen: function (R) { return { givens: {}, prompt: 'The S-wave shadow zone is the region where…',
      mc: { opts: shuffle(R, [{ t: 'direct S waves are not recorded, beyond about 103° from the quake', ok: true }, { t: 'earthquakes never happen' }, { t: 'the Sun is blocked by the Earth' }, { t: 'P waves are fastest' }, { t: 'the crust is thickest' }]) }, parts: [],
      hint: 'Think about what blocks S waves.', explain: 'The liquid core blocks direct S waves.' }; } },
  { id: 'T1-07', tier: 1, fmt: 'commit', from: 'II.1', nc: 'N', heavy: 0, heavyNote: '', title: 'Inner core size',
    gen: function (R) { return { givens: {}, prompt: 'Commit the radius of the solid inner core.',
      commit: { q: 'Inner core radius is about…', opts: shuffle(R, [{ t: '1,220 km', ok: true }, { t: '3,480 km' }, { t: '6,371 km' }]) },
      parts: [{ label: 'inner core radius', value: 1220, unit: 'km', units: KM, tol: 0.05 }],
      hint: 'Smaller than the outer core radius of 3,480 km.', explain: 'About 1,220 km.' }; } },
  { id: 'T1-08', tier: 1, fmt: 'tools', from: 'II.1', nc: 'N', heavy: 0, heavyNote: '', title: 'Distance from time',
    gen: function (R) { var t = Math.round(uni(R, 200, 900)), v = r(uni(R, 5, 8), 1);
      return { givens: { t: t, v: v }, prompt: 'An S wave travels at <b>' + v + ' km/s</b> and arrives <b>' + t + ' s</b> after the quake, along a path. How long is the path?',
        tray: tray(R, [[{ id: 'd', tex: 'd = v\\,t' }, 1], [{ id: 'd2', tex: 'd = v / t' }], [T.speed]]),
        parts: [{ label: 'path length', value: v * t, unit: 'km', units: KM, tol: 0.02 }],
        hint: 'Distance = speed × time.', explain: '\\(d = vt\\).' }; } },

  /* ---------- Tier 2 ---------- */
  { id: 'T2-01', tier: 2, fmt: 'commit', from: 'II.2', nc: 'C', heavy: 0, heavyNote: '', title: 'Gilbert\'s terrella',
    gen: function (R) { return { givens: {}, prompt: 'In 1600 Gilbert showed that compasses around a lodestone sphere behave like compasses around Earth. Commit his conclusion.',
      commit: { q: 'Gilbert concluded…', opts: shuffle(R, [{ t: 'Earth itself is a giant magnet', ok: true }, { t: 'the stars pull compass needles' }, { t: 'compasses point to mountains' }]) }, parts: [],
      hint: 'The little Earth behaved like the big one.', explain: 'Earth is a magnet.' }; } },
  { id: 'T2-02', tier: 2, fmt: 'bug', from: 'II.2', nc: 'C', heavy: 0, heavyNote: '', title: 'A hot permanent magnet?',
    gen: function (R) { return { givens: {}, prompt: 'Dusty explains the field. Tap the step where it breaks.',
      bug: { lines: ['The core is made of iron.', 'Iron can be a permanent magnet.', 'The core is thousands of degrees hot, and still a permanent magnet.', 'So Earth is a giant bar magnet.'], bad: 2 }, parts: [],
      hint: 'Above the Curie temperature, permanent magnetism is lost.', explain: 'Hot iron cannot keep permanent magnetism; the field is generated by motion.' }; } },
  { id: 'T2-03', tier: 2, fmt: 'tools', from: 'II.2', nc: 'N', heavy: 1, heavyNote: 'Magnetic Reynolds number R_m = μ₀ σ U L with powers-of-ten inputs.', title: 'Magnetic Reynolds number',
    gen: function (R) { var U = r(uni(R, 0.2, 1.2), 2) * 1e-3, sig = pick(R, [4e5, 6e5, 8e5]);
      return { givens: { U: U, sigma: sig, L: C.L_core }, prompt: 'Outer-core iron: conductivity <b>' + (sig / 1e5) + ' × 10⁵ S/m</b>, flow speed <b>' + (U * 1000).toFixed(2) + ' mm/s</b>, length scale <b>2,260 km</b>, μ₀ = 1.257 × 10⁻⁶. Pick your tool and compute R_m.',
        tray: tray(R, [[T.rm, 1], [T.rmW], [T.dip]]),
        parts: [{ label: 'R_m', value: P.Rm(sig, U, C.L_core), unit: 'none', units: ['none', 's', 'm', 'T'], tol: 0.03 }],
        hint: 'R_m = μ₀ σ U L. Keep SI units.', explain: 'Order of magnitude hundreds to thousands: dynamo regime.' }; } },
  { id: 'T2-04', tier: 2, fmt: 'mc', from: 'II.2', nc: 'C', heavy: 0, heavyNote: '', title: 'Three ingredients',
    gen: function (R) { return { givens: {}, prompt: 'Which set keeps a self-winding dynamo running?',
      mc: { opts: shuffle(R, [{ t: 'conducting liquid, motion driven by escaping heat, and spin', ok: true }, { t: 'a solid permanent magnet only' }, { t: 'sunlight and oceans' }, { t: 'static rock and no heat flow' }, { t: 'the Moon\'s gravity only' }]) }, parts: [],
      hint: 'Remove one and the field dies.', explain: 'Conductor + motion + rotation.' }; } },
  { id: 'T2-05', tier: 2, fmt: 'tools', from: 'II.2', nc: 'N', heavy: 1, heavyNote: 'Dipole field falls as 1/r³: ratio of cubes.', title: 'Dipole fade',
    gen: function (R) { var a = r(uni(R, 1.5, 4), 1);
      return { givens: { k: a }, prompt: 'A dipole field falls as 1/r³. At <b>' + a + '</b> Earth radii from the centre, how many times weaker is the field than at the surface (1 Earth radius)? Give the factor.',
        tray: tray(R, [[T.dip, 1], [T.dipW], [T.rm]]),
        parts: [{ label: 'weaker by a factor', value: Math.pow(a, 3), unit: 'none', units: ['none', 'km', 'T', 's'], tol: 0.02 }],
        hint: 'Cube the distance ratio.', explain: '\\(' + a + '^3\\).' }; } },
  { id: 'T2-06', tier: 2, fmt: 'commit', from: 'II.2', nc: 'C', heavy: 0, heavyNote: '', title: 'What does spin do?',
    gen: function (R) { return { givens: {}, prompt: 'Commit the role of Earth\'s rotation in the dynamo.',
      commit: { q: 'Rotation…', opts: shuffle(R, [{ t: 'organises the moving iron into aligned columns through the Coriolis effect', ok: true }, { t: 'creates the iron in the core' }, { t: 'has no effect at all' }]) }, parts: [],
      hint: 'Spin does not make the heat.', explain: 'Coriolis organises the flow.' }; } },
  { id: 'T2-07', tier: 2, fmt: 'tools', from: 'II.2', nc: 'N', heavy: 1, heavyNote: 'Solve R_m = μ₀ σ U L for U; powers of ten.', title: 'How fast must iron flow?',
    gen: function (R) { var Rm = pick(R, [500, 850, 1000]), sig = 6e5;
      return { givens: { Rm: Rm, sigma: sig, L: C.L_core }, prompt: 'Target R_m = <b>' + Rm + '</b>, σ = 6 × 10⁵ S/m, L = 2,260 km. Find the flow speed U.',
        tray: tray(R, [[{ id: 'u', tex: 'U = R_m / (\\mu_0 \\sigma L)' }, 1], [T.rmW], [T.dip]]),
        parts: [{ label: 'flow speed U', value: Rm / (C.mu0 * sig * C.L_core) * 1000, unit: 'mm/s', units: ['mm/s', 'm/s', 'km/s', 's'], tol: 0.03 }],
        hint: 'Rearrange for U.', explain: 'About a millimetre per second.' }; } },
  { id: 'T2-08', tier: 2, fmt: 'mc', from: 'II.2', nc: 'C', heavy: 0, heavyNote: '', title: 'Aurora status light',
    gen: function (R) { return { givens: {}, prompt: 'Auroras happen because…',
      mc: { opts: shuffle(R, [{ t: 'charged particles follow field lines toward the poles and hit the upper air, which glows', ok: true }, { t: 'the Sun reflects off ice' }, { t: 'volcanoes light the sky' }, { t: 'the Moon glows green' }, { t: 'clouds catch fire' }]) }, parts: [],
      hint: 'Follow the field lines.', explain: 'Particles guided by the field excite air.' }; } },

  /* ---------- Tier 3 ---------- */
  { id: 'T3-01', tier: 3, fmt: 'commit', from: 'II.3', nc: 'C', heavy: 0, heavyNote: '', title: 'Locked in lava',
    gen: function (R) { return { givens: {}, prompt: 'Commit how lava records the field direction.',
      commit: { q: 'Lava records the field…', opts: shuffle(R, [{ t: 'as it cools through the Curie temperature, magnetic minerals lock in the direction', ok: true }, { t: 'by absorbing sunlight' }, { t: 'only while it is molten' }]) }, parts: [],
      hint: 'Think of a save point.', explain: 'Cooling through the Curie temperature.' }; } },
  { id: 'T3-02', tier: 3, fmt: 'tools', from: 'II.3', nc: 'N', heavy: 0, heavyNote: '', title: 'Counting flips',
    gen: function (R) { var n = Math.round(uni(R, 6, 14)), f = Math.round(uni(R, 2, n - 1));
      return { givens: { n: n, f: f }, prompt: 'A stack has <b>' + n + '</b> lava layers and the polarity changes between neighbours <b>' + f + '</b> times. How many intervals of constant polarity are there?',
        tray: tray(R, [[{ id: 'i', tex: 'N = f + 1' }, 1], [{ id: 'i2', tex: 'N = f - 1' }], [{ id: 'i3', tex: 'N = 2f' }]]),
        parts: [{ label: 'intervals', value: f + 1, unit: 'none', units: ['none', 'yr', 'km', 's'], tol: 0.001 }],
        hint: 'Cuts in a rope: n cuts make n + 1 pieces.', explain: '\\(f + 1\\).' }; } },
  { id: 'T3-03', tier: 3, fmt: 'bug', from: 'II.3', nc: 'C', heavy: 0, heavyNote: '', title: 'Reversal panic',
    gen: function (R) { return { givens: {}, prompt: 'Dusty describes a reversal. Tap the step that breaks.',
      bug: { lines: ['The field weakens and becomes messy.', 'The poles swap over a few thousand years.', 'The field switches off completely and the atmosphere is stripped at once.'], bad: 2 }, parts: [],
      hint: 'Reversals happened many times; the air stayed.', explain: 'The field weakens but does not vanish.' }; } },
  { id: 'T3-04', tier: 3, fmt: 'tools', from: 'II.3', nc: 'N', heavy: 1, heavyNote: 'Rate × time with unit conversion kyr to reversals; multi-step.', title: 'How often does it flip?',
    gen: function (R) { var rate = r(uni(R, 1.5, 5), 1), span = pick(R, [10, 20, 30]);
      return { givens: { rate: rate, span: span }, prompt: 'Over the last <b>' + span + ' million years</b> the field reversed on average <b>' + rate + '</b> times per million years. How many reversals is that?',
        tray: tray(R, [[{ id: 'n', tex: 'N = \\text{rate} \\times \\text{time}' }, 1], [{ id: 'n2', tex: 'N = \\text{rate} / \\text{time}' }], [T.cool]]),
        parts: [{ label: 'reversals', value: rate * span, unit: 'none', units: ['none', 'Myr', 'yr', 'km'], tol: 0.02 }],
        hint: 'Multiply rate by time.', explain: 'Rate times span.' }; } },
  { id: 'T3-05', tier: 3, fmt: 'mc', from: 'II.3', nc: 'C', heavy: 0, heavyNote: '', title: 'Last reversal',
    gen: function (R) { return { givens: {}, prompt: 'The last reversal of Earth\'s field happened about…',
      mc: { opts: shuffle(R, [{ t: '780,000 years ago', ok: true }, { t: '780 years ago' }, { t: '78 million years ago' }, { t: '4.5 billion years ago' }, { t: 'last Tuesday' }]) }, parts: [],
      hint: 'Less than a million, more than a hundred thousand.', explain: 'About 780 ka.' }; } },
  { id: 'T3-06', tier: 3, fmt: 'commit', from: 'II.3', nc: 'C', heavy: 0, heavyNote: '', title: 'Brunhes and Matuyama',
    gen: function (R) { return { givens: {}, prompt: 'Commit what Matuyama (1929) added to Brunhes\'s (1906) discovery.',
      commit: { q: 'Matuyama showed…', opts: shuffle(R, [{ t: 'older rocks are reversed and younger ones normal, so reversals mark periods of time', ok: true }, { t: 'compasses do not work in Japan' }, { t: 'lava is never magnetic' }]) }, parts: [],
      hint: 'Order in time.', explain: 'Reversals are epochs.' }; } },
  { id: 'T3-07', tier: 3, fmt: 'plan', from: 'II.3', nc: 'C', heavy: 0, heavyNote: '', title: 'Plan the lava survey',
    gen: function (R) { return { givens: {}, prompt: 'Put the steps of a lava-polarity survey in order. Leave out the step that does not belong.',
      steps: [{ t: 'Map the stack: oldest layer at the bottom.', ok: true }, { t: 'Take oriented samples from each layer.', ok: true }, { t: 'Measure each sample\'s magnetic direction in the lab.', ok: true }, { t: 'Compare directions with today\'s field and count the flips.', ok: true }, { t: 'Melt the samples to see what happens.', ok: false, decoy: true }],
      parts: [], hint: 'Keep the orientation; do not destroy the record.', explain: 'Map, sample, measure, compare.' }; } },
  { id: 'T3-08', tier: 3, fmt: 'tools', from: 'II.1', nc: 'N', heavy: 1, heavyNote: 'Snell\'s law sin i1 / v1 = sin i2 / v2; trigonometry.', title: 'Bent ray',
    gen: function (R) { var i1 = Math.round(uni(R, 20, 50)), v1 = r(uni(R, 6, 8), 1), v2 = r(uni(R, 9, 12), 1);
      return { givens: { i1: i1, v1: v1, v2: v2 }, prompt: 'A P ray hits a boundary at <b>' + i1 + '°</b> from the normal. Speed <b>' + v1 + ' km/s</b> above, <b>' + v2 + ' km/s</b> below. Find the angle below.',
        tray: tray(R, [[T.snell, 1], [T.snellW], [T.shadow]]),
        parts: [{ label: 'angle below', value: P.snell(i1, v1, v2), unit: '°', units: DEG, tol: 0.02 }],
        hint: 'Faster layer, larger angle from the normal.', explain: 'Snell\'s law.' }; } },

  /* ---------- Tier 4 ---------- */
  { id: 'T4-01', tier: 4, fmt: 'tools', from: 'II.4', nc: 'N', heavy: 0, heavyNote: '', title: 'Cooling speed',
    gen: function (R) { var rp = Math.round(uni(R, 2400, 5000));
      return { givens: { Rp: rp }, prompt: 'A planet of radius <b>' + rp + ' km</b> cools at a rate that scales as 1/R. How many times faster than Earth (6,371 km) does it cool?',
        tray: tray(R, [[T.cool, 1], [T.coolW], [T.dip]]),
        parts: [{ label: 'factor', value: 6371 / rp, unit: 'none', units: ['none', 'km', 's', 'yr'], tol: 0.02 }],
        hint: 'Surface over volume is 3/R.', explain: '\\(6371 / R\\).' }; } },
  { id: 'T4-02', tier: 4, fmt: 'argue', from: 'II.4', nc: 'C', heavy: 0, heavyNote: '', title: 'Mars\'s missing air',
    gen: function (R) { return { givens: {}, prompt: 'Rox: "Mars lost much of its air. Make the case that the dead dynamo mattered."',
      argue: { stance: [{ t: 'Argue: losing the dynamo let the solar wind strip the atmosphere', ok: true }, { t: 'Concede: the dynamo is unrelated' }], need: 2,
        claims: shuffle(R, [{ t: 'Without a global field, solar-wind particles reach the upper atmosphere directly.', ok: true }, { t: 'Orbiters measure ions escaping from Mars today.', ok: true }, { t: 'Mars has patches of crustal magnetism, fossils of an ancient dynamo.', ok: true }, { t: 'Mars is red because of rust.', ok: false }]),
        push: 'Could it just be Mars\'s low gravity?', rebut: shuffle(R, [{ t: 'Low gravity helps escape, but the measured ion escape and the fossil magnetism tie the loss to the lost shield.', ok: true }, { t: 'Gravity explains everything.', why: 'Gravity matters, but the evidence points to escape driven by the solar wind.' }]) },
      parts: [], hint: 'Use the measurements.', explain: 'Shield loss plus measured escape.' }; } },
  { id: 'T4-03', tier: 4, fmt: 'commit', from: 'II.4', nc: 'N', heavy: 0, heavyNote: '', title: 'Mars pressure',
    gen: function (R) { return { givens: {}, prompt: 'Commit Mars\'s surface pressure compared with Earth\'s.',
      commit: { q: 'Mars surface pressure is about…', opts: shuffle(R, [{ t: '0.6% of Earth\'s', ok: true }, { t: '60% of Earth\'s' }, { t: '6 times Earth\'s' }]) },
      parts: [{ label: 'percent of Earth', value: 0.6, unit: '%', units: ['%', 'none', 'km', 's'], tol: 0.2 }],
      hint: 'Well under one percent.', explain: 'About 0.6%.' }; } },
  { id: 'T4-04', tier: 4, fmt: 'tools', from: 'II.1', nc: 'N', heavy: 1, heavyNote: 'Snell critical angle i_c = asin(v1/v2); inverse trigonometry.', title: 'Critical angle',
    gen: function (R) { var v1 = r(uni(R, 6, 8), 1), v2 = r(v1 + uni(R, 2, 4), 1);
      return { givens: { v1: v1, v2: v2 }, prompt: 'Speeds <b>' + v1 + ' km/s</b> above and <b>' + v2 + ' km/s</b> below a boundary. Find the critical angle of incidence above which the ray is totally reflected.',
        tray: tray(R, [[{ id: 'cr', tex: 'i_c = \\arcsin(v_1/v_2)' }, 1], [T.snellW], [T.shadow]]),
        parts: [{ label: 'critical angle', value: P.critical(v1, v2), unit: '°', units: DEG, tol: 0.02 }],
        hint: 'Set the refracted angle to 90°.', explain: '\\(\\arcsin(v_1/v_2)\\).' }; } },
  { id: 'T4-05', tier: 4, fmt: 'mc', from: 'II.4', nc: 'C', heavy: 0, heavyNote: '', title: 'Why Mars cooled',
    gen: function (R) { return { givens: {}, prompt: 'Why did Mars lose its dynamo while Earth kept its?',
      mc: { opts: shuffle(R, [{ t: 'Mars is smaller, so it lost its internal heat faster and core convection faded', ok: true }, { t: 'Mars is closer to the Sun' }, { t: 'Mars has no iron' }, { t: 'Mars spins backwards' }, { t: 'Mars has two moons' }]) }, parts: [],
      hint: 'Surface to volume.', explain: 'Smaller body, faster cooling.' }; } },
  { id: 'T4-06', tier: 4, fmt: 'tools', from: 'II.2', nc: 'N', heavy: 1, heavyNote: 'Magnetic Reynolds number scaling: R_m proportional to U; ratio.', title: 'Double the flow',
    gen: function (R) { var Rm = pick(R, [400, 600, 900]), k = r(uni(R, 1.5, 3), 1);
      return { givens: { Rm: Rm, k: k }, prompt: 'A core has R_m = <b>' + Rm + '</b>. The flow speed is multiplied by <b>' + k + '</b>, everything else fixed. Find the new R_m.',
        tray: tray(R, [[T.rm, 1], [T.rmW], [T.dip]]),
        parts: [{ label: 'new R_m', value: Rm * k, unit: 'none', units: ['none', 's', 'm', 'T'], tol: 0.02 }],
        hint: 'R_m is proportional to U.', explain: 'Scale by k.' }; } }
  ];
  root.RTP_RIDE_CH2 = { ch: 2, items: ITEMS, tiers: [
    { n: 1, name: 'Local Weather', scale: 'about 10 days', pool: 8, draw: 5, pass: 4 },
    { n: 2, name: 'Ice Age', scale: '100,000 years', pool: 8, draw: 4, pass: 3 },
    { n: 3, name: 'Supercontinent', scale: '300 million years', pool: 8, draw: 3, pass: 2 },
    { n: 4, name: 'Snowball Earth', scale: '700 million years ago', pool: 6, draw: 3, pass: 2, cloaked: true }] };
})(typeof window !== 'undefined' ? window : globalThis);
