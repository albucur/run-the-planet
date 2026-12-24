/* Chapter X in-room exhibits (v1.13). Interactive charts embedded in story panels.
   Kinds: couple (nine-system link map), cascade (KILL ONE SYSTEM health over time), ice (ice-albedo loop),
   budget (radiation balance), times (planetary timescales), do (Dansgaard-Oeschger jumps).
   Canvas backing store follows the displayed size, so every label is at least 16 CSS px. Series are stylised for reasoning. */
(function (root) {
  'use strict';
  function h(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var COL = { gold: '#ffd36b', cyan: '#7fd1ff', green: '#8ff0b8', violet: '#c9b8ff', coral: '#ff8a6b', ice: '#dfe7ff', steel: '#a8b3d8' };
  var K = function () { return root.RTP_CH10; };

  function prep(cv) {
    var w = Math.max(260, Math.round(cv.clientWidth || 420)), hgt = Math.round(w * 0.56);
    var dpr = Math.min(2, root.devicePixelRatio || 1);
    var fit = cv.closest && cv.closest('.art-exhibit');
    if (fit) { var avail = Math.round(cv.clientHeight || 0); if (avail >= 120) hgt = avail; } else cv.style.height = hgt + 'px';
    cv.width = Math.round(w * dpr); cv.height = Math.round(hgt * dpr);
    var g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    var b = g.createLinearGradient(0, 0, 0, hgt); b.addColorStop(0, '#050a1c'); b.addColorStop(1, '#0a1d4a'); g.fillStyle = b; g.fillRect(0, 0, w, hgt);
    return { g: g, W: w, H: hgt };
  }
  function frame(box, title, tabs) {
    box.innerHTML = '<div class="ex-head"><div class="ex-title">' + esc(title) + '</div>' + (tabs ? '<div class="ex-tabs" role="group" aria-label="choose"></div>' : '') + '</div><canvas aria-label="' + esc(title) + '"></canvas><div class="ex-ctl"></div><div class="ex-note" aria-live="polite"></div>';
    return { tabs: box.querySelector('.ex-tabs'), cv: box.querySelector('canvas'), ctl: box.querySelector('.ex-ctl'), note: box.querySelector('.ex-note') };
  }
  function tabButtons(el, opts, cur, onpick) {
    if (!el) return;
    el.innerHTML = '';
    opts.forEach(function (o) { var b = h('<button class="btn" type="button" aria-pressed="false"></button>'); b.textContent = o[1]; b.dataset.v = o[0];
      b.onclick = function () { onpick(o[0]); }; el.appendChild(b); });
    sync(el, cur);
  }
  function sync(el, cur) { if (!el) return; el.querySelectorAll('button').forEach(function (b) { var on = b.dataset.v === String(cur); b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); }); }
  function slider(el, label, min, max, val, oninput) {
    var l = h('<label></label>'); l.textContent = label; el.appendChild(l);
    var r = h('<input type="range">'); r.min = min; r.max = max; r.step = 1; r.value = val; r.setAttribute('aria-label', label);
    r.oninput = function () { oninput(+r.value); }; el.appendChild(r); return r;
  }
  function txt(g, s, x, y, col, align, size) { g.font = 'bold ' + (size || 16) + 'px system-ui, sans-serif'; g.fillStyle = col; g.textAlign = align || 'left'; g.fillText(s, x, y); }
  function hcol(x, off) { if (off) return '#6b7394'; return x >= 0.9 ? COL.green : x >= 0.75 ? COL.gold : x >= 0.45 ? '#ffb347' : COL.coral; }

  var KINDS = {};
  /* nine-system link map */
  KINDS.couple = function (box) {
    var f = frame(box, 'COUPLED ENGINE · TAP A SYSTEM', true), sel = 3;
    var S = K().SYS;
    tabButtons(f.tabs, S.map(function (s) { return [String(s.id), s.rn]; }), sel, function (v) { sel = +v; draw(); });
    f.cv.style.cursor = 'pointer';
    var nodes = [];
    f.cv.addEventListener('pointerdown', function (e) { var r = f.cv.getBoundingClientRect(); var px = (e.clientX - r.left) * (f.cv.clientWidth ? 1 : 1), py = e.clientY - r.top;
      nodes.forEach(function (n) { if (Math.hypot(px - n.x, py - n.y) < 26) { sel = n.id; draw(); } }); });
    function draw() {
      var c = prep(f.cv), g = c.g, Wd = K().W;
      var cx = c.W * 0.3, cy = c.H / 2 + 6, R = Math.min(c.W * 0.24, c.H * 0.36);
      for (var i = 0; i < 9; i++) for (var j = 0; j < 9; j++) {
        var w = Wd[i][j]; if (!w) continue;
        var a1 = -Math.PI / 2 + i * 2 * Math.PI / 9, a2 = -Math.PI / 2 + j * 2 * Math.PI / 9;
        var on = (i + 1 === sel || j + 1 === sel);
        g.strokeStyle = on ? 'rgba(255,211,107,.9)' : 'rgba(127,209,255,.18)'; g.lineWidth = on ? 1.5 + 3 * w : 1 + 2 * w;
        g.beginPath(); g.moveTo(cx + R * Math.cos(a1), cy + R * Math.sin(a1)); g.quadraticCurveTo(cx, cy, cx + R * Math.cos(a2), cy + R * Math.sin(a2)); g.stroke();
      }
      nodes = [];
      for (var n = 0; n < 9; n++) {
        var a = -Math.PI / 2 + n * 2 * Math.PI / 9, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
        nodes.push({ id: n + 1, x: x, y: y });
        g.fillStyle = n + 1 === sel ? COL.gold : '#1d3a7a'; g.beginPath(); g.arc(x, y, 19, 0, 7); g.fill();
        g.strokeStyle = 'rgba(238,242,255,.7)'; g.lineWidth = 2; g.stroke();
        txt(g, S[n].rn, x, y + 6, n + 1 === sel ? '#06102a' : '#eef2ff', 'center', 17);
      }
      var lx = c.W * 0.58, y0 = 30;
      txt(g, S[sel - 1].rn + ' · ' + S[sel - 1].short.toUpperCase(), lx, y0, COL.gold, 'left', 17);
      var feeds = [], fed = [];
      for (var k = 0; k < 9; k++) { if (Wd[sel - 1][k]) feeds.push(S[k].rn); if (Wd[k][sel - 1]) fed.push(S[k].rn); }
      if (sel === 9) { feeds = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']; }
      txt(g, 'Leans on: ' + (fed.length ? fed.join(', ') : 'itself / deep time'), lx, y0 + 30, COL.ice);
      txt(g, 'Feeds: ' + (feeds.length ? feeds.join(', ') : 'mainly life on land'), lx, y0 + 56, COL.ice);
      g.font = '16px system-ui, sans-serif'; g.fillStyle = COL.steel; g.textAlign = 'left';
      var words = S[sel - 1].role.split(' '), line = '', yy = y0 + 90;
      words.forEach(function (wd) { var t = line ? line + ' ' + wd : wd; if (g.measureText(t).width > c.W - lx - 10 && line) { g.fillText(line, lx, yy); line = wd; yy += 21; } else line = t; });
      g.fillText(line, lx, yy);
      sync(f.tabs, sel);
      f.note.innerHTML = 'Gold lines mark links into and out of the chosen system. Tap a node or a numeral. Links are a simplified map for reasoning.';
    }
    draw(); return draw;
  };

  /* cascade over time */
  KINDS.cascade = function (box) {
    var f = frame(box, 'CASCADE · ONE SYSTEM SWITCHED OFF', true), sel = 2, t = 5;
    var S = K().SYS;
    tabButtons(f.tabs, S.map(function (s) { return [String(s.id), s.rn + ' OFF']; }), sel, function (v) { sel = +v; draw(); });
    slider(f.ctl, 'Time', 0, 7, t, function (v) { t = v; draw(); });
    function draw() {
      var c = prep(f.cv), g = c.g, KK = K();
      var off = []; off[sel - 1] = 3;
      var hh = KK.snapshot(off, KK.TIMES[t].y);
      var x0 = 150, mw = c.W - x0 - 80;
      txt(g, 'SYSTEM ' + S[sel - 1].rn + ' OFF · AFTER ' + KK.TIMES[t].label, 12, 24, COL.gold, 'left', 17);
      for (var q = 0; q < 9; q++) {
        var y = 38 + q * ((c.H - 46) / 9), bh = Math.max(10, (c.H - 46) / 9 - 10);
        txt(g, S[q].rn + ' · ' + S[q].short, 12, y + bh - 1, COL.ice);
        g.fillStyle = 'rgba(220,230,255,.15)'; g.fillRect(x0, y, mw, bh);
        g.fillStyle = hcol(hh[q], off[q] === 3); g.fillRect(x0, y, mw * hh[q], bh);
        txt(g, off[q] === 3 ? 'OFF' : Math.round(hh[q] * 100) + '%', x0 + mw + 8, y + bh - 1, COL.ice);
      }
      g.strokeStyle = 'rgba(255,255,255,.5)'; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(x0 + mw * 0.75, 34); g.lineTo(x0 + mw * 0.75, c.H - 6); g.stroke(); g.setLineDash([]);
      sync(f.tabs, sel);
      f.note.innerHTML = KK.NOTES[sel] + ' Dashed line: 75%, below which a system counts as strained.';
    }
    draw(); return draw;
  };

  /* ice-albedo loop */
  KINDS.ice = function (box) {
    var f = frame(box, 'ICE-ALBEDO FEEDBACK', false), push = 0;
    slider(f.ctl, 'Cooling push', 0, 10, 0, function (v) { push = v; draw(); });
    function draw() {
      var c = prep(f.cv), g = c.g;
      var ice = Math.min(1, 0.1 + 0.09 * push + (push >= 7 ? 0.25 : 0));
      var cx = c.W * 0.27, cy = c.H / 2, R = Math.min(c.W * 0.2, c.H * 0.38);
      g.fillStyle = '#1f5fa8'; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
      g.fillStyle = '#e8f1ff';
      g.beginPath(); g.ellipse(cx, cy - R, R * Math.sqrt(Math.max(0, 1 - (1 - ice) * (1 - ice))) * 0.0 + R * ice * 1.0, R * ice * 0.9, 0, 0, Math.PI, true); g.fill();
      g.beginPath(); g.ellipse(cx, cy + R, R * ice, R * ice * 0.9, 0, Math.PI, 0, true); g.fill();
      g.strokeStyle = 'rgba(238,242,255,.6)'; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke();
      var lx = c.W * 0.52;
      var steps = ['1 · Cooling grows ice', '2 · Ice reflects more sunlight', '3 · Less sunlight absorbed', '4 · More cooling'];
      steps.forEach(function (s, i) { txt(g, s, lx, 40 + i * 34, i === 3 ? COL.coral : COL.ice, 'left', 17); });
      txt(g, 'Ice cover ≈ ' + Math.round(ice * 100) + '%', lx, 40 + 4 * 34 + 6, COL.gold, 'left', 17);
      f.note.innerHTML = push >= 7 ? 'Past the threshold: ice spreads far toward the tropics, a Snowball-like state. Volcanic CO₂ can slowly build up and melt it.' : 'Slide the cooling push. Each step of the loop strengthens the next. Schematic.';
    }
    draw(); return draw;
  };

  /* radiation budget */
  KINDS.budget = function (box) {
    var f = frame(box, 'ENERGY BUDGET · MEASURED FROM ORBIT', true), mode = 'ice';
    tabButtons(f.tabs, [['base', 'Reference'], ['ice', 'Less ice'], ['cloud', 'More low cloud']], mode, function (v) { mode = v; draw(); });
    function draw() {
      var c = prep(f.cv), g = c.g;
      var alb = mode === 'ice' ? 0.27 : mode === 'cloud' ? 0.32 : 0.30, out = mode === 'ice' ? 238 : mode === 'cloud' ? 236 : 239;
      var inS = 340, refl = Math.round(inS * alb);
      var rows = [['Sunlight arriving', inS, COL.gold], ['Sunlight reflected', refl, COL.cyan], ['Infrared leaving', out, COL.coral]];
      var x0 = 190, mw = c.W - x0 - 90;
      rows.forEach(function (r, i) { var y = 40 + i * 52;
        txt(g, r[0], 12, y + 20, COL.ice, 'left', 17);
        g.fillStyle = r[2]; g.fillRect(x0, y, mw * r[1] / 360, 28);
        txt(g, r[1] + ' W/m²', x0 + mw * r[1] / 360 + 6, y + 20, COL.ice); });
      var net = inS - refl - out;
      txt(g, 'Net absorbed: ' + (net > 0 ? '+' : '') + net + ' W/m²', 12, c.H - 16, net > 0 ? COL.coral : COL.green, 'left', 17);
      sync(f.tabs, mode);
      f.note.innerHTML = 'Satellites measure sunlight in, sunlight reflected and infrared out. Changes in ice or clouds shift the balance, and the ocean stores most of any extra. Rounded global averages, schematic.';
    }
    draw(); return draw;
  };

  /* timescales */
  KINDS.times = function (box) {
    var f = frame(box, 'PLANETARY CLOCKS · LOG SCALE', true), sel = 0;
    var P = [
      ['Weather', -2.3, -1.5, 'Days: a passing storm.'],
      ['Seasons', -0.3, 0, 'Months: the yearly swing.'],
      ['Circulation', 1, 2.7, 'Decades to centuries: deep ocean circulation adjusts; abrupt jumps can happen within decades.'],
      ['Ice sheets', 3, 4.3, 'Thousands to tens of thousands of years, paced by orbital cycles.'],
      ['Thermostat', 5, 6.3, 'Hundreds of thousands to millions of years: weathering balances volcanic CO₂.'],
      ['Plates', 7, 8.3, 'Tens to hundreds of millions of years: oceans open and close, continents drift.'],
      ['Interior cooling', 8.3, 9, 'Hundreds of millions to billions of years: the mantle slowly cools.']
    ];
    tabButtons(f.tabs, P.map(function (p, i) { return [String(i), p[0]]; }), sel, function (v) { sel = +v; draw(); });
    function draw() {
      var c = prep(f.cv), g = c.g;
      var x0 = 150, x1 = c.W - 16, lo = -3, hi = 9;
      var X = function (e) { return x0 + (e - lo) / (hi - lo) * (x1 - x0); };
      var labs = [[-2.57, 'days'], [0, '1 yr'], [3, '1 kyr'], [6, '1 Myr'], [9, '1 Gyr']];
      labs.forEach(function (l) { txt(g, l[1], X(l[0]), c.H - 8, COL.steel, 'center'); g.strokeStyle = 'rgba(220,230,255,.12)'; g.beginPath(); g.moveTo(X(l[0]), 10); g.lineTo(X(l[0]), c.H - 26); g.stroke(); });
      var rh = (c.H - 36) / P.length;
      P.forEach(function (p, i) { var y = 10 + i * rh;
        txt(g, p[0], 10, y + rh * 0.7, i === sel ? COL.gold : COL.ice, 'left', 16);
        g.fillStyle = i === sel ? COL.gold : 'rgba(127,209,255,.55)'; g.fillRect(X(p[1]), y + 3, Math.max(6, X(p[2]) - X(p[1])), Math.max(8, rh - 7)); });
      sync(f.tabs, sel);
      f.note.innerHTML = '<b>' + esc(P[sel][0]) + ':</b> ' + esc(P[sel][3]) + ' Pick a process. Schematic ranges.';
    }
    draw(); return draw;
  };

  /* Dansgaard-Oeschger jumps */
  KINDS.doo = function (box) { return KINDS.dox(box); };
  KINDS.do = function (box) {
    var f = frame(box, 'GREENLAND ICE CORE · LAST ICE AGE', false), x = 60;
    slider(f.ctl, 'Time', 0, 100, x, function (v) { x = v; draw(); });
    function temp(k) { // k: thousand years before present, 60 -> 15
      var v = -40 + 2 * Math.sin(k / 3);
      var jumps = [58, 54, 49, 45, 41, 37, 33, 29, 25, 21, 17];
      jumps.forEach(function (j, i) { if (k < j && k > j - 1.2) v += 10; else if (k <= j - 1.2 && k > j - 3.2) v += 10 * (k - (j - 3.2)) / 2; });
      if (k < 11.7) v = -31;
      return v;
    }
    function draw() {
      var c = prep(f.cv), g = c.g;
      var x0 = 56, x1 = c.W - 14, yt = 30, yb = c.H - 40;
      var X = function (k) { return x0 + (60 - k) / 45 * (x1 - x0); };
      var Y = function (v) { return yb - (v + 46) / 18 * (yb - yt); };
      g.strokeStyle = 'rgba(220,230,255,.35)'; g.strokeRect(x0, yt, x1 - x0, yb - yt);
      [-45, -40, -35, -30].forEach(function (v) { txt(g, String(v).replace('-', '−'), x0 - 6, Y(v) + 5, COL.ice, 'right'); });
      [60, 50, 40, 30, 20].forEach(function (k) { txt(g, String(k), X(k), yb + 20, COL.ice, 'center'); });
      txt(g, 'thousand years ago', (x0 + x1) / 2, c.H - 4, COL.steel, 'center');
      g.strokeStyle = COL.cyan; g.lineWidth = 2.2; g.beginPath();
      for (var i = 0; i <= 450; i++) { var k = 60 - 45 * i / 450; i ? g.lineTo(X(k), Y(temp(k))) : g.moveTo(X(k), Y(temp(k))); }
      g.stroke();
      var kk = 60 - 45 * x / 100;
      g.strokeStyle = COL.gold; g.beginPath(); g.moveTo(X(kk), yt); g.lineTo(X(kk), yb); g.stroke();
      txt(g, 'Greenland temperature (°C, schematic)', x0 + 6, yt + 18, COL.steel, 'left');
      f.note.innerHTML = 'At about <b>' + kk.toFixed(1) + ' thousand years ago</b> the schematic Greenland temperature is <b>' + temp(kk).toFixed(0) + ' °C</b>. Abrupt warmings of about 10 °C within decades repeat through the ice age. The trigger is still open.';
    }
    draw(); return draw;
  };

  function mount(box, kind) {
    if (!KINDS[kind]) return;
    box.innerHTML = '';
    var redraw = KINDS[kind](box);
    if (root.ResizeObserver) { var ro = new ResizeObserver(function () { redraw(); }); ro.observe(box); }
    else root.addEventListener('resize', redraw);
  }
  root.RTPCh10Charts = { mount: mount, kinds: ['couple', 'cascade', 'ice', 'budget', 'times', 'do'] };
})(window);
