/* Chapter X extras: CORE SAMPLES records and FIELD NOTES entries. */
(function (root) {
  'use strict';
  root.RTP_NOTES_EXTRA = (root.RTP_NOTES_EXTRA || []).concat([
    { ch: 10, kind: 'take', file: 1, h: 'One coupled engine', t: 'The nine systems of Chapters I–IX lean on each other. Interior heat drives the dynamo and the plates; plates feed the thermostat.' },
    { ch: 10, kind: 'anom', file: 1, h: 'Vents join systems', t: 'Deep-sea hydrothermal vents join interior heat, tectonics, ocean chemistry and life in one place.' },
    { ch: 10, kind: 'take', file: 2, h: 'Cascades have speeds', t: 'Removing the atmosphere changes the surface within days to years; losing the dynamo affects the air only over very long times.' },
    { ch: 10, kind: 'anom', file: 2, h: 'Snowball threshold', t: 'Ice-albedo feedback can push the planet past a threshold into a nearly ice-covered state.' },
    { ch: 10, kind: 'take', file: 3, h: 'Fast loops, slow loops', t: 'Feedbacks couple processes from days to hundreds of millions of years, so single-dial thinking fails.' },
    { ch: 10, kind: 'take', file: 4, h: 'Still open', t: 'Inner-core rotation, clouds and particles, why Earth has plates and Venus does not, abrupt ice-age jumps, and the origin of life remain open.' },
    { ch: 10, kind: 'take', file: 4, h: 'Ignorance of experts', t: 'Science is the belief in the ignorance of experts: check the evidence and keep room for what is not yet known.' }
  ]);
  function rec(id, type, title, unlock, cross, img, alt, lines, img2, alt2, lines2) {
    var panels = [{ type: 'HIST', img: img, alt: alt, lines: lines.map(function (x) { return { s: x[0], t: x[1] }; }) }];
    if (img2) panels.push({ type: 'LAB', img: img2, alt: alt2, lines: lines2.map(function (x) { return { s: x[0], t: x[1] }; }) });
    return { id: id, ch: 10, type: type, title: title, unlock: unlock, cross: cross, panels: panels };
  }
  var extra = [
    rec('CS10-1', 'FIELD NOTE', 'Iron Meteorites and the Core', 1, 'Iron meteorites are pieces of the cores of small worlds that broke apart, a clue to Earth\'s own core.',
      'a1.jpg', 'An iron meteorite slice with interlocking crystal patterns beside a brass compass on a console',
      [['n', 'Iron meteorites show interlocking crystals that grew as molten metal cooled very slowly inside small worlds.'], ['a', 'They are samples of cores we could never drill.']],
      'p3.jpg', 'A glowing cutaway of Earth\'s molten core on a pedestal in the control room',
      [['v', 'Earth\'s core is out of reach, yet seismic waves and meteorites together tell us it is mostly iron, liquid outside and solid inside.'], ['n', 'STATUS: FILED.']]),
    rec('CS10-2', 'FIELD NOTE', 'Ice Cores: Layers of Time', 3, 'Ice cores record abrupt Dansgaard–Oeschger jumps during the last ice age.',
      'a2.jpg', 'A long clear ice core resting on a lit cradle in a dark control room, with a magnifier beside it',
      [['n', 'Each layer of an ice core traps air bubbles and dust from the year the snow fell.'], ['a', 'Greenland cores show sudden warmings within decades, repeated through the last ice age.']],
      'p32.jpg', 'A close view of Earth from orbit with white cloud swirls over blue ocean',
      [['v', 'Ocean circulation and sea ice are suspected triggers. The exact mechanism is still open.'], ['n', 'STATUS: FILED.']]),
    rec('CS10-3', 'FIELD NOTE', 'Deep Rocks and Banded Iron', 2, 'Banded iron formations record the rise of oxygen (Chapter VI).',
      'a3.jpg', 'Dark knobbly deep-sea rock beside a red-and-grey banded iron rock on a console, with a rock hammer',
      [['n', 'Banded iron formations laid down red and grey layers on the sea floor as oxygen began to appear in the oceans.'], ['a', 'Dark deep-sea rocks carry minerals formed at vents and ridges.']],
      'p7.jpg', 'Deep-sea hydrothermal vents glowing orange along a dark ocean ridge',
      [['m', 'Rocks remember links between the deep Earth, the ocean and life.'], ['n', 'STATUS: FILED.']]),
    rec('CS10-4', 'FIELD NOTE', 'BONUS: Early Life in Stone', 4, 'BONUS: stromatolites and shells record early life, while its origin stays open.',
      'a4.jpg', 'A slab of fossil shells beside a layered stromatolite dome on a console',
      [['n', 'Layered stromatolites were built by microbial mats more than 3 billion years ago.'], ['a', 'Shells record later life with hard parts.']],
      'p26.jpg', 'A barren grey cratered surface stretching to the horizon, no air, no water, no life',
      [['v', 'We know life was here early. How chemistry became the first cells is still open.'], ['n', 'STATUS: FILED.']])
  ];
  if (root.RTP_ARCHIVE && root.RTP_ARCHIVE.records) {
    extra.forEach(function (e) { if (!root.RTP_ARCHIVE.records.some(function (r) { return r.id === e.id; })) root.RTP_ARCHIVE.records.push(e); });
  } else root.RTP_CH10_RECORDS = extra;
})(typeof window !== 'undefined' ? window : globalThis);
