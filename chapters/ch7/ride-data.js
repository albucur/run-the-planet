/* Run the Planet · Chapter VII ROX ASKS item bank (30 items). The answer gate re-derives every numeric part.
   heavy / heavyNote are data only and are NEVER rendered. */
(function (root) {
  'use strict';
  var L = root.RTP_CH1, K = root.RTP_CH7, C = K.C, uni = L.uni, shuffle = L.shuffle;
  function r(x, d) { var p = Math.pow(10, d); return Math.round(x * p) / p; }
  var T = {
    cor: { id: 'cor', tex: 'f = 2\\Omega \\sin \\varphi' },
    corW: { id: 'corW', tex: 'f = 2\\Omega \\cos \\varphi' },
    des: { id: 'des', tex: '\\varphi_d = 30^\\circ \\, H^{0.25} / \\sqrt{R}' },
    desW: { id: 'desW', tex: '\\varphi_d = 30^\\circ \\, \\sqrt{R} / H^{0.25}' },
    rho: { id: 'rho', tex: '\\rho = 1027 - 0.15(T - 10) + 0.78(S - 35)' },
    rhoW: { id: 'rhoW', tex: '\\rho = 1027 + 0.15(T - 10) - 0.78(S - 35)' },
    acc: { id: 'acc', tex: 'a = f\\,v' },
    accW: { id: 'accW', tex: 'a = f / v' }
  };
  function tray(R, list) { return shuffle(R, list.map(function (x) { return { id: x[0].id, tex: x[0].tex, ok: !!x[1] }; })); }
  var FU = ['10⁻⁵ per second', 'per second', 'm/s', '°'], DU = ['degrees', 'radians', 'km', 'm'], RU = ['kg/m³', 'g/cm³', '°C', 'm'], AU = ['m/s²', 'm/s', 'per second', 'km'];
  function mc(R, prompt, right, wrong, hint, explain) { return { givens: {}, prompt: prompt, mc: { opts: shuffle(R, [{ t: right, ok: true }].concat(wrong.map(function (w) { return { t: w }; }))) }, parts: [], hint: hint, explain: explain }; }
  function cq(R, prompt, q, right, wrong, hint, explain) { return { givens: {}, prompt: prompt, commit: { q: q, opts: shuffle(R, [{ t: right, ok: true }].concat(wrong.map(function (w) { return { t: w }; }))) }, parts: [], hint: hint, explain: explain }; }
  var ITEMS = [
  { id: 'T1-01', tier: 1, fmt: 'mc', from: 'VII.1', nc: 'C', heavy: 0, heavyNote: '', title: 'Spinning view',
    gen: function (R) { return mc(R, 'Why does a ball rolled straight across a spinning turntable look curved to someone riding the turntable?', 'The observer is spinning, so a straight path looks bent', ['The ball is pushed by magnets', 'The ball gets heavier', 'Air stops the ball', 'The ball follows gravity'], 'Who is moving?', 'The path is straight in space; the spinning viewpoint makes it look curved.'); } },
  { id: 'T1-02', tier: 1, fmt: 'tools', from: 'VII.1', nc: 'N', heavy: 1, heavyNote: 'Trigonometry: f = 2Ω sin φ.', title: 'Coriolis parameter',
    gen: function (R) { var lat = 5 * (2 + Math.floor(R() * 16)); return { givens: { lat: lat }, prompt: 'Find the Coriolis parameter f = 2Ω sin φ at <b>' + lat + '° N</b>. Ω = 7.2921 × 10⁻⁵ per second. Give f in 10⁻⁵ per second.', tray: tray(R, [[T.cor, 1], [T.corW]]), parts: [{ label: 'f', value: K.coriolis(lat, 1) * 1e5, unit: '10⁻⁵ per second', units: FU, tol: 0.03 }], hint: 'Take the sine of the latitude.', explain: 'f = 2Ω sin φ.' }; } },
  { id: 'T1-03', tier: 1, fmt: 'mc', from: 'VII.2', nc: 'C', heavy: 0, heavyNote: '', title: 'Dry sinking',
    gen: function (R) { return mc(R, 'Why are the great deserts found near 30° north and south?', 'Air that rose at the equator sinks there, and sinking air is dry', ['They are closest to the Sun', 'The Moon pulls rain away', 'Ocean currents freeze them', 'Deserts are near the poles'], 'Rising or sinking?', 'Sinking air warms and dries, so rain is rare.'); } },
  { id: 'T1-04', tier: 1, fmt: 'mc', from: 'VII.1', nc: 'C', heavy: 0, heavyNote: '', title: 'Coriolis year',
    gen: function (R) { return mc(R, 'Who worked out the sideways effect in rotating machinery in 1835?', 'Gaspard-Gustave de Coriolis', ['George Hadley', 'Henry Stommel', 'Gilbert Walker', 'Wallace Broecker'], 'His name is on the effect.', 'Coriolis analysed rotating machinery in 1835.'); } },
  { id: 'T1-05', tier: 1, fmt: 'commit', from: 'VII.2', nc: 'C', heavy: 0, heavyNote: '', title: 'Trade winds',
    gen: function (R) { return cq(R, 'The trade winds blow from the subtropics toward the equator. Which way are they bent in the Northern Hemisphere?', 'Bent toward…', 'Toward the west', ['Toward the east', 'Straight north', 'Not bent at all'], 'Deflection is to the right in the north.', 'Air moving toward the equator is deflected west, giving the north-east trade winds.'); } },
  { id: 'T1-06', tier: 1, fmt: 'tools', from: 'VII.3', nc: 'N', heavy: 1, heavyNote: 'Multi-step arithmetic with signed terms: linearised seawater density.', title: 'Seawater density',
    gen: function (R) { var t = r(uni(R, -1, 26), 1), s = r(uni(R, 32.5, 38), 1); return { givens: { T: t, S: s }, prompt: 'Seawater has T = <b>' + t.toFixed(1) + ' °C</b> and S = <b>' + s.toFixed(1) + '</b>. Use ρ = 1027 − 0.15(T − 10) + 0.78(S − 35) kg/m³.', tray: tray(R, [[T.rho, 1], [T.rhoW]]), parts: [{ label: 'ρ', value: K.density(t, s), unit: 'kg/m³', units: RU, tol: 0.001 }], hint: 'Work out each bracket, then combine.', explain: 'Linearised density.' }; } },
  { id: 'T1-07', tier: 1, fmt: 'mc', from: 'VII.3', nc: 'C', heavy: 0, heavyNote: '', title: 'Sinking water',
    gen: function (R) { return mc(R, 'What makes polar surface water dense enough to sink?', 'It is cold, and sea ice leaves salt behind so it is salty', ['It is warm and fresh', 'It is full of air bubbles', 'Sunlight heats it', 'It is salty and warm'], 'Cold and salty.', 'Cold, salty water is dense and sinks.'); } },
  { id: 'T1-08', tier: 1, fmt: 'mc', from: 'VII.4', nc: 'C', heavy: 0, heavyNote: '', title: 'Weather or climate',
    gen: function (R) { return mc(R, 'Dusty says El Niño is just one weird week of weather. What is the better description?', 'A climate swing lasting months, made of many days of weather', ['A single thunderstorm', 'A daily tide', 'A volcanic eruption', 'A change in the Moon\'s orbit'], 'Months versus days.', 'El Niño is a months-long shift in the climate pattern.'); } },

  { id: 'T2-01', tier: 2, fmt: 'tools', from: 'VII.1', nc: 'N', heavy: 1, heavyNote: 'Trigonometry and multiplication: sideways acceleration a = f v.', title: 'Sideways push',
    gen: function (R) { var lat = 5 * (3 + Math.floor(R() * 14)), v = 5 * (1 + Math.floor(R() * 6)); return { givens: { lat: lat, v: v }, prompt: 'Wind blows at <b>' + v + ' m/s</b> at <b>' + lat + '° N</b>. The sideways acceleration is a = f v. Give a in m/s².', tray: tray(R, [[T.acc, 1], [T.accW]]), parts: [{ label: 'a', value: K.coriolis(lat, 1) * v, unit: 'm/s²', units: AU, tol: 0.03 }], hint: 'Find f first.', explain: 'a = f v.' }; } },
  { id: 'T2-02', tier: 2, fmt: 'tools', from: 'VII.2', nc: 'N', heavy: 1, heavyNote: 'Powers and square roots: desert latitude 30° × H^0.25 / √R.', title: 'Desert latitude',
    gen: function (R) { var rot = r(uni(R, 0.4, 2.5), 2), hh = r(uni(R, 0.5, 1.8), 2); return { givens: { R: rot, H: hh }, prompt: 'A planet spins at <b>' + rot.toFixed(2) + '</b> × Earth with heating <b>' + hh.toFixed(2) + '</b> × Earth. Desert latitude ≈ 30° × H^0.25 ÷ √R.', tray: tray(R, [[T.des, 1], [T.desW]]), parts: [{ label: 'latitude', value: Math.min(85, K.desertLat(rot, hh)), unit: 'degrees', units: DU, tol: 0.03 }], hint: 'Take the square root of the rotation.', explain: 'Faster spin moves deserts toward the equator.' }; } },
  { id: 'T2-03', tier: 2, fmt: 'mc', from: 'VII.2', nc: 'C', heavy: 0, heavyNote: '', title: 'Hadley',
    gen: function (R) { return mc(R, 'What did George Hadley explain in 1735?', 'The trade winds, using rising equatorial air and the Earth\'s spin', ['The age of the Earth', 'The orbit of the Moon', 'Ocean tides only', 'The colour of the sea'], 'Trade winds.', 'Hadley linked the trade winds to rising air and rotation.'); } },
  { id: 'T2-04', tier: 2, fmt: 'mc', from: 'VII.3', nc: 'C', heavy: 0, heavyNote: '', title: 'Two states',
    gen: function (R) { return mc(R, 'What surprising result did Henry Stommel\'s 1961 box model give?', 'The deep circulation can settle into two different stable states', ['The ocean never moves', 'The ocean boils', 'There is only one possible state', 'The deep ocean is always still'], 'Stable states.', 'The model showed two stable circulation states.'); } },
  { id: 'T2-05', tier: 2, fmt: 'commit', from: 'VII.3', nc: 'C', heavy: 0, heavyNote: '', title: 'Conveyor name',
    gen: function (R) { return cq(R, 'Who named the great ocean conveyor in 1987?', 'Named by…', 'Wallace Broecker', ['Henry Stommel', 'Jacob Bjerknes', 'George Hadley'], 'Late 1980s.', 'Broecker named the great ocean conveyor in 1987.'); } },
  { id: 'T2-06', tier: 2, fmt: 'mc', from: 'VII.4', nc: 'C', heavy: 0, heavyNote: '', title: 'Walker',
    gen: function (R) { return mc(R, 'What did Gilbert Walker discover in the 1920s?', 'Air pressure seesaws between the western and eastern Pacific', ['The greenhouse effect', 'Continental drift', 'The ozone hole', 'The path of comets'], 'Seesaw.', 'Walker found the Southern Oscillation.'); } },
  { id: 'T2-07', tier: 2, fmt: 'tools', from: 'VII.1', nc: 'N', heavy: 0, heavyNote: '', title: 'Equator',
    gen: function (R) { var lat = 5 * (2 + Math.floor(R() * 15)); return { givens: { lat: lat }, prompt: 'Find f = 2Ω sin φ at <b>' + lat + '° N</b>, in 10⁻⁵ per second.', tray: tray(R, [[T.cor, 1], [T.corW]]), parts: [{ label: 'f', value: K.coriolis(lat, 1) * 1e5, unit: '10⁻⁵ per second', units: FU, tol: 0.03 }], hint: 'sin of the latitude.', explain: 'f = 2Ω sin φ.' }; } },
  { id: 'T2-08', tier: 2, fmt: 'mc', from: 'VII.4', nc: 'C', heavy: 0, heavyNote: '', title: 'Bjerknes',
    gen: function (R) { return mc(R, 'What did Jacob Bjerknes link in 1969?', 'El Niño and the Southern Oscillation, through a feedback between ocean and winds', ['Ice ages and volcanoes', 'Tides and earthquakes', 'Ozone and clouds only', 'The tilt of the Earth and earthquakes'], 'Ocean and winds.', 'Bjerknes joined El Niño to the Southern Oscillation.'); } },

  { id: 'T3-01', tier: 3, fmt: 'tools', from: 'VII.1', nc: 'N', heavy: 1, heavyNote: 'Trigonometry: Coriolis parameter at high latitude, and ratio of two latitudes.', title: 'Pole and middle',
    gen: function (R) { var lat = [30, 45, 60][Math.floor(R() * 3)]; return { givens: { lat: lat }, prompt: 'How many times larger is f at the pole than at <b>' + lat + '°</b>? (f at the pole is 2Ω.)', tray: tray(R, [[T.cor, 1], [T.corW]]), parts: [{ label: 'ratio', value: 1 / Math.sin(lat * Math.PI / 180), unit: 'times', units: ['times', 'per second', 'degrees', 'm/s'], tol: 0.03 }], hint: 'Divide 1 by sin of the latitude.', explain: 'Ratio = 1 / sin φ.' }; } },
  { id: 'T3-02', tier: 3, fmt: 'mc', from: 'VII.2', nc: 'C', heavy: 0, heavyNote: '', title: 'Fast spin',
    gen: function (R) { return mc(R, 'A planet spins much faster than Earth. What happens to its circulation?', 'It splits into more, narrower bands, and the deserts sit closer to the equator', ['It forms one giant cell', 'The deserts move to the poles', 'Nothing changes', 'It stops moving entirely'], 'Jupiter.', 'Fast spin makes strong Coriolis deflection and narrow bands.'); } },
  { id: 'T3-03', tier: 3, fmt: 'mc', from: 'VII.2', nc: 'C', heavy: 0, heavyNote: '', title: 'No spin',
    gen: function (R) { return mc(R, 'If a planet stopped spinning, what would its circulation do?', 'One giant cell would run from equator to pole, and the 30° deserts would vanish', ['Many thin bands would form', 'Nothing would change', 'The oceans would freeze at once', 'Storms spin faster'], 'Break one rule.', 'Without spin, one cell spans equator to pole.'); } },
  { id: 'T3-04', tier: 3, fmt: 'tools', from: 'VII.3', nc: 'N', heavy: 0, heavyNote: '', title: 'Density difference',
    gen: function (R) { var t = r(uni(R, 0, 5), 1), s = r(uni(R, 34, 35.5), 1); return { givens: { T: t, S: s }, prompt: 'Cold polar water: T = <b>' + t.toFixed(1) + ' °C</b>, S = <b>' + s.toFixed(1) + '</b>. Find its density with ρ = 1027 − 0.15(T − 10) + 0.78(S − 35).', tray: tray(R, [[T.rho, 1], [T.rhoW]]), parts: [{ label: 'ρ', value: K.density(t, s), unit: 'kg/m³', units: RU, tol: 0.001 }], hint: 'T − 10 is negative, so the minus term adds density.', explain: 'Cold water is denser.' }; } },
  { id: 'T3-05', tier: 3, fmt: 'mc', from: 'VII.3', nc: 'C', heavy: 0, heavyNote: '', title: 'Sudden chill',
    gen: function (R) { return mc(R, 'The Cold Case "The Sudden Chill" asks about a cold snap about 12,900 years ago. Which suspect is named?', 'A flood of fresh water slowing the ocean conveyor', ['A giant meteor made of salt', 'The Moon moving closer', 'A sudden stop of Earth\'s spin', 'A burst of sunlight'], 'Fresh water.', 'Fresh water makes surface water less dense, so it sinks less.'); } },
  { id: 'T3-06', tier: 3, fmt: 'mc', from: 'VII.4', nc: 'C', heavy: 0, heavyNote: '', title: 'El Niño rain',
    gen: function (R) { return mc(R, 'During El Niño, where does rainfall tend to increase?', 'Over the central and eastern Pacific, and the Peru coast', ['Only over Australia', 'Only at the poles', 'Nowhere', 'Only over Siberia'], 'Follow the warm water.', 'Warm water and rain shift east.'); } },
  { id: 'T3-07', tier: 3, fmt: 'commit', from: 'VII.3', nc: 'C', heavy: 0, heavyNote: '', title: 'Conveyor time',
    gen: function (R) { return cq(R, 'About how long does one lap of the great ocean conveyor take?', 'One lap takes about…', 'A thousand years', ['A thousand days', 'A million years', 'One year'], 'Very slow.', 'A full lap takes roughly a thousand years.'); } },
  { id: 'T3-08', tier: 3, fmt: 'mc', from: 'VII.1', nc: 'C', heavy: 0, heavyNote: '', title: 'Hemispheres',
    gen: function (R) { return mc(R, 'Storms spin in opposite directions in the two hemispheres. Why?', 'The Coriolis deflection is to the right in the north and to the left in the south', ['The Sun rises in different places', 'Oceans are different colours', 'Gravity reverses', 'Storms never spin'], 'Right and left.', 'The sign of the deflection changes across the equator.'); } },

  { id: 'T4-01', tier: 4, fmt: 'tools', from: 'VII.1', nc: 'N', heavy: 1, heavyNote: 'Trigonometry: f on a planet with a different rotation rate.', title: 'Alien spin',
    gen: function (R) { var lat = 5 * (3 + Math.floor(R() * 14)), rot = r(uni(R, 0.3, 3), 2); return { givens: { lat: lat, R: rot }, prompt: 'A planet spins at <b>' + rot.toFixed(2) + '</b> × Earth. Find f = 2Ω sin φ at <b>' + lat + '°</b>, in 10⁻⁵ per second.', tray: tray(R, [[T.cor, 1], [T.corW]]), parts: [{ label: 'f', value: K.coriolis(lat, rot) * 1e5, unit: '10⁻⁵ per second', units: FU, tol: 0.03 }], hint: 'Scale Ω by the rotation rate.', explain: 'f scales with rotation.' }; } },
  { id: 'T4-02', tier: 4, fmt: 'tools', from: 'VII.2', nc: 'N', heavy: 1, heavyNote: 'Powers and square roots: desert latitude on an unknown planet.', title: 'Unknown planet',
    gen: function (R) { var rot = r(uni(R, 0.4, 2.6), 2), hh = r(uni(R, 0.5, 1.8), 2); return { givens: { R: rot, H: hh }, prompt: 'Unknown planet: rotation <b>' + rot.toFixed(2) + '</b> × Earth, heating <b>' + hh.toFixed(2) + '</b> × Earth. Find the desert latitude.', tray: tray(R, [[T.des, 1], [T.desW]]), parts: [{ label: 'latitude', value: Math.min(85, K.desertLat(rot, hh)), unit: 'degrees', units: DU, tol: 0.03 }], hint: '30° × H^0.25 ÷ √R.', explain: 'Desert latitude.' }; } },
  { id: 'T4-03', tier: 4, fmt: 'tools', from: 'VII.3', nc: 'N', heavy: 1, heavyNote: 'Multi-step signed arithmetic: linearised density of very salty water.', title: 'Brine',
    gen: function (R) { var t = r(uni(R, -1.5, 4), 1), s = r(uni(R, 36, 38), 1); return { givens: { T: t, S: s }, prompt: 'Very salty, cold water: T = <b>' + t.toFixed(1) + ' °C</b>, S = <b>' + s.toFixed(1) + '</b>. Find ρ.', tray: tray(R, [[T.rho, 1], [T.rhoW]]), parts: [{ label: 'ρ', value: K.density(t, s), unit: 'kg/m³', units: RU, tol: 0.001 }], hint: 'Signs matter.', explain: 'Density.' }; } },
  { id: 'T4-04', tier: 4, fmt: 'mc', from: 'VII.4', nc: 'C', heavy: 0, heavyNote: '', title: 'La Niña',
    gen: function (R) { return mc(R, 'During La Niña, what happens to the trade winds and the eastern Pacific?', 'Trade winds strengthen and the eastern Pacific is cooler than normal', ['Trade winds stop and the east warms', 'Nothing changes', 'The Pacific freezes', 'Trade winds reverse and the east boils'], 'Opposite of El Niño.', 'La Niña is the cool eastern phase.'); } },
  { id: 'T4-05', tier: 4, fmt: 'argue', from: 'VII.4', nc: 'C', heavy: 0, heavyNote: '', title: 'Make the Pacific case',
    gen: function (R) { return { givens: {}, prompt: 'Rox: "Make the case that weaker trade winds move rain across the Pacific in an El Niño year."',
      argue: { stance: [{ t: 'Argue: weaker trade winds let warm water spread east, and rain follows the warm water', ok: true }, { t: 'Concede: the winds have nothing to do with where it rains' }], need: 2,
        claims: [{ t: 'Normally the trade winds push warm surface water to the western Pacific.', ok: true }, { t: 'When the trade winds weaken, warm water spreads east across the Pacific.', ok: true }, { t: 'Rising air and rainstorms form over the warmest water.', ok: true }, { t: 'The Moon pulls the rain eastward.', ok: false }],
        push: 'Could the rain shift just be random weather?',
        rebut: [{ t: 'The shift repeats with the wind and temperature changes, and Bjerknes showed the ocean and winds reinforce each other.', ok: true }, { t: 'Random weather never repeats, so it cannot be random.', why: 'Random weather can repeat by chance; the linked changes in winds, temperature and rain make the case.' }] },
      parts: [], hint: 'Follow the warm water.', explain: 'Weaker trade winds let warm water and rain shift east.' }; } },
  { id: 'T4-06', tier: 4, fmt: 'tools', from: 'VII.1', nc: 'N', heavy: 0, heavyNote: '', title: 'Acceleration again',
    gen: function (R) { var lat = 5 * (4 + Math.floor(R() * 13)), v = 5 * (2 + Math.floor(R() * 5)); return { givens: { lat: lat, v: v }, prompt: 'Wind at <b>' + v + ' m/s</b>, latitude <b>' + lat + '° N</b>. Find a = f v in m/s².', tray: tray(R, [[T.acc, 1], [T.accW]]), parts: [{ label: 'a', value: K.coriolis(lat, 1) * v, unit: 'm/s²', units: AU, tol: 0.03 }], hint: 'f first.', explain: 'a = f v.' }; } }
  ];
  root.RTP_RIDE_CH7 = { ch: 7, items: ITEMS, tiers: [
    { n: 1, name: 'Local Weather', scale: 'about 10 days', draw: 5, pass: 4 },
    { n: 2, name: 'Ice Age', scale: '100,000 years', draw: 4, pass: 3 },
    { n: 3, name: 'Supercontinent', scale: '300 million years', draw: 3, pass: 2 },
    { n: 4, name: 'Snowball Earth', scale: '700 million years ago', draw: 3, pass: 2, cloaked: true } ] };
})(typeof window !== 'undefined' ? window : globalThis);
