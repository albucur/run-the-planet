/* Chapter IX in-room evidence exhibits (v1.12). Interactive charts embedded in story panels.
   Kinds: holocene, lead, keeling, icecore, deeptime, cone. Canvas backing store follows the displayed size,
   so every label is at least 16 CSS px. Series are stylised reconstructions for reasoning, drawn without advocacy. */
(function (root) {
  'use strict';
  function h(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var COL = { gold: '#ffd36b', cyan: '#7fd1ff', green: '#8ff0b8', violet: '#c9b8ff', coral: '#ff8a6b', ice: '#dfe7ff', steel: '#a8b3d8' };

  /* ---------- stylised data ---------- */
  function holoceneT(y) { // y = years before 1950; anomaly vs 1850-1900-ish, schematic
    var t = 0.15 - 0.00004 * y;
    t += 0.55 * Math.exp(-Math.pow((y - 7000) / 2500, 2));      // Holocene warm period
    t += 0.22 * Math.exp(-Math.pow((y - 1000) / 220, 2));       // medieval warmth (regional)
    t -= 0.38 * Math.exp(-Math.pow((y - 350) / 200, 2));        // Little Ice Age
    t += 0.05 * Math.sin(y / 37) + 0.04 * Math.sin(y / 13.3);
    if (y > 10000) t -= 3.5 * Math.min(1, (y - 10000) / 1500);
    return t;
  }
  var HOLO_MARKS = [
    { y: 7000, t: 'Green Sahara', note: 'About 7,000 years ago the Sahara held lakes, hippos and cattle herders. Stronger northern summers, paced by Earth\'s orbital wobble, pushed the monsoon north.' },
    { y: 1000, t: 'Medieval warmth', note: 'Around AD 950–1250 Norse settlers farmed in southern Greenland. The warmth was real but regional in strength.' },
    { y: 350, t: 'Little Ice Age', note: 'Roughly 1300–1850: Alpine glaciers advanced and the Thames froze often enough for Frost Fairs. Cold was not uniform everywhere.' },
    { y: 167, t: 'Laki 1783', note: 'The Laki fissure in Iceland released sulphur gases for eight months; the winter of 1783–84 was brutally cold in Europe.' },
    { y: 134, t: 'Tambora 1815', note: 'Tambora erupted in April 1815. 1816 became the "Year Without a Summer" in New England and parts of Europe.' },
    { y: 0, t: 'Instrument era', note: 'From the mid-1800s thermometers spread worldwide. Comparing this short record with older proxies is part of the attribution problem.' }
  ];
  function leadIce(y) { // Greenland lead, schematic relative units, y = year CE
    var v = 1;
    v += 7 * Math.exp(-Math.pow((y + 0 - 0) / 1, 2)) * 0;
    v += 6 * Math.exp(-Math.pow((y - 0) / 150, 2));          // Roman peak around year 0
    if (y > 1850) v += 2 * (y - 1850) / 100;
    if (y > 1930) v += 60 * Math.exp(-Math.pow((y - 1972) / 16, 2));
    if (y > 1980) v *= 1;
    return v;
  }
  function leadIce2(y) {
    var v = 1 + 6 * Math.exp(-Math.pow(y / 160, 2));
    if (y > 1800) v += 3 * (y - 1800) / 150;
    var spike = 62 * Math.exp(-Math.pow((y - 1971) / 15, 2));
    if (y > 1990) spike *= Math.exp(-(y - 1990) / 6);
    return v + spike;
  }
  function keeling(t, seasonal) { // t year
    var trend = 315 + (425 - 315) * Math.pow(Math.max(0, t - 1958) / 67, 1.45);
    return trend + (seasonal ? 3.0 * Math.cos(2 * Math.PI * (t - 1958 - 0.35)) : 0);
  }
  function iceTemp(k) { // k = kyr before present; schematic Antarctic temperature anomaly
    var v = -4 + 3.2 * Math.cos(2 * Math.PI * k / 100) * 0.0;
    // sawtooth: slow cooling, fast warming every ~100 kyr
    var ph = ((k % 100) + 100) % 100;
    v = -8 + 8 * (ph / 100);
    v += 1.2 * Math.sin(2 * Math.PI * k / 41) + 0.8 * Math.sin(2 * Math.PI * k / 23);
    if (k < 11) v = 0 - 0.05 * k;
    return v;
  }
  var LAG = 0.8; // kyr
  function iceCO2(k) { return 230 + 7.5 * (iceTemp(k + LAG) + 8) * 0.9; }
  // deep time: age in Myr, schematic CO2 (ppm) and relative temperature
  function deepCO2(a) {
    var v = 300 + 150 * Math.sin(a / 40);
    v += 3500 * Math.exp(-Math.pow((a - 480) / 40, 2));   // early Paleozoic high
    v += 1200 * Math.exp(-Math.pow((a - 200) / 60, 2));
    v += 900 * Math.exp(-Math.pow((a - 100) / 40, 2));
    v += 700 * Math.exp(-Math.pow((a - 52) / 8, 2));     // Eocene
    return Math.max(180, v);
  }
  function deepT(a) {
    var v = 4 + 3 * Math.sin(a / 70 + 1);
    v += 4 * Math.exp(-Math.pow((a - 52) / 10, 2));
    v += 3 * Math.exp(-Math.pow((a - 250) / 40, 2));
    v -= 2 * Math.exp(-Math.pow((a - 300) / 30, 2));
    return v;
  }
  var DEEP_MARKS = [
    { a: 445, t: 'Ordovician ice age', ice: true, note: 'About 445 million years ago ice sheets grew while CO₂ is estimated to have been several thousand ppm, many times today. A fainter young Sun and the position of continents are part of the explanation.' },
    { a: 300, t: 'Permo-Carboniferous ice age', ice: true, note: 'Long ice age on the southern supercontinent, with CO₂ falling toward levels nearer today\'s.' },
    { a: 150, t: 'Jurassic warmth', ice: false, note: 'Warm greenhouse world with no large polar ice sheets; CO₂ estimates are higher than today but uncertain.' },
    { a: 52, t: 'Eocene warmth', ice: false, note: 'Early Eocene: warm poles, high CO₂ estimates. After that, the planet cooled over tens of millions of years toward the ice ages.' },
    { a: 1, t: 'Pleistocene ice ages', ice: true, note: 'The last 2.6 million years: ice sheets grow and shrink, paced by orbital cycles (Chapter VIII).' }
  ];

  /* ---------- drawing helpers (CSS-pixel coordinates) ---------- */
  function prep(cv) {
    var w = Math.max(260, Math.round(cv.clientWidth || 420)), hgt = Math.round(w * (w < 560 ? 0.46 : 0.56));
    var dpr = Math.min(2, root.devicePixelRatio || 1);
    var fit = cv.closest && cv.closest('.art-exhibit');
    if (fit) { var avail = Math.round(cv.clientHeight || 0); if (avail >= 120) hgt = avail; } else cv.style.height = hgt + 'px';
    cv.width = Math.round(w * dpr); cv.height = Math.round(hgt * dpr);
    var g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    var b = g.createLinearGradient(0, 0, 0, hgt); b.addColorStop(0, '#050a1c'); b.addColorStop(1, '#0a1d4a'); g.fillStyle = b; g.fillRect(0, 0, w, hgt);
    return { g: g, W: w, H: hgt };
  }
  function axes(c, m, xr, yr, xl, yl, xticks, yticks, xfmt, yfmt) {
    var g = c.g;
    var X = function (x) { return m.l + (x - xr[0]) / (xr[1] - xr[0]) * (c.W - m.l - m.r); };
    var Y = function (y) { return c.H - m.b - (y - yr[0]) / (yr[1] - yr[0]) * (c.H - m.t - m.b); };
    g.strokeStyle = 'rgba(220,230,255,.35)'; g.lineWidth = 1; g.strokeRect(m.l, m.t, c.W - m.l - m.r, c.H - m.t - m.b);
    g.font = 'bold 16px system-ui, sans-serif'; g.fillStyle = COL.ice;
    g.textAlign = 'center'; xticks.forEach(function (x) { if (x < Math.min(xr[0], xr[1]) - 1e-9 || x > Math.max(xr[0], xr[1]) + 1e-9) return; g.fillText(xfmt ? xfmt(x) : String(x), X(x), c.H - m.b + 20); });
    g.textAlign = 'right'; yticks.forEach(function (y) { g.fillText(yfmt ? yfmt(y) : String(y).replace('-', '−'), m.l - 6, Y(y) + 5); g.strokeStyle = 'rgba(220,230,255,.1)'; g.beginPath(); g.moveTo(m.l, Y(y)); g.lineTo(c.W - m.r, Y(y)); g.stroke(); });
    if (xl) { g.textAlign = 'center'; g.fillStyle = COL.steel; g.fillText(xl, (m.l + c.W - m.r) / 2, c.H - 6); }
    if (yl) { g.save(); g.translate(16, (m.t + c.H - m.b) / 2); g.rotate(-Math.PI / 2); g.textAlign = 'center'; g.fillStyle = COL.steel; g.fillText(yl, 0, 0); g.restore(); }
    return { X: X, Y: Y };
  }
  function plot(c, ax, f, xa, xb, col, w, n, dash) {
    var g = c.g; g.save(); g.strokeStyle = col; g.lineWidth = w || 2.4; if (dash) g.setLineDash(dash); g.beginPath();
    n = n || 300; for (var i = 0; i <= n; i++) { var x = xa + (xb - xa) * i / n; var y = f(x); i ? g.lineTo(ax.X(x), ax.Y(y)) : g.moveTo(ax.X(x), ax.Y(y)); }
    g.stroke(); g.restore();
  }
  function label(c, txt, x, y, col, align) { var g = c.g; g.font = 'bold 16px system-ui, sans-serif'; g.fillStyle = col; g.textAlign = align || 'left'; g.fillText(txt, x, y); }

  /* ---------- exhibits ---------- */
  var KINDS = {};

  KINDS.holocene = function (box) {
    box.appendChild(h('<div class="ex-head"><span class="ex-title">EVIDENCE · 12,000 YEARS OF HOLOCENE</span></div>'));
    var tabs = h('<div class="ex-tabs" role="group" aria-label="Holocene markers"></div>'); box.querySelector('.ex-head').appendChild(tabs);
    var cv = h('<canvas aria-label="Schematic Holocene temperature with clickable markers"></canvas>'); box.appendChild(cv);
    var note = h('<div class="ex-note">Tap a marker to read the record. The curve is a schematic global-style summary; real swings differ by region.</div>'); box.appendChild(note);
    var sel = 0;
    HOLO_MARKS.forEach(function (mk, i) { var b = h('<button class="btn" type="button" aria-pressed="false"></button>'); b.textContent = mk.t; b.onclick = function () { sel = i; draw(); }; tabs.appendChild(b); });
    function draw() {
      var c = prep(cv), m = { l: 58, r: 14, t: 16, b: 50 };
      var ax = axes(c, m, [12000, -50], [-4.2, 1.4], 'years before 1950', '°C', [12000, 9000, 6000, 3000, 0], [-4, -2, 0, 1]);
      plot(c, ax, holoceneT, 12000, -50, COL.gold, 2.6, 500);
      HOLO_MARKS.forEach(function (mk, i) {
        var x = ax.X(mk.y), y = ax.Y(holoceneT(mk.y));
        c.g.fillStyle = i === sel ? COL.coral : COL.cyan; c.g.beginPath(); c.g.arc(x, y, i === sel ? 9 : 6, 0, 7); c.g.fill();
      });
      var mk = HOLO_MARKS[sel];
      label(c, mk.t, Math.min(c.W - 8, Math.max(m.l + 4, ax.X(mk.y))), Math.max(30, ax.Y(holoceneT(mk.y)) - 14), COL.coral, ax.X(mk.y) > c.W * 0.7 ? 'right' : 'left');
      tabs.querySelectorAll('button').forEach(function (b, i) { var on = i === sel; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      note.innerHTML = '<b>' + esc(mk.t) + '.</b> ' + esc(mk.note);
    }
    cv.addEventListener('pointerdown', function (e) {
      var r = cv.getBoundingClientRect(), px = e.clientX - r.left, best = 0, bd = 1e9;
      HOLO_MARKS.forEach(function (mk, i) { var x = 58 + (mk.y - 12000) / (-50 - 12000) * (r.width - 58 - 14); if (Math.abs(x - px) < bd) { bd = Math.abs(x - px); best = i; } });
      sel = best; draw();
    });
    draw(); return draw;
  };

  KINDS.lead = function (box) {
    box.appendChild(h('<div class="ex-head"><span class="ex-title">EVIDENCE · LEAD IN GREENLAND ICE</span></div>'));
    var cv = h('<canvas aria-label="Schematic lead concentration in Greenland ice from 500 BCE to today"></canvas>'); box.appendChild(cv);
    box.appendChild(h('<div class="ex-note">Schematic. A small rise in Roman times, a fall after Rome, a steep twentieth-century climb with leaded petrol, then a drop after phase-out. Patterson\'s clean methods made such tiny traces measurable.</div>'));
    return function draw() {
      var c = prep(cv), m = { l: 58, r: 14, t: 24, b: 50 };
      var ax = axes(c, m, [-500, 2020], [0, 80], 'year', 'relative lead', [-500, 500, 1000, 1500, 2000], [0, 20, 40, 60, 80], function (x) { return x < 0 ? String(-x) + ' BCE' : String(x); });
      plot(c, ax, leadIce2, -500, 2010, COL.violet, 2.6, 600);
      label(c, 'Roman smelting', ax.X(0) + 6, ax.Y(leadIce2(0)) - 8, COL.cyan);
      label(c, 'leaded petrol', ax.X(1971) - 6, ax.Y(70) , COL.coral, 'right');
    };
  };

  KINDS.keeling = function (box) {
    var head = h('<div class="ex-head"><span class="ex-title">EVIDENCE · MAUNA LOA CO₂</span><div class="ex-tabs"><button class="btn sel" type="button" data-k="trend" aria-pressed="true">MULTI-DECADE TREND</button><button class="btn" type="button" data-k="season" aria-pressed="false">SEASONAL ZOOM</button></div></div>');
    box.appendChild(head);
    var cv = h('<canvas aria-label="Schematic Mauna Loa carbon dioxide record"></canvas>'); box.appendChild(cv);
    var note = h('<div class="ex-note"></div>'); box.appendChild(note);
    var mode = 'trend';
    head.querySelectorAll('button').forEach(function (b) { b.onclick = function () { mode = b.dataset.k; head.querySelectorAll('button').forEach(function (x) { var on = x === b; x.classList.toggle('sel', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); }); draw(); }; });
    function draw() {
      var c = prep(cv), m = { l: 62, r: 14, t: 24, b: 50 };
      if (mode === 'trend') {
        var ax = axes(c, m, [1958, 2025], [300, 440], 'year', 'CO₂ (ppm)', [1960, 1980, 2000, 2020], [320, 360, 400, 440]);
        plot(c, ax, function (t) { return keeling(t, true); }, 1958, 2025, 'rgba(127,209,255,.55)', 1.4, 1400);
        plot(c, ax, function (t) { return keeling(t, false); }, 1958, 2025, COL.gold, 2.8, 300);
        note.innerHTML = 'The thin line carries the yearly wiggle; the gold line is the trend. About <b>315 ppm</b> in 1958 and over <b>420 ppm</b> today (schematic).';
      } else {
        var ax2 = axes(c, m, [2018, 2022], [400, 425], 'year', 'CO₂ (ppm)', [2018, 2019, 2020, 2021, 2022], [405, 410, 415, 420]);
        plot(c, ax2, function (t) { return keeling(t, true); }, 2018, 2022, COL.cyan, 2.6, 800);
        note.innerHTML = 'Zoomed in, CO₂ rises and falls each year: northern forests and plants draw it down in summer and release it in winter, while the underlying level keeps climbing.';
      }
    }
    draw(); return draw;
  };

  KINDS.icecore = function (box) {
    box.appendChild(h('<div class="ex-head"><span class="ex-title">EVIDENCE · 800,000 YEARS OF ANTARCTIC ICE</span></div>'));
    var cv = h('<canvas aria-label="Schematic Antarctic ice-core temperature and carbon dioxide over 800,000 years"></canvas>'); box.appendChild(cv);
    var ctl = h('<div class="ex-ctl"><label>Zoom on a deglaciation</label><input type="range" min="0" max="3" step="1" value="0" aria-label="Zoom on a deglaciation"></div>'); box.appendChild(ctl);
    var note = h('<div class="ex-note"></div>'); box.appendChild(note);
    var rg = ctl.querySelector('input');
    var ZOOM = [[800, 0], [150, 120], [30, 8], [140, 125]];
    rg.oninput = draw;
    function draw() {
      var z = ZOOM[+rg.value], c = prep(cv), m = { l: 58, r: 58, t: 26, b: 50 };
      var ax = axes(c, m, [z[0], z[1]], [-10, 3], 'thousands of years ago', '°C', z[0] - z[1] > 300 ? [800, 600, 400, 200, 0] : z[0] - z[1] > 40 ? [150, 140, 130, 120] : [30, 25, 20, 15, 10], [-8, -4, 0]);
      // CO2 right axis 170..300
      var Y2 = function (v) { return c.H - m.b - (v - 170) / (310 - 170) * (c.H - m.t - m.b); };
      c.g.font = 'bold 16px system-ui'; c.g.fillStyle = COL.green; c.g.textAlign = 'left';
      [180, 220, 260, 300].forEach(function (v) { c.g.fillText(String(v), c.W - m.r + 6, Y2(v) + 5); });
      c.g.save(); c.g.translate(c.W - 14, (m.t + c.H - m.b) / 2); c.g.rotate(-Math.PI / 2); c.g.textAlign = 'center'; c.g.fillText('CO₂ ppm', 0, 0); c.g.restore();
      plot(c, ax, iceTemp, z[0], z[1], COL.coral, 2.6, 800);
      var g = c.g; g.strokeStyle = COL.green; g.lineWidth = 2.4; g.beginPath();
      for (var i = 0; i <= 800; i++) { var k = z[0] + (z[1] - z[0]) * i / 800; i ? g.lineTo(ax.X(k), Y2(iceCO2(k))) : g.moveTo(ax.X(k), Y2(iceCO2(k))); }
      g.stroke();
      label(c, 'temperature', m.l + 8, m.t + 18, COL.coral); label(c, 'CO₂', m.l + 120, m.t + 18, COL.green);
      if (+rg.value === 0) note.innerHTML = 'Over 800,000 years the two curves rise and fall together through the ice-age cycles. Move the slider to zoom in on a warming out of an ice age.';
      else note.innerHTML = 'Zoomed in, the <b>temperature</b> curve often starts rising centuries before <b>CO₂</b> follows, as warming oceans release gas. CO₂ then acts as a feedback that amplifies the warming. Schematic, with a lag of about ' + Math.round(LAG * 1000) + ' years drawn in.';
    }
    draw(); return draw;
  };

  KINDS.deeptime = function (box) {
    var head = h('<div class="ex-head"><span class="ex-title">EVIDENCE · 500 MILLION YEARS</span></div>'); box.appendChild(head);
    var tabs = h('<div class="ex-tabs" role="group" aria-label="Deep-time eras"></div>'); head.appendChild(tabs);
    var cv = h('<canvas aria-label="Schematic deep-time carbon dioxide and temperature over 500 million years, with icehouse eras"></canvas>'); box.appendChild(cv);
    var note = h('<div class="ex-note"></div>'); box.appendChild(note);
    var sel = 0;
    DEEP_MARKS.forEach(function (mk, i) { var b = h('<button class="btn" type="button" aria-pressed="false"></button>'); b.textContent = mk.t; b.onclick = function () { sel = i; draw(); }; tabs.appendChild(b); });
    function draw() {
      var c = prep(cv), m = { l: 66, r: 58, t: 26, b: 50 };
      var ax = axes(c, m, [500, 0], [0, 6000], 'millions of years ago', 'CO₂ ppm', [500, 400, 300, 200, 100, 0], [0, 2000, 4000, 6000]);
      // icehouse bands
      [[460, 430], [330, 260], [2.6, 0]].forEach(function (b) { c.g.fillStyle = 'rgba(127,209,255,.16)'; c.g.fillRect(ax.X(b[0]), m.t, ax.X(b[1]) - ax.X(b[0]), c.H - m.t - m.b); });
      plot(c, ax, deepCO2, 500, 0, COL.green, 2.6, 600);
      var Y2 = function (v) { return c.H - m.b - (v + 4) / 16 * (c.H - m.t - m.b); };
      c.g.strokeStyle = COL.coral; c.g.lineWidth = 2.2; c.g.beginPath();
      for (var i = 0; i <= 600; i++) { var a = 500 - 500 * i / 600; i ? c.g.lineTo(ax.X(a), Y2(deepT(a))) : c.g.moveTo(ax.X(a), Y2(deepT(a))); }
      c.g.stroke();
      c.g.font = 'bold 16px system-ui'; c.g.fillStyle = COL.coral; c.g.textAlign = 'left';
      [-2, 2, 6, 10].forEach(function (v) { c.g.fillText((v < 0 ? '−' : '') + Math.abs(v) + '°', c.W - m.r + 5, Y2(v) + 5); });
      label(c, 'CO₂', m.l + 8, m.t + 18, COL.green); label(c, 'temperature', m.l + 50, m.t + 18, COL.coral); if (c.W >= 560) label(c, 'shaded: icehouse', c.W - m.r - 4, m.t + 18, COL.cyan, 'right');
      var mk = DEEP_MARKS[sel], x = ax.X(mk.a);
      c.g.strokeStyle = COL.gold; c.g.lineWidth = 2; c.g.setLineDash([5, 4]); c.g.beginPath(); c.g.moveTo(x, m.t); c.g.lineTo(x, c.H - m.b); c.g.stroke(); c.g.setLineDash([]);
      tabs.querySelectorAll('button').forEach(function (b, i) { var on = i === sel; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      note.innerHTML = '<b>' + esc(mk.t) + '.</b> ' + esc(mk.note) + ' Curves are schematic reconstructions; deep-time CO₂ estimates carry wide ranges.';
    }
    draw(); return draw;
  };

  KINDS.cone = function (box) {
    box.appendChild(h('<div class="ex-head"><span class="ex-title">EVIDENCE · FORECAST HORIZON</span></div>'));
    var cv = h('<canvas aria-label="Forecast uncertainty widening with horizon: 72-hour storm cone and century-scale ensemble fan"></canvas>'); box.appendChild(cv);
    var ctl = h('<div class="ex-ctl"><label>Forecast horizon</label><input type="range" min="0" max="100" step="1" value="3" aria-label="Forecast horizon"></div>'); box.appendChild(ctl);
    var note = h('<div class="ex-note"></div>'); box.appendChild(note);
    var rg = ctl.querySelector('input'); rg.oninput = draw;
    function horizon(v) { // 0..100 -> hours..years, log
      return Math.pow(10, Math.log10(6) + v / 100 * (Math.log10(225 * 8766) - Math.log10(6)));
    }
    function fmtH(hrs) {
      if (hrs < 48) return Math.round(hrs) + ' hours';
      if (hrs < 24 * 90) return Math.round(hrs / 24) + ' days';
      if (hrs < 8766 * 2) return Math.round(hrs / 730.5) + ' months';
      return Math.round(hrs / 8766) + ' years';
    }
    function draw() {
      var hrs = horizon(+rg.value), c = prep(cv), m = { l: 60, r: 14, t: 26, b: 50 };
      var xmax = Math.max(72, hrs * 1.15);
      var logx = xmax > 24 * 365;
      var ax;
      if (!logx) ax = axes(c, m, [0, xmax], [-1, 1], 'hours ahead', 'relative spread', [0, 24, 48, 72].filter(function (x) { return x <= xmax; }), []);
      else {
        var yrs = xmax / 8766;
        ax = axes(c, m, [0, xmax], [-1, 1], 'time ahead', 'relative spread', [8766, 8766 * 50, 8766 * 100, 8766 * 200].filter(function (x) { return x <= xmax; }), [], function (x) { return Math.round(x / 8766) + ' yr'; });
      }
      // spread grows ~ sqrt-ish then saturates; weather cone vs ensemble
      function spread(t, kind) { var tt = t / 72; return kind === 'w' ? Math.min(0.95, 0.12 + 0.55 * Math.pow(tt, 0.6)) : Math.min(0.95, 0.05 + 0.2 * Math.pow(t / 8766 / 100, 0.8) * (t > 72 ? 1 : 0.3)); }
      var g = c.g;
      g.fillStyle = 'rgba(127,209,255,.22)'; g.beginPath();
      for (var i = 0; i <= 200; i++) { var t = xmax * i / 200; var y = ax.Y(spread(t, 'w')); i ? g.lineTo(ax.X(t), y) : g.moveTo(ax.X(t), y); }
      for (var j = 200; j >= 0; j--) { var t2 = xmax * j / 200; g.lineTo(ax.X(t2), ax.Y(-spread(t2, 'w'))); }
      g.closePath(); g.fill();
      g.strokeStyle = COL.cyan; g.lineWidth = 2; g.beginPath(); g.moveTo(ax.X(0), ax.Y(0)); g.lineTo(ax.X(xmax), ax.Y(0)); g.stroke();
      var xc = ax.X(Math.min(hrs, xmax));
      g.strokeStyle = COL.gold; g.lineWidth = 2.5; g.beginPath(); g.moveTo(xc, m.t); g.lineTo(xc, c.H - m.b); g.stroke();
      var sw = spread(hrs, 'w');
      g.fillStyle = COL.gold; g.beginPath(); g.arc(xc, ax.Y(sw), 6, 0, 7); g.fill(); g.beginPath(); g.arc(xc, ax.Y(-sw), 6, 0, 7); g.fill();
      label(c, fmtH(hrs), Math.min(c.W - m.r - 4, xc + 6), m.t + 18, COL.gold, xc > c.W * 0.75 ? 'right' : 'left');
      label(c, 'storm-track cone', m.l + 8, c.H - m.b - 8, COL.cyan);
      var msg;
      if (hrs <= 80) msg = 'At <b>' + fmtH(hrs) + '</b> the storm-track cone is already wide enough that a Navy forecaster hedges. Chaos limits how precisely a single track can be known.';
      else if (hrs < 8766 * 5) msg = 'Months to years ahead, day-to-day weather is not predictable, but seasonal averages can still carry skill. The question becomes which quantities, and with what error bar.';
      else msg = 'A century or more ahead, the spread comes less from chaos and more from things we cannot pin down: cloud feedbacks, ocean heat uptake, and future emissions and choices. Different reasonable assumptions fan out.';
      note.innerHTML = msg + ' Slide to move the horizon. Schematic.';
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
  root.RTPCh9Charts = { mount: mount, kinds: Object.keys(KINDS) };
})(window);
