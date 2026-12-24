/* CONTROL hub (v1.2, Deep Time Control Main Deck): chapter list, orbital Earth telemetry globe, deep-time dial,
   9 system gauges, Chapter I launch panel, 5 bottom drawers. */
(function (root) {
  'use strict';
  var S = root.RTPStore, BASE = root.RTP_BASE || '', CHM = root.RTPChapters;
  var PLAYABLE = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  var GAUGES = ['Clock & interior heat', 'Core & dynamo', 'Plate tectonics', 'Atmosphere & radiation', 'Carbon-silicate cycle', 'Oxygen & ozone', 'Ocean & air circulation', 'Ice & orbital cycles', 'Open-system feedbacks'];
  var CH = [['I', 'How Old, How Hot?', ''], ['II', 'The Engine Room', 'Core & dynamo'], ['III', 'Moving Plates', 'Plate tectonics'], ['IV', 'The Blanket', 'Atmosphere & radiation'], ['V', 'The Thermostat', 'Carbon-silicate cycle'], ['VI', 'The Oxygen Revolution', 'Oxygen & ozone'], ['VII', 'Spinning Fluids', 'Ocean & air circulation'], ['VIII', 'Wobbles and Ice', 'Ice & orbital cycles'], ['IX', 'Open Planet', 'Open-system feedbacks'], ['X', 'Finale', 'All nine systems']];
  var EPOCHS = [[1, 'today'], [100, 'a human lifetime'], [1e4, 'the end of the last ice age'], [1e5, 'an ice-age cycle'], [6.6e7, 'the dinosaur-ending impact'], [3e8, 'supercontinent Pangaea forming'], [7e8, 'Snowball Earth'], [2.4e9, 'oxygen floods the air'], [4.0e9, 'oldest rocks'], [4.4e9, 'oldest zircon crystals'], [4.54e9, 'Earth forms']];
  var dialY = 1;
  function ic(n) { return root.RTPIcons ? root.RTPIcons.i(n) : ''; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function sub(s) { return S.sub ? S.sub(s) : s; }
  function closed(ch) { ch = ch || 1; return [1, 2, 3, 4].filter(function (s) { return S.realDone(ch, s); }).length; }
  function nextFile(ch) { ch = ch || 1; for (var s = 1; s <= 4; s++) if (!S.realDone(ch, s)) return s; return 0; }
  function current() { for (var i = 0; i < PLAYABLE.length; i++) if (!S.chapterRealDone(PLAYABLE[i])) return PLAYABLE[i]; return PLAYABLE[PLAYABLE.length - 1]; }
  function rn(n) { return CHM ? CHM.roman(n) : String(n); }
  function gaugeHTML(i) {
    var name = GAUGES[i], st = 'OFFLINE', cls = 'offline', pct = 0, stamp = '';
    if (PLAYABLE.indexOf(i + 1) >= 0) {
      var gch = i + 1, done = closed(gch);
      if (S.chapterDone(gch)) { st = 'SYSTEM STABLE'; cls = 'stable'; pct = 100; } else { st = done ? 'CALIBRATING · ' + done + ' / 4' : 'FLICKERING'; cls = 'flicker'; pct = done * 25; }
      if (S.certified(gch)) stamp = '<span class="stamp">CERTIFIED</span>';
    }
    return '<div class="gauge ' + cls + '" data-gauge="' + (i + 1) + '"><div class="gname">' + (i + 1) + ' · ' + esc(name) + '</div><div class="needle"><i style="width:' + pct + '%"></i></div><div class="gstate">' + st + '</div>' + stamp + '</div>';
  }
  function chapterHTML(c, i) {
    var nch = i + 1, open = PLAYABLE.indexOf(nch) >= 0;
    if (open) {
      var n = closed(nch), done = S.chapterRealDone(nch), nx = !done && nch === current();
      return '<a class="ctile ch open' + (nx ? ' next' : '') + '" href="' + BASE + 'chapters/ch' + nch + '/index.html"><span class="rn">' + c[0] + '</span><span class="cb"><span class="ct">' + esc(c[1]) + '</span><span class="cs">' + n + ' of 4 files closed</span></span>' + (done ? '<span class="chip done">CLOSED</span>' : nx ? '<span class="chip next">NEXT</span>' : '<span class="chip">OPEN</span>') + '</a>';
    }
    return '<div class="ctile ch locked" aria-disabled="true"><span class="rn">' + c[0] + '</span><span class="cb"><span class="ct">' + esc(c[1]) + '</span><span class="cs">' + esc(c[2]) + '</span></span><span class="chip lock">LOCKED</span></div>';
  }
  function countCards() { var D = root.RTP_DECK; return D && D.cards ? D.cards.length : 30; }
  function filedCards() { var t = 0; PLAYABLE.forEach(function (c) { t += (S.ch(c).deck.filed || []).length; }); return t; }
  function samplesOpen() { var A = root.RTP_ARCHIVE; if (A && A.records) return A.records.filter(function (r) { return S.isDone(r.ch || 1, r.unlock); }).length; return closed(1); }
  function samplesTotal() { var A = root.RTP_ARCHIVE; return A && A.records ? A.records.length : 4; }
  function toysPassed() { var t = 0; PLAYABLE.forEach(function (c) { for (var s = 1; s <= 4; s++) ['M1', 'M2', 'M3'].forEach(function (m) { if (S.toyStars(c, s, m)) t++; }); }); return t; }
  function render() {
    var box = document.querySelector('[data-hub]'), tri = S.trilobites(), cur = current(), nf = nextFile(cur), R = rn(cur), CM = CHM ? CHM.get(cur) : { title: '', system: '' };
    if (root.RTPChrome) root.RTPChrome.set({ back: null, kicker: 'DEEP TIME CONTROL · ORBITAL DECK', title: 'RUN THE PLANET', home: false });
    var stableN = PLAYABLE.filter(function (c) { return S.chapterDone(c); }).length;
    var dialKeep = box.querySelector('[data-dial]') ? box.querySelector('[data-dial]').value : '0';
    var h = '<nav class="chapters" aria-label="Chapters"><div class="sect"><span>CHAPTERS</span><span>' + PLAYABLE.length + ' OF 10 OPEN</span></div>' + CH.map(chapterHTML).join('') + '</nav>' +
      '<section class="deck-right">' +
      '<div class="tele card"><div class="hd"><span>ORBITAL TELEMETRY · EARTH</span>' + (tri ? '<span class="pill">TRILOBITES ' + tri + ' OF 10</span>' : '') + '</div>' +
      '<div class="globe-wrap"><canvas data-globe aria-label="Earth from orbit"></canvas></div>' +
      '<div class="ft"><span data-geo>41°E · 16°N</span><span class="age" data-age>' + (S.chapterDone(1) ? 'PLANET AGE: 4.54 BILLION YEARS' : 'PLANET AGE: UNKNOWN') + '</span></div></div>' +
      '<div class="deck-side">' +
      '<div class="panel dial-box"><div class="ph"><span>DEEP-TIME DIAL · LOG</span><span>DRAG</span></div><input type="range" data-dial min="0" max="1000" value="' + dialKeep + '" aria-label="deep-time dial, years ago" style="touch-action:none"><div class="ticks"><span>1 y</span><span>1 My</span><span>100 My</span><span>4.5 Gy</span></div><div class="read" data-dialread></div></div>' +
      '<div class="panel syspanel"><div class="ph"><span>PLANETARY SYSTEMS</span><span>' + stableN + ' / 9 STABLE</span></div><div class="gauges">' + GAUGES.map(function (_, i) { return gaugeHTML(i); }).join('') + '</div></div>' +
      '<div class="panel launch"><span class="lk">CHAPTER ' + R + ' · ' + esc(CM.title.toUpperCase()) + '</span><h2>' + (nf ? (cur === 1 ? 'Bring the clock online' : cur === 2 ? 'Start the engine room' : cur === 3 ? 'Get the plates moving' : cur === 4 ? 'Find the missing blanket' : cur === 5 ? 'Find the thermostat' : cur === 6 ? 'Follow the oxygen' : cur === 7 ? 'Set the fluids spinning' : cur === 8 ? 'Read the wobbles and ice' : cur === 9 ? 'Open the planet' : 'Run the whole engine') : esc(CM.system) + ': stable') + '</h2><p>' + (nf ? (cur === 1 ? 'Four files stand between you and the planet\u2019s age. ' : cur === 2 ? 'Four files stand between you and the planet\u2019s magnetic shield. ' : cur === 3 ? 'Four files stand between you and the engine that moves the plates. ' : cur === 4 ? 'Four files stand between you and why Earth is not frozen. ' : cur === 5 ? 'Four files stand between you and how Earth stayed warm under a faint young Sun. ' : cur === 6 ? 'Four files stand between you and the oxygen in the air. ' : cur === 7 ? 'Four files stand between you and the spinning winds and currents. ' : cur === 8 ? 'Four files stand between you and the wobbles that pace the ice ages. ' : cur === 9 ? 'Four files stand between you and the open planet and its error bars. ' : 'Four files stand between you and the whole coupled engine. ') + closed(cur) + ' of 4 closed.' : 'All four files closed. Rox asks: the Chapter ' + R + ' checkride.') + '</p>' +
      '<a class="btn primary" href="' + BASE + (nf ? 'chapters/ch' + cur + '/f' + nf + '/index.html?from=hub' : 'chapters/ch' + cur + '/ride.html?from=hub') + '">' + (nf ? 'OPEN FILE ' + R + '.' + nf + ' ▸' : 'ROX ASKS ▸') + '</a></div>' +
      '</div></section>' +
      '<div class="drawers">' +
      '<a class="drawer" href="' + BASE + 'deck/index.html?from=hub"><span class="dt">' + ic('manual') + 'PLANET MANUAL</span><span class="ds">Cards · ' + filedCards() + ' of ' + countCards() + ' filed</span></a>' +
      '<a class="drawer" href="' + BASE + 'archive/index.html?from=hub"><span class="dt">' + ic('samples') + 'CORE SAMPLES</span><span class="ds">Case files · ' + samplesOpen() + ' of ' + samplesTotal() + ' open</span></a>' +
      '<button class="drawer" type="button" data-notes><span class="dt">' + ic('story') + esc(sub('{LEARNER_POSS_UPPER} FIELD NOTES')) + '</span><span class="ds">Logbook · ' + (root.RTPNotes ? root.RTPNotes.filed() + ' / ' + root.RTPNotes.total : '0') + ' filed</span></button>' +
      '<a class="drawer" href="' + BASE + 'toys.html"><span class="dt">' + ic('toy') + 'CONSOLES</span><span class="ds">Toys · ' + toysPassed() + ' / ' + (PLAYABLE.length * 12) + ' passed</span></a>' +
      '<a class="drawer" href="' + BASE + 'checkrides.html"><span class="dt">' + ic('ride') + 'CHECKRIDES</span><span class="ds">ROX ASKS · ' + (S.rideUnlocked(cur, 2) ? 'Tier 2 open' : 'Tier 1 open') + '</span></a>' +
      '</div>';
    box.className = 'wrap hub';
    box.innerHTML = h;
    var nb = box.querySelector('[data-notes]'); if (nb) nb.onclick = function () { if (root.RTPNotes) root.RTPNotes.open(); };
    var save = document.querySelector('.appbar [data-save]'); if (save && !save.dataset.bound) { save.dataset.bound = '1'; save.onclick = function () { root.RTPSavePanel.open(); }; }
    var dial = box.querySelector('[data-dial]'), rd = box.querySelector('[data-dialread]');
    function yrs() { return Math.pow(10, +dial.value / 1000 * Math.log10(4.54e9)); }
    function dialRead() { dialY = yrs(); var ep = EPOCHS[0]; EPOCHS.forEach(function (e) { if (dialY >= e[0] * 0.7) ep = e; }); rd.innerHTML = '<b>' + fmtY(dialY) + '</b>&nbsp;ago · near: ' + esc(ep[1]); globe(); }
    dial.addEventListener('input', dialRead); dialRead();
    hubBoard(cur, nf);
  }
  function hubBoard(cur, nf) {
    var C = root.RTPChrome; if (!C) return; var R = rn(cur);
    if (nf) C.board({ msg: 'OPEN FILE ' + R + '.' + nf + (nf === 1 && !closed(cur) ? '' : ' · CHAPTER ' + R), active: true, label: 'NEXT STEP' });
    else if (!S.ride(cur, 3).pass) C.board({ msg: 'CHAPTER ' + R + ' FILES CLOSED · ROX ASKS: TAKE THE CHECKRIDE', active: true, label: 'NEXT STEP' });
    else C.board({ msg: 'CHAPTER ' + R + ' CERTIFIED · CHAPTER ' + rn(cur + 1) + ' IS NEXT', active: false, label: 'STATUS' });
  }
  function fmtY(y) { if (y < 1e3) { var yr = Math.round(y); return yr + (yr === 1 ? ' year' : ' years'); } if (y < 1e6) return (y / 1e3).toFixed(y < 1e4 ? 1 : 0) + ' thousand years'; if (y < 1e9) return (y / 1e6).toFixed(y < 1e7 ? 1 : 0) + ' million years'; return (y / 1e9).toFixed(2) + ' billion years'; }
  function globe() {
    var cv = document.querySelector('canvas[data-globe]'); if (!cv || !root.RTPGlobe) return;
    var age = dialY / 4.54e9, st = age > 0.9 ? 'hot' : (dialY > 6.3e8 && dialY < 7.5e8 ? 'snow' : 'present');
    root.RTPGlobe.draw(cv, { state: st });
  }
  function init() { render(); S.on(render); root.addEventListener('resize', globe); if (document.fonts && document.fonts.ready) document.fonts.ready.then(globe); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  root.RTPHub = { render: render, GAUGES: GAUGES };
})(window);
