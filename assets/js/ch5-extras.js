/* Chapter V extras: CORE SAMPLES records (ch: 5) and FIELD NOTES entries (RTP_NOTES_EXTRA). */
(function (root) {
  'use strict';
  root.RTP_NOTES_EXTRA = (root.RTP_NOTES_EXTRA || []).concat([
    { ch: 5, kind: 'anom', file: 1, h: 'A dimmer Sun, a warm Earth', t: 'Four billion years ago the Sun was about 74% as bright as today. Bare rock would have been near −37 °C, yet ancient rocks show flowing water.' },
    { ch: 5, kind: 'take', file: 1, h: 'Sagan and Mullen', t: 'In 1972 Sagan and Mullen posed the faint young Sun paradox and suggested early Earth had more greenhouse gas.' },
    { ch: 5, kind: 'take', file: 2, h: 'Rocks breathe in', t: 'CO₂ in rain makes weak carbonic acid that dissolves silicate rock. Urey reaction: CaSiO₃ + CO₂ → CaCO₃ + SiO₂.' },
    { ch: 5, kind: 'anom', file: 2, h: 'A century early', t: 'Ébelmen, a mining engineer, described weathering as a CO₂ sink in 1845, long before the idea became central.' },
    { ch: 5, kind: 'take', file: 3, h: 'One lap of the loop', t: 'Residence time = reservoir ÷ flux. About 3.3 × 10¹⁸ mol ÷ 7 × 10¹² mol/yr ≈ 470,000 years.' },
    { ch: 5, kind: 'take', file: 4, h: 'A thermostat made of rain and rock', t: 'Warmer means faster weathering means less CO₂: a negative feedback. A Dimmer Sun closes; Snowball Escape opens.' }
  ]);
  function rec(id, type, title, unlock, cross, img, alt, lines, img2, alt2, lines2) {
    var panels = [{ type: type === 'COLD CASE' ? 'LAB' : 'HIST', img: img, alt: alt, lines: lines }];
    if (img2) panels.push({ type: 'LAB', img: img2, alt: alt2, lines: lines2 });
    return { id: id, ch: 5, type: type, title: title, unlock: unlock, cross: cross, panels: panels };
  }
  var L = function (arr) { return arr.map(function (x) { return { s: x[0], t: x[1] }; }); };
  var extra = [
    rec('CS5-1', 'FIELD NOTE', "Ebelmen's Notebook", 2, 'Ébelmen 1845: weathering of silicate rock as a CO₂ sink, with volcanoes returning CO₂.',
      'a1.jpg', 'an old leather field notebook lies open on a wooden desk beside rock samples, a lamp and a magnifying glass',
      L([['n', 'In 1845 Jacques-Joseph Ébelmen, a mining engineer, studied how rocks break down in air and water.'], ['n', 'He proposed that weathering of silicate rocks removes carbon dioxide from the air, and that volcanoes put it back.']]),
      'p15.jpg', 'a 19th-century mining engineer examines wet rock samples at a table',
      L([['a', 'He saw the thermostat more than a century before it was described in full.'], ['n', 'STATUS: FILED.']])),
    rec('CS5-2', 'COLD CASE', 'A Dimmer Sun', 4, 'Opened in IV.4. Closes in V.4: a thicker CO₂ blanket, trimmed by the thermostat as the Sun brightened.',
      'a2.jpg', 'a young Earth seen from space, mostly ocean, under a smaller, dimmer orange Sun',
      L([['n', 'CASE: the young Sun was about 25 to 30% fainter than today, yet early Earth had liquid water.'], ['v', 'Chapter IV lead: more greenhouse gas could have thickened the blanket.']]),
      'p10.jpg', 'the learner touches a glowing wall-mounted thermostat shaped like a small Earth while Rox watches',
      L([['a', 'Slow weathering under a faint Sun let CO₂ build up. As the Sun brightened, weathering sped up and CO₂ fell.'], ['n', 'STATUS: CLOSED IN V.4.']])),
    rec('CS5-3', 'COLD CASE', 'Snowball Escape', 4, 'Opens in V.4 as a question: what if the thermostat overshoots cold? Closes in Chapter VIII.',
      'a3.jpg', 'the learner and Rox look at a holographic Earth almost covered in white ice',
      L([['n', 'CASE: what if the thermostat overshoots cold and ice covers the planet?'], ['a', 'If ice covers the rocks, weathering stops. Who turns the heating back on?']]),
      'p12.jpg', 'Dusty and Rox study a holographic frozen Earth with glowing volcanic plumes breaking through the ice',
      L([['v', 'Volcanoes keep releasing CO₂ even when weathering stops. Hold that thought for Chapter VIII.'], ['n', 'STATUS: OPEN.']]))
  ];
  if (root.RTP_ARCHIVE && root.RTP_ARCHIVE.records) {
    extra.forEach(function (e) { if (!root.RTP_ARCHIVE.records.some(function (r) { return r.id === e.id; })) root.RTP_ARCHIVE.records.push(e); });
  } else root.RTP_CH5_RECORDS = extra;
})(typeof window !== 'undefined' ? window : globalThis);
