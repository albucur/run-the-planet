/* {LEARNER_POSS_UPPER} FIELD NOTES (v1.2): logbook of Chapter I discoveries. Anomaly cards (DOESN'T ADD UP) and
   takeaway cards (VERIFIED) unlock as files close; Demo / Professor mode shows every note. Title follows the learner name. */
(function (root) {
  'use strict';
  var S = root.RTPStore;
  var NOTES = [
    { kind: 'anom', file: 1, h: 'Two clocks, two ages', t: 'Kelvin\u2019s cooling ball gives only tens of millions of years. Darwin and the geologists need hundreds of millions. Both cannot be the whole story.' },
    { kind: 'take', file: 1, h: 'Heat leaks tell time', t: 'Rock gets hotter with depth, about 25 to 30 \u00b0C per kilometre. A planet leaking heat is a planet cooling down, so the leak rate holds a clock.' },
    { kind: 'anom', file: 2, h: 'A planet with no fuel?', t: 'Kelvin assumed no new heat inside the Earth. Radioactivity is a furnace he did not know about, and a flowing interior moves heat faster than he allowed.' },
    { kind: 'take', file: 2, h: 'The energy budget', t: 'Earth leaks about 47 TW through its surface. Radioactive decay supplies roughly 40 to 50% of it; the rest is left over from formation.' },
    { kind: 'take', file: 3, h: 'Counting what is left', t: 'You can never count the atoms a rock started with. You can count what is left and what it turned into: one daughter per parent is one half-life.' },
    { kind: 'take', file: 3, h: 'Crystals keep the count', t: 'Zircon locks uranium in and keeps the lead it makes. Holmes used such clocks to push Earth past 1.6 billion years, then to about 3.35 billion.' },
    { kind: 'anom', file: 4, h: 'A planet that erases its rocks', t: 'Earth recycles its surface, so no rock from its first moments survives. The birthday has to come from something else: meteorites.' },
    { kind: 'take', file: 4, h: 'One line, one birthday', t: 'Meteorites and Earth sit on one lead line: 4.55 billion years (Patterson 1956). Today\u2019s best value is 4.54 billion years.' }
  ];
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function unlocked(n) { if (S.readOnly()) return true; var c = n.ch || 1; return S.realDone(c, n.file) || !!S.ch(c).story[n.file]; }
  function all() { return NOTES.concat(root.RTP_NOTES_EXTRA || []); }
  function filed() { return all().filter(unlocked); }
  function open() {
    var C = root.RTPChrome; if (!C) return;
    var list = filed();
    var html = '<div class="notes">' + (list.length ? list.map(function (n) {
      return '<article class="note ' + n.kind + '"><div class="nh">' + (n.kind === 'anom' ? 'DOESN\u2019T ADD UP' : 'VERIFIED') + '</div><h3>' + esc(n.h) + '</h3><p>' + esc(n.t) + '</p><div class="nf">FILE ' + ((root.RTPChapters && root.RTPChapters.roman(n.ch || 1)) || 'I') + '.' + n.file + '</div></article>';
    }).join('') : '<p class="notes-empty">No notes filed yet. Notes appear here as each file\u2019s briefing is logged.</p>') + '</div>';
    var foot = '<span>' + list.length + ' OF ' + all().length + ' NOTES FILED \u00b7 ' + ((root.RTP_NOTES_EXTRA || []).some(function (n) { return n.ch === 10; }) ? 'CHAPTERS I\u2013X' : (root.RTP_NOTES_EXTRA || []).some(function (n) { return n.ch === 9; }) ? 'CHAPTERS I\u2013IX' : (root.RTP_NOTES_EXTRA || []).some(function (n) { return n.ch === 8; }) ? 'CHAPTERS I\u2013VIII' : (root.RTP_NOTES_EXTRA || []).some(function (n) { return n.ch === 7; }) ? 'CHAPTERS I\u2013VII' : (root.RTP_NOTES_EXTRA || []).some(function (n) { return n.ch === 6; }) ? 'CHAPTERS I\u2013VI' : (root.RTP_NOTES_EXTRA || []).some(function (n) { return n.ch === 5; }) ? 'CHAPTERS I\u2013V' : (root.RTP_NOTES_EXTRA || []).some(function (n) { return n.ch === 4; }) ? 'CHAPTERS I\u2013IV' : (root.RTP_NOTES_EXTRA || []).some(function (n) { return n.ch === 3; }) ? 'CHAPTERS I\u2013III' : (root.RTP_NOTES_EXTRA || []).length ? 'CHAPTERS I\u2013II' : 'CHAPTER I') + '</span><span class="legend"><span><i class="a"></i>DOESN\u2019T ADD UP</span><span><i class="t"></i>VERIFIED</span></span>';
    return C.modal({ wide: true, kicker: 'DEEP TIME CONTROL \u00b7 LOGBOOK', title: '{LEARNER_POSS_UPPER} FIELD NOTES', sub: 'What {LEARNER} wrote down as it happened: what doesn\u2019t add up yet, and what finally checked out.', html: html, foot: foot, focus: false });
  }
  root.RTPNotes = { open: open, filed: function () { return filed().length; }, get total() { return all().length; } };
})(window);
