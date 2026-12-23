/* Run the Planet · Chapter V ROX ASKS item bank (30 items). The answer gate re-derives every numeric part.
   heavy / heavyNote are data only and are NEVER rendered in the player UI. */
(function (root) {
  'use strict';
  var L = root.RTP_CH1, K = root.RTP_CH5, C = K.C, uni = L.uni, shuffle = L.shuffle;
  function r(x, d) { var p = Math.pow(10, d); return Math.round(x * p) / p; }
  var T = {
    lum: { id: 'lum', tex: 'L = \\dfrac{1}{1 + 0.4(1 - t/4.57)}' },
    lumW: { id: 'lumW', tex: 'L = 1 + 0.4(1 - t/4.57)' },
    lumNo: { id: 'lumNo', tex: 'L = \\dfrac{t}{4.57}' },
    teff: { id: 'teff', tex: 'T = \\left(\\dfrac{S(1-A)}{4\\sigma}\\right)^{1/4}' },
    teffW: { id: 'teffW', tex: 'T = \\dfrac{S(1-A)}{4\\sigma}' },
    res: { id: 'res', tex: '\\tau = \\dfrac{\\text{reservoir}}{\\text{flux}}' },
    resW: { id: 'resW', tex: '\\tau = \\text{reservoir} \\times \\text{flux}' },
    resNo: { id: 'resNo', tex: '\\tau = \\dfrac{\\text{flux}}{\\text{reservoir}}' },
    two: { id: 'two', tex: '\\text{CO}_2 = 2\\,(Ca^{2+} + Mg^{2+})' },
    twoW: { id: 'twoW', tex: '\\text{CO}_2 = Ca^{2+} + Mg^{2+}' },
    rec: { id: 'rec', tex: 't = \\tau\\,\\ln\\dfrac{E_0}{E}' },
    recW: { id: 'recW', tex: 't = \\tau\\,\\dfrac{E_0}{E}' },
    warm: { id: 'warm', tex: '\\Delta T = 8\\,\\log_2\\dfrac{C}{C_0}' },
    warmW: { id: 'warmW', tex: '\\Delta T = 8\\,\\dfrac{C}{C_0}' },
    dbl: { id: 'dbl', tex: 'n = \\log_2\\dfrac{C}{C_0}' },
    dblW: { id: 'dblW', tex: 'n = \\dfrac{C}{C_0}' },
    flux: { id: 'flux', tex: '\\text{flux} = \\dfrac{\\text{reservoir}}{\\tau}' },
    fluxW: { id: 'fluxW', tex: '\\text{flux} = \\text{reservoir} \\times \\tau' }
  };
  function tray(R, list) { return shuffle(R, list.map(function (x) { return { id: x[0].id, tex: x[0].tex, ok: !!x[1] }; })); }
  var PC = ['%', 'W/m²', 'K', 'yr'], KK = ['K', '°C', 'W/m²', 'm'], KY = ['thousand years', 'years', 'million years', 'mol'], FM = ['10¹² mol/yr', 'mol/yr', 'years', 'K'], MY = ['million years', 'thousand years', 'years', 'K'], DG = ['°C', 'K', 'W/m²', '%'], DB = ['doublings', '%', '°C', 'yr'];
  function mc(R, prompt, right, wrong, hint, explain) { return { givens: {}, prompt: prompt, mc: { opts: shuffle(R, [{ t: right, ok: true }].concat(wrong.map(function (w) { return { t: w }; }))) }, parts: [], hint: hint, explain: explain }; }
  function commitQ(R, prompt, q, right, wrong, hint, explain) { return { givens: {}, prompt: prompt, commit: { q: q, opts: shuffle(R, [{ t: right, ok: true }].concat(wrong.map(function (w) { return { t: w }; }))) }, parts: [], hint: hint, explain: explain }; }
  function sunAge(ga) { return 4.57 - ga; }

  var ITEMS = [
  { id: 'T1-01', tier: 1, fmt: 'mc', from: 'V.1', nc: 'C', heavy: 0, heavyNote: '', title: 'The faint young Sun',
    gen: function (R) { return mc(R, 'The young Sun was about 25 to 30% fainter than today. What does the rock record show about early Earth?', 'Liquid water flowed, shown by ripple marks and rounded pebbles.', ['The whole planet was frozen solid for billions of years.', 'There was no water at all.', 'The oceans were boiling.', 'The Sun was brighter then.'], 'What do ripple marks mean?', 'Ancient sedimentary rocks record flowing liquid water.'); } },
  { id: 'T1-02', tier: 1, fmt: 'tools', from: 'V.1', nc: 'N', heavy: 0, heavyNote: '', title: 'Brightness of the young Sun',
    gen: function (R) { var ga = r(uni(R, 2.5, 4.0), 1), t = sunAge(ga);
      return { givens: { t: r(t, 3), ga: ga }, prompt: 'Earth was <b>' + ga.toFixed(1) + ' billion years</b> younger than today, so the Sun was <b>' + t.toFixed(2) + ' billion years</b> old. Using L = 1 ÷ [1 + 0.4(1 − t ÷ 4.57)], find the Sun\'s brightness then as a percentage of today.',
        tray: tray(R, [[T.lum, 1], [T.lumW], [T.lumNo]]), parts: [{ label: 'brightness', value: 100 / (1 + 0.4 * (1 - t / 4.57)), unit: '%', units: PC, tol: 0.02 }],
        hint: 'Work out t ÷ 4.57 first, then the bracket.', explain: 'L = 1 ÷ [1 + 0.4(1 − t/4.57)].' }; } },
  { id: 'T1-03', tier: 1, fmt: 'commit', from: 'V.1', nc: 'C', heavy: 0, heavyNote: '', title: 'Sagan and Mullen',
    gen: function (R) { return commitQ(R, 'In 1972 Sagan and Mullen asked why early Earth was not frozen under a fainter Sun. Commit what they suggested.', 'They suggested…', 'Early Earth had more greenhouse gas', ['The Sun was brighter than models say', 'Earth was closer to the Sun'], 'What could make up for missing sunlight?', 'They suggested greenhouse gases such as ammonia or methane.'); } },
  { id: 'T1-04', tier: 1, fmt: 'bug', from: 'V.1', nc: 'C', heavy: 0, heavyNote: '', title: 'Dusty on the young Sun',
    gen: function (R) { return { givens: {}, prompt: 'Dusty explains the faint young Sun. Tap the step where his explanation breaks.',
      bug: { lines: ['Stars like the Sun brighten as they age.', 'The young Sun was fainter than today.', 'So early Earth must have been warmer than today.'], bad: 2 }, parts: [],
      hint: 'Less sunlight means...', explain: 'A fainter Sun means less energy in, so a bare planet would have been colder, not warmer.' }; } },
  { id: 'T1-05', tier: 1, fmt: 'mc', from: 'V.1', nc: 'C', heavy: 0, heavyNote: '', title: 'Evidence for water',
    gen: function (R) { return mc(R, 'Which evidence shows that liquid water existed on Earth more than 3 billion years ago?', 'Ripple marks and rounded pebbles in ancient sedimentary rocks', ['Fossils of dinosaurs', 'Craters on the Moon', 'The saltiness of today\'s ocean', 'Rings in tree trunks'], 'What do flowing water and waves leave behind?', 'Ripples and rounded grains are laid down by moving water.'); } },
  { id: 'T1-06', tier: 1, fmt: 'tools', from: 'V.1', nc: 'N', heavy: 1, heavyNote: 'Stefan-Boltzmann fourth root: Teff = [S(1 − A)/(4σ)]^(1/4) with S reduced for the young Sun.', title: 'Bare-rock young Earth',
    gen: function (R) { var pct = Math.round(uni(R, 70, 80)), A = r(uni(R, 0.25, 0.35), 2), S = 1361 * pct / 100;
      return { givens: { pct: pct, A: A }, prompt: 'The young Sun gave <b>' + pct + '%</b> of today\'s 1,361 W/m² at Earth, and the albedo was <b>' + A.toFixed(2) + '</b>. Find the bare-rock (effective) temperature.',
        tray: tray(R, [[T.teff, 1], [T.teffW]]), parts: [{ label: 'effective temperature', value: Math.pow(S * (1 - A) / 4 / C.sigma, 0.25), unit: 'K', units: KK, tol: 0.01 }],
        hint: 'Find S first: 1,361 × percent ÷ 100.', explain: 'Teff = [S(1 − A)/(4σ)]^(1/4).' }; } },
  { id: 'T1-07', tier: 1, fmt: 'commit', from: 'V.2', nc: 'C', heavy: 0, heavyNote: '', title: 'Rain and rock',
    gen: function (R) { return commitQ(R, 'Commit how rain removes CO₂ from the air.', 'Rain removes CO₂ by…', 'Dissolving CO₂ to make weak acid that weathers silicate rock', ['Freezing CO₂ into snow', 'Blowing CO₂ into space'], 'What does CO₂ do in water?', 'CO₂ in rain forms carbonic acid, which weathers silicate rock.'); } },
  { id: 'T1-08', tier: 1, fmt: 'mc', from: 'V.2', nc: 'C', heavy: 0, heavyNote: '', title: 'Urey reaction',
    gen: function (R) { return mc(R, 'In the Urey reaction, calcium silicate plus CO₂ gives...', 'Calcium carbonate plus silica', ['Calcium oxide plus oxygen', 'Methane plus water', 'Sodium chloride plus silica', 'Iron plus carbon'], 'Where does the carbon end up?', 'CaSiO₃ + CO₂ → CaCO₃ + SiO₂.'); } },

  { id: 'T2-01', tier: 2, fmt: 'commit', from: 'V.2', nc: 'C', heavy: 0, heavyNote: '', title: 'Ebelmen',
    gen: function (R) { return commitQ(R, 'In 1845 the mining engineer Ébelmen studied how rocks break down. Commit what he proposed.', 'Ébelmen proposed that…', 'Weathering of silicate rocks removes CO₂ from the air', ['Volcanoes remove CO₂ from the air', 'The oceans add CO₂ to rocks by freezing'], 'Which process takes CO₂ out?', 'Weathering removes CO₂; volcanoes return it.'); } },
  { id: 'T2-02', tier: 2, fmt: 'bug', from: 'V.2', nc: 'C', heavy: 0, heavyNote: '', title: 'Dusty on weathering',
    gen: function (R) { return { givens: {}, prompt: 'Dusty explains weathering. Tap the step where his explanation breaks.',
      bug: { lines: ['CO₂ dissolves in rain to make a weak acid.', 'The acid slowly dissolves silicate rock.', 'The carbon then returns straight to the air as oxygen.'], bad: 2 }, parts: [],
      hint: 'Where does the carbon go?', explain: 'Rivers carry the carbon as bicarbonate to the sea, where it becomes carbonate rock.' }; } },
  { id: 'T2-03', tier: 2, fmt: 'tools', from: 'V.2', nc: 'N', heavy: 0, heavyNote: '', title: 'CO₂ removed by rivers',
    gen: function (R) { var ca = r(uni(R, 4, 14), 1), mg = r(uni(R, 2, 7), 1);
      return { givens: { ca: ca, mg: mg }, prompt: 'Rivers carry <b>' + ca.toFixed(1) + '</b> × 10¹² mol/yr of calcium and <b>' + mg.toFixed(1) + '</b> × 10¹² mol/yr of magnesium from silicate weathering. Each ion accounts for 2 CO₂. Find the CO₂ removed each year.',
        tray: tray(R, [[T.two, 1], [T.twoW]]), parts: [{ label: 'CO₂ removed', value: 2 * (ca + mg), unit: '10¹² mol/yr', units: FM, tol: 0.02 }],
        hint: 'Add the ions, then double.', explain: 'CO₂ = 2(Ca²⁺ + Mg²⁺).' }; } },
  { id: 'T2-04', tier: 2, fmt: 'mc', from: 'V.2', nc: 'C', heavy: 0, heavyNote: '', title: 'Faster weathering',
    gen: function (R) { return mc(R, 'Which conditions make silicate weathering remove CO₂ faster?', 'Warm, wet climates and fresh rock exposed by uplift', ['Cold, dry deserts with old flat rock', 'Ice sheets covering the land', 'A weaker Sun', 'Less rain everywhere'], 'What does the reaction need?', 'Water, warmth and fresh mineral surfaces speed weathering.'); } },
  { id: 'T2-05', tier: 2, fmt: 'tools', from: 'V.3', nc: 'N', heavy: 0, heavyNote: '', title: 'Residence time',
    gen: function (R) { var res = r(uni(R, 2.6, 4.0), 2), flux = r(uni(R, 5, 10), 1);
      return { givens: { res: res, flux: flux }, prompt: 'Surface carbon is <b>' + res.toFixed(2) + ' × 10¹⁸ mol</b> and volcanoes release <b>' + flux.toFixed(1) + ' × 10¹² mol/yr</b>. Find the residence time in thousands of years.',
        tray: tray(R, [[T.res, 1], [T.resW], [T.resNo]]), parts: [{ label: 'residence time', value: res * 1e6 / flux / 1000, unit: 'thousand years', units: KY, tol: 0.02 }],
        hint: 'Reservoir ÷ flux. Watch the powers of ten: 10¹⁸ ÷ 10¹² = 10⁶.', explain: 'τ = reservoir ÷ flux.' }; } },
  { id: 'T2-06', tier: 2, fmt: 'commit', from: 'V.3', nc: 'C', heavy: 0, heavyNote: '', title: 'Carbon return',
    gen: function (R) { return commitQ(R, 'Carbonate is buried on the sea floor. Commit how its carbon returns to the air.', 'Carbon returns when…', 'Subduction carries it down and volcanoes release CO₂', ['Rain washes it back up', 'Sunlight turns it into CO₂'], 'Which process brings buried rock back to the surface?', 'Subduction and volcanism return the carbon.'); } },
  { id: 'T2-07', tier: 2, fmt: 'tools', from: 'V.4', nc: 'N', heavy: 1, heavyNote: 'Logarithm base 2: warming = 8 log2(C/C0) °C.', title: 'Warming from CO₂',
    gen: function (R) { var ratio = r(uni(R, 1.5, 12), 1);
      return { givens: { ratio: ratio }, prompt: 'CO₂ rises to <b>' + ratio.toFixed(1) + '</b> times its starting level. With 8 °C of warming per doubling, find the warming.',
        tray: tray(R, [[T.warm, 1], [T.warmW]]), parts: [{ label: 'warming', value: 8 * Math.log2(ratio), unit: '°C', units: DG, tol: 0.02 }],
        hint: 'Count the doublings with log₂, then multiply by 8.', explain: 'ΔT = 8 log₂(C/C₀).' }; } },
  { id: 'T2-08', tier: 2, fmt: 'mc', from: 'V.3', nc: 'C', heavy: 0, heavyNote: '', title: 'The slow loop',
    gen: function (R) { return mc(R, 'Roughly how long does one lap of surface carbon through the carbon-silicate cycle take?', 'A few hundred thousand years', ['A few days', 'About one year', 'Hundreds of billions of years', 'A few seconds'], 'Residence time = reservoir ÷ flux.', 'About 3.3 × 10¹⁸ mol ÷ 7 × 10¹² mol/yr ≈ 470,000 years.'); } },

  { id: 'T3-01', tier: 3, fmt: 'commit', from: 'V.4', nc: 'C', heavy: 0, heavyNote: '', title: 'Negative feedback',
    gen: function (R) { return commitQ(R, 'Commit what happens in the thermostat when the planet warms.', 'When the planet warms…', 'Weathering speeds up, CO₂ falls, and the warming is opposed', ['Weathering slows down, CO₂ rises, and it warms more', 'Volcanoes stop for good'], 'Which way does a negative feedback push?', 'Warmer means faster weathering means less CO₂.'); } },
  { id: 'T3-02', tier: 3, fmt: 'tools', from: 'V.1', nc: 'N', heavy: 0, heavyNote: '', title: 'Sunlight then',
    gen: function (R) { var ga = r(uni(R, 2.0, 4.0), 1), t = sunAge(ga);
      return { givens: { t: r(t, 3), ga: ga }, prompt: 'The Sun was <b>' + t.toFixed(2) + ' billion years</b> old. Find the sunlight reaching Earth then, in W/m² (today 1,361 W/m²). Use L = 1 ÷ [1 + 0.4(1 − t ÷ 4.57)].',
        tray: tray(R, [[T.lum, 1], [T.lumW], [T.lumNo]]), parts: [{ label: 'sunlight', value: 1361 / (1 + 0.4 * (1 - t / 4.57)), unit: 'W/m²', units: ['W/m²', 'W', 'K', '%'], tol: 0.02 }],
        hint: 'Find the fraction L, then multiply by 1,361.', explain: 'S = 1,361 × L.' }; } },
  { id: 'T3-03', tier: 3, fmt: 'bug', from: 'V.4', nc: 'C', heavy: 0, heavyNote: '', title: 'Dusty on feedbacks',
    gen: function (R) { return { givens: {}, prompt: 'Dusty explains the thermostat. Tap the step where his explanation breaks.',
      bug: { lines: ['A warmer planet weathers silicate rock faster.', 'Faster weathering removes CO₂ faster.', 'Less CO₂ makes the planet warmer still.'], bad: 2 }, parts: [],
      hint: 'What does less CO₂ do to the blanket?', explain: 'Less CO₂ thins the blanket, so the planet cools back: a negative feedback.' }; } },
  { id: 'T3-04', tier: 3, fmt: 'tools', from: 'V.4', nc: 'N', heavy: 1, heavyNote: 'Exponential decay and natural logarithm: recovery time t = τ ln(E0/E).', title: 'Recovery time',
    gen: function (R) { var tau = r(uni(R, 0.2, 0.6), 2), E0 = r(uni(R, 2, 8), 1);
      return { givens: { tau: tau, E0: E0 }, prompt: 'After a pulse, the extra CO₂ starts at <b>' + E0.toFixed(1) + '</b> × pre-industrial and decays with e-folding time <b>' + tau.toFixed(2) + ' million years</b>. Find the time until the excess falls to 0.1.',
        tray: tray(R, [[T.rec, 1], [T.recW]]), parts: [{ label: 'recovery time', value: tau * Math.log(E0 / 0.1), unit: 'million years', units: MY, tol: 0.02 }],
        hint: 't = τ ln(E₀ ÷ E).', explain: 't = τ ln(E₀/0.1).' }; } },
  { id: 'T3-05', tier: 3, fmt: 'mc', from: 'V.4', nc: 'C', heavy: 0, heavyNote: '', title: 'Closing the case',
    gen: function (R) { return mc(R, 'How did the thermostat keep early Earth warm under a faint Sun?', 'Slow weathering let CO₂ build up into a thicker blanket, which was trimmed as the Sun brightened', ['The oceans stored sunlight as heat for billions of years', 'Volcanoes stopped completely', 'Earth moved closer to the Sun', 'The ice reflected heat back down'], 'What happens to weathering when it is cold?', 'Cold slows weathering, so CO₂ builds up and warms the planet.'); } },
  { id: 'T3-06', tier: 3, fmt: 'commit', from: 'V.4', nc: 'C', heavy: 0, heavyNote: '', title: 'Stop the plates',
    gen: function (R) { return commitQ(R, 'Commit what happens if plate tectonics stops.', 'If plates stop…', 'The volcanic return of CO₂ stops, weathering drains CO₂, and the planet cools', ['CO₂ builds up forever and the planet overheats', 'Nothing changes'], 'Which side of the loop depends on plates?', 'Without volcanoes and subduction, CO₂ is not returned.'); } },
  { id: 'T3-07', tier: 3, fmt: 'plan', from: 'V.3', nc: 'C', heavy: 0, heavyNote: '', title: 'Plan one lap',
    gen: function (R) { return { givens: {}, prompt: 'Put the steps of one lap of the carbon-silicate cycle in order, starting from the air. Leave out the step that does not belong.',
      steps: [{ t: 'CO₂ dissolves in rain.', ok: true }, { t: 'The weak acid weathers silicate rock.', ok: true }, { t: 'Rivers carry bicarbonate to the sea.', ok: true }, { t: 'Carbonate is buried on the sea floor.', ok: true }, { t: 'Subduction carries carbonate down, and volcanoes return CO₂ to the air.', ok: true }, { t: 'The Moon pulls the carbon out of the sea.', ok: false, decoy: true }], parts: [],
      hint: 'Rain, rock, rivers, sea floor, volcanoes.', explain: 'Air → weathering → rivers → carbonate → subduction → volcanoes → air.' }; } },
  { id: 'T3-08', tier: 3, fmt: 'tools', from: 'V.3', nc: 'N', heavy: 0, heavyNote: '', title: 'Flux from residence time',
    gen: function (R) { var res = r(uni(R, 2.6, 4.0), 2), tau = Math.round(uni(R, 300, 600));
      return { givens: { res: res, tau: tau }, prompt: 'Surface carbon is <b>' + res.toFixed(2) + ' × 10¹⁸ mol</b> and one lap takes <b>' + tau + ' thousand years</b>. Find the flux in 10¹² mol/yr.',
        tray: tray(R, [[T.flux, 1], [T.fluxW]]), parts: [{ label: 'flux', value: res * 1e6 / (tau * 1000), unit: '10¹² mol/yr', units: FM, tol: 0.02 }],
        hint: 'Flux = reservoir ÷ residence time.', explain: 'flux = reservoir ÷ τ.' }; } },

  { id: 'T4-01', tier: 4, fmt: 'tools', from: 'V.4', nc: 'N', heavy: 1, heavyNote: 'Logarithm base 2: doublings = log2(C/C0).', title: 'Count the doublings',
    gen: function (R) { var ratio = r(uni(R, 2, 30), 1);
      return { givens: { ratio: ratio }, prompt: 'CO₂ rises to <b>' + ratio.toFixed(1) + '</b> times its starting level. Find how many doublings that is.',
        tray: tray(R, [[T.dbl, 1], [T.dblW]]), parts: [{ label: 'doublings', value: Math.log2(ratio), unit: 'doublings', units: DB, tol: 0.02 }],
        hint: 'log₂(x) = ln(x) ÷ ln(2).', explain: 'n = log₂(C/C₀).' }; } },
  { id: 'T4-02', tier: 4, fmt: 'argue', from: 'V.4', nc: 'C', heavy: 0, heavyNote: '', title: 'Make the thermostat case',
    gen: function (R) { return { givens: {}, prompt: 'Rox: "Make the case that the carbon-silicate cycle works as a thermostat."',
      argue: { stance: [{ t: 'Argue: the cycle is a negative feedback that stabilises climate', ok: true }, { t: 'Concede: the cycle does nothing to temperature' }], need: 2,
        claims: [{ t: 'Weathering speeds up when it is warmer and wetter.', ok: true }, { t: 'Early Earth had liquid water under a fainter Sun.', ok: true }, { t: 'Volcanoes return CO₂, so the cycle can recover from cold.', ok: true }, { t: 'The ocean is salty.', ok: false }],
        push: 'Could weathering just keep removing CO₂ until none is left?',
        rebut: [{ t: 'As CO₂ falls the planet cools, weathering slows, and volcanoes keep returning CO₂, so a balance is reached.', ok: true }, { t: 'Weathering never removes any CO₂.', why: 'Weathering does remove CO₂; the balance comes from the return.' }] },
      parts: [], hint: 'Use the temperature link, the early Earth evidence and the volcanic return.', explain: 'The feedback pushes back against warming and cooling.' }; } },
  { id: 'T4-03', tier: 4, fmt: 'commit', from: 'V.4', nc: 'C', heavy: 0, heavyNote: '', title: 'Land at the poles',
    gen: function (R) { return commitQ(R, 'Commit why the thermostat fails when all land is at the poles.', 'It fails because…', 'Cold polar land weathers slowly, so volcanic CO₂ piles up', ['Polar land makes more sunlight', 'Polar volcanoes stop releasing CO₂'], 'Where is weathering fastest?', 'Weathering is slow in cold, dry places, so CO₂ is not removed fast enough.'); } },
  { id: 'T4-04', tier: 4, fmt: 'tools', from: 'V.1', nc: 'N', heavy: 1, heavyNote: 'Stefan-Boltzmann fourth root with the young Sun\'s brightness.', title: 'Bare rock 4 billion years ago',
    gen: function (R) { var A = r(uni(R, 0.25, 0.35), 2), S = 1361 / (1 + 0.4 * (1 - 0.57 / 4.57));
      return { givens: { A: A }, prompt: 'Four billion years ago the Sun gave about <b>' + S.toFixed(0) + ' W/m²</b> at Earth. With albedo <b>' + A.toFixed(2) + '</b>, find the bare-rock effective temperature.',
        tray: tray(R, [[T.teff, 1], [T.teffW]]), parts: [{ label: 'effective temperature', value: Math.pow(S * (1 - A) / 4 / C.sigma, 0.25), unit: 'K', units: KK, tol: 0.01 }],
        hint: 'Absorbed = S(1 − A)/4, then the fourth root.', explain: 'Teff = [S(1 − A)/(4σ)]^(1/4).' }; } },
  { id: 'T4-05', tier: 4, fmt: 'mc', from: 'V.4', nc: 'C', heavy: 0, heavyNote: '', title: 'Snowball Escape',
    gen: function (R) { return mc(R, 'If ice covered the continents, what would happen to the thermostat?', 'Weathering would nearly stop, so volcanic CO₂ could build up until the ice melted', ['Weathering would speed up and remove all CO₂', 'Volcanoes would stop releasing CO₂', 'The Sun would get brighter at once', 'The oceans would boil straight away'], 'Can frozen rock weather?', 'Ice-covered rock weathers very slowly, so CO₂ from volcanoes can accumulate. This case closes in Chapter VIII.'); } },
  { id: 'T4-06', tier: 4, fmt: 'tools', from: 'V.4', nc: 'N', heavy: 1, heavyNote: 'Exponential decay and natural logarithm: recovery time t = τ ln(E0/E).', title: 'Hothouse recovery',
    gen: function (R) { var tau = r(uni(R, 0.25, 0.7), 2), E0 = r(uni(R, 3, 9), 1);
      return { givens: { tau: tau, E0: E0 }, prompt: 'A hothouse starts with extra CO₂ of <b>' + E0.toFixed(1) + '</b> × pre-industrial and an e-folding time of <b>' + tau.toFixed(2) + ' million years</b>. Find the time until the excess falls to 0.1.',
        tray: tray(R, [[T.rec, 1], [T.recW]]), parts: [{ label: 'recovery time', value: tau * Math.log(E0 / 0.1), unit: 'million years', units: MY, tol: 0.02 }],
        hint: 't = τ ln(E₀ ÷ 0.1).', explain: 't = τ ln(E₀/E).' }; } }
  ];
  root.RTP_RIDE_CH5 = { ch: 5, items: ITEMS, tiers: [
    { n: 1, name: 'Local Weather', scale: 'about 10 days', pool: 8, draw: 5, pass: 4 },
    { n: 2, name: 'Ice Age', scale: '100,000 years', pool: 8, draw: 4, pass: 3 },
    { n: 3, name: 'Supercontinent', scale: '300 million years', pool: 8, draw: 3, pass: 2 },
    { n: 4, name: 'Snowball Earth', scale: '700 million years ago', pool: 6, draw: 3, pass: 2, cloaked: true }] };
})(typeof window !== 'undefined' ? window : globalThis);
