/* Run the Planet · Chapter IV ROX ASKS item bank (30 items). The answer gate re-derives every numeric part.
   heavy / heavyNote are data only and are NEVER rendered in the player UI. */
(function (root) {
  'use strict';
  var L = root.RTP_CH1, K = root.RTP_CH4, C = K.C, P = K.P, uni = L.uni, shuffle = L.shuffle;
  function r(x, d) { var p = Math.pow(10, d); return Math.round(x * p) / p; }
  var T = {
    abs: { id: 'abs', tex: 'F = \\dfrac{S(1-A)}{4}' },
    absW: { id: 'absW', tex: 'F = S(1-A)' },
    absNo: { id: 'absNo', tex: 'F = \\dfrac{S}{4A}' },
    teff: { id: 'teff', tex: 'T = \\left(\\dfrac{S(1-A)}{4\\sigma}\\right)^{1/4}' },
    teffW: { id: 'teffW', tex: 'T = \\dfrac{S(1-A)}{4\\sigma}' },
    teffNo: { id: 'teffNo', tex: 'T = \\left(\\dfrac{S(1-A)}{4\\sigma}\\right)^{4}' },
    sb: { id: 'sb', tex: 'F = \\sigma T^{4}' },
    sbW: { id: 'sbW', tex: 'F = \\sigma T' },
    layer: { id: 'layer', tex: 'T_s = 2^{1/4}\\,T_{eff}' },
    layerW: { id: 'layerW', tex: 'T_s = 2\\,T_{eff}' },
    nlay: { id: 'nlay', tex: 'T_s = (1+n)^{1/4}\\,T_{eff}' },
    alb: { id: 'alb', tex: 'A = 1 - \\dfrac{4F}{S}' },
    albW: { id: 'albW', tex: 'A = \\dfrac{4F}{S}' },
    force: { id: 'force', tex: '\\Delta F = 5.35\\,\\ln\\dfrac{C}{C_0}' },
    forceW: { id: 'forceW', tex: '\\Delta F = 5.35\\,\\dfrac{C}{C_0}' },
    inv: { id: 'inv', tex: 'S = \\dfrac{S_0}{d}' },
    sun: { id: 'sun', tex: 'S = \\dfrac{S_0}{d^{2}}' }
  };
  function tray(R, list) { return shuffle(R, list.map(function (x) { return { id: x[0].id, tex: x[0].tex, ok: !!x[1] }; })); }
  var WK = ['W/m²', 'W', 'K', 'm²'], KK = ['K', '°C', 'W/m²', 'm'], WM = ['W/m²', 'W', 'K', 'J'], AU = ['AU', 'km', 'm', 'yr'], PP = ['%', 'W/m²', 'K', 'm'], AL = ['none (0 to 1)', '%', 'W/m²', 'K'], LY = ['layers', 'K', '%', 'W/m²'], DF = ['°F', '°C', 'K', 'W/m²'];
  function mc(R, prompt, right, wrong, hint, explain) { return { givens: {}, prompt: prompt, mc: { opts: shuffle(R, [{ t: right, ok: true }].concat(wrong.map(function (w) { return { t: w }; }))) }, parts: [], hint: hint, explain: explain }; }
  function commitQ(R, prompt, q, right, wrong, hint, explain) { return { givens: {}, prompt: prompt, commit: { q: q, opts: shuffle(R, [{ t: right, ok: true }].concat(wrong.map(function (w) { return { t: w }; }))) }, parts: [], hint: hint, explain: explain }; }

  var ITEMS = [
  { id: 'T1-01', tier: 1, fmt: 'mc', from: 'IV.1', nc: 'C', heavy: 0, heavyNote: '', title: 'Minus 18',
    gen: function (R) { return mc(R, 'Balancing sunlight in with infrared out for bare rock gives Earth about −18 °C. Earth\'s surface averages about 15 °C. What does the gap point to?', 'Something in the atmosphere slows heat from escaping.', ['The Sun is much hotter than we think.', 'Earth makes its own sunlight.', 'Thermometers on Earth read too high.', 'The Moon keeps Earth warm at night.'], 'Where could the extra warmth be held?', 'The atmosphere acts like a blanket.'); } },
  { id: 'T1-02', tier: 1, fmt: 'tools', from: 'IV.1', nc: 'N', heavy: 0, heavyNote: '', title: 'Absorbed sunlight',
    gen: function (R) { var S = Math.round(uni(R, 1100, 1600)), A = r(uni(R, 0.2, 0.45), 2);
      return { givens: { S: S, A: A }, prompt: 'Sunlight of <b>' + S + ' W/m²</b> reaches a planet with albedo <b>' + A.toFixed(2) + '</b>. Find the sunlight absorbed per square metre of surface.',
        tray: tray(R, [[T.abs, 1], [T.absW], [T.absNo]]), parts: [{ label: 'absorbed sunlight', value: P.absorbed(S, A), unit: 'W/m²', units: WK, tol: 0.02 }],
        hint: 'Keep the share (1 − A), then spread it over the whole surface: divide by 4.', explain: '\\(F = S(1-A)/4\\).' }; } },
  { id: 'T1-03', tier: 1, fmt: 'commit', from: 'IV.1', nc: 'C', heavy: 0, heavyNote: '', title: 'Fourier\'s puzzle',
    gen: function (R) { return commitQ(R, 'In the 1820s Fourier compared the warmth Earth should get from the Sun with the warmth it has. Commit what he concluded.', 'Fourier concluded…', 'Earth is warmer than its distance from the Sun predicts', ['Earth is colder than its distance from the Sun predicts', 'Earth gets no heat from the Sun'], 'Which way did the mismatch go?', 'Earth is about 33 °C warmer than the bare-rock estimate.'); } },
  { id: 'T1-04', tier: 1, fmt: 'bug', from: 'IV.1', nc: 'C', heavy: 0, heavyNote: '', title: 'Dusty\'s blanket',
    gen: function (R) { return { givens: {}, prompt: 'Dusty explains the blanket. Tap the step where his explanation breaks.',
      bug: { lines: ['Sunlight passes through the air and warms the ground.', 'The warm ground gives off infrared.', 'Greenhouse gases make new heat and send it down.'], bad: 2 }, parts: [],
      hint: 'Does a blanket make heat, or slow heat leaving?', explain: 'Greenhouse gases absorb infrared and send some back down; they do not make heat.' }; } },
  { id: 'T1-05', tier: 1, fmt: 'mc', from: 'IV.2', nc: 'C', heavy: 0, heavyNote: '', title: 'Two jars',
    gen: function (R) { return mc(R, 'Foote put two jars in the same sunlight, one with ordinary air and one with CO₂. Why must any temperature difference come from the gas?', 'Both jars received the same sunlight, so only the contents differed.', ['The jars were different sizes.', 'One jar was in the shade.', 'The CO₂ jar was painted black.', 'The air jar was filled with ice.'], 'What was kept the same?', 'Same sunlight, different gas.'); } },
  { id: 'T1-06', tier: 1, fmt: 'tools', from: 'IV.1', nc: 'N', heavy: 1, heavyNote: 'Stefan-Boltzmann fourth root: T = (F/σ)^(1/4) from F = σT⁴.', title: 'Effective temperature',
    gen: function (R) { var S = Math.round(uni(R, 1000, 1700)), A = r(uni(R, 0.15, 0.5), 2);
      return { givens: { S: S, A: A }, prompt: 'A bare planet receives <b>' + S + ' W/m²</b> of sunlight and has albedo <b>' + A.toFixed(2) + '</b>. Find its effective temperature. σ = 5.67 × 10⁻⁸ W/m²/K⁴.',
        tray: tray(R, [[T.teff, 1], [T.teffW], [T.teffNo]]), parts: [{ label: 'effective temperature', value: P.teff(S, A), unit: 'K', units: KK, tol: 0.01 }],
        hint: 'Find the absorbed flux, divide by σ, then take the fourth root.', explain: '\\(T = [S(1-A)/(4\\sigma)]^{1/4}\\).' }; } },
  { id: 'T1-07', tier: 1, fmt: 'commit', from: 'IV.2', nc: 'C', heavy: 0, heavyNote: '', title: 'Foote\'s result',
    gen: function (R) { return { givens: { co2: C.foote_co2_F, air: C.foote_air_F }, prompt: 'In Foote\'s 1856 experiment the CO₂ cylinder reached <b>125 °F</b> and the ordinary-air cylinder <b>108 °F</b> in the sun. Commit how many °F warmer the CO₂ cylinder was.',
      commit: { q: 'Warmer by…', opts: shuffle(R, [{ t: '17 °F', ok: true }, { t: '233 °F' }, { t: '108 °F' }]) }, parts: [{ label: 'difference', value: C.foote_co2_F - C.foote_air_F, unit: '°F', units: DF, tol: 0.01 }],
      hint: 'Subtract.', explain: '125 − 108 = 17 °F.' }; } },
  { id: 'T1-08', tier: 1, fmt: 'mc', from: 'IV.2', nc: 'C', heavy: 0, heavyNote: '', title: 'Read aloud',
    gen: function (R) { return mc(R, 'Why did Joseph Henry read Eunice Foote\'s paper to the 1856 meeting?', 'Women were not allowed to present papers there.', ['Foote had lost her notes.', 'Henry had done the experiment.', 'The paper was written in another language.', 'Foote was away on a voyage that week.'], 'Who was allowed to speak?', 'Henry read it on her behalf, noting the subject was her choice.'); } },

  { id: 'T2-01', tier: 2, fmt: 'commit', from: 'IV.3', nc: 'C', heavy: 0, heavyNote: '', title: 'Transparent air',
    gen: function (R) { return commitQ(R, 'Tyndall sent heat through a tube of gas. Commit which gases let almost all the infrared pass.', 'The gases that let infrared pass…', 'nitrogen and oxygen', ['water vapour and CO₂', 'methane and ozone'], 'Which gases make up almost all of air?', 'N₂ and O₂ are nearly transparent to infrared.'); } },
  { id: 'T2-02', tier: 2, fmt: 'bug', from: 'IV.3', nc: 'C', heavy: 0, heavyNote: '', title: 'Dusty\'s gases',
    gen: function (R) { return { givens: {}, prompt: 'Dusty explains Tyndall\'s results. Tap the step where his explanation breaks.',
      bug: { lines: ['Air is mostly nitrogen and oxygen.', 'Nitrogen and oxygen let infrared pass.', 'So the whole atmosphere is transparent to infrared.'], bad: 2 }, parts: [],
      hint: 'What about the small amounts of other gases?', explain: 'Trace gases such as water vapour and CO₂ absorb infrared strongly.' }; } },
  { id: 'T2-03', tier: 2, fmt: 'tools', from: 'IV.3', nc: 'N', heavy: 0, heavyNote: '', title: 'Absorbed share',
    gen: function (R) { var I0 = Math.round(uni(R, 80, 100)), I = Math.round(I0 * uni(R, 0.3, 0.8));
      return { givens: { I0: I0, I: I }, prompt: 'Tyndall\'s detector reads <b>' + I0 + '</b> with an empty tube and <b>' + I + '</b> with a gas inside. Find the share of heat the gas absorbed, in %.',
        tray: tray(R, [[T.sb, 0], [T.abs, 0], [T.alb, 0]]).slice(0, 0).concat(shuffle(R, [{ id: 'share', tex: '\\dfrac{I_0 - I}{I_0}\\times 100\\%', ok: true }, { id: 'shareW', tex: '\\dfrac{I}{I_0}\\times 100\\%' }, { id: 'shareNo', tex: '(I_0 - I)\\times 100\\%' }])),
        parts: [{ label: 'absorbed share', value: (I0 - I) / I0 * 100, unit: '%', units: PP, tol: 0.02 }],
        hint: 'Lost heat divided by the starting heat.', explain: 'Absorbed share = (I₀ − I)/I₀.' }; } },
  { id: 'T2-04', tier: 2, fmt: 'mc', from: 'IV.3', nc: 'C', heavy: 0, heavyNote: '', title: 'Why molecules catch infrared',
    gen: function (R) { return mc(R, 'Why can CO₂ and water vapour absorb infrared while N₂ and O₂ barely do?', 'Their different atoms shift charge as they vibrate, so they interact with infrared.', ['They are heavier than N₂ and O₂.', 'They are warmer than N₂ and O₂.', 'They are more colourful.', 'They spin so fast that they glow.'], 'Think about what vibration does to the charge.', 'Changing charge during vibration lets a molecule absorb infrared.'); } },
  { id: 'T2-05', tier: 2, fmt: 'tools', from: 'IV.1', nc: 'N', heavy: 0, heavyNote: '', title: 'Glow from temperature',
    gen: function (R) { var Tk = Math.round(uni(R, 200, 320));
      return { givens: { Tk: Tk }, prompt: 'A surface at <b>' + Tk + ' K</b> radiates as a blackbody. Find the power it gives off per square metre. σ = 5.67 × 10⁻⁸ W/m²/K⁴.',
        tray: tray(R, [[T.sb, 1], [T.sbW], [T.teffW]]), parts: [{ label: 'radiated power', value: P.fluxFromT(Tk), unit: 'W/m²', units: WM, tol: 0.02 }],
        hint: 'Raise the temperature to the fourth power, then multiply by σ.', explain: '\\(F = \\sigma T^4\\).' }; } },
  { id: 'T2-06', tier: 2, fmt: 'commit', from: 'IV.1', nc: 'C', heavy: 0, heavyNote: '', title: 'Earth\'s bare-rock temperature',
    gen: function (R) { return { givens: {}, prompt: 'Commit Earth\'s effective (bare-rock) temperature.',
      commit: { q: 'Effective temperature…', opts: shuffle(R, [{ t: '255 K', ok: true }, { t: '288 K' }, { t: '210 K' }]) }, parts: [{ label: 'effective temperature', value: 255, unit: 'K', units: KK, tol: 0.01 }],
      hint: 'About −18 °C.', explain: 'About 255 K; the surface averages about 288 K.' }; } },
  { id: 'T2-07', tier: 2, fmt: 'tools', from: 'IV.4', nc: 'N', heavy: 1, heavyNote: 'One-layer greenhouse model: Ts = 2^(1/4) × Teff.', title: 'One-layer blanket',
    gen: function (R) { var Te = Math.round(uni(R, 200, 300));
      return { givens: { Te: Te }, prompt: 'A planet has effective temperature <b>' + Te + ' K</b>. In the one-layer greenhouse model, find its surface temperature.',
        tray: tray(R, [[T.layer, 1], [T.layerW], [T.teffW]]), parts: [{ label: 'surface temperature', value: P.oneLayerFactor * Te, unit: 'K', units: KK, tol: 0.01 }],
        hint: '2^(1/4) is about 1.189.', explain: '\\(T_s = 2^{1/4} T_{eff}\\).' }; } },
  { id: 'T2-08', tier: 2, fmt: 'mc', from: 'IV.2', nc: 'C', heavy: 0, heavyNote: '', title: 'Rediscovered',
    gen: function (R) { return mc(R, 'What happened to Foote\'s 1856 paper for more than a century?', 'It was largely forgotten, then rediscovered around 2010 and 2011.', ['It was banned.', 'It was proved wrong at once.', 'It was lost in a fire and never found.', 'It was kept secret by royal order.'], 'When did people start citing it again?', 'It was rediscovered over a century later.'); } },

  { id: 'T3-01', tier: 3, fmt: 'commit', from: 'IV.4', nc: 'C', heavy: 0, heavyNote: '', title: 'Hotter than Mercury',
    gen: function (R) { return commitQ(R, 'Mercury is closer to the Sun than Venus, yet Venus is hotter. Commit why.', 'Venus is hotter because…', 'Venus has a very thick CO₂ atmosphere that traps heat', ['Venus spins faster', 'Mercury is made of ice', 'Venus is closer to the Sun'], 'Compare their atmospheres.', 'Mercury has almost no air; Venus has a crushing CO₂ blanket.'); } },
  { id: 'T3-02', tier: 3, fmt: 'tools', from: 'IV.4', nc: 'N', heavy: 0, heavyNote: '', title: 'Sunlight at a planet',
    gen: function (R) { var d = r(uni(R, 0.4, 1.8), 2);
      return { givens: { d: d }, prompt: 'A planet orbits the Sun at <b>' + d.toFixed(2) + ' AU</b>. The solar constant at 1 AU is 1,361 W/m². Find the sunlight reaching the planet.',
        tray: tray(R, [[T.sun, 1], [T.inv], [T.abs]]), parts: [{ label: 'sunlight', value: P.insolation(d), unit: 'W/m²', units: WK, tol: 0.02 }],
        hint: 'Sunlight spreads over a sphere: it falls with the square of distance.', explain: '\\(S = S_0/d^2\\).' }; } },
  { id: 'T3-03', tier: 3, fmt: 'bug', from: 'IV.4', nc: 'C', heavy: 0, heavyNote: '', title: 'Dusty on Mars',
    gen: function (R) { return { givens: {}, prompt: 'Dusty explains Mars. Tap the step where his explanation breaks.',
      bug: { lines: ['Mars gets less sunlight than Earth because it is farther away.', 'Mars has a very thin atmosphere.', 'So Mars has a thick blanket that keeps it warm.'], bad: 2 }, parts: [],
      hint: 'Thin air means…', explain: 'A thin atmosphere is a thin blanket, so Mars is close to its bare-rock temperature.' }; } },
  { id: 'T3-04', tier: 3, fmt: 'tools', from: 'IV.4', nc: 'N', heavy: 1, heavyNote: 'Logarithmic CO₂ forcing: ΔF = 5.35 ln(C/C₀) W/m².', title: 'CO₂ forcing',
    gen: function (R) { var ratio = r(uni(R, 1.25, 4), 2);
      return { givens: { ratio: ratio }, prompt: 'CO₂ rises to <b>' + ratio.toFixed(2) + '</b> times its starting level. Find the radiative forcing ΔF = 5.35 ln(C/C₀).',
        tray: tray(R, [[T.force, 1], [T.forceW], [T.sb]]), parts: [{ label: 'forcing', value: P.forcing(ratio), unit: 'W/m²', units: WM, tol: 0.02 }],
        hint: 'Use the natural logarithm of the ratio.', explain: '\\(\\Delta F = 5.35\\ln(C/C_0)\\).' }; } },
  { id: 'T3-05', tier: 3, fmt: 'mc', from: 'IV.4', nc: 'C', heavy: 0, heavyNote: '', title: 'Runaway',
    gen: function (R) { return mc(R, 'How can a runaway greenhouse start on a wet planet?', 'Warming evaporates more water, water vapour thickens the blanket, and it warms more.', ['The planet moves closer to the Sun in one day.', 'The oceans freeze and reflect sunlight.', 'The core stops spinning.', 'Sunlight turns into CO₂.'], 'What does water vapour do to the blanket?', 'A feedback that feeds itself.'); } },
  { id: 'T3-06', tier: 3, fmt: 'commit', from: 'IV.4', nc: 'C', heavy: 0, heavyNote: '', title: 'Mars\'s missing air',
    gen: function (R) { return commitQ(R, 'Mars shows dry river channels but has very thin air. Commit the best explanation from this chapter and Chapter II.', 'Mars is cold and dry because…', 'it lost its magnetic shield and much of its air, leaving a thin blanket', ['it has too much CO₂', 'it is closer to the Sun', 'its oceans froze and stayed as ice sheets everywhere'], 'What happened to the shield?', 'Without the shield the solar wind helped strip the air.'); } },
  { id: 'T3-07', tier: 3, fmt: 'plan', from: 'IV.1', nc: 'C', heavy: 0, heavyNote: '', title: 'Plan the budget',
    gen: function (R) { return { givens: {}, prompt: 'Put the steps of finding a planet\'s effective temperature in order. Leave out the step that does not belong.',
      steps: [{ t: 'Find the sunlight reaching the planet.', ok: true }, { t: 'Remove the reflected share using the albedo.', ok: true }, { t: 'Spread the absorbed sunlight over the whole surface: divide by 4.', ok: true }, { t: 'Set it equal to σT⁴ and take the fourth root.', ok: true }, { t: 'Multiply by the planet\'s age in billions of years.', ok: false, decoy: true }], parts: [],
      hint: 'Sunlight, reflection, spreading, fourth root.', explain: 'S, then (1 − A), then ÷ 4, then the fourth root.' }; } },
  { id: 'T3-08', tier: 3, fmt: 'tools', from: 'IV.4', nc: 'N', heavy: 1, heavyNote: 'Stefan-Boltzmann fourth root: Teff = (F/σ)^(1/4).', title: 'Temperature from the glow',
    gen: function (R) { var F = Math.round(uni(R, 120, 330));
      return { givens: { F: F }, prompt: 'A planet glows to space with <b>' + F + ' W/m²</b> of infrared. Find its effective temperature. σ = 5.67 × 10⁻⁸ W/m²/K⁴.',
        tray: tray(R, [[T.sb, 0], [T.teff, 0], [T.sbW, 0]]).slice(0, 0).concat(shuffle(R, [{ id: 'root', tex: 'T = (F/\\sigma)^{1/4}', ok: true }, { id: 'rootW', tex: 'T = F/\\sigma' }, { id: 'rootNo', tex: 'T = (F\\sigma)^{4}' }])),
        parts: [{ label: 'effective temperature', value: Math.pow(F / C.sigma, 0.25), unit: 'K', units: KK, tol: 0.01 }],
        hint: 'Divide by σ, then take the fourth root.', explain: '\\(T = (F/\\sigma)^{1/4}\\).' }; } },

  { id: 'T4-01', tier: 4, fmt: 'tools', from: 'IV.4', nc: 'N', heavy: 1, heavyNote: 'Stefan-Boltzmann fourth root and albedo from the infrared glow.', title: 'Albedo from the glow',
    gen: function (R) { var S = Math.round(uni(R, 600, 2400)), A = r(uni(R, 0.15, 0.7), 2), F = r(P.absorbed(S, A), 1);
      return { givens: { S: S, F: F }, prompt: 'A planet receives <b>' + S + ' W/m²</b> of sunlight and sends <b>' + F.toFixed(1) + ' W/m²</b> of infrared to space (per square metre of surface). Find its albedo.',
        tray: tray(R, [[T.alb, 1], [T.albW], [T.abs]]), parts: [{ label: 'albedo', value: P.albedoFromGlow(S, F), unit: 'none (0 to 1)', units: AL, tol: 0.03 }],
        hint: 'Absorbed = S(1 − A)/4 equals the glow.', explain: '\\(A = 1 - 4F/S\\).' }; } },
  { id: 'T4-02', tier: 4, fmt: 'argue', from: 'IV.4', nc: 'C', heavy: 0, heavyNote: '', title: 'Make the blanket case',
    gen: function (R) { return { givens: {}, prompt: 'Rox: "Make the case that greenhouse gases warm a planet."',
      argue: { stance: [{ t: 'Argue: greenhouse gases warm the surface', ok: true }, { t: 'Concede: the atmosphere does nothing' }], need: 2,
        claims: [{ t: 'Earth\'s surface is about 33 °C warmer than its bare-rock temperature.', ok: true }, { t: 'Foote\'s CO₂ jar warmed more than her air jar.', ok: true }, { t: 'Tyndall measured strong infrared absorption by CO₂ and water vapour.', ok: true }, { t: 'The ocean is salty.', ok: false }],
        push: 'Could the extra warmth just be heat from inside Earth?',
        rebut: [{ t: 'Heat from inside is less than 0.1 W/m², tiny compared with about 240 W/m² of absorbed sunlight.', ok: true }, { t: 'Volcanoes heat the whole surface.', why: 'Internal heat flow is tiny compared with sunlight.' }] },
      parts: [], hint: 'Use the budget, the jars and the tube.', explain: 'Three lines of evidence agree.' }; } },
  { id: 'T4-03', tier: 4, fmt: 'commit', from: 'IV.4', nc: 'C', heavy: 0, heavyNote: '', title: 'A dimmer Sun',
    gen: function (R) { return commitQ(R, 'The young Sun was 25 to 30% fainter, yet early Earth had liquid water. Commit the puzzle this raises.', 'The puzzle…', 'Earth should have been frozen, so something kept it warm', ['Earth should have been boiling', 'the Sun was brighter than today', 'there is no puzzle'], 'Less sunlight means…', 'A Dimmer Sun: the case opens here and closes in Chapter V.'); } },
  { id: 'T4-04', tier: 4, fmt: 'tools', from: 'IV.4', nc: 'N', heavy: 1, heavyNote: 'One-layer greenhouse model: Ts = 2^(1/4) × Teff, solved for Teff.', title: 'Undo one layer',
    gen: function (R) { var Ts = Math.round(uni(R, 240, 340));
      return { givens: { Ts: Ts }, prompt: 'In the one-layer model a planet\'s surface is <b>' + Ts + ' K</b>. Find its effective temperature.',
        tray: tray(R, [[T.layer, 1], [T.layerW], [T.nlay]]), parts: [{ label: 'effective temperature', value: Ts / P.oneLayerFactor, unit: 'K', units: KK, tol: 0.01 }],
        hint: 'Divide by 2^(1/4).', explain: '\\(T_{eff} = T_s / 2^{1/4}\\).' }; } },
  { id: 'T4-05', tier: 4, fmt: 'mc', from: 'IV.4', nc: 'C', heavy: 0, heavyNote: '', title: 'Three worlds',
    gen: function (R) { return mc(R, 'Venus, Earth and Mars share one Sun. What mainly explains why Venus is about 464 °C and Mars about −63 °C?', 'Venus has a huge CO₂ blanket and Mars a very thin one, on top of their distances and albedos.', ['Venus is much older than Mars.', 'Mars has more volcanoes.', 'Venus has no clouds.', 'Mars is made of ice all the way down.'], 'Compare the blankets.', 'Blanket thickness, distance and albedo set the surface temperature.'); } },
  { id: 'T4-06', tier: 4, fmt: 'tools', from: 'IV.4', nc: 'N', heavy: 1, heavyNote: 'Multi-layer greenhouse: Ts = (1 + n)^(1/4) × Teff.', title: 'Count the layers',
    gen: function (R) { var Te = Math.round(uni(R, 200, 260)), n = Math.round(uni(R, 1, 6));
      return { givens: { Te: Te, n: n }, prompt: 'A planet has effective temperature <b>' + Te + ' K</b> and <b>' + n + '</b> greenhouse layers. With Ts = (1 + n)^(1/4) Teff, find the surface temperature.',
        tray: tray(R, [[T.nlay, 1], [T.layerW], [T.sbW]]), parts: [{ label: 'surface temperature', value: Math.pow(1 + n, 0.25) * Te, unit: 'K', units: KK, tol: 0.01 }],
        hint: 'Add 1 to n, take the fourth root, multiply.', explain: '\\(T_s = (1+n)^{1/4}T_{eff}\\).' }; } }
  ];
  root.RTP_RIDE_CH4 = { ch: 4, items: ITEMS, tiers: [
    { n: 1, name: 'Local Weather', scale: 'about 10 days', pool: 8, draw: 5, pass: 4 },
    { n: 2, name: 'Ice Age', scale: '100,000 years', pool: 8, draw: 4, pass: 3 },
    { n: 3, name: 'Supercontinent', scale: '300 million years', pool: 8, draw: 3, pass: 2 },
    { n: 4, name: 'Snowball Earth', scale: '700 million years ago', pool: 6, draw: 3, pass: 2, cloaked: true }] };
})(typeof window !== 'undefined' ? window : globalThis);
