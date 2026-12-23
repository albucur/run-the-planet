/* Chapter VI extras: CORE SAMPLES records (ch: 6) and FIELD NOTES entries (RTP_NOTES_EXTRA). */
(function (root) {
  'use strict';
  root.RTP_NOTES_EXTRA = (root.RTP_NOTES_EXTRA || []).concat([
    { ch: 6, kind: 'anom', file: 1, h: 'Rust in striped rocks', t: 'Banded iron formations are striped red and grey. The red bands are rust that settled on the sea floor, and the bands mostly stop after about 1.8 billion years ago.' },
    { ch: 6, kind: 'take', file: 1, h: 'Preston Cloud', t: 'Cloud linked the iron bands to oxygen made by early life and read the rocks as a record of a changing atmosphere.' },
    { ch: 6, kind: 'anom', file: 2, h: 'Oxygen makers, late oxygen', t: 'Cyanobacteria existed hundreds of millions of years before oxygen filled the air. Sinks such as dissolved iron and volcanic gases held it back.' },
    { ch: 6, kind: 'take', file: 2, h: 'The oxygen ledger', t: 'Net oxygen = made − used back − sinks. Burying organic carbon lets oxygen build up.' },
    { ch: 6, kind: 'take', file: 3, h: 'Methane crash', t: 'Oxygen destroys methane, a strong greenhouse gas. The Great Oxidation, about 2.4 to 2.1 billion years ago, lines up with the Huronian freeze.' },
    { ch: 6, kind: 'take', file: 4, h: 'Breathing poison', t: 'Life learned to use oxygen for energy, and oxygen built the ozone shield that blocks ultraviolet. Margulis argued in 1967 that mitochondria began as swallowed bacteria.' }
  ]);
  function rec(id, type, title, unlock, cross, img, alt, lines, img2, alt2, lines2) {
    var panels = [{ type: type === 'COLD CASE' ? 'LAB' : 'HIST', img: img, alt: alt, lines: lines }];
    if (img2) panels.push({ type: 'LAB', img: img2, alt: alt2, lines: lines2 });
    return { id: id, ch: 6, type: type, title: title, unlock: unlock, cross: cross, panels: panels };
  }
  var L = function (arr) { return arr.map(function (x) { return { s: x[0], t: x[1] }; }); };
  var extra = [
    rec('CS6-1', 'FIELD NOTE', 'The Sulfur Signal', 2, 'Farquhar 2000: an odd sulfur-isotope pattern that switches off when oxygen arrives.',
      'p19.jpg', 'a geochemist in a laboratory holds a small rock core sample beside a mass spectrometer with glowing abstract displays',
      L([['n', 'In 2000 James Farquhar and colleagues found an odd sulfur-isotope pattern in rocks older than about 2.4 billion years.'], ['n', 'The pattern needs ultraviolet light reaching the lower air, so it disappears once oxygen and ozone arrive.']]),
      'a1.jpg', 'the crew examine a long rock drill core with magnifiers',
      L([['a', 'So the switch-off is a timestamp for oxygen.'], ['n', 'STATUS: FILED.']])),
    rec('CS6-2', 'FIELD NOTE', "Margulis's Rejections", 4, 'The endosymbiosis paper was turned down many times before it was published in 1967.',
      'a4.jpg', 'an old stack of returned manuscript envelopes and blank letters on a wooden desk beside a brass microscope and a lamp',
      L([['n', 'Lynn Margulis argued that complex cells gained mitochondria and chloroplasts by swallowing bacteria.'], ['n', 'The paper was turned down many times before publication. Later evidence, including DNA, supported the idea.']]),
      'p22.jpg', 'a woman biologist sits with arms folded beside a tall pile of returned manuscripts, resolute',
      L([['v', 'Evidence decided it, not the count of rejections.'], ['n', 'STATUS: FILED.']])),
    rec('CS6-3', 'COLD CASE', 'Snowball Escape', 4, 'Opened in V.4. Reminder in VI.4: the Huronian freeze is a dress rehearsal. Closes in Chapter VIII.',
      'a3.jpg', 'Dusty and Rox study a holographic frozen Earth with small glowing volcanic plumes breaking through the ice while the learner watches',
      L([['n', 'CASE: what if ice covers the planet and weathering stops?'], ['a', 'The Huronian freeze came right after oxygen rose. Earth got out of that one.']]),
      'p11.jpg', 'the learner and Rox study a holographic Earth almost covered in white ice',
      L([['v', 'How Earth escapes a global freeze stays open until Chapter VIII.'], ['n', 'STATUS: OPEN.']]))
  ];
  if (root.RTP_ARCHIVE && root.RTP_ARCHIVE.records) {
    extra.forEach(function (e) { if (!root.RTP_ARCHIVE.records.some(function (r) { return r.id === e.id; })) root.RTP_ARCHIVE.records.push(e); });
  } else root.RTP_CH6_RECORDS = extra;
})(typeof window !== 'undefined' ? window : globalThis);
