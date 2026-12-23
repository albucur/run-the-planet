/* Chapter VII extras: CORE SAMPLES records and FIELD NOTES entries. */
(function (root) {
  'use strict';
  root.RTP_NOTES_EXTRA = (root.RTP_NOTES_EXTRA || []).concat([
    { ch: 7, kind: 'anom', file: 1, h: 'Bent paths', t: 'On a spinning planet, moving air appears to curve sideways. The Coriolis parameter f = 2Ω sin φ is zero at the equator and largest at the poles.' },
    { ch: 7, kind: 'take', file: 1, h: 'Coriolis, 1835', t: 'Coriolis worked out the sideways effect in rotating machinery; it later explained the spin of storms.' },
    { ch: 7, kind: 'anom', file: 2, h: 'Deserts at 30°', t: 'Air rises at the equator and sinks near 30° north and south. Sinking air is dry, so the great deserts line up there.' },
    { ch: 7, kind: 'take', file: 3, h: 'Ocean conveyor', t: 'Cold, salty water sinks near the poles and drives a slow deep circulation that takes about a thousand years for one lap.' },
    { ch: 7, kind: 'anom', file: 3, h: 'Sudden Chill', t: 'About 12,900 years ago the North Atlantic region suddenly cooled. A flood of fresh water may have slowed the conveyor. The case closes in Chapter VIII.' },
    { ch: 7, kind: 'take', file: 4, h: 'Weather and climate', t: 'Weather is what happens over days; climate is the pattern over decades. El Niño is a months-long climate swing.' }
  ]);
  function rec(id, type, title, unlock, cross, img, alt, lines, img2, alt2, lines2) {
    var panels = [{ type: type === 'COLD CASE' ? 'LAB' : 'HIST', img: img, alt: alt, lines: lines.map(function (x) { return { s: x[0], t: x[1] }; }) }];
    if (img2) panels.push({ type: 'LAB', img: img2, alt: alt2, lines: lines2.map(function (x) { return { s: x[0], t: x[1] }; }) });
    return { id: id, ch: 7, type: type, title: title, unlock: unlock, cross: cross, panels: panels };
  }
  var extra = [
    rec('CS7-1', 'FIELD NOTE', "Hadley's Overlooked Paper", 2, 'Hadley explained the trade winds in 1735, but his paper was largely overlooked for decades.',
      'a1.jpg', 'An old manuscript on a desk beside a candle and an antique globe',
      [['n', 'In 1735 George Hadley explained the trade winds using rising equatorial air and the spin of the Earth.'], ['n', 'His explanation was largely overlooked for decades before it became the basis of the Hadley cell.']],
      'p18.jpg', 'An eighteenth-century scholar beside a desk globe and a model sailing ship',
      [['a', 'A good idea can wait a long time to be noticed.'], ['n', 'STATUS: FILED.']]),
    rec('CS7-2', 'FIELD NOTE', 'Why London Is Milder Than Labrador', 3, 'Ocean currents carry heat north-east across the Atlantic, so London is milder than Labrador at a similar latitude.',
      'a2.jpg', 'Split view: a mild green riverside in London and an icy coast in Labrador',
      [['n', 'London and Labrador sit at similar latitudes, yet London winters are far milder.'], ['n', 'Warm ocean water carried north-east across the Atlantic releases heat into the air over north-west Europe.']],
      'a4.jpg', 'The crew watch a glowing warm current flowing north-east across the Atlantic on the window globe',
      [['v', 'The ocean moves heat, not just water.'], ['n', 'STATUS: FILED.']]),
    rec('CS7-3', 'COLD CASE', 'The Sudden Chill', 3, 'Opened in VII.3: about 12,900 years ago the North Atlantic region suddenly cooled. The case closes in Chapter VIII.',
      'p12.jpg', 'A snowy northern landscape under a cold blue sky',
      [['n', 'CASE: about 12,900 years ago, as the world warmed out of the last ice age, the North Atlantic region suddenly turned cold again.'], ['a', 'Suspect: a flood of fresh meltwater that made the surface water less dense and slowed the sinking.']],
      'a3.jpg', 'The crew examine a long ice core on a lab bench',
      [['v', 'Ice cores keep a record of the chill. The answer waits for Chapter VIII.'], ['n', 'STATUS: OPEN.']])
  ];
  if (root.RTP_ARCHIVE && root.RTP_ARCHIVE.records) {
    extra.forEach(function (e) { if (!root.RTP_ARCHIVE.records.some(function (r) { return r.id === e.id; })) root.RTP_ARCHIVE.records.push(e); });
  } else root.RTP_CH7_RECORDS = extra;
})(typeof window !== 'undefined' ? window : globalThis);
