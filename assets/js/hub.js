/* CONTROL hub: globe, deep-time dial, 9 gauges, chapter tiles, buttons. */
(function (root) {
  'use strict';
  var S = root.RTPStore, BASE = root.RTP_BASE || '';
  var GAUGES = ['Clock & interior heat', 'Core & dynamo', 'Plate tectonics', 'Atmosphere & radiation balance', 'Carbon-silicate thermostat', 'Oxygen & ozone', 'Ocean & air circulation', 'Ice & orbital cycles', 'Human-era feedbacks'];
  var CH = [['I', 'How Old, How Hot?'], ['II', 'The Engine Room'], ['III', 'Plate tectonics'], ['IV', 'Atmosphere & radiation balance'], ['V', 'Carbon-silicate thermostat'], ['VI', 'Oxygen & ozone'], ['VII', 'Ocean & air circulation'], ['VIII', 'Ice & orbital cycles'], ['IX', 'Human-era feedbacks'], ['X', 'Finale']];
  var EPOCHS = [[1, 'today'], [100, 'a human lifetime'], [1e4, 'the end of the last ice age'], [1e5, 'an ice-age cycle'], [6.6e7, 'the dinosaur-ending impact'], [3e8, 'supercontinent Pangaea forming'], [7e8, 'Snowball Earth'], [2.4e9, 'oxygen floods the air'], [4.0e9, 'oldest rocks'], [4.4e9, 'oldest zircon crystals'], [4.54e9, 'Earth forms']];
  function ic(n) { return root.RTPIcons ? root.RTPIcons.i(n) : ''; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function gaugeHTML(i) {
    var name = GAUGES[i], st = 'OFFLINE', cls = 'offline', pct = 0, stamp = '';
    if (i === 0) {
      var done = [1, 2, 3, 4].filter(function (s) { return S.realDone(1, s); }).length;
      if (S.chapterDone(1)) { st = 'SYSTEM STABLE'; cls = 'stable'; pct = 100; } else { st = done ? 'CALIBRATING · ' + done + ' / 4 FILES' : 'FLICKERING · AGE UNKNOWN'; cls = 'flicker'; pct = done * 25; }
      if (S.certified(1)) stamp = '<span class="stamp">HABITABILITY CERTIFIED</span>';
    }
    return '<div class="gauge ' + cls + '" data-gauge="' + (i + 1) + '"><div class="gname">' + (i + 1) + ' · ' + esc(name) + '</div><div class="needle"><i style="width:' + pct + '%"></i></div><div class="gstate">' + st + '</div>' + stamp + '</div>';
  }
  function render() {
    var box = document.querySelector('[data-hub]'), tri = S.trilobites();
    if (root.RTPChrome) root.RTPChrome.set({ back: null, kicker: 'DEEP TIME CONTROL', title: 'RUN THE PLANET', home: false });
    var h = '<div class="row" style="justify-content:space-between;margin:0 0 4px"><p class="muted" style="margin:0">Nine systems keep this planet habitable. Bring them online, one file at a time.</p>' + (tri ? '<span class="pill">Trilobites ' + tri + ' of 10</span>' : '') + '</div>' +
      '<div class="hub-main"><div class="card globe-box"><canvas data-globe width="560" height="560" style="width:100%;max-width:440px;display:block;margin:0 auto;aspect-ratio:1" aria-label="the planet"></canvas>' +
      '<div class="dial-box"><div class="kicker" style="margin-top:8px">DEEP-TIME DIAL · drag (log scale)</div><input type="range" data-dial min="0" max="1000" value="0" aria-label="deep-time dial, years ago" style="touch-action:none"><div class="small" data-dialread></div></div></div>' +
      '<div><div class="kicker">SYSTEMS</div><div class="gauges">' + GAUGES.map(function (_, i) { return gaugeHTML(i); }).join('') + '</div></div></div>' +
      '<div class="kicker" style="margin-top:16px">CHAPTERS</div><div class="chapters" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:10px;margin:8px 0 14px">' +
      CH.map(function (c, i) { var open = i === 0; return open ? '<a class="ctile open" href="' + BASE + 'chapters/ch1/index.html"><span class="cn">' + ic('chapter') + 'CHAPTER ' + c[0] + '</span><span class="ct">' + esc(c[1]) + '</span><span class="small muted">' + [1, 2, 3, 4].filter(function (s) { return S.realDone(1, s); }).length + ' of 4 files closed</span></a>' : '<div class="ctile locked" aria-disabled="true"><span class="cn">' + ic('lock') + (c[0] === 'X' ? 'CHAPTER X · FINALE' : 'CHAPTER ' + c[0]) + '</span><span class="ct">' + esc(c[1]) + '</span><span class="small muted">LOCKED</span></div>'; }).join('') + '</div>' +
      '<div class="hub-buttons"><a class="btn" href="' + BASE + 'toys.html">' + ic('toy') + 'ALL TOYS &amp; FIELD SURVEYS</a><a class="btn" href="' + BASE + 'checkrides.html">' + ic('ride') + 'ALL CHECKRIDES</a><a class="btn" href="' + BASE + 'deck/index.html?from=hub">' + ic('manual') + 'PLANET MANUAL</a><a class="btn" href="' + BASE + 'archive/index.html?from=hub">' + ic('samples') + 'CORE SAMPLES</a><button class="btn" type="button" data-save>' + ic('save') + 'SAVE / RESTORE</button><button class="btn" type="button" data-demo-btn>' + ic('demo') + 'DEMO MODE</button></div>';
    box.innerHTML = h;
    box.querySelector('[data-save]').onclick = function () { root.RTPSavePanel.open(); };
    box.querySelector('[data-demo-btn]').onclick = function () { root.RTPAdmin.askPass('demo'); };
    var dial = box.querySelector('[data-dial]'), rd = box.querySelector('[data-dialread]');
    function yrs() { return Math.pow(10, +dial.value / 1000 * Math.log10(4.54e9)); }
    function dialRead() { var y = yrs(), ep = EPOCHS[0]; EPOCHS.forEach(function (e) { if (y >= e[0] * 0.7) ep = e; }); rd.innerHTML = '<b>' + fmtY(y) + '</b> ago · near: ' + esc(ep[1]); globe(y); }
    dial.addEventListener('input', dialRead); dialRead();
  }
  function fmtY(y) { if (y < 1e3) return Math.round(y) + (Math.round(y) === 1 ? ' year' : ' years'); if (y < 1e6) return (y / 1e3).toFixed(y < 1e4 ? 1 : 0) + ' thousand years'; if (y < 1e9) return (y / 1e6).toFixed(y < 1e7 ? 1 : 0) + ' million years'; return (y / 1e9).toFixed(2) + ' billion years'; }
  function globe(y) {
    var cv = document.querySelector('[data-globe]'); if (!cv) return; var g = cv.getContext('2d'), W = cv.width, c = W / 2, r = W * 0.4;
    var age = y / 4.54e9, hot = Math.max(0, (age - 0.9) / 0.1), snow = y > 6.3e8 && y < 7.5e8 ? 1 : 0, stable = S.chapterDone(1);
    g.clearRect(0, 0, W, W);
    var halo = g.createRadialGradient(c, c, r * 0.9, c, c, r * 1.25); halo.addColorStop(0, 'rgba(95,209,200,.35)'); halo.addColorStop(1, 'rgba(95,209,200,0)'); g.fillStyle = halo; g.beginPath(); g.arc(c, c, r * 1.25, 0, 7); g.fill();
    var sea = g.createRadialGradient(c - r * 0.35, c - r * 0.35, r * 0.1, c, c, r);
    if (hot > 0) { sea.addColorStop(0, 'rgb(' + Math.round(40 + 215 * hot) + ',' + Math.round(90 + 30 * hot) + ',' + Math.round(170 - 130 * hot) + ')'); sea.addColorStop(1, '#1a0d08'); }
    else if (snow) { sea.addColorStop(0, '#f4f8ff'); sea.addColorStop(1, '#7fa6cc'); }
    else { sea.addColorStop(0, '#3d8fd1'); sea.addColorStop(1, '#0a2350'); }
    g.fillStyle = sea; g.beginPath(); g.arc(c, c, r, 0, 7); g.fill();
    g.save(); g.beginPath(); g.arc(c, c, r, 0, 7); g.clip();
    if (hot < 1 && !snow) { var drift = Math.min(1, Math.log10(Math.max(1, y)) / 9.6); g.fillStyle = 'rgba(110,170,90,' + (0.85 * (1 - hot)) + ')'; [[-0.35, -0.2, 0.32, 0.22], [0.3, 0.1, 0.25, 0.35], [-0.1, 0.45, 0.3, 0.14], [0.05, -0.5, 0.2, 0.1]].forEach(function (q, i) { var k = (1 - drift) * (i % 2 ? 1 : -1) * 0.15; g.beginPath(); g.ellipse(c + (q[0] + k) * r, c + q[1] * r, q[2] * r, q[3] * r, q[0], 0, 7); g.fill(); }); }
    if (hot > 0) { g.strokeStyle = 'rgba(255,190,90,' + (0.4 + 0.5 * hot) + ')'; g.lineWidth = 3; for (var i = 0; i < 9; i++) { g.beginPath(); var a = i * 0.7; g.moveTo(c + Math.cos(a) * r * 0.2, c + Math.sin(a) * r * 0.2); g.quadraticCurveTo(c + Math.cos(a + 0.4) * r * 0.6, c + Math.sin(a + 0.4) * r * 0.6, c + Math.cos(a + 0.2) * r, c + Math.sin(a + 0.2) * r); g.stroke(); } }
    var sh = g.createLinearGradient(c - r, 0, c + r, 0); sh.addColorStop(0.55, 'rgba(0,0,10,0)'); sh.addColorStop(1, 'rgba(0,0,10,.55)'); g.fillStyle = sh; g.fillRect(0, 0, W, W);
    g.restore();
    g.fillStyle = stable ? '#7bd88f' : '#f2a93b'; g.font = 'bold 22px system-ui'; g.textAlign = 'center'; g.fillText(stable ? 'PLANET AGE: 4.54 BILLION YEARS' : 'PLANET AGE: UNKNOWN', c, W - 14);
  }
  function init() { render(); S.on(render); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  root.RTPHub = { render: render, GAUGES: GAUGES };
})(window);
