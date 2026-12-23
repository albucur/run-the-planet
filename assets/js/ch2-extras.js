/* Chapter II extras: CORE SAMPLES records (ch: 2) and AVI'S FIELD NOTES entries (RTP_NOTES_EXTRA). */
(function (root) {
  'use strict';
  root.RTP_NOTES_EXTRA = (root.RTP_NOTES_EXTRA || []).concat([
    { ch: 2, kind: 'anom', file: 1, h: 'Signals where there should be silence', t: 'S waves vanish beyond about 103°, so the outer core is liquid. Yet faint P arrivals show up inside the P shadow zone. Something inside the core bends them back.' },
    { ch: 2, kind: 'take', file: 1, h: 'Shadows are rulers', t: 'The shadow edge tells you the core radius: r_c = R cos(Δ/2) in the straight-ray model. Lehmann (1936) used the stray arrivals to find a solid inner core about 1,220 km across in radius.' },
    { ch: 2, kind: 'anom', file: 2, h: 'A magnet that should have melted', t: 'Gilbert showed in 1600 that Earth behaves like a magnet. But the core is hotter than the Curie temperature, so no permanent magnet could survive there.' },
    { ch: 2, kind: 'take', file: 2, h: 'Wind it and it stays wound', t: 'Convecting liquid iron, rotation and a seed field keep currents flowing, and the currents rebuild the field. The magnetic Reynolds number R_m = μ₀ σ U L says whether the flow wins.' },
    { ch: 2, kind: 'take', file: 3, h: 'Lava is a tape recorder', t: 'Cooling lava locks in the field direction. Brunhes (1906) and Matuyama (1929) found rocks pointing the wrong way: the field has flipped many times, most recently about 780,000 years ago.' },
    { ch: 2, kind: 'anom', file: 4, h: 'Two planets, one missing sky', t: 'Mars is half Earth’s radius and cooled faster. Its dynamo shut down, and the solar wind stripped much of its air and water. Earth kept its shield and its oceans.' }
  ]);
  function rec(id, type, title, unlock, cross, img, alt, lines, img2, alt2, lines2) {
    var panels = [{ type: type === 'COLD CASE' ? 'LAB' : 'HIST', img: img, alt: alt, lines: lines }];
    if (img2) panels.push({ type: 'LAB', img: img2, alt: alt2, lines: lines2 });
    return { id: id, ch: 2, type: type, title: title, unlock: unlock, cross: cross, panels: panels };
  }
  var L = function (arr) { return arr.map(function (x) { return { s: x[0], t: x[1] }; }); };
  var extra = [
    rec('CS2-1', 'FIELD NOTE', "Lehmann's Boxes", 1, 'Sets up the inner-core boundary in later chapters.',
      'a1.jpg', 'rows of labelled cardboard record boxes on a Copenhagen desk, seismogram sheets stacked beside them',
      L([['n', 'Inge Lehmann kept her records in boxes and her numbers on paper. No computer, no drama.'], ['n', '1929: a big earthquake in New Zealand. Stations in Europe, deep in the P-wave shadow, still recorded faint P waves.'], ['n', '1936: she published a short paper with a short title, P′. Its idea: a solid inner core that reflects and refracts those waves back.']])),
    rec('CS2-2', 'FIELD NOTE', 'Aurora Report', 2, 'Auroras return with the solar wind and space weather in later chapters.',
      'a2.jpg', 'green auroral curtains over a dark polar sea, seen through the Deep Time Control observation window',
      L([['n', 'Auroras glow where charged particles from the Sun spiral down along field lines into the upper air.'], ['n', 'They are brightest near the magnetic poles, where the field lines dive in. The lights are the shield doing its job in public.']]),
      'a4.jpg', 'a case drawer holding a glowing green aurora photograph',
      L([['v', 'Field on: most particles are steered away. Field off: the solar wind reaches the air itself.'], ['n', 'STATUS: FILED.']])),
    rec('CS2-3', 'COLD CASE', "Mars's Missing Air", 4, 'Opens in II.4. Mars water and climate return in later chapters.',
      'a3.jpg', 'Mars seen from orbit, a thin blue haze along its limb, dry channels cutting the red surface',
      L([['n', 'CASE: Mars shows dry river channels and lake beds, yet its air is about 0.6% as thick as Earth’s.'], ['n', 'SUSPECTS: the solar wind, a dead dynamo, a small planet that cooled too fast.']]),
      'a4.jpg', 'a case drawer with a red Mars file',
      L([['v', 'Lead: Mars lost its global magnetic field billions of years ago. Without it, the solar wind could strip the upper atmosphere.'], ['n', 'STATUS: OPEN. Evidence keeps arriving from orbiters.']]))
  ];
  if (root.RTP_ARCHIVE && root.RTP_ARCHIVE.records) {
    extra.forEach(function (e) { if (!root.RTP_ARCHIVE.records.some(function (r) { return r.id === e.id; })) root.RTP_ARCHIVE.records.push(e); });
  } else root.RTP_CH2_RECORDS = extra;
})(typeof window !== 'undefined' ? window : globalThis);
