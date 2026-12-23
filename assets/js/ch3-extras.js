/* Chapter III extras: CORE SAMPLES records (ch: 3) and AVI'S FIELD NOTES entries (RTP_NOTES_EXTRA). */
(function (root) {
  'use strict';
  root.RTP_NOTES_EXTRA = (root.RTP_NOTES_EXTRA || []).concat([
    { ch: 3, kind: 'anom', file: 1, h: 'A puzzle with no one pushing', t: 'Coastlines, fossils, rock belts and glacial scratches all say the continents were once joined. But Wegener had no force strong enough to move them.' },
    { ch: 3, kind: 'take', file: 1, h: 'Many clues, one picture', t: 'Mesosaurus, Glossopteris, matching mountain belts and glacial scratches agree: the southern lands were joined in one supercontinent.' },
    { ch: 3, kind: 'take', file: 2, h: 'Sound measures the unseen floor', t: 'Echo sounding: depth = v t / 2, with sound at about 1,500 m/s in seawater. Marie Tharp turned millions of depths into a map and found the rift valley on the Mid-Atlantic Ridge.' },
    { ch: 3, kind: 'anom', file: 3, h: 'A barcode on the seabed', t: 'Magnetic stripes run parallel to the ridge and mirror each other on both sides. They record reversals of the field as new lava cooled.' },
    { ch: 3, kind: 'take', file: 3, h: 'Spreading closes the case', t: 'Hess proposed seafloor spreading (1962); Vine and Matthews read the stripes (1963). Half-spreading rate = distance from the ridge / age. Wegener’s missing mechanism is found.' },
    { ch: 3, kind: 'take', file: 4, h: 'Old floor goes down', t: 'Old ocean floor sinks at trenches. Deep earthquakes trace the slab, and volcano arcs rise above it. Mantle convection, fed largely by radioactive heat, closes Kelvin’s Age Puzzle.' }
  ]);
  function rec(id, type, title, unlock, cross, img, alt, lines, img2, alt2, lines2) {
    var panels = [{ type: type === 'COLD CASE' ? 'LAB' : 'HIST', img: img, alt: alt, lines: lines }];
    if (img2) panels.push({ type: 'LAB', img: img2, alt: alt2, lines: lines2 });
    return { id: id, ch: 3, type: type, title: title, unlock: unlock, cross: cross, panels: panels };
  }
  var L = function (arr) { return arr.map(function (x) { return { s: x[0], t: x[1] }; }); };
  var extra = [
    rec('CS3-1', 'COLD CASE', "Wegener's Missing Mechanism", 1, 'Opens in III.1. Closes in III.3 with seafloor spreading and magnetic stripes.',
      'a1.jpg', 'Alfred Wegener presenting continental drift to rows of sceptical older geologists',
      L([['n', 'CASE: the continents fit and share fossils, rocks and glacial scars, yet nobody could say what moved them.'], ['n', 'WEGENER (1912 to 1915): continental drift. His proposed forces, tides and spin, were far too weak.']]),
      'p28.jpg', 'magnetic stripes mirrored on both sides of a mid-ocean ridge',
      L([['m', 'Lead: the ocean floor is made at ridges and carries the continents. The magnetic stripes record the motion.'], ['n', 'STATUS: CLOSED IN III.3.']])),
    rec('CS3-2', 'COLD CASE', "Kelvin's Age Puzzle", 4, 'Opened in Chapter I. Closes in III.4: radioactive heat plus mantle convection.',
      'a2.jpg', 'a cutaway of Earth with mantle convection rising under a ridge and sinking at a trench',
      L([['n', 'CASE: Kelvin’s cooling ball gave tens of millions of years. Geology needed far more.'], ['v', 'Kelvin assumed cooling by conduction only, with no new heat.']]),
      'p13.jpg', 'a subduction zone cross-section with deep earthquakes and volcanoes',
      L([['a', 'Radioactivity adds heat, and a convecting mantle moves heat differently from a solid ball. Both of Kelvin’s assumptions fail.'], ['n', 'STATUS: CLOSED.']])),
    rec('CS3-3', 'FIELD NOTE', 'The Map That Was Painted', 2, 'Tharp and Heezen’s 1977 world ocean floor panorama.',
      'a3.jpg', 'Marie Tharp and colleagues in a studio with a large painted panorama of the world ocean floor',
      L([['n', 'In 1977 Marie Tharp and Bruce Heezen published a painted panorama of the whole ocean floor, with artist Heinrich Berann.'], ['n', 'Ridges, rift valleys and trenches appeared as one connected planet-wide system. The floor could finally be seen.']]),
      'a4.jpg', 'close view of the painted Mid-Atlantic Ridge with its central rift valley',
      L([['m', 'A map is an argument. Ours said: the floor is young at the ridges and old at the edges.'], ['n', 'STATUS: FILED.']]))
  ];
  if (root.RTP_ARCHIVE && root.RTP_ARCHIVE.records) {
    extra.forEach(function (e) { if (!root.RTP_ARCHIVE.records.some(function (r) { return r.id === e.id; })) root.RTP_ARCHIVE.records.push(e); });
  } else root.RTP_CH3_RECORDS = extra;
})(typeof window !== 'undefined' ? window : globalThis);
