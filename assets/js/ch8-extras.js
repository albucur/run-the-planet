/* Chapter VIII extras: CORE SAMPLES records and FIELD NOTES entries. */
(function (root) {
  'use strict';
  root.RTP_NOTES_EXTRA = (root.RTP_NOTES_EXTRA || []).concat([
    { ch: 8, kind: 'anom', file: 1, h: 'Boulders in the wrong place', t: 'Giant boulders far from their source bedrock, and straight scratches on bedrock, were left by moving ice.' },
    { ch: 8, kind: 'take', file: 1, h: 'Agassiz, 1837', t: 'Agassiz argued for an ice age. Doubt came first; the evidence decided.' },
    { ch: 8, kind: 'anom', file: 2, h: 'Three drum tracks', t: 'Eccentricity (~100 kyr), tilt (~41 kyr) and precession (~23 kyr) add together to set summer sunlight at 65° N.' },
    { ch: 8, kind: 'take', file: 3, h: 'Reading ice', t: 'Trapped bubbles hold ancient air; water isotopes record temperature. CO₂ and temperature rise and fall together.' },
    { ch: 8, kind: 'anom', file: 3, h: 'Sudden Chill closed', t: 'About 12,900 years ago meltwater likely slowed the ocean conveyor, and the North Atlantic region cooled.' },
    { ch: 8, kind: 'take', file: 4, h: 'Snowball Escape closed', t: 'Ice-albedo runaway can freeze the planet. Volcanic CO₂ builds up while weathering is frozen off, until the ice melts.' }
  ]);
  function rec(id, type, title, unlock, cross, img, alt, lines, img2, alt2, lines2) {
    var panels = [{ type: type === 'COLD CASE' ? 'LAB' : 'HIST', img: img, alt: alt, lines: lines.map(function (x) { return { s: x[0], t: x[1] }; }) }];
    if (img2) panels.push({ type: 'LAB', img: img2, alt: alt2, lines: lines2.map(function (x) { return { s: x[0], t: x[1] }; }) });
    return { id: id, ch: 8, type: type, title: title, unlock: unlock, cross: cross, panels: panels };
  }
  var extra = [
    rec('CS8-1', 'COLD CASE', 'Snowball Escape', 4, 'Opened in V.4, reminder in VI.4. Closed in VIII.4: volcanic CO₂ builds up while weathering is frozen off, until the ice melts.',
      'a1.jpg', 'Volcanoes breaking through a frozen ocean, sending dark plumes into the sky',
      [['n', 'CASE: what if ice covers the planet and weathering stops?'], ['a', 'Volcanoes keep releasing CO₂ even under ice. With no rain or weathering to remove it, CO₂ builds up over millions of years.']],
      'p23.jpg', 'Big Burp belches volcanic gas over a frozen ocean while the crew watch',
      [['v', 'Once CO₂ is high enough, greenhouse warming beats the reflection of the ice and the thaw is swift. Cap carbonates record it.'], ['n', 'STATUS: CLOSED.']]),
    rec('CS8-2', 'COLD CASE', 'The Sudden Chill', 3, 'Opened in VII.3. Closed in VIII.3: meltwater slowed the ocean conveyor.',
      'a2.jpg', 'A meltwater flood pouring from a melting ice sheet into a cold northern sea',
      [['n', 'CASE: about 12,900 years ago, as the world warmed out of the last ice age, the North Atlantic region suddenly turned cold again.'], ['a', 'Ice cores record the dip. Fresh meltwater made the surface less dense, so the sinking that drives the conveyor slowed.']],
      'p17.jpg', 'A meltwater flood enters the North Atlantic while a glowing conveyor ribbon stalls',
      [['v', 'Less heat reached the north, so it cooled even while CO₂ kept changing slowly. Scientists still debate the details.'], ['n', 'STATUS: CLOSED.']]),
    rec('CS8-3', 'FIELD NOTE', "BONUS: The Bolide's Encore", 4, 'BONUS: the end-Cretaceous impact and the iridium layer (Alvarez, 1980).',
      'a3.jpg', 'Two scientists in 1980 examining a thin dark clay layer between pale limestone beds',
      [['n', 'In 1980 Luis and Walter Alvarez and colleagues found a thin clay layer rich in iridium at the boundary that ends the Cretaceous, 66 million years ago.'], ['n', 'Iridium is rare in Earth\'s crust but more common in asteroids, so they proposed a large impact.']],
      'a4.jpg', 'A flaming asteroid approaching Earth above the clouds',
      [['v', 'Later work linked the impact to the Chicxulub crater in Mexico. A sudden blow from outside can change the planet quickly.'], ['n', 'STATUS: FILED.']])
  ];
  if (root.RTP_ARCHIVE && root.RTP_ARCHIVE.records) {
    extra.forEach(function (e) { if (!root.RTP_ARCHIVE.records.some(function (r) { return r.id === e.id; })) root.RTP_ARCHIVE.records.push(e); });
  } else root.RTP_CH8_RECORDS = extra;
})(typeof window !== 'undefined' ? window : globalThis);
