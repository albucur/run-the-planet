/* Chapter IX extras: CORE SAMPLES records and FIELD NOTES entries. */
(function (root) {
  'use strict';
  root.RTP_NOTES_EXTRA = (root.RTP_NOTES_EXTRA || []).concat([
    { ch: 9, kind: 'anom', file: 1, h: 'Lead from Rome', t: 'Roman smelting left lead in Greenland ice about 2,000 years ago, long before factories.' },
    { ch: 9, kind: 'take', file: 1, h: 'Never outside nature', t: 'People have always been part of the planet and have long changed it, partly to survive.' },
    { ch: 9, kind: 'anom', file: 2, h: 'Frost Fairs on the Thames', t: 'In some winters between the 1600s and 1814 the Thames froze solid. Climate swung within recorded history.' },
    { ch: 9, kind: 'take', file: 2, h: 'Moving baseline', t: 'Separating a new push from old natural swings needs long records and honest error bars.' },
    { ch: 9, kind: 'anom', file: 3, h: 'Temperature leads, CO₂ follows', t: 'Coming out of ice ages, Antarctic temperature often rises centuries before CO₂. CO₂ then amplifies the warming.' },
    { ch: 9, kind: 'take', file: 3, h: 'Not a single dial', t: 'The Ordovician ice age came with high estimated CO₂. The relationship is not a single dial, and not irrelevant either.' },
    { ch: 9, kind: 'take', file: 4, h: 'Error bars', t: 'Uncertainty grows with the forecast horizon. Real science lives on error bars and tests that could prove it wrong.' }
  ]);
  function rec(id, type, title, unlock, cross, img, alt, lines, img2, alt2, lines2) {
    var panels = [{ type: 'HIST', img: img, alt: alt, lines: lines.map(function (x) { return { s: x[0], t: x[1] }; }) }];
    if (img2) panels.push({ type: 'LAB', img: img2, alt: alt2, lines: lines2.map(function (x) { return { s: x[0], t: x[1] }; }) });
    return { id: id, ch: 9, type: type, title: title, unlock: unlock, cross: cross, panels: panels };
  }
  var extra = [
    rec('CS9-1', 'FIELD NOTE', "Patterson's Second Fight", 3, 'Chapter I promised a second fight: from dating Earth to the lead in Greenland ice.',
      'a1.jpg', 'A scientist in a white clean-room suit sawing a section from a Greenland ice core on a spotless bench',
      [['n', 'Clair Patterson dated Earth at about 4.55 billion years by keeping lead contamination out of his lab.'], ['a', 'Later he used the same clean methods to measure tiny amounts of lead in Greenland ice.']],
      'p18.jpg', 'A glowing holographic ice core with lead bands examined in Deep Time Control',
      [['v', 'The ice shows Roman lead, then a much larger twentieth-century spike. A clean measurement with a clear fingerprint.'], ['n', 'STATUS: FILED.']]),
    rec('CS9-2', 'FIELD NOTE', "Keeling's Calibration", 3, 'Reference-gas discipline that became a global standard for measuring CO₂.',
      'a2.jpg', 'A 1950s scientist at a laboratory bench with glass flasks and a gas analyser',
      [['n', 'Charles David Keeling calibrated his instruments against carefully prepared reference gases.'], ['a', 'Careful calibration let small yearly changes be compared across decades.']],
      'p19.jpg', 'Keeling on the lava slopes of Mauna Loa at night holding a glass flask',
      [['v', 'The Mauna Loa record shows the yearly breathing of northern plants on top of a steady rise.'], ['n', 'STATUS: FILED.']]),
    rec('CS9-3', 'FIELD NOTE', "Franklin's Dry Fog", 2, 'The 1783 haze from Laki and the cold winter that followed.',
      'a3.jpg', 'The Laki fissure erupting with fountains of fire and clouds of pale haze spreading over the sea',
      [['n', 'In June 1783 the Laki fissure in Iceland opened and released sulphur gases for eight months.'], ['a', 'A dry fog spread over Europe. The winter of 1783–84 was brutally cold.']],
      'p10.jpg', 'Benjamin Franklin at a window in winter Paris looking at snowy streets under a haze',
      [['v', 'Franklin wondered in writing whether the haze and the cold were connected. Volcanoes can shade the planet.'], ['n', 'STATUS: FILED.']]),
    rec('CS9-4', 'FIELD NOTE', "BONUS: The Sahara's Lost Lakes", 2, 'BONUS: lake sediments and rock art of the Green Sahara.',
      'a4.jpg', 'A dry Sahara lake bed with cracked sediments, fossil fish bones and faded rock art of swimmers',
      [['n', 'Dried lake beds in the Sahara hold sediments and fossil fish from a wetter time.'], ['a', 'Rock art shows swimmers and cattle where there is desert today.']],
      'p15.jpg', 'Green Sahara oasis with lake, hippos, giraffes and rock art',
      [['m', 'Orbital cycles strengthened northern summers and pushed the monsoon north, about 7,000 years ago.'], ['n', 'STATUS: FILED.']])
  ];
  if (root.RTP_ARCHIVE && root.RTP_ARCHIVE.records) {
    extra.forEach(function (e) { if (!root.RTP_ARCHIVE.records.some(function (r) { return r.id === e.id; })) root.RTP_ARCHIVE.records.push(e); });
  } else root.RTP_CH9_RECORDS = extra;
})(typeof window !== 'undefined' ? window : globalThis);
