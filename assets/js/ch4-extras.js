/* Chapter IV extras: CORE SAMPLES records (ch: 4) and AVI'S FIELD NOTES entries (RTP_NOTES_EXTRA). */
(function (root) {
  'use strict';
  root.RTP_NOTES_EXTRA = (root.RTP_NOTES_EXTRA || []).concat([
    { ch: 4, kind: 'anom', file: 1, h: 'A planet warmer than it should be', t: 'Balance sunlight in with infrared out and Earth should be about −18 °C. Its surface averages about 15 °C. Something holds heat in.' },
    { ch: 4, kind: 'take', file: 1, h: 'The energy budget', t: 'Absorbed sunlight = S(1 − A)/4. Set it equal to σT⁴ and take the fourth root: Teff ≈ 255 K for Earth. The 33 °C gap is the blanket.' },
    { ch: 4, kind: 'take', file: 2, h: 'Foote’s jars', t: 'In 1856 Eunice Foote found a CO₂ cylinder in the sun reached 125 °F, against 108 °F for ordinary air, and cooled more slowly. Joseph Henry read her paper to the meeting.' },
    { ch: 4, kind: 'anom', file: 3, h: 'A blanket made of traces', t: 'Nitrogen and oxygen make up 99% of air yet barely absorb infrared. The trace gases water vapour and CO₂ do the catching.' },
    { ch: 4, kind: 'take', file: 3, h: 'Tyndall’s tube', t: 'Tyndall (1859) measured infrared absorption gas by gas. Molecules of different atoms shift charge as they vibrate and interact with infrared.' },
    { ch: 4, kind: 'take', file: 4, h: 'One Sun, three worlds', t: 'Venus (about 464 °C) has a huge CO₂ blanket, Earth (about 15 °C) a moderate one, Mars (about −63 °C) a thin one. Mars’s Missing Air closes; A Dimmer Sun opens.' }
  ]);
  function rec(id, type, title, unlock, cross, img, alt, lines, img2, alt2, lines2) {
    var panels = [{ type: type === 'COLD CASE' ? 'LAB' : 'HIST', img: img, alt: alt, lines: lines }];
    if (img2) panels.push({ type: 'LAB', img: img2, alt: alt2, lines: lines2 });
    return { id: id, ch: 4, type: type, title: title, unlock: unlock, cross: cross, panels: panels };
  }
  var L = function (arr) { return arr.map(function (x) { return { s: x[0], t: x[1] }; }); };
  var extra = [
    rec('CS4-1', 'FIELD NOTE', "Eunice Foote's Paper", 2, 'Foote 1856; read by Joseph Henry; rediscovered around 2010 and 2011.',
      'a1.jpg', 'an old printed paper lies open on a wooden table under a lamp, with a magnifying glass over it',
      L([['n', 'In 1856 Eunice Foote reported that a cylinder of carbonic acid gas (CO₂) in the sun grew hotter than one of ordinary air.'], ['n', 'She suggested that an atmosphere of that gas would give Earth a high temperature.']]),
      'a2.jpg', 'a researcher in a library pulls an old bound journal from a shelf and opens it with surprise',
      L([['a', 'Her paper was largely forgotten for more than a century, then rediscovered around 2010 and 2011.'], ['n', 'STATUS: FILED.']])),
    rec('CS4-2', 'COLD CASE', "Mars's Missing Air", 4, 'Opened in II.4. Closes in IV.4: a lost shield plus a thin blanket on a small, cold world.',
      'a3.jpg', 'Mars seen from orbit, rust-red, with a faint ghostly compass and traces of ancient channels',
      L([['n', 'CASE: Mars shows dry river channels and lake beds, yet its air is less than 1% as thick as Earth’s.'], ['v', 'Chapter II lead: Mars lost its global magnetic field, and the solar wind helped strip its air.']]),
      'p11.jpg', 'the learner and Dusty look at a holographic view of the cold Martian surface',
      L([['a', 'Thin air means a thin blanket. Mars sits near its bare-rock temperature, about −63 °C.'], ['n', 'STATUS: CLOSED IN IV.4.']])),
    rec('CS4-3', 'COLD CASE', 'A Dimmer Sun', 4, 'Opens in IV.4 as a teaser. The young Sun was 25 to 30% dimmer. Closes in Chapter V.',
      'a4.jpg', 'the learner and two crewmates look out at a young Earth under a smaller, dimmer orange Sun',
      L([['n', 'CASE: the young Sun was about 25 to 30% fainter than today, yet early Earth had liquid water.'], ['f', 'A dimmer lamp and a warm room? Somebody turned up the heating.']]),
      'p20.jpg', 'Earth and Mars side by side in space',
      L([['v', 'Lead: more greenhouse gas could have thickened the blanket. How the planet kept it in balance is Chapter V’s story.'], ['n', 'STATUS: OPEN.']]))
  ];
  if (root.RTP_ARCHIVE && root.RTP_ARCHIVE.records) {
    extra.forEach(function (e) { if (!root.RTP_ARCHIVE.records.some(function (r) { return r.id === e.id; })) root.RTP_ARCHIVE.records.push(e); });
  } else root.RTP_CH4_RECORDS = extra;
})(typeof window !== 'undefined' ? window : globalThis);
