/* Run the Planet · Chapter VI ROX ASKS item bank (30 items). The answer gate re-derives every numeric part.
   heavy / heavyNote are data only and are NEVER rendered in the player UI. */
(function (root) {
  'use strict';
  var L = root.RTP_CH1, K = root.RTP_CH6, C = K.C, uni = L.uni, shuffle = L.shuffle;
  function r(x, d) { var p = Math.pow(10, d); return Math.round(x * p) / p; }
  var T = {
    avg: { id: 'avg', tex: 'd = \\dfrac{\\text{total thickness}}{\\text{number of bands}}' },
    avgW: { id: 'avgW', tex: 'd = \\text{total thickness} \\times \\text{number of bands}' },
    net: { id: 'net', tex: '\\text{net} = \\text{made} - \\text{used back} - \\text{sinks}' },
    netW: { id: 'netW', tex: '\\text{net} = \\text{made} + \\text{used back} + \\text{sinks}' },
    fill: { id: 'fill', tex: 't = \\dfrac{\\text{oxygen in today\'s air}}{\\text{net rate}}' },
    fillW: { id: 'fillW', tex: 't = \\text{oxygen in today\'s air} \\times \\text{net rate}' },
    rate: { id: 'rate', tex: '\\text{net rate} = \\dfrac{\\text{oxygen in today\'s air}}{t}' },
    meth: { id: 'meth', tex: 'f = \\dfrac{1}{1 + (O/10^{-5})^{1.5}}' },
    methW: { id: 'methW', tex: 'f = 1 + (O/10^{-5})^{1.5}' },
    cool: { id: 'cool', tex: '\\Delta T = 20\\,^{\\circ}\\text{C} \\times (1 - f)' },
    coolW: { id: 'coolW', tex: '\\Delta T = 20\\,^{\\circ}\\text{C} \\times f' },
    cnt: { id: 'cnt', tex: 'n = \\dfrac{\\text{total thickness}}{d}' },
    cntW: { id: 'cntW', tex: 'n = \\text{total thickness} \\times d' }
  };
  function tray(R, list) { return shuffle(R, list.map(function (x) { return { id: x[0].id, tex: x[0].tex, ok: !!x[1] }; })); }
  var MM = ['mm', 'cm', 'm', 'yr'], FM = ['10¹² mol/yr', 'mol/yr', 'years', 'K'], MY = ['million years', 'thousand years', 'years', 'K'], PC = ['%', 'PAL', '°C', 'yr'], DG = ['°C', 'K', '%', 'm'], NB = ['bands', 'mm', 'cm', 'yr'];
  function mc(R, prompt, right, wrong, hint, explain) { return { givens: {}, prompt: prompt, mc: { opts: shuffle(R, [{ t: right, ok: true }].concat(wrong.map(function (w) { return { t: w }; }))) }, parts: [], hint: hint, explain: explain }; }
  function commitQ(R, prompt, q, right, wrong, hint, explain) { return { givens: {}, prompt: prompt, commit: { q: q, opts: shuffle(R, [{ t: right, ok: true }].concat(wrong.map(function (w) { return { t: w }; }))) }, parts: [], hint: hint, explain: explain }; }
  function meth(O) { return 1 / (1 + Math.pow(O / 1e-5, 1.5)); }

  var ITEMS = [
  { id: 'T1-01', tier: 1, fmt: 'mc', from: 'VI.1', nc: 'C', heavy: 0, heavyNote: '', title: 'Stripes in the rock',
    gen: function (R) { return mc(R, 'Banded iron formations have alternating red and grey bands. What makes the red bands?', 'Iron minerals that rusted and settled on the sea floor', ['Lava flows that cooled quickly', 'Layers of volcanic ash from the Moon', 'Sand blown in from red deserts', 'Salt left by dried-up lakes'], 'What colour is rust?', 'The red bands are rich in iron oxides, rust that formed when dissolved iron met oxygen.'); } },
  { id: 'T1-02', tier: 1, fmt: 'tools', from: 'VI.1', nc: 'N', heavy: 0, heavyNote: '', title: 'Average band thickness',
    gen: function (R) { var n = 20 + Math.floor(R() * 60), d = r(uni(R, 0.4, 3.6), 2), tot = n * d / 10;
      return { givens: { tot: r(tot, 3), n: n }, prompt: 'A core of banded iron formation is <b>' + tot.toFixed(1) + ' cm</b> thick and holds <b>' + n + ' bands</b>. Find the average thickness of one band, in mm.',
        tray: tray(R, [[T.avg, 1], [T.avgW]]), parts: [{ label: 'average band', value: tot * 10 / n, unit: 'mm', units: MM, tol: 0.02 }],
        hint: 'Change cm to mm first: 1 cm = 10 mm.', explain: 'Average band = total thickness ÷ number of bands.' }; } },
  { id: 'T1-03', tier: 1, fmt: 'commit', from: 'VI.1', nc: 'C', heavy: 0, heavyNote: '', title: 'Cloud\'s link',
    gen: function (R) { return commitQ(R, 'Commit what Preston Cloud linked the banded iron formations to.', 'He linked them to…', 'Oxygen made by early life in the sea', ['Lava from undersea volcanoes only', 'Impacts by asteroids'], 'What makes iron rust?', 'Cloud linked the iron bands to oxygen released by early photosynthetic life.'); } },
  { id: 'T1-04', tier: 1, fmt: 'bug', from: 'VI.1', nc: 'C', heavy: 0, heavyNote: '', title: 'Dusty on rust',
    gen: function (R) { return { givens: {}, prompt: 'Dusty explains banded iron formations. Tap the step where his explanation breaks.',
      bug: { lines: ['Iron dissolves in water that has no oxygen.', 'Where oxygen appears, the iron rusts and sinks.', 'So the iron bands formed in air already full of oxygen.'], bad: 2 }, parts: [],
      hint: 'Could dissolved iron travel far in oxygen-rich water?', explain: 'Iron could travel dissolved only while the water held little oxygen; the rust formed where oxygen appeared.' }; } },
  { id: 'T1-05', tier: 1, fmt: 'mc', from: 'VI.2', nc: 'C', heavy: 0, heavyNote: '', title: 'Oxygen makers',
    gen: function (R) { return mc(R, 'Which living things first released free oxygen into the oceans?', 'Cyanobacteria, through photosynthesis', ['The first fish', 'Dinosaurs', 'Land plants, which came first', 'Trilobites'], 'Which microbes build stromatolites?', 'Cyanobacteria release oxygen as a waste product of photosynthesis.'); } },
  { id: 'T1-06', tier: 1, fmt: 'tools', from: 'VI.2', nc: 'N', heavy: 0, heavyNote: '', title: 'Net oxygen',
    gen: function (R) { var p = r(uni(R, 18, 28), 1), u = r(uni(R, 8, 14), 1), s = r(uni(R, 1, 4), 1);
      return { givens: { p: p, u: u, s: s }, prompt: 'Cyanobacteria make <b>' + p.toFixed(1) + '</b> × 10¹² mol of oxygen a year. Respiration and decay use back <b>' + u.toFixed(1) + '</b>, and other sinks take <b>' + s.toFixed(1) + '</b>. Find the net oxygen added each year.',
        tray: tray(R, [[T.net, 1], [T.netW]]), parts: [{ label: 'net oxygen', value: p - u - s, unit: '10¹² mol/yr', units: FM, tol: 0.02 }],
        hint: 'Subtract everything that uses oxygen up.', explain: 'Net = made − used back − sinks.' }; } },
  { id: 'T1-07', tier: 1, fmt: 'commit', from: 'VI.2', nc: 'C', heavy: 0, heavyNote: '', title: 'Rounded grains',
    gen: function (R) { return commitQ(R, 'Rounded pyrite and uraninite grains survive in river gravels older than about 2.4 billion years. Commit what that shows.', 'It shows that…', 'The air then held almost no oxygen', ['The rivers were boiling', 'The grains were made of gold', 'The air then held more oxygen than today'], 'What does oxygen do to pyrite?', 'These minerals break down quickly in oxygen, so their survival means little oxygen.'); } },
  { id: 'T1-08', tier: 1, fmt: 'mc', from: 'VI.2', nc: 'C', heavy: 0, heavyNote: '', title: 'Why the delay',
    gen: function (R) { return mc(R, 'Cyanobacteria existed hundreds of millions of years before oxygen filled the air. Why the delay?', 'Sinks such as dissolved iron and volcanic gases used up the oxygen', ['The Sun was too weak for photosynthesis', 'Oxygen escaped into space at once', 'Cyanobacteria made nitrogen instead', 'The oceans were frozen solid the whole time'], 'Where did the first oxygen go?', 'The oxygen was consumed by sinks until they ran low and organic carbon was buried.'); } },

  { id: 'T2-01', tier: 2, fmt: 'commit', from: 'VI.2', nc: 'C', heavy: 0, heavyNote: '', title: 'Buried carbon',
    gen: function (R) { return commitQ(R, 'Commit why burying organic carbon lets oxygen build up.', 'It helps because…', 'Buried organic matter cannot react with oxygen and use it back up', ['Buried carbon turns into iron', 'Burial makes the Sun brighter', 'Burial adds volcanic gas'], 'What happens when dead matter decays?', 'Decay and respiration use oxygen; burying organic carbon keeps it away from oxygen.'); } },
  { id: 'T2-02', tier: 2, fmt: 'bug', from: 'VI.2', nc: 'C', heavy: 0, heavyNote: '', title: 'Dusty on sinks',
    gen: function (R) { return { givens: {}, prompt: 'Dusty explains the oxygen sinks. Tap the step where his explanation breaks.',
      bug: { lines: ['Cyanobacteria release oxygen.', 'Dissolved iron reacts with oxygen and removes it.', 'So more dissolved iron means oxygen builds up faster.'], bad: 2 }, parts: [],
      hint: 'A sink removes oxygen.', explain: 'More dissolved iron removes more oxygen, so oxygen builds up more slowly.' }; } },
  { id: 'T2-03', tier: 2, fmt: 'tools', from: 'VI.2', nc: 'N', heavy: 0, heavyNote: '', title: 'Filling today\'s air',
    gen: function (R) { var net = r(uni(R, 5, 15), 1);
      return { givens: { net: net }, prompt: 'Today\'s air holds about <b>3.7 × 10¹⁹ mol</b> of oxygen. At a net rate of <b>' + net.toFixed(1) + ' × 10¹² mol/yr</b>, how many million years would it take to add that much oxygen?',
        tray: tray(R, [[T.fill, 1], [T.fillW]]), parts: [{ label: 'time', value: 3.7e19 / 1e12 / net / 1e6, unit: 'million years', units: MY, tol: 0.02 }],
        hint: 'Time = amount ÷ rate. Watch the powers of ten.', explain: 't = 3.7 × 10¹⁹ mol ÷ net rate.' }; } },
  { id: 'T2-04', tier: 2, fmt: 'mc', from: 'VI.3', nc: 'C', heavy: 0, heavyNote: '', title: 'Oxygen meets methane',
    gen: function (R) { return mc(R, 'What does rising oxygen do to methane in the air?', 'It destroys methane, which weakens the greenhouse warming', ['It turns methane into iron', 'It makes more methane', 'It has no effect on methane', 'It turns methane into ozone'], 'Methane is a greenhouse gas.', 'Oxygen leads to the destruction of methane, so the planet can cool.'); } },
  { id: 'T2-05', tier: 2, fmt: 'tools', from: 'VI.3', nc: 'N', heavy: 1, heavyNote: 'Power law: methane left f = 1 / (1 + (O / 10^-5)^1.5).', title: 'Methane left',
    gen: function (R) { var e = r(uni(R, -6, -3.5), 2), O = Math.pow(10, e);
      return { givens: { O: O }, prompt: 'Oxygen is <b>' + O.toExponential(2) + ' PAL</b>. Using f = 1 ÷ [1 + (O ÷ 10⁻⁵)^1.5], find the methane left as a percentage of the early level.',
        tray: tray(R, [[T.meth, 1], [T.methW]]), parts: [{ label: 'methane left', value: meth(O) * 100, unit: '%', units: PC, tol: 0.03 }],
        hint: 'Work out O ÷ 10⁻⁵ first, then raise it to the power 1.5.', explain: 'f = 1 ÷ [1 + (O/10⁻⁵)^1.5].' }; } },
  { id: 'T2-06', tier: 2, fmt: 'commit', from: 'VI.3', nc: 'C', heavy: 0, heavyNote: '', title: 'The Huronian freeze',
    gen: function (R) { return commitQ(R, 'Commit when the Huronian glaciation happened.', 'It happened…', 'About 2.4 to 2.1 billion years ago, close to the Great Oxidation', ['About 66 million years ago', 'About 4.5 billion years ago', 'About 20,000 years ago'], 'Compare with the Great Oxidation.', 'The Huronian glaciation ran from about 2.4 to 2.1 billion years ago.'); } },
  { id: 'T2-07', tier: 2, fmt: 'tools', from: 'VI.3', nc: 'N', heavy: 0, heavyNote: '', title: 'Cooling from methane loss',
    gen: function (R) { var f = r(uni(R, 0.05, 0.9), 2);
      return { givens: { f: f }, prompt: 'A share <b>' + (f * 100).toFixed(0) + '%</b> of the early methane is left. Losing all the methane would remove 20 °C of warmth. Find the cooling from the methane lost so far.',
        tray: tray(R, [[T.cool, 1], [T.coolW]]), parts: [{ label: 'cooling', value: 20 * (1 - f), unit: '°C', units: DG, tol: 0.02 }],
        hint: 'The share lost is 1 − f.', explain: 'Cooling = 20 °C × (1 − f).' }; } },
  { id: 'T2-08', tier: 2, fmt: 'mc', from: 'VI.3', nc: 'C', heavy: 0, heavyNote: '', title: 'Red beds',
    gen: function (R) { return mc(R, 'What do red beds tell us about the air when they formed?', 'The air held enough oxygen to rust iron on land', ['The land was covered by ice', 'The air had no oxygen at all', 'The rocks were dyed by plants', 'The sea was made of lava'], 'What colour is rust?', 'Red beds are stained by iron oxide formed in oxygen-bearing air.'); } },

  { id: 'T3-01', tier: 3, fmt: 'commit', from: 'VI.4', nc: 'C', heavy: 0, heavyNote: '', title: 'Margulis, 1967',
    gen: function (R) { return commitQ(R, 'Commit what Lynn Margulis argued in 1967.', 'She argued that…', 'Mitochondria and chloroplasts began as bacteria living inside other cells', ['Cells never change', 'Oxygen comes from volcanoes only', 'Ozone is made of nitrogen'], 'What is endosymbiosis?', 'Endosymbiosis: one cell living inside another, both benefiting.'); } },
  { id: 'T3-02', tier: 3, fmt: 'tools', from: 'VI.1', nc: 'N', heavy: 0, heavyNote: '', title: 'Count the bands',
    gen: function (R) { var n = 20 + Math.floor(R() * 60), d = r(uni(R, 0.5, 3.0), 1), tot = n * d / 10;
      return { givens: { tot: r(tot, 2), d: d }, prompt: 'A banded iron core is <b>' + tot.toFixed(1) + ' cm</b> thick, and each band averages <b>' + d.toFixed(1) + ' mm</b>. How many bands does it hold?',
        tray: tray(R, [[T.cnt, 1], [T.cntW]]), parts: [{ label: 'bands', value: tot * 10 / d, unit: 'bands', units: NB, tol: 0.02 }],
        hint: 'Use the same units for both thicknesses.', explain: 'n = total thickness ÷ band thickness.' }; } },
  { id: 'T3-03', tier: 3, fmt: 'bug', from: 'VI.4', nc: 'C', heavy: 0, heavyNote: '', title: 'Dusty on ozone',
    gen: function (R) { return { givens: {}, prompt: 'Dusty explains the ozone shield. Tap the step where his explanation breaks.',
      bug: { lines: ['Oxygen in the upper atmosphere can form ozone.', 'Ozone absorbs ultraviolet light.', 'So ozone lets more ultraviolet reach the surface.'], bad: 2 }, parts: [],
      hint: 'Absorb means take in.', explain: 'Ozone absorbs ultraviolet, so less ultraviolet reaches the surface.' }; } },
  { id: 'T3-04', tier: 3, fmt: 'tools', from: 'VI.2', nc: 'N', heavy: 1, heavyNote: 'Unit conversion with powers of ten: net rate = 3.7e19 mol / time.', title: 'Rate from time',
    gen: function (R) { var t = r(uni(R, 2, 8), 1);
      return { givens: { t: t }, prompt: 'Adding the <b>3.7 × 10¹⁹ mol</b> of oxygen in today\'s air took <b>' + t.toFixed(1) + ' million years</b> at a steady net rate. Find that net rate in 10¹² mol/yr.',
        tray: tray(R, [[T.rate, 1], [T.fillW]]), parts: [{ label: 'net rate', value: 3.7e19 / (t * 1e6) / 1e12, unit: '10¹² mol/yr', units: FM, tol: 0.02 }],
        hint: 'Rate = amount ÷ time.', explain: 'Net rate = 3.7 × 10¹⁹ mol ÷ time.' }; } },
  { id: 'T3-05', tier: 3, fmt: 'mc', from: 'VI.3', nc: 'C', heavy: 0, heavyNote: '', title: 'Warming back',
    gen: function (R) { return mc(R, 'After the Huronian freeze, what helped the planet warm again?', 'Volcanic CO₂ built up while cold slowed weathering, thickening the greenhouse blanket', ['The Sun suddenly doubled in brightness', 'Methane instantly returned to its old level', 'The oceans boiled', 'The Moon moved closer'], 'Remember the thermostat from Chapter V.', 'The carbon-silicate thermostat let CO₂ build up and warmed the planet again.'); } },
  { id: 'T3-06', tier: 3, fmt: 'commit', from: 'VI.4', nc: 'C', heavy: 0, heavyNote: '', title: 'Breathing poison',
    gen: function (R) { return commitQ(R, 'Commit how some microbes turned oxygen from a danger into a fuel.', 'They…', 'Used oxygen to release energy from food: aerobic respiration', ['Turned oxygen into iron', 'Stopped using energy altogether', 'Hid from oxygen inside rocks only'], 'What do mitochondria do?', 'Aerobic respiration uses oxygen to release much more energy from food.'); } },
  { id: 'T3-07', tier: 3, fmt: 'plan', from: 'VI.2', nc: 'C', heavy: 0, heavyNote: '', title: 'Plan the oxygen rise',
    gen: function (R) { return { givens: {}, prompt: 'Put the steps of the oxygen rise in order. Leave out the step that does not belong.',
      steps: [{ t: 'Cyanobacteria release oxygen into the sea.', ok: true }, { t: 'Dissolved iron and volcanic gases use up the oxygen.', ok: true }, { t: 'The sinks run low and organic carbon is buried.', ok: true }, { t: 'Oxygen builds up in the air: the Great Oxidation.', ok: true }, { t: 'Ozone forms high in the atmosphere.', ok: true }, { t: 'The Moon pulls oxygen out of the sea.', ok: false, decoy: true }], parts: [],
      hint: 'Sources, sinks, burial, rise, shield.', explain: 'Oxygen from cyanobacteria → sinks → burial → rise → ozone.' }; } },
  { id: 'T3-08', tier: 3, fmt: 'tools', from: 'VI.3', nc: 'N', heavy: 1, heavyNote: 'Power law: methane left f = 1 / (1 + (O / 10^-5)^1.5); cooling = 20 (1 - f).', title: 'Cooling at a site',
    gen: function (R) { var e = r(uni(R, -5.5, -4), 2), O = Math.pow(10, e), f = meth(O);
      return { givens: { O: O }, prompt: 'At a site, oxygen is <b>' + O.toExponential(2) + ' PAL</b>. Methane left: f = 1 ÷ [1 + (O ÷ 10⁻⁵)^1.5]. Losing all methane removes 20 °C of warmth. Find the cooling from methane loss so far.',
        tray: tray(R, [[T.cool, 1], [T.coolW], [T.meth]]), parts: [{ label: 'cooling', value: 20 * (1 - f), unit: '°C', units: DG, tol: 0.03 }],
        hint: 'Find f first, then 20 × (1 − f).', explain: 'Cooling = 20 °C × (1 − f).' }; } },

  { id: 'T4-01', tier: 4, fmt: 'tools', from: 'VI.2', nc: 'N', heavy: 1, heavyNote: 'Redox bookkeeping: net oxygen = made - used back - sinks.', title: 'Ledger balance',
    gen: function (R) { var p = r(uni(R, 20, 30), 1), u = r(uni(R, 9, 15), 1), s = r(uni(R, 1, 4), 1);
      return { givens: { p: p, u: u, s: s }, prompt: 'On an oxygen ledger, <b>' + p.toFixed(1) + '</b> × 10¹² mol/yr is made, <b>' + u.toFixed(1) + '</b> is used back and <b>' + s.toFixed(1) + '</b> goes to other sinks. Find the net oxygen added each year.',
        tray: tray(R, [[T.net, 1], [T.netW]]), parts: [{ label: 'net oxygen', value: p - u - s, unit: '10¹² mol/yr', units: FM, tol: 0.02 }],
        hint: 'Subtract both losses.', explain: 'Net = made − used back − sinks.' }; } },
  { id: 'T4-02', tier: 4, fmt: 'argue', from: 'VI.3', nc: 'C', heavy: 0, heavyNote: '', title: 'Make the oxygen case',
    gen: function (R) { return { givens: {}, prompt: 'Rox: "Make the case that rising oxygen helped cause the Huronian freeze."',
      argue: { stance: [{ t: 'Argue: rising oxygen removed methane and cooled the planet', ok: true }, { t: 'Concede: oxygen has nothing to do with temperature' }], need: 2,
        claims: [{ t: 'Methane is a strong greenhouse gas.', ok: true }, { t: 'Oxygen leads to the destruction of methane.', ok: true }, { t: 'Glacial deposits appear close in time to the Great Oxidation.', ok: true }, { t: 'The ocean is salty.', ok: false }],
        push: 'Could the freeze just be a coincidence?',
        rebut: [{ t: 'The timing matches, and the methane link gives a physical cause, though scientists still debate the details.', ok: true }, { t: 'Coincidences never happen in rocks.', why: 'That is not evidence; the physical link and timing together make the case.' }] },
      parts: [], hint: 'Use methane, oxygen and the timing.', explain: 'Oxygen destroys methane, and the freeze lines up with the Great Oxidation.' }; } },
  { id: 'T4-03', tier: 4, fmt: 'commit', from: 'VI.1', nc: 'C', heavy: 0, heavyNote: '', title: 'Break One Rule',
    gen: function (R) { return commitQ(R, 'In the OXYGEN LEDGER, commit what happens when all iron is removed from the ocean.', 'It causes…', 'Oxygen jumps at once, methane collapses and the planet cools sharply', ['Oxygen falls to zero', 'The iron bands grow thicker', 'Nothing changes'], 'What did the iron do to oxygen?', 'Without the iron sink, oxygen builds up at once.'); } },
  { id: 'T4-04', tier: 4, fmt: 'tools', from: 'VI.3', nc: 'N', heavy: 1, heavyNote: 'Power law: methane left f = 1 / (1 + (O / 10^-5)^1.5).', title: 'Methane at higher oxygen',
    gen: function (R) { var e = r(uni(R, -5, -3.2), 2), O = Math.pow(10, e);
      return { givens: { O: O }, prompt: 'Oxygen has reached <b>' + O.toExponential(2) + ' PAL</b>. Using f = 1 ÷ [1 + (O ÷ 10⁻⁵)^1.5], find the methane left as a percentage of the early level.',
        tray: tray(R, [[T.meth, 1], [T.methW]]), parts: [{ label: 'methane left', value: meth(O) * 100, unit: '%', units: PC, tol: 0.03 }],
        hint: 'O ÷ 10⁻⁵, then the power 1.5.', explain: 'f = 1 ÷ [1 + (O/10⁻⁵)^1.5].' }; } },
  { id: 'T4-05', tier: 4, fmt: 'mc', from: 'VI.4', nc: 'C', heavy: 0, heavyNote: '', title: 'Snowball Escape reminder',
    gen: function (R) { return mc(R, 'The Huronian freeze is called a dress rehearsal for Snowball Earth. What question does Snowball Escape ask?', 'How a planet escapes when ice covers it and weathering stops', ['Why the Moon is grey', 'How fish learned to walk', 'Why deserts are hot', 'How old the Earth is'], 'This case closes in Chapter VIII.', 'Snowball Escape asks how Earth escaped a global freeze; it closes in Chapter VIII.'); } },
  { id: 'T4-06', tier: 4, fmt: 'tools', from: 'VI.2', nc: 'N', heavy: 0, heavyNote: '', title: 'Time to fill the air',
    gen: function (R) { var net = r(uni(R, 6, 14), 1);
      return { givens: { net: net }, prompt: 'At a net rate of <b>' + net.toFixed(1) + ' × 10¹² mol/yr</b>, how many million years would it take to add the <b>3.7 × 10¹⁹ mol</b> of oxygen in today\'s air?',
        tray: tray(R, [[T.fill, 1], [T.fillW]]), parts: [{ label: 'time', value: 3.7e19 / 1e12 / net / 1e6, unit: 'million years', units: MY, tol: 0.02 }],
        hint: 'Time = amount ÷ rate.', explain: 't = amount ÷ net rate.' }; } }
  ];
  root.RTP_RIDE_CH6 = { ch: 6, items: ITEMS, tiers: [
    { n: 1, name: 'Local Weather', scale: 'about 10 days', pool: 8, draw: 5, pass: 4 },
    { n: 2, name: 'Ice Age', scale: '100,000 years', pool: 8, draw: 4, pass: 3 },
    { n: 3, name: 'Supercontinent', scale: '300 million years', pool: 8, draw: 3, pass: 2 },
    { n: 4, name: 'Snowball Earth', scale: '700 million years ago', pool: 6, draw: 3, pass: 2, cloaked: true }] };
})(typeof window !== 'undefined' ? window : globalThis);
