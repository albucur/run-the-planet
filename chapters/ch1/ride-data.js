/* Run the Planet · Chapter I ROX ASKS item bank (30 items). Shipped data: the answer gate (tests/verify_answers.py) re-derives every numeric part.
   heavy / heavyNote are data only and are NEVER rendered in the student UI. */
(function (root) {
  'use strict';
  var L = root.RTP_CH1, C = L.C, P = L.P, uni = L.uni, pick = L.pick, shuffle = L.shuffle;
  function r(x, d) { var p = Math.pow(10, d); return Math.round(x * p) / p; }
  function nonInt(R, a, b) { var v = r(uni(R, a, b), 2); if (Math.abs(v - Math.round(v)) < 0.06) v = r(v + 0.13, 2); return v; }
  var TIME = ['yr', 'kyr', 'Myr', 'Gyr', 's'];
  var ISO = { U238: { tex: '^{238}\\mathrm{U}', name: 'uranium-238', th: C.thalf_U238 }, U235: { tex: '^{235}\\mathrm{U}', name: 'uranium-235', th: C.thalf_U235 }, K40: { tex: '^{40}\\mathrm{K}', name: 'potassium-40', th: C.thalf_K40 } };
  function fmtE(x, d) { var e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e); return '\\(' + m.toFixed(d === undefined ? 3 : d) + ' \\times 10^{' + e + '}\\)'; }
  var T = {
    halfRule: { id: 'half', tex: 'N = N_0 \\left(\\tfrac12\\right)^{t/t_{1/2}}' },
    linear: { id: 'lin', tex: 'N = N_0 - \\tfrac{N_0}{2}\\cdot\\tfrac{t}{t_{1/2}}' },
    kelvin: { id: 'kel', tex: 't = \\dfrac{\\Delta T^2}{\\pi \\kappa G^2}' },
    qA: { id: 'qA', tex: 'Q = q \\cdot A' },
    mh: { id: 'mh', tex: 'P = m\\,h' },
    Hd: { id: 'Hd', tex: 'q = H\\,d' },
    sum4: { id: 'sum', tex: 'Q = q \\cdot 4\\pi R^2' },
    dp: { id: 'dp', tex: 't = \\tfrac{1}{\\lambda}\\ln\\!\\left(1 + \\tfrac{D}{P}\\right)' },
    dpLin: { id: 'dpl', tex: 't = t_{1/2}\\cdot \\tfrac{D}{P}' },
    sub: { id: 'sub', tex: 'D = r_m - r_0' },
    past: { id: 'past', tex: 'H(\\tau) = H_{\\text{now}}\\, 2^{\\tau/t_{1/2}}' },
    pastLin: { id: 'pastl', tex: 'H(\\tau) = H_{\\text{now}}\\,(1 + \\tau/t_{1/2})' },
    life: { id: 'life', tex: 't = \\dfrac{M c\\, \\Delta T}{Q - H_{\\text{rad}}}' },
    lifeQ: { id: 'lifeQ', tex: 't = \\dfrac{M c\\, \\Delta T}{Q}' },
    slopeTool: { id: 'slope', tex: 'S(t) = \\tfrac{1}{137.88}\\,\\dfrac{e^{\\lambda_{235}t}-1}{e^{\\lambda_{238}t}-1}\\ \\text{(iterate)}' },
    slopeLin: { id: 'slopel', tex: 't = t_{1/2}\\cdot S' },
    slopeLn: { id: 'slopeln', tex: 't = \\tfrac{1}{\\lambda}\\ln(1+S)' }
  };
  function tray(R, list) { return shuffle(R, list.map(function (x) { return { id: x[0].id, tex: x[0].tex, ok: !!x[1] }; })); }

  var ITEMS = [
  /* ---------------- Tier 1 · Local Weather ---------------- */
  { id: 'T1-01', tier: 1, fmt: 'tools', from: 'I.3', nc: 'N', heavy: 0, heavyNote: '', title: 'What is left?',
    gen: function (R) { var m0 = Math.round(uni(R, 10, 200)), n = 1 + Math.floor(R() * 5), iso = pick(R, ['U235', 'K40']), I = ISO[iso];
      return { givens: { m0: m0, n: n, iso: iso, thalf: I.th }, prompt: 'A sample starts with <b>' + m0 + ' mg</b> of ' + I.name + ' (half-life ' + (I.th / 1e9).toFixed(3) + ' billion years). Exactly <b>' + n + '</b> half-lives pass. Pick your tool, then give the mass of ' + I.name + ' left.',
        tray: tray(R, [[T.halfRule, 1], [T.linear], [T.kelvin]]),
        parts: [{ label: 'parent left', value: m0 * Math.pow(0.5, n), unit: 'mg', units: ['mg', 'g', 'kg', 'mg/yr'], tol: 0.02 }],
        hint: 'Every half-life halves whatever is left. Count the halvings.', explain: 'Halve ' + n + ' times: \\(' + m0 + ' \\times (1/2)^{' + n + '}\\).' }; } },
  { id: 'T1-02', tier: 1, fmt: 'commit', from: 'I.1', nc: 'N', heavy: 0, heavyNote: '', title: 'Skin depth',
    gen: function (R) { var d0 = Math.round(uni(R, 20, 80)), k = pick(R, [4, 9, 16, 25]);
      return { givens: { d0: d0, k: k }, prompt: 'Kelvin\'s cooled skin is <b>' + d0 + ' km</b> thick at age \\(t\\). Commit first: at age \\(' + k + 't\\), the skin is how many times thicker? Then the toy runs and you give the new depth.',
        commit: { q: 'At ' + k + ' times the age, the skin is…', opts: shuffle(R, [{ t: '\\(\\sqrt{' + k + '} = ' + Math.sqrt(k) + '\\) times thicker', ok: true }, { t: k + ' times thicker' }, { t: (k * k) + ' times thicker' }]) },
        parts: [{ label: 'skin depth at ' + k + 't', value: d0 * Math.sqrt(k), unit: 'km', units: ['km', 'm', 'km/s', 'K/km'], tol: 0.02 }],
        hint: 'Depth grows with the square root of time.', explain: '\\(\\delta \\propto \\sqrt{t}\\), so \\(' + d0 + ' \\times \\sqrt{' + k + '}\\).' }; } },
  { id: 'T1-03', tier: 1, fmt: 'bug', from: 'I.1', nc: 'N', heavy: 1, heavyNote: 'Powers-of-ten notation: 4.55 × 10⁹ yr × 3.156 × 10⁷ s/yr, with a factor-of-10³ prefix check.', title: 'Dusty\'s dial log',
    gen: function (R) { var A = r(uni(R, 4.4, 4.6), 2), myr = R() < 0.5; var shown = myr ? Math.round(A * 1000) + ' Myr' : A.toFixed(2) + ' Gyr';
      var lines = ['Planet age on the dial: ' + shown + '.', shown + ' = \\(' + A.toFixed(2) + ' \\times 10^{6}\\) yr.', '1 yr = \\(3.156 \\times 10^{7}\\) s.', 'So \\(t = ' + A.toFixed(2) + ' \\times 10^{6} \\times 3.156 \\times 10^{7} = ' + (A * 3.15576).toFixed(2) + ' \\times 10^{13}\\) s.'];
      return { givens: { A_Gyr: A, prefix: myr ? 'Myr' : 'Gyr' }, prompt: 'Dusty converted the planet\'s age to seconds and is out by a factor of 1,000. Tap the bad line, then give the right answer in seconds.',
        bug: { lines: lines, bad: 1 }, parts: [{ label: 'age in seconds', value: A * 1e9 * C.year_s, unit: 's', units: ['s', 'yr', 'Gyr', 'ms'], tol: 0.01 }],
        hint: 'Mega is a million; giga is a billion.', explain: 'A billion years is \\(10^9\\) years, not \\(10^6\\).' }; } },
  { id: 'T1-04', tier: 1, fmt: 'plan', from: 'I.3', nc: 'N', heavy: 0, heavyNote: '', title: 'Date one zircon',
    gen: function (R) { var iso = pick(R, ['U238', 'U235', 'K40']), dp = pick(R, [1, 3, 7]), I = ISO[iso];
      var steps = [{ t: 'Pick one clear, uncracked grain', ok: true }, { t: 'Clean it in acid', ok: true }, { t: 'Dissolve it', ok: true }, { t: 'Measure parent and daughter in the mass spectrometer', ok: true }, { t: 'Compute the age from D/P', ok: true }, { t: 'Weigh the whole rock', decoy: true }, { t: 'Measure the lead in tap water', decoy: true }];
      return { givens: { iso: iso, thalf: I.th, dp: dp }, prompt: 'Plan the survey: put the steps in order and leave out the two that don\'t belong. Then: the grain\'s parent is ' + I.name + ' (half-life ' + (I.th / 1e9).toFixed(3) + ' billion years) and it holds <b>' + dp + '</b> daughter atom' + (dp > 1 ? 's' : '') + ' per parent atom left. How old is it?',
        steps: steps, parts: [{ label: 'age', value: I.th * Math.log2(1 + dp) / 1e9, unit: 'Gyr', units: TIME, tol: 0.02 }],
        hint: 'D/P = 1 means one half-life. Each further half-life doubles (1 + D/P).', explain: '\\(1 + D/P = ' + (1 + dp) + ' = 2^{' + Math.log2(1 + dp) + '}\\): that many half-lives.' }; } },
  { id: 'T1-05', tier: 1, fmt: 'tools', from: 'I.2', nc: 'N', heavy: 1, heavyNote: 'Powers-of-ten notation: q × 5.10 × 10¹⁴ m², answer converted to terawatts (10¹²).', title: 'The planet\'s leak',
    gen: function (R) { var q = r(uni(R, 0.06, 0.10), 3);
      return { givens: { q: q, A: C.A_earth }, prompt: 'Average heat flux out of the ground: <b>' + q + ' W/m²</b>. Earth\'s surface area: \\(5.10 \\times 10^{14}\\) m². Pick your tool and give Earth\'s total heat flow.',
        tray: tray(R, [[T.qA, 1], [T.mh], [T.kelvin]]), parts: [{ label: 'total heat flow', value: q * C.A_earth / 1e12, unit: 'TW', units: ['TW', 'W/m²', 'J', 'TW/m²'], tol: 0.02 }],
        hint: 'Flux is per square metre. Multiply by all the square metres.', explain: '\\(Q = ' + q + ' \\times 5.10\\times10^{14}\\) W, then divide by \\(10^{12}\\).' }; } },
  { id: 'T1-06', tier: 1, fmt: 'mc', from: 'I.1', nc: 'C', heavy: 0, heavyNote: '', title: 'Kelvin\'s miss',
    gen: function (R) { return { givens: {}, prompt: 'Why was Kelvin\'s age far too short?', mc: { opts: shuffle(R, [
      { t: 'He assumed a solid planet that only conducts heat and has no heat source inside.', ok: true },
      { t: 'He used the wrong melting temperature for rock.', why: 'It matters, but only by a factor of a few, not 100.' },
      { t: 'Earth\'s interior is hotter than its surface.', why: 'True, and it\'s his starting point. It doesn\'t explain the miss.' },
      { t: 'Radioactive heat alone accounts for all of the missing time.', why: 'Radioactivity alone only stretches it to hundreds of millions. The flowing interior matters more.' },
      { t: 'He forgot to count leap years.', why: 'Bold theory. Wrong.' }]) }, parts: [], hint: 'The maths was flawless. Look at the inputs.' }; } },
  { id: 'T1-07', tier: 1, fmt: 'commit', from: 'I.3', nc: 'C', heavy: 0, heavyNote: '', title: 'Pick the clock crystal',
    gen: function (R) { var pr = pick(R, [['zircon', 'galena'], ['baddeleyite', 'galena'], ['zircon', 'a lead-rich feldspar']]);
      return { givens: { pair: pr }, prompt: 'Two crystals from the same granite: <b>' + pr[0] + '</b> and <b>' + pr[1] + '</b>. ' + (pr[1] === 'galena' ? 'Galena is lead sulfide.' : 'The feldspar took in lead as it grew.') + ' Commit which one is the trustworthy uranium-lead clock, and why.',
        commit: { q: 'Trustworthy clock:', opts: shuffle(R, [{ t: pr[0], ok: true }, { t: pr[1] }]) },
        commit2: { q: 'Reason:', opts: shuffle(R, [{ t: 'It shuts lead out when it grows, so all its lead was made inside by decay.', ok: true }, { t: 'It holds more lead, so the signal is bigger.' }, { t: 'It is harder, so it decays more slowly.' }]) },
        parts: [], hint: 'You can only count lead that the clock made.' }; } },
  { id: 'T1-08', tier: 1, fmt: 'tools', from: 'I.2', nc: 'N', heavy: 0, heavyNote: '', title: 'Granite layer',
    gen: function (R) { var H = r(uni(R, 1.0, 4.0), 1), d = Math.round(uni(R, 5, 20));
      return { givens: { H: H, d: d }, prompt: 'A granite layer <b>' + d + ' km</b> thick makes <b>' + H + ' µW/m³</b> of radioactive heat. How much heat flow does it add at the surface?',
        tray: tray(R, [[T.Hd, 1], [T.sum4], [T.mh]]), parts: [{ label: 'heat flow from the layer', value: H * d, unit: 'mW/m²', units: ['mW/m²', 'W/m²', 'µW/m³', 'TW'], tol: 0.02 }],
        hint: 'µW/m³ × km = mW/m² (micro × kilo = milli).', explain: '\\(q = ' + H + ' \\times ' + d + '\\) mW/m².' }; } },
  /* ---------------- Tier 2 · Ice Age ---------------- */
  { id: 'T2-01', tier: 2, fmt: 'tools', from: 'I.3', nc: 'N', heavy: 1, heavyNote: 'Non-integer exponent: N/N₀ = (1/2)^(t/t½), or e^(−λt).', title: 'Between halvings',
    gen: function (R) { var x = nonInt(R, 0.31, 4.69), iso = pick(R, ['U235', 'K40']), I = ISO[iso], t = x * I.th;
      return { givens: { ratio: x, iso: iso, thalf: I.th, t: t }, prompt: 'A rock has held ' + I.name + ' (half-life ' + (I.th / 1e9).toFixed(3) + ' billion years) for <b>' + (t / 1e9).toFixed(3) + ' billion years</b>. What percentage of the parent is left?',
        tray: tray(R, [[T.halfRule, 1], [T.linear], [T.dpLin]]), parts: [{ label: 'parent left', value: 100 * Math.pow(0.5, x), unit: '%', units: ['%', 'Gyr', 'mg', 'none'], tol: 0.02 }],
        hint: 'The exponent t / t½ does not have to be a whole number.', explain: '\\(100\\% \\times (1/2)^{' + x + '}\\).' }; } },
  { id: 'T2-02', tier: 2, fmt: 'plan', from: 'I.3', nc: 'N', heavy: 1, heavyNote: 'Logarithm: t = (1/λ) ln(1 + D/P) with λ = ln 2 / t½.', title: 'A uranium-lead run',
    gen: function (R) { var dp = r(uni(R, 0.05, 1.5), 3), iso = pick(R, ['U238', 'U235']), I = ISO[iso];
      return { givens: { dp: dp, iso: iso, thalf: I.th }, prompt: 'Order the dating run and leave out the decoys. Then: measured D/P = <b>' + dp + '</b> for ' + I.name + ' (half-life ' + (I.th / 1e9).toFixed(4) + ' billion years). Convert the half-life to a decay constant and compute the age.',
        steps: [{ t: 'Pick a clear zircon grain', ok: true }, { t: 'Dissolve it with a known spike', ok: true }, { t: 'Measure daughter and parent (D/P)', ok: true }, { t: 'Convert half-life to λ = ln 2 / t½', ok: true }, { t: 'Compute t = (1/λ) ln(1 + D/P)', ok: true }, { t: 'Subtract half the parent every half-life', decoy: true }, { t: 'Assume it started with equal lead and uranium', decoy: true }],
        parts: [{ label: 'age', value: I.th * Math.log(1 + dp) / Math.LN2 / 1e9, unit: 'Gyr', units: TIME, tol: 0.02 }],
        hint: 'λ = 0.693 / t½. Then t = ln(1 + D/P) / λ.', explain: '\\(t = \\frac{t_{1/2}}{\\ln 2}\\ln(1 + ' + dp + ')\\).' }; } },
  { id: 'T2-03', tier: 2, fmt: 'commit', from: 'I.1', nc: 'N', heavy: 1, heavyNote: 'Multi-step algebra with squares and powers of ten: t = ΔT² / (π κ G²), then seconds to Myr.', title: 'Kelvin\'s lever',
    gen: function (R) { var dT = 100 * Math.round(uni(R, 10, 40)), kap = r(uni(R, 0.8, 1.5), 2), G = Math.round(uni(R, 20, 40));
      return { givens: { dT: dT, kappa: kap * 1e-6, G: G }, prompt: 'Commit first: if the measured gradient halves, Kelvin\'s age changes by what factor? Then compute his age for \\(\\Delta T = ' + dT + '\\) K, \\(\\kappa = ' + kap + ' \\times 10^{-6}\\) m²/s and \\(G = ' + G + '\\) K/km.',
        commit: { q: 'Gradient halves → age…', opts: shuffle(R, [{ t: '× 4', ok: true }, { t: '× 2' }, { t: '× ½' }, { t: '× ¼' }]) },
        parts: [{ label: 'Kelvin age', value: dT * dT / (Math.PI * kap * 1e-6 * Math.pow(G / 1000, 2)) / C.year_s / 1e6, unit: 'Myr', units: TIME, tol: 0.02 }],
        hint: 'Convert G to K/m first. Seconds to years: divide by 3.156 × 10⁷.', explain: '\\(t = \\Delta T^2/(\\pi\\kappa G^2)\\) in seconds, then to Myr.' }; } },
  { id: 'T2-04', tier: 2, fmt: 'bug', from: 'I.3', nc: 'N', heavy: 0, heavyNote: '', title: 'Dusty\'s straight line',
    gen: function (R) { var m0 = pick(R, [64, 128, 256, 512]), n = 3 + Math.floor(R() * 2);
      return { givens: { m0: m0, n: n }, prompt: 'Dusty works out how much of a ' + m0 + ' g sample is left after ' + n + ' half-lives. Tap the bad step, then give the right amount.',
        bug: { lines: ['Start: ' + m0 + ' g of parent.', 'Each half-life removes half of the original, ' + (m0 / 2) + ' g.', 'After 2 half-lives: ' + m0 + ' − ' + (m0 / 2) + ' − ' + (m0 / 2) + ' = 0 g.', 'So after ' + n + ' half-lives there is nothing left.'], bad: 1 },
        parts: [{ label: 'parent left after ' + n + ' half-lives', value: m0 / Math.pow(2, n), unit: 'g', units: ['g', 'kg', 'mg', 'g/yr'], tol: 0.01 }],
        hint: 'Half of what is LEFT, not half of the start.', explain: '\\(' + m0 + ' / 2^{' + n + '}\\).' }; } },
  { id: 'T2-05', tier: 2, fmt: 'tools', from: 'I.2', nc: 'N', heavy: 1, heavyNote: 'Powers-of-ten notation across three products (mass fraction × mass × W/kg), then a percentage.', title: 'The furnace output',
    gen: function (R) { var U = Math.round(uni(R, 17, 23)), Th = Math.round(uni(R, 70, 90)), K = Math.round(uni(R, 200, 280));
      var Pw = C.M_BSE * (U * 1e-9 * C.h_U + Th * 1e-9 * C.h_Th + K * 1e-6 * C.h_K);
      return { givens: { U: U, Th: Th, K: K, M: C.M_BSE }, prompt: 'Bulk silicate Earth (\\(M = 4.0 \\times 10^{24}\\) kg) holds <b>' + U + ' ppb</b> uranium, <b>' + Th + ' ppb</b> thorium and <b>' + K + ' ppm</b> potassium. Heat per kg: U \\(9.8\\times10^{-5}\\), Th \\(2.6\\times10^{-5}\\), K \\(3.5\\times10^{-9}\\) W/kg. Give the radioactive heat, then its share of 47 TW.',
        tray: tray(R, [[T.mh, 1], [T.qA], [T.kelvin]]),
        parts: [{ label: 'radioactive heat', value: Pw / 1e12, unit: 'TW', units: ['TW', 'W/kg', 'J', 'W/m²'], tol: 0.02 }, { label: 'share of 47 TW', value: 100 * Pw / 47e12, unit: '%', units: ['%', 'TW', 'none', 'ppm'], tol: 0.02 }],
        hint: 'ppb = 10⁻⁹ of the mass; ppm = 10⁻⁶. Mass of each element × its W/kg, then add.', explain: '\\(P = M\\sum x_i h_i\\).' }; } },
  { id: 'T2-06', tier: 2, fmt: 'tools', from: 'I.2', nc: 'N', heavy: 1, heavyNote: 'Exponentials with two half-lives: 2^(τ/t½) for each isotope, weighted and summed.', title: 'The young furnace',
    gen: function (R) { var tau = r(uni(R, 1.0, 4.5), 2), s5 = C.share_U235 / (C.share_U235 + C.share_U238);
      return { givens: { tau: tau * 1e9, s235: s5 }, prompt: 'Today ²³⁵U makes <b>' + (100 * s5).toFixed(1) + '%</b> of uranium\'s heat and ²³⁸U the rest. Half-lives: ²³⁸U 4.468, ²³⁵U 0.7038 billion years. Going back <b>' + tau + ' billion years</b>: how many times more heat did ²³⁵U make, and how many times more did all the uranium make?',
        tray: tray(R, [[T.past, 1], [T.pastLin], [T.halfRule]]),
        parts: [{ label: '²³⁵U factor', value: Math.pow(2, tau / 0.7038), unit: 'none', units: ['none', 'TW', 'Gyr', '%'], tol: 0.02 }, { label: 'all-uranium factor', value: (1 - s5) * Math.pow(2, tau / 4.468) + s5 * Math.pow(2, tau / 0.7038), unit: 'none', units: ['none', 'TW', 'Gyr', '%'], tol: 0.02 }],
        hint: 'Backwards in time the heat doubles every half-life. Weight each isotope by its share today.', explain: '\\(2^{\\tau/t_{1/2}}\\) per isotope, weighted by share.' }; } },
  { id: 'T2-07', tier: 2, fmt: 'commit', from: 'I.3', nc: 'C', heavy: 0, heavyNote: '', title: 'Clocks disagree',
    gen: function (R) { var t = uni(R, 1.5e9, 3.5e9), disc = uni(R, 0.05, 0.40), d6 = P.r206(t) * (1 - disc), d7 = P.r207(t) * (1 - disc);
      var a8 = Math.log(1 + d6) / C.lambda_U238 / 1e9, a5 = Math.log(1 + d7) / C.lambda_U235 / 1e9;
      return { givens: { a8: a8, a5: a5 }, prompt: 'One zircon, two uranium clocks: the ²³⁸U clock reads <b>' + a8.toFixed(2) + ' Gyr</b>, the ²³⁵U clock reads <b>' + a5.toFixed(2) + ' Gyr</b>. Commit what happened, and which way the apparent ages moved.',
        commit: { q: 'What happened?', opts: shuffle(R, [{ t: 'The grain lost lead (a leak)', ok: true }, { t: 'The grain gained uranium from outside' }, { t: 'The half-lives changed over time' }]) },
        commit2: { q: 'The apparent ages are…', opts: shuffle(R, [{ t: 'too young', ok: true }, { t: 'too old' }, { t: 'exactly right, just noisy' }]) }, parts: [], hint: 'Lead escaping makes it look like less decay has happened.' }; } },
  { id: 'T2-08', tier: 2, fmt: 'bug', from: 'I.2', nc: 'C', heavy: 0, heavyNote: '', title: 'Dusty\'s chain',
    gen: function (R) { var good = ['Kelvin assumed no heat source inside the planet.', 'Radioactive decay is a heat source inside the rock.', 'So one of Kelvin\'s inputs was wrong, and his age came out too short.'], bad = 'So Kelvin\'s heat equation itself was wrong.';
      var at = 1 + Math.floor(R() * 3), lines = good.slice(); lines.splice(at, 0, bad);
      return { givens: { at: at }, prompt: 'Dusty\'s reasoning: "Radioactivity proves Kelvin\'s heat equation was wrong." Tap the false step.', bug: { lines: lines, bad: at }, parts: [], hint: 'The equation survives today, inside the thin outer lid.' }; } },
  /* ---------------- Tier 3 · Supercontinent ---------------- */
  { id: 'T3-01', tier: 3, fmt: 'tools', from: 'I.3, I.4', nc: 'N', heavy: 1, heavyNote: 'Multi-step algebra plus logarithm: subtract initial lead, form D/P, then t = (1/λ) ln(1 + D/P).', title: 'The lead that was already there',
    gen: function (R) { var tT = uni(R, 0.2e9, 4.5e9), mu = r(uni(R, 8, 40), 1), r0 = r(uni(R, 9.307, 18), 3), rm = r(r0 + mu * P.r206(tT), 3);
      return { givens: { r0: r0, rm: rm, mu: mu }, prompt: 'A grain\'s measured \\(^{206}\\mathrm{Pb}/^{204}\\mathrm{Pb} = ' + rm + '\\). It started with \\(^{206}\\mathrm{Pb}/^{204}\\mathrm{Pb} = ' + r0 + '\\), and \\(^{238}\\mathrm{U}/^{204}\\mathrm{Pb} = ' + mu + '\\). \\(\\lambda_{238} = 1.55125 \\times 10^{-10}\\)/yr. Pick your tools (more than one) and date it.',
        tray: tray(R, [[T.sub, 1], [T.dp, 1], [T.dpLin], [T.linear]]),
        parts: [{ label: 'age', value: Math.log(1 + (rm - r0) / mu) / C.lambda_U238 / 1e9, unit: 'Gyr', units: TIME, tol: 0.02 }],
        hint: 'Only the lead above the starting ratio was made by decay. Divide that by the uranium.', explain: '\\(D/P = (' + rm + ' - ' + r0 + ')/' + mu + '\\), then the ratio clock.' }; } },
  { id: 'T3-02', tier: 3, fmt: 'commit', from: 'I.3', nc: 'N', heavy: 1, heavyNote: 'Logarithms twice: apparent age from (1 − f)·D/P vs. true age from D/P.', title: 'The leak',
    gen: function (R) { var f = r(uni(R, 0.1, 0.5), 2), tT = uni(R, 1e9, 4e9), dpa = r(P.r206(tT) * (1 - f), 4);
      return { givens: { f: f, dpa: dpa }, prompt: 'A zircon lost <b>' + Math.round(f * 100) + '%</b> of its decay-made lead. Measured \\(^{206}\\mathrm{Pb}^*/^{238}\\mathrm{U} = ' + dpa + '\\) (after the loss). \\(\\lambda_{238} = 1.55125 \\times 10^{-10}\\)/yr. Commit: is the measured age too young or too old? Then give the apparent age and the true age.',
        commit: { q: 'The measured age is…', opts: shuffle(R, [{ t: 'too young', ok: true }, { t: 'too old' }]) },
        parts: [{ label: 'apparent age', value: Math.log(1 + dpa) / C.lambda_U238 / 1e9, unit: 'Gyr', units: TIME, tol: 0.02 }, { label: 'true age', value: Math.log(1 + dpa / (1 - f)) / C.lambda_U238 / 1e9, unit: 'Gyr', units: TIME, tol: 0.02 }],
        hint: 'The real D/P was bigger: divide by (1 − f).', explain: 'True \\(D/P = ' + dpa + '/(1 - ' + f + ')\\).' }; } },
  { id: 'T3-03', tier: 3, fmt: 'plan', from: 'I.4', nc: 'N', heavy: 1, heavyNote: 'Multi-step algebra: blank subtraction in mass, ratio recomputation, then an age difference.', title: 'Patterson\'s blank',
    gen: function (R) { var m = Math.round(uni(R, 50, 500)), b = Math.max(1, Math.min(40, Math.round(uni(R, 1, 0.1 * m)))), tT = uni(R, 0.5e9, 3e9), dpT = P.r206(tT), mU = r(((m - b) / 206) / dpT * 238, 1);
      var dpm = (m / 206) / (mU / 238), dpt = ((m - b) / 206) / (mU / 238);
      return { givens: { m: m, b: b, mU: mU }, prompt: 'Plan Patterson\'s clean measurement (order the steps, leave out the decoys). Then: a zircon gives <b>' + m + ' ng</b> of ²⁰⁶Pb with <b>' + mU + ' ng</b> of ²³⁸U, and the procedure blank adds <b>' + b + ' ng</b> of lead. Atom ratio \\(D/P = (m_{Pb}/206)/(m_U/238)\\). By how much does skipping the blank shift the age?',
        steps: [{ t: 'Filter the lab air', ok: true }, { t: 'Distil the acids again and again', ok: true }, { t: 'Acid-wash every vessel', ok: true }, { t: 'Run the whole procedure with no sample (the blank)', ok: true }, { t: 'Dissolve and measure the sample', ok: true }, { t: 'Subtract the blank from the sample', ok: true }, { t: 'Skip the blank: it is tiny', decoy: true }, { t: 'Rinse with tap water to save time', decoy: true }],
        parts: [{ label: 'age shift (too old)', value: (Math.log(1 + dpm) - Math.log(1 + dpt)) / C.lambda_U238 / 1e6, unit: 'Myr', units: TIME, tol: 0.03 }],
        hint: 'Work out the age with m and with m − blank. Subtract.', explain: 'Two ratio-clock ages, one with the blank in and one with it out.' }; } },
  { id: 'T3-04', tier: 3, fmt: 'tools', from: 'I.4', nc: 'N', heavy: 1, heavyNote: 'Transcendental equation: slope = (1/137.88)(e^(λ₂₃₅t) − 1)/(e^(λ₂₃₈t) − 1), solved iteratively with the tool.', title: 'Slope to age',
    gen: function (R) { var S = r(uni(R, 0.40, 0.63), 3);
      return { givens: { S: S }, prompt: 'A lead-lead isochron through meteorites has slope <b>' + S + '</b>. No neat formula gives t. Pick the right tool and iterate to the age.',
        tray: tray(R, [[T.slopeTool, 1], [T.slopeLin], [T.slopeLn]]), slopeTool: true,
        parts: [{ label: 'age', value: P.slopeToAge(S) / 1e9, unit: 'Gyr', units: TIME, tol: 0.01 }],
        hint: 'Try 4.0 Gyr, compare S, then nudge t up or down.', explain: 'Iterate S(t) until it matches.' }; } },
  { id: 'T3-05', tier: 3, fmt: 'bug', from: 'I.3', nc: 'N', heavy: 1, heavyNote: 'Logarithms with two decay constants; ratio of the wrong to the right age.', title: 'Wrong clock',
    gen: function (R) { var dp = r(Math.exp(uni(R, Math.log(0.2), Math.log(50))), 2), wrong = 4.468 * Math.log2(1 + dp), right = 0.7038 * Math.log2(1 + dp);
      return { givens: { dp: dp }, prompt: 'Dusty dated \\(^{207}\\mathrm{Pb}/^{235}\\mathrm{U} = ' + dp + '\\). Tap the bad step, give the corrected age, and the factor by which Dusty was off.',
        bug: { lines: ['Measured \\(^{207}\\mathrm{Pb}^*/^{235}\\mathrm{U} = ' + dp + '\\).', 'Use \\(t_{1/2} = 4.468\\) billion years.', '\\(t = t_{1/2}\\log_2(1 + D/P) = ' + wrong.toFixed(2) + '\\) Gyr.'], bad: 1 },
        parts: [{ label: 'corrected age', value: right, unit: 'Gyr', units: TIME, tol: 0.02 }, { label: 'wrong ÷ right', value: wrong / right, unit: 'none', units: ['none', 'Gyr', '%', 'yr'], tol: 0.02 }],
        hint: '²³⁵U decays to ²⁰⁷Pb, with its own half-life (0.7038 billion years).', explain: 'The ratio is just 4.468 / 0.7038.' }; } },
  { id: 'T3-06', tier: 3, fmt: 'tools', from: 'I.1, I.2', nc: 'N', heavy: 1, heavyNote: 'Powers-of-ten notation: M c ΔT / (Q − H_rad), seconds to billions of years.', title: 'How long does the tank last?',
    gen: function (R) { var dT = 50 * Math.round(uni(R, 30, 60)), c = 10 * Math.round(uni(R, 90, 120)), Q = r(uni(R, 44, 47), 1), H = r(uni(R, 15, 25), 1);
      return { givens: { dT: dT, c: c, Q: Q, H: H, M: C.M_earth }, prompt: 'A flowing planet (\\(M = 5.972\\times10^{24}\\) kg, \\(c = ' + c + '\\) J/(kg·K)) stores heat \\(Mc\\,\\Delta T\\) with \\(\\Delta T = ' + dT + '\\) K. It loses <b>' + Q + ' TW</b> and decay adds <b>' + H + ' TW</b>. How long would the stored heat last? Compare with 4.54 Gyr.',
        tray: tray(R, [[T.life, 1], [T.lifeQ], [T.kelvin]]), parts: [{ label: 'lifetime', value: C.M_earth * c * dT / ((Q - H) * 1e12) / C.year_s / 1e9, unit: 'Gyr', units: TIME, tol: 0.02 }],
        hint: 'Net loss is Q minus the income.', explain: '\\(t = McΔT/(Q-H)\\), then seconds to Gyr.' }; } },
  { id: 'T3-07', tier: 3, fmt: 'mc', from: 'I.3, I.4', nc: 'C', heavy: 0, heavyNote: '', title: 'Too old',
    gen: function (R) { return { givens: {}, prompt: 'Which hidden assumption, if false, makes a uranium-lead age too OLD?', mc: { opts: shuffle(R, [
      { t: 'Lead was already in the grain when it formed (initial daughter).', ok: true },
      { t: 'The grain lost lead later.', why: 'A real problem, but it makes ages too young.' },
      { t: 'Uranium-235 decays faster than uranium-238.', why: 'True, and irrelevant to the bias.' },
      { t: 'Every mineral rejects lead when it crystallises.', why: 'Only some do. That\'s why we pick zircon.' },
      { t: 'The rock was nervous in the lab.', why: 'Rocks don\'t do nerves.' }]) }, parts: [], hint: 'Extra daughter looks like extra decay.' }; } },
  { id: 'T3-08', tier: 3, fmt: 'commit', from: 'I.1, I.2', nc: 'C', heavy: 0, heavyNote: '', title: 'A planet with no furnace',
    gen: function (R) { var s = r(uni(R, 0.5, 1.5), 2);
      return { givens: { size: s }, prompt: 'A constructed planet, <b>' + s + '</b> Earth radii, has a convecting interior but <b>zero</b> radioactivity. Commit: what does its surface gradient look like after billions of years, and what does that do to Kelvin\'s argument?',
        commit: { q: 'Its surface gradient is…', opts: shuffle(R, [{ t: 'steep, like Earth\'s (a thin lid over flowing rock)', ok: true }, { t: 'gentle, like Kelvin predicted for old age' }, { t: 'zero: no radioactivity, no heat' }]) },
        commit2: { q: 'Kelvin\'s argument…', opts: shuffle(R, [{ t: 'breaks: a steep gradient no longer means a young planet', ok: true }, { t: 'still holds, because there is no heat source' }, { t: 'only radioactivity can ever break it' }]) }, parts: [], hint: 'Perry, 1895: the lid thickness is set by the flow, not the age.' }; } },
  /* ---------------- Tier 4 · Snowball Earth (CLOAKED) ---------------- */
  { id: 'T4-01', tier: 4, fmt: 'argue', from: 'I.1, I.2', nc: 'C', heavy: 0, heavyNote: '', title: 'Was Kelvin\'s physics right?',
    gen: function (R) { var push = pick(R, ['Then why was the answer wrong by a factor of 100?', 'A right equation can\'t give a wrong answer. Which is it?']);
      return { givens: { push: push }, prompt: 'Claim on the table: <b>"Kelvin\'s physics was right."</b> Defend or concede, and build the causal chain.',
        argue: { stance: [{ t: 'Defend: the physics was right', ok: true }, { t: 'Concede: the physics was wrong' }], claims: shuffle(R, [{ t: 'The heat equation (Fourier, Kelvin) is correct and still used for the lid.', ok: true }, { t: 'His input "no heat source inside" was wrong.', ok: true }, { t: 'His input "a solid interior that only conducts" was wrong.', ok: true }, { t: 'Kelvin made an arithmetic slip.' }, { t: 'Heat does not flow from hot to cold inside rock.' }, { t: 'Earth\'s surface temperature was measured wrong.' }]), need: 3,
          push: push, rebut: shuffle(R, [{ t: 'Because the age depends on the inputs: no heat source and no flow gave the wrong gradient history, and the flawless maths turned bad inputs into a bad answer.', ok: true }, { t: 'Because his equation was wrong after all.', why: 'You just argued it was right. Hold your line or concede honestly.' }, { t: 'Because 100 is close enough in geology.', why: 'A factor of 100 is not close.' }]) }, parts: [], hint: 'Separate the equation from the inputs.' }; } },
  { id: 'T4-02', tier: 4, fmt: 'argue', from: 'I.4', nc: 'C', heavy: 0, heavyNote: '', title: 'Meteorites or Earth?',
    gen: function (R) { var push = pick(R, ['Earth took tens of millions of years to assemble. Which moment is your 4.55?', 'The Moon-forming hit melted everything. Didn\'t that reset your clock?']);
      return { givens: { push: push }, prompt: 'Claim: <b>"4.55 billion years is the age of meteorites, not Earth."</b> Defend Patterson\'s same-line argument.',
        argue: { stance: [{ t: 'Defend Patterson: it dates Earth too', ok: true }, { t: 'Concede fully: it only dates meteorites' }], claims: shuffle(R, [{ t: 'Earth\'s average lead (ocean sediment) falls on the meteorite isochron.', ok: true }, { t: 'Samples on one line shared one starting lead and one birthday.', ok: true }, { t: 'The slope depends only on time, not on how much uranium each sample has.', ok: true }, { t: 'Earth\'s oldest rock is 4.55 billion years old.' }, { t: 'Meteorites are pieces of Earth.' }, { t: 'Any two samples always fall on a line.' }]), need: 3,
          push: push, rebut: shuffle(R, [{ t: 'Fair limit: the line dates when Earth\'s lead separated along with the meteorites. Assembly and the big hit took tens of millions of years, under 1% of 4.54 billion.', ok: true }, { t: 'Assembly was instant, so there is no limit.', why: 'It wasn\'t. Concede the limit honestly.' }, { t: 'The Moon has nothing to do with Earth.', why: 'It formed from Earth\'s debris. Try again.' }]) }, parts: [], hint: 'Same line, same birthday. Then be honest about what "birthday" means.' }; } },
  { id: 'T4-03', tier: 4, fmt: 'tools', from: 'I.2', nc: 'N', heavy: 1, heavyNote: 'Four exponentials (2^(τ/t½) per isotope) weighted by present heat shares and summed.', title: 'The furnace at full blast',
    gen: function (R) { var tau = r(uni(R, 3.0, 4.5), 2), base = [C.share_U238, C.share_U235, C.share_Th232, C.share_K40], sh = base.map(function (s) { return s * uni(R, 0.9, 1.1); }), tot = sh.reduce(function (a, b) { return a + b; }, 0);
      sh = sh.map(function (s) { return r(s / tot, 4); }); sh[2] = r(1 - sh[0] - sh[1] - sh[3], 4); var Hn = 20, th = [4.468, 0.7038, 14.05, 1.248], f = 0;
      for (var i = 0; i < 4; i++) f += sh[i] * Math.pow(2, tau / th[i]);
      return { givens: { tau: tau * 1e9, shares: sh, Hnow: Hn }, prompt: 'Today Earth\'s decay heat is <b>20 TW</b>, shared ²³⁸U ' + (sh[0] * 100).toFixed(2) + '%, ²³⁵U ' + (sh[1] * 100).toFixed(2) + '%, ²³²Th ' + (sh[2] * 100).toFixed(2) + '%, ⁴⁰K ' + (sh[3] * 100).toFixed(2) + '%. Half-lives 4.468, 0.7038, 14.05, 1.248 billion years. What was the total <b>' + tau + ' billion years</b> ago, and how many times today\'s?',
        tray: tray(R, [[T.past, 1], [T.pastLin], [T.lifeQ]]),
        parts: [{ label: 'decay heat then', value: Hn * f, unit: 'TW', units: ['TW', 'W/kg', 'J', 'none'], tol: 0.02 }, { label: 'times today', value: f, unit: 'none', units: ['none', 'TW', '%', 'Gyr'], tol: 0.02 }],
        hint: 'Each isotope doubles every half-life going back. Weight by share, then add.', explain: '\\(\\sum s_i 2^{\\tau/t_{1/2,i}}\\).' }; } },
  { id: 'T4-04', tier: 4, fmt: 'argue', from: 'I.4', nc: 'C', heavy: 0, heavyNote: '', title: 'Lead in the ice',
    gen: function (R) { var peak = Math.round(uni(R, 1965, 1975)), rise = Math.round(uni(R, 150, 400));
      return { givens: { peak: peak, rise: rise }, prompt: 'A Greenland ice-core record: lead stays low for thousands of years, climbs about <b>' + rise + '×</b> to a peak near <b>' + peak + '</b>, then drops steeply. Argue that the modern rise came from gasoline lead.',
        argue: { stance: [{ t: 'Argue: gasoline lead caused the rise', ok: true }, { t: 'Concede: it could be anything' }], claims: shuffle(R, [{ t: 'Timing: the climb tracks the growth of leaded gasoline use.', ok: true }, { t: 'Fingerprint: the lead isotope ratios match the ores used for gasoline lead.', ok: true }, { t: 'Test: after phase-out the lead in new ice dropped steeply.', ok: true }, { t: 'Volcanoes erupt more often in the 20th century.' }, { t: 'Lead rises every warm period.' }, { t: 'Any two lines that rise together prove cause.' }]), need: 3,
          push: 'Correlation?', rebut: shuffle(R, [{ t: 'More than correlation: a mechanism (exhaust lead carried by wind onto the ice), a matching isotope fingerprint, and a natural experiment (the drop after phase-out).', ok: true }, { t: 'Correlation is enough.', why: 'It isn\'t. Give the mechanism.' }, { t: 'Nobody can know.', why: 'Measurement can. That\'s the point.' }]) }, parts: [], hint: 'Timing, fingerprint, and what happened when the cause was removed.' }; } },
  { id: 'T4-05', tier: 4, fmt: 'commit', from: 'I.3', nc: 'N', heavy: 1, heavyNote: 'Sensitivity of t = (1/λ) ln(1 + D/P) to λ, with D/P held fixed: Δt/t = −Δλ/λ.', title: 'How good is the tick?',
    gen: function (R) { var t = r(uni(R, 3.8, 4.4), 2), e = r(uni(R, 0.2, 1.5), 1);
      return { givens: { t: t * 1e9, e: e / 100 }, prompt: 'A zircon dates to <b>' + t + ' Gyr</b>. Suppose the ²³⁸U decay constant is really <b>' + e + '%</b> larger than we think (D/P fixed). Commit how big the age error is, then compute how far the age moves.',
        commit: { q: 'The age moves by about…', opts: shuffle(R, [{ t: 'the same ' + e + '%', ok: true }, { t: (e * 10).toFixed(0) + '%' }, { t: (e / 10).toFixed(2) + '%' }]) },
        parts: [{ label: 'age shift (younger)', value: t * 1e3 * (1 - 1 / (1 + e / 100)), unit: 'Myr', units: TIME, tol: 0.02 }],
        hint: 't = ln(1 + D/P) / λ. With D/P fixed, t scales as 1/λ.', explain: '\\(t\' = t/(1 + \\epsilon)\\).' }; } },
  { id: 'T4-06', tier: 4, fmt: 'bug', from: 'I.3', nc: 'C', heavy: 0, heavyNote: '', title: 'A clock too fast',
    gen: function (R) { var c = pick(R, [['carbon-14', 5730], ['radium-226', 1600], ['plutonium-239', 24100]]), n = 4.5e9 / c[1];
      return { givens: { name: c[0], th: c[1] }, prompt: 'Dusty wants to date Earth with ' + c[0] + '. Tap the step where the plan breaks.',
        bug: { lines: ['Use ' + c[0] + ': half-life ' + c[1].toLocaleString('en-US') + ' years.', '4.5 billion years is about ' + fmtE(n, 1) + ' half-lives.', 'Measure how much ' + c[0] + ' is left and read off the age.'], bad: 2 }, parts: [],
        hint: 'A clock works over roughly 0.1 to 10 half-lives. After that, nothing measurable is left.', explain: '\\((1/2)^{' + Math.round(n) + '}\\): not a single atom left.' }; } }
  ];
  root.RTP_RIDE_CH1 = { ch: 1, items: ITEMS, tiers: [
    { n: 1, name: 'Local Weather', scale: 'about 10 days', pool: 8, draw: 5, pass: 4 },
    { n: 2, name: 'Ice Age', scale: '100,000 years', pool: 8, draw: 4, pass: 3 },
    { n: 3, name: 'Supercontinent', scale: '300 million years', pool: 8, draw: 3, pass: 2 },
    { n: 4, name: 'Snowball Earth', scale: '700 million years ago', pool: 6, draw: 3, pass: 2, cloaked: true }] };
})(typeof window !== 'undefined' ? window : globalThis);
