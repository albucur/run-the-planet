/* Run the Planet · Chapter I toys: COOLING BALL (Kelvin / Furnace) and HALF-LIFE CLOCK (Zircon / Clean Room).
   Deterministic: no unseeded randomness; jitter comes from seeded mulberry32 (RTP_CH1.rng). */
(function (root) {
  'use strict';
  var L = root.RTP_CH1, C = L.C, P = L.P, TG = L.TARGETS;
  var RM = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function h(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }
  function fmt(x, n) { if (!isFinite(x)) return '∞'; var a = Math.abs(x); if (a !== 0 && (a >= 1e5 || a < 1e-3)) return x.toExponential((n || 3) - 1).replace('e+', ' × 10^').replace('e-', ' × 10^-'); return (+x.toPrecision(n || 3)).toLocaleString('en-US'); }
  function stars(n) { return '★★★'.slice(0, n) + '☆☆☆'.slice(0, 3 - n); }
  /* ---------------- shared UI kit (also used by field.js) ---------------- */
  var UI = {};
  UI.esc = esc; UI.h = h; UI.fmt = fmt; UI.stars = stars;
  UI.ctrl = function (parent, o, onchange) {
    // o: {label, min, max, step, value, unit, log, fmt}
    var row = h('<div class="ctrl"><label></label><button class="btn step" type="button" aria-label="decrease">−</button><input type="range"><button class="btn step" type="button" aria-label="increase">+</button><div class="val"></div></div>');
    var lab = row.querySelector('label'), rg = row.querySelector('input'), val = row.querySelector('.val'), bs = row.querySelectorAll('button');
    lab.textContent = o.label; rg.setAttribute('aria-label', o.label);
    var N = 1000; rg.min = 0; rg.max = N; rg.step = 1;
    function toV(p) { var v = o.log ? Math.pow(10, Math.log10(o.min) + p / N * (Math.log10(o.max) - Math.log10(o.min))) : o.min + p / N * (o.max - o.min); if (o.step && !o.log) v = Math.round(v / o.step) * o.step; return v; }
    function toP(v) { return o.log ? (Math.log10(v) - Math.log10(o.min)) / (Math.log10(o.max) - Math.log10(o.min)) * N : (v - o.min) / (o.max - o.min) * N; }
    var api = { el: row, value: o.value, disabled: false };
    function show() { val.textContent = (o.fmt ? o.fmt(api.value) : fmt(api.value, 4)) + (o.unit ? ' ' + o.unit : ''); }
    api.set = function (v, silent) { api.value = Math.max(o.min, Math.min(o.max, v)); rg.value = toP(api.value); show(); if (!silent && onchange) onchange(api.value, 'set'); };
    rg.addEventListener('input', function () { api.value = toV(+rg.value); show(); if (onchange) onchange(api.value, 'input'); });
    rg.addEventListener('change', function () { if (onchange) onchange(api.value, 'commit'); });
    function nudge(d) { var st = o.fine || o.step || (o.max - o.min) / 1000; var v = o.log ? api.value * Math.pow(10, d * (Math.log10(o.max) - Math.log10(o.min)) / 400) : api.value + d * st; api.set(v, true); if (onchange) { onchange(api.value, 'input'); onchange(api.value, 'commit'); } }
    bs[0].onclick = function () { nudge(-1); }; bs[1].onclick = function () { nudge(1); };
    api.disable = function (b) { rg.disabled = b; bs[0].disabled = b; bs[1].disabled = b; };
    api.set(o.value, true); parent.appendChild(row); return api;
  };
  UI.commit = function (parent, label, units, def) {
    var row = h('<div class="commit"><label></label><input class="num" inputmode="decimal" autocomplete="off"><select class="unit" aria-label="unit"><option value="">unit…</option></select></div>');
    row.querySelector('label').textContent = label; row.querySelector('input').setAttribute('aria-label', label);
    var sel = row.querySelector('select'); units.forEach(function (u) { var op = document.createElement('option'); op.value = u; op.textContent = u; sel.appendChild(op); });
    if (!units.length) sel.style.display = 'none';
    parent.appendChild(row);
    return { el: row, get: function () { var v = parseFloat(String(row.querySelector('input').value).replace(/,/g, '').replace('×10^', 'e')); return { v: v, u: sel.value }; }, set: function (v, u) { row.querySelector('input').value = v; if (u !== undefined) sel.value = u; } };
  };
  UI.Plot = function (canvas, o) {
    var p = this; p.c = canvas; p.g = canvas.getContext('2d'); p.o = o; p.W = canvas.width; p.H = canvas.height; p.m = { l: 58, r: 14, t: 14, b: 44 };
    p.X = function (x) { var a = o.logx ? Math.log10(x) : x, a0 = o.logx ? Math.log10(o.xmin) : o.xmin, a1 = o.logx ? Math.log10(o.xmax) : o.xmax; return p.m.l + (a - a0) / (a1 - a0) * (p.W - p.m.l - p.m.r); };
    p.Y = function (y) { return p.H - p.m.b - (y - o.ymin) / (o.ymax - o.ymin) * (p.H - p.m.t - p.m.b); };
    p.iX = function (px) { var a0 = o.logx ? Math.log10(o.xmin) : o.xmin, a1 = o.logx ? Math.log10(o.xmax) : o.xmax, a = a0 + (px - p.m.l) / (p.W - p.m.l - p.m.r) * (a1 - a0); return o.logx ? Math.pow(10, a) : a; };
    p.iY = function (py) { return o.ymin + (p.H - p.m.b - py) / (p.H - p.m.t - p.m.b) * (o.ymax - o.ymin); };
    p.ev = function (e) { var r = canvas.getBoundingClientRect(); return { px: (e.clientX - r.left) * p.W / r.width, py: (e.clientY - r.top) * p.H / r.height }; };
    p.clear = function () { var g = p.g; g.fillStyle = '#060b1f'; g.fillRect(0, 0, p.W, p.H); g.strokeStyle = '#2c3d78'; g.lineWidth = 1; g.strokeRect(p.m.l, p.m.t, p.W - p.m.l - p.m.r, p.H - p.m.t - p.m.b);
      g.fillStyle = '#a8b3d8'; g.font = '15px system-ui,sans-serif'; g.textAlign = 'center'; if (o.xlabel) g.fillText(o.xlabel, (p.m.l + p.W - p.m.r) / 2, p.H - 8);
      g.save(); g.translate(16, (p.m.t + p.H - p.m.b) / 2); g.rotate(-Math.PI / 2); if (o.ylabel) g.fillText(o.ylabel, 0, 0); g.restore();
      g.font = '12px system-ui,sans-serif'; for (var i = 0; i <= 4; i++) { var xv = o.logx ? Math.pow(10, Math.log10(o.xmin) + i / 4 * (Math.log10(o.xmax) - Math.log10(o.xmin))) : o.xmin + i / 4 * (o.xmax - o.xmin), yv = o.ymin + i / 4 * (o.ymax - o.ymin); g.textAlign = 'center'; g.fillText(fmt(xv, 2), p.X(xv), p.H - p.m.b + 16); g.textAlign = 'right'; g.fillText(fmt(yv, 3), p.m.l - 6, p.Y(yv) + 4); } };
    p.line = function (x1, y1, x2, y2, col, w, dash) { var g = p.g; g.save(); g.strokeStyle = col; g.lineWidth = w || 2; if (dash) g.setLineDash(dash); g.beginPath(); g.moveTo(p.X(x1), p.Y(y1)); g.lineTo(p.X(x2), p.Y(y2)); g.stroke(); g.restore(); };
    p.curve = function (f, col, x0, x1, n) { var g = p.g; g.strokeStyle = col; g.lineWidth = 2.5; g.beginPath(); n = n || 200; x0 = x0 === undefined ? o.xmin : x0; x1 = x1 === undefined ? o.xmax : x1; for (var i = 0; i <= n; i++) { var x = o.logx ? Math.pow(10, Math.log10(x0) + i / n * (Math.log10(x1) - Math.log10(x0))) : x0 + i / n * (x1 - x0); var y = f(x); if (!isFinite(y)) continue; y = Math.max(o.ymin - (o.ymax - o.ymin), Math.min(o.ymax + (o.ymax - o.ymin), y)); i ? g.lineTo(p.X(x), p.Y(y)) : g.moveTo(p.X(x), p.Y(y)); } g.stroke(); };
    p.pt = function (x, y, col, r, label) { var g = p.g; g.fillStyle = col; g.beginPath(); g.arc(p.X(x), p.Y(y), r || 7, 0, 7); g.fill(); if (label) { g.fillStyle = '#eef2ff'; g.font = 'bold 13px system-ui'; g.textAlign = 'left'; g.fillText(label, p.X(x) + 9, p.Y(y) - 8); } };
    p.drags = [];
    var active = null;
    canvas.addEventListener('pointerdown', function (e) { var q = p.ev(e); for (var i = p.drags.length - 1; i >= 0; i--) { if (p.drags[i].hit(q.px, q.py)) { active = p.drags[i]; canvas.setPointerCapture(e.pointerId); e.preventDefault(); if (active.start) active.start(q); return; } } if (p.onTap) p.onTap(q); });
    canvas.addEventListener('pointermove', function (e) { if (!active) return; var q = p.ev(e); active.move(q); });
    function up(e) { if (!active) return; var q = p.ev(e); if (active.end) active.end(q); active = null; }
    canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  };
  UI.LineFit = function (plot, init, onchange) {
    var s = { a: { x: init.x1, y: init.y1 }, b: { x: init.x2, y: init.y2 }, adj: 0 };
    function hitPt(q, pt) { return Math.hypot(q.px - plot.X(pt.x), q.py - plot.Y(pt.y)) < 26; }
    var moving = null;
    plot.drags.push({ hit: function (px, py) { var q = { px: px, py: py }; moving = hitPt(q, s.a) ? s.a : hitPt(q, s.b) ? s.b : null; return !!moving; }, move: function (q) { moving.x = plot.iX(q.px); moving.y = plot.iY(q.py); onchange && onchange('move'); }, end: function () { s.adj++; onchange && onchange('end'); } });
    s.slope = function () { return (s.b.y - s.a.y) / (s.b.x - s.a.x); };
    s.icpt = function () { return s.a.y - s.slope() * s.a.x; };
    s.set = function (m, c) { var x0 = plot.o.xmin + (plot.o.xmax - plot.o.xmin) * 0.12, x1 = plot.o.xmin + (plot.o.xmax - plot.o.xmin) * 0.88; s.a = { x: x0, y: m * x0 + c }; s.b = { x: x1, y: m * x1 + c }; };
    s.draw = function (col) { var m = s.slope(), c = s.icpt(); plot.line(plot.o.xmin, m * plot.o.xmin + c, plot.o.xmax, m * plot.o.xmax + c, col || '#ffd36b', 2.5); [s.a, s.b].forEach(function (pt) { plot.g.strokeStyle = '#ffd36b'; plot.g.lineWidth = 3; plot.g.beginPath(); plot.g.arc(plot.X(pt.x), plot.Y(pt.y), 13, 0, 7); plot.g.stroke(); }); };
    return s;
  };
  UI.dragChip = function (chip, onDrop) {
    chip.style.touchAction = 'none';
    chip.addEventListener('pointerdown', function (e) {
      if (chip.disabled) return; e.preventDefault();
      var ghost = chip.cloneNode(true); ghost.style.cssText = 'position:fixed;z-index:999;pointer-events:none;opacity:.9;left:' + (e.clientX - 30) + 'px;top:' + (e.clientY - 24) + 'px'; document.body.appendChild(ghost);
      function mv(ev) { ghost.style.left = (ev.clientX - 30) + 'px'; ghost.style.top = (ev.clientY - 24) + 'px'; }
      function upf(ev) { document.removeEventListener('pointermove', mv); document.removeEventListener('pointerup', upf); ghost.remove(); var t = document.elementFromPoint(ev.clientX, ev.clientY); onDrop(t, ev); }
      document.addEventListener('pointermove', mv); document.addEventListener('pointerup', upf);
    });
  };
  UI.missionBar = function (parent, list, cur, onpick, getStars) {
    var bar = h('<div class="mission-bar" role="tablist" aria-label="Missions"></div>');
    function draw() { bar.innerHTML = ''; list.forEach(function (m) { var b = h('<button class="btn" role="tab" type="button"></button>'); b.innerHTML = m.id + (m.bonus ? ' · STORM MODE' : '') + ' <span class="st">' + stars(getStars(m.id)) + '</span>'; b.setAttribute('aria-selected', m.id === cur.id); if (m.id === cur.id) b.classList.add('sel'); b.onclick = function () { onpick(m); }; bar.appendChild(b); }); }
    parent.appendChild(bar); draw(); return { draw: function (c) { cur = c; draw(); } };
  };
  UI.score = function (o) { // {err, tol3, tol2, tol1, used, par, hints, slack}
    if (!(o.err <= o.tol1)) return 0; var s = 1;
    if (o.err <= o.tol2 || o.used <= o.par + (o.slack || 2)) s = 2;
    if (o.err <= o.tol3 && o.used <= o.par && !o.hints) s = 3;
    if (o.hints && s > 2) s = 2; return s;
  };
  UI.unitOK = function (u, want) { if (!u) return false; var fam = { yr: 1, kyr: 1e3, Myr: 1e6, Gyr: 1e9 }; if (fam[want] && fam[u]) return true; return u === want; };
  UI.toUnit = function (v, u, want) { var fam = { yr: 1, kyr: 1e3, Myr: 1e6, Gyr: 1e9 }; if (fam[want] && fam[u]) return v * fam[u] / fam[want]; return v; };
  root.RTPUI = UI;

  /* ---------------- win wiring ---------------- */
  root.RTPCH = {
    ch: (root.RTP_LESSON && root.RTP_LESSON.ch) || 1, sub: 0,
    win: function (stars, info) {
      info = info || {}; var S = root.RTPStore, sub = info.sub || root.RTPCH.sub, newly = false;
      if (info.kind === 'survey') newly = S.setField(root.RTPCH.ch, sub, stars); else newly = S.setToy(root.RTPCH.ch, sub, info.mission || 'M1', stars);
      if (root.RTPLesson) root.RTPLesson.refresh(newly);
      return newly;
    }
  };

  /* ================= COOLING BALL ================= */
  function CoolingBall(box, mode, sub) {
    var self = {}, seed = 1, s, hints = 0, changes = 0, commits = 0, wrong = 0, tried = {}, mission, fbEl, lastValid;
    var isK = mode === 'kelvin';
    var MISS = isK ? [
      { id: 'M1', t: "Kelvin's Desk", brief: "Enter Kelvin's 1862 inputs from his desk card (start 7,000 °F, gradient 1 °F per 50 ft, κ about 1.2 × 10⁻⁶ m²/s). Tap the chips to convert units. Then read his age and commit it. Target: 96 Myr ± 10%. Par 3 changes." },
      { id: 'M2', t: 'The 4.54 Gap', brief: 'Keep Kelvin\'s inputs. Drag the clock to 4.54 billion years and read the predicted gradient against the 36.5 K/km Kelvin measured. Commit two factors: how much hotter the start must be, and how much lower κ must be. Flag both as physically possible or impossible. Par 2 commits.' },
      { id: 'M3', t: "Kelvin's Last Word", brief: 'Start at 1,200 °C (the 1890s melting value). Keep κ in 0.8 to 1.5 × 10⁻⁶ m²/s and G in 20 to 37 K/km so the age lands in Kelvin\'s 1897 window of 20 to 40 Myr. Then drag the probe to the bottom of the cooled skin and commit its depth (± 15%). Par 3 changes.' },
      { id: 'M4', t: 'Find the broken assumption', bonus: true, brief: 'BONUS: Rerun Kelvin\'s 1862 inputs at 4.54 billion years. Switch on ONE assumption at a time and watch the gradient. Find the single change that keeps today\'s 25 to 37 K/km. At most 2 wrong switches.' }
    ] : [
      { id: 'M1', t: 'Refill Only', brief: 'Conduction only. Put radioactivity in the crust at granite level (2.5 µW/m³ through 22 km). Commit the factor by which Kelvin\'s age grows (± 25%) and the verdict. Par 1 change.' },
      { id: 'M2', t: 'Refill plus Pump', brief: 'Turn on interior flow and set U, Th, K to bulk-Earth values (about 20 ppb, 80 ppb, 240 ppm, spread through the mantle). Hit today\'s 47 TW ± 10%, then commit the radioactive share. Par 3 changes.' },
      { id: 'M3', t: 'All Three Lamps', brief: 'Light all three lamps in one run: 47 TW ± 10% today, a crust that keeps 4.0-billion-year-old rocks, and a surface cool enough for zircons and water by 4.4 billion years ago. Par 4 changes.' },
      { id: 'M4', t: "Strutt's 1906 puzzle", bonus: true, brief: 'BONUS: Fill the planet with granite-level heat (2.5 µW/m³) and watch it heat up. Find the deepest granite layer that still matches the average continental heat flow of 65 mW/m² (q = H d). Commit it in km.' }
    ];
    mission = MISS[0];
    box.innerHTML = '';
    var top = h('<div></div>'); box.appendChild(top);
    var mb = UI.missionBar(top, MISS, mission, function (m) { pick(m); }, function (id) { return root.RTPStore.toyStars(1, sub, id); });
    var briefEl = h('<div class="brief"></div>'); top.appendChild(briefEl);
    var grid = h('<div class="toy"><div class="lcol"></div><div class="rcol"></div></div>'); box.appendChild(grid);
    var lcol = grid.querySelector('.lcol'), rcol = grid.querySelector('.rcol');
    var cvS = h('<canvas width="640" height="480" aria-label="cutaway planet"></canvas>'); lcol.appendChild(cvS);
    var cvP = h('<canvas width="640" height="360" aria-label="' + (isK ? 'borehole probe: drag the probe up and down' : 'heat history') + '" style="margin-top:10px"></canvas>'); lcol.appendChild(cvP);
    var ro = h('<div class="readouts"></div>'); rcol.appendChild(ro);
    var ctrls = h('<div></div>'); rcol.appendChild(ctrls);
    var extra = h('<div></div>'); rcol.appendChild(extra);
    var cm = h('<div></div>'); rcol.appendChild(cm);
    var actions = h('<div class="row"><button class="btn primary" data-a="check">CHECK</button><button class="btn" data-a="hint">HINT</button><button class="btn ghost" data-a="reset">RESET</button></div>'); rcol.appendChild(actions);
    fbEl = h('<div class="feedback info" aria-live="polite"></div>'); rcol.appendChild(fbEl);
    var brk = h('<label class="switch"><input type="checkbox"> <b>Break One Rule:</b>&nbsp;' + (isK ? 'Let the inside flow' : 'Remove radioactivity') + '</label>'); rcol.appendChild(brk);
    var brkIn = brk.querySelector('input');
    var C1 = {}, probeZ = 30, commitsEls = {};
    function defaults() {
      return isK ? { T0C: 1000, k: 2.0, rho: 3000, c: 1000, G: 20, tYr: 1e8, flow: false, toggle: '' } : Object.assign({}, L.FURNACE_DEFAULT, { tYr: 4.54e9 });
    }
    function kap() { return P.kappa(s.k, s.rho, s.c); }
    function kelvinRead() {
      var dT = s.T0C, k = kap(), tS = s.tYr * C.year_s;
      if (s.flow || s.toggle === 'flow') { var gF = TG.I1.M4.flowGradKkm; return { ageYears: Infinity, gradientKperKm: gF, skinKm: C.flow_lid_km, heatFlowWm2: s.k * gF / 1e3, kappa: k }; }
      var G = P.gradAt(dT, k, tS) * 1e3, age = P.kelvinAgeS(dT, k, s.G / 1e3) / C.year_s;
      return { ageYears: age, gradientKperKm: G, skinKm: P.skin(k, tS) / 1e3, heatFlowWm2: s.k * s.G / 1e3, kappa: k };
    }
    function m4grad(t) { var k = C.kappa_kelvin, dT = K0.dT, tS = 4.54e9 * C.year_s; if (t === 'hot') return P.gradAt(5000, k, tS) * 1e3; if (t === 'crust') return P.gradAt(dT, k, tS) * 1e3 + 1.0e-6 * 20e3 / C.k_rock * 1e3; if (t === 'kappa') return P.gradAt(dT, k * 1.5, tS) * 1e3; if (t === 'flow') return TG.I1.M4.flowGradKkm; return P.gradAt(dT, k, tS) * 1e3; }
    var K0 = L.K;
    function furnRead() { var r = L.furnaceRun(Object.assign({}, s, { noRad: s.noRad })); return r; }
    function build() {
      ctrls.innerHTML = ''; extra.innerHTML = ''; cm.innerHTML = ''; C1 = {}; commitsEls = {};
      if (isK) {
        var card = h('<div class="card small" style="margin-bottom:8px"><b>Kelvin\'s desk card, 1862</b><div class="chips" style="margin-top:6px"><button class="chip" data-c="t">start 7,000 °F</button><button class="chip" data-c="g">gradient 1 °F per 50 ft</button><button class="chip" data-c="k">κ ≈ 1.18 × 10⁻⁶ m²/s</button></div><div class="small muted cv" style="margin-top:6px">Tap a chip to convert it.</div></div>');
        ctrls.appendChild(card);
        card.addEventListener('click', function (e) { var c = e.target.getAttribute('data-c'); if (!c) return; var cv = card.querySelector('.cv'); if (c === 't') cv.innerHTML = '7,000 °F = (7,000 − 32) × 5/9 = <b>3,871 °C</b> above a 0 °C surface.'; if (c === 'g') cv.innerHTML = '1 °F = 5/9 K; 50 ft = 15.24 m → <b>36.5 K/km</b>.'; if (c === 'k') cv.innerHTML = 'κ = k / (ρ c). With ρ 3,000 and c 1,000, k ≈ <b>3.54 W/(m·K)</b>.'; });
        C1.T0 = UI.ctrl(ctrls, { label: 'Start temp', min: 500, max: 30000, step: 1, fine: 1, value: s.T0C, unit: '°C', fmt: function (v) { return Math.round(v).toLocaleString('en-US') + ' (' + Math.round(P.CtoF(v)).toLocaleString('en-US') + ' °F)'; } }, function (v, ph) { if (v > 8000) { if (ph === 'commit' || ph === 'set') { C1.T0.set(lastValid.T0C, true); s.T0C = lastValid.T0C; fb('bad', 'Hotter than any rock can be and stay rock. (Reset to your last valid start.)'); draw(); } return; } s.T0C = v; ch(ph); });
        C1.k = UI.ctrl(ctrls, { label: 'Conductivity k', min: 1, max: 5, step: 0.01, fine: 0.01, value: s.k, unit: 'W/(m·K)' }, function (v, ph) { s.k = v; ch(ph); });
        C1.rho = UI.ctrl(ctrls, { label: 'Density ρ', min: 2500, max: 3500, step: 10, fine: 10, value: s.rho, unit: 'kg/m³' }, function (v, ph) { s.rho = v; ch(ph); });
        C1.c = UI.ctrl(ctrls, { label: 'Heat capacity c', min: 800, max: 1200, step: 10, fine: 10, value: s.c, unit: 'J/(kg·K)' }, function (v, ph) { s.c = v; ch(ph); });
        C1.G = UI.ctrl(ctrls, { label: 'Measured gradient G', min: 5, max: 60, step: 0.1, fine: 0.1, value: s.G, unit: 'K/km' }, function (v, ph) { s.G = v; ch(ph); });
        C1.t = UI.ctrl(ctrls, { label: 'Clock (log)', min: 1e3, max: 1e10, log: true, value: s.tYr, unit: 'yr', fmt: function (v) { return v >= 1e9 ? (v / 1e9).toFixed(3) + ' billion' : v >= 1e6 ? (v / 1e6).toFixed(2) + ' million' : Math.round(v).toLocaleString('en-US'); } }, function (v, ph) { s.tYr = v; ch(ph); });
        if (mission.id === 'M2') { commitsEls.fT = UI.commit(cm, 'Start must be hotter by a factor of', ['none', '°C', 'K/km']); commitsEls.fK = UI.commit(cm, 'κ must be lower by a factor of', ['none', 'm²/s', '%']); cm.appendChild(h('<label class="switch"><input type="checkbox" data-imp> Both factors are physically impossible</label>')); }
        if (mission.id === 'M1') commitsEls.age = UI.commit(cm, "Kelvin's age", ['Myr', 'Gyr', 'yr', 'K/km']);
        if (mission.id === 'M3') { commitsEls.skin = UI.commit(cm, 'Bottom of the cooled skin (from the probe)', ['km', 'm', 'K/km']); }
        if (mission.id === 'M4') { var tg = h('<div class="card"><b>Assumption switches (one at a time)</b><div class="chips" style="margin-top:6px"><button class="chip" data-t="hot">Hotter start (5,000 °C)</button><button class="chip" data-t="crust">Crustal heat source on</button><button class="chip" data-t="kappa">Rock κ +50%</button><button class="chip" data-t="flow">Interior flows</button></div><div class="small muted" style="margin-top:6px">Pick one, read the gradient at 4.54 billion years, then commit the one that works.</div><button class="btn gold" data-a="m4commit" style="margin-top:8px">THIS ONE BREAKS KELVIN</button></div>'); extra.appendChild(tg);
          tg.addEventListener('click', function (e) { var t = e.target.getAttribute('data-t'); if (!t) return; s.toggle = t; tg.querySelectorAll('.chip').forEach(function (c) { c.classList.toggle('sel', c.getAttribute('data-t') === t); }); var g = m4grad(t); if (!tried[t]) { tried[t] = 1; if (!(g >= 20 && g <= 40)) wrong++; } fb(g >= 20 && g <= 40 ? 'ok' : 'info', 'Gradient at 4.54 billion years: ' + g.toFixed(1) + ' K/km' + (g >= 20 && g <= 40 ? ' — that matches the boreholes.' : ' — still far below the measured 25 to 37.')); draw(); }); }
      } else {
        var seg = h('<div class="row" role="group" aria-label="Radioactivity" style="margin:6px 0"><b class="small">Radioactivity:</b><button class="btn" data-r="off">OFF</button><button class="btn" data-r="crust">CRUST</button><button class="btn" data-r="mantle">MANTLE</button></div>'); ctrls.appendChild(seg);
        seg.addEventListener('click', function (e) { var r = e.target.getAttribute('data-r'); if (!r) return; s.radio = r; ch('commit'); paintSeg(); });
        function paintSeg() { seg.querySelectorAll('[data-r]').forEach(function (b) { b.classList.toggle('sel', b.getAttribute('data-r') === s.radio); b.setAttribute('aria-pressed', b.getAttribute('data-r') === s.radio); }); } paintSeg(); self._paintSeg = paintSeg;
        C1.ret = UI.ctrl(ctrls, { label: 'Accretion heat kept', min: 0, max: 100, step: 0.1, fine: 0.5, value: s.retainFrac * 100, unit: '%' }, function (v, ph) { s.retainFrac = v / 100; ch(ph); });
        C1.U = UI.ctrl(ctrls, { label: 'U puck (t½ 4.47 Gyr)', min: 0, max: 60, step: 0.5, fine: 0.5, value: s.U_ppb, unit: 'ppb' }, function (v, ph) { s.U_ppb = v; ch(ph); });
        C1.Th = UI.ctrl(ctrls, { label: 'Th puck (t½ 14.05 Gyr)', min: 0, max: 240, step: 1, fine: 1, value: s.Th_ppb, unit: 'ppb' }, function (v, ph) { s.Th_ppb = v; ch(ph); });
        C1.K = UI.ctrl(ctrls, { label: 'K puck (t½ 1.25 Gyr)', min: 0, max: 720, step: 2, fine: 2, value: s.K_ppm, unit: 'ppm' }, function (v, ph) { s.K_ppm = v; ch(ph); });
        var fl = h('<div class="row" style="margin:6px 0"><label class="switch"><input type="checkbox" data-flow> Interior flow lever</label><label class="switch"><input type="checkbox" data-iron> Iron core sinks</label></div>'); ctrls.appendChild(fl);
        fl.querySelector('[data-flow]').checked = s.flow; fl.querySelector('[data-iron]').checked = s.ironSink;
        fl.querySelector('[data-flow]').onchange = function (e) { s.flow = e.target.checked; ch('commit'); }; fl.querySelector('[data-iron]').onchange = function (e) { s.ironSink = e.target.checked; ch('commit'); };
        C1.lid = UI.ctrl(ctrls, { label: 'Lid thickness', min: 30, max: 150, step: 1, fine: 1, value: s.lidKm, unit: 'km' }, function (v, ph) { s.lidKm = v; ch(ph); });
        C1.t = UI.ctrl(ctrls, { label: 'Clock (log)', min: 1e6, max: 4.54e9, log: true, value: s.tYr, unit: 'yr after formation', fmt: function (v) { return v >= 1e9 ? (v / 1e9).toFixed(2) + ' billion' : (v / 1e6).toFixed(0) + ' million'; } }, function (v, ph) { s.tYr = v; draw(); });
        if (mission.id === 'M1') { commitsEls.f = UI.commit(cm, 'Kelvin\'s age grows by a factor of', ['none', 'Myr', '%']); cm.appendChild(h('<div class="row"><b class="small">Verdict:</b><label class="switch"><input type="radio" name="vd" value="m"> still millions</label><label class="switch"><input type="radio" name="vd" value="b"> now billions</label></div>')); }
        if (mission.id === 'M2') commitsEls.share = UI.commit(cm, 'Radioactive share of today\'s heat flow', ['%', 'TW', 'none']);
        if (mission.id === 'M4') { C1.gr = UI.ctrl(extra, { label: 'Granite layer depth', min: 0, max: 6371, step: 0.1, fine: 0.1, value: s.graniteKm || 0, unit: 'km' }, function (v, ph) { s.graniteKm = v; draw(); }); commitsEls.d = UI.commit(cm, 'Deepest granite layer that fits 65 mW/m²', ['km', 'm', 'mW/m²']); }
      }
    }
    function ch(ph) { if (ph === 'commit') { changes++; lastValid = Object.assign({}, s); } draw(); }
    function fb(kind, msg) { fbEl.className = 'feedback ' + kind; fbEl.innerHTML = msg; }
    function readouts() {
      if (isK) { var r = kelvinRead(), age = r.ageYears;
        ro.innerHTML = '<div>κ = k/(ρc)<b>' + fmt(r.kappa, 3) + ' m²/s</b></div><div>Age from G<b>' + (isFinite(age) ? fmt(age / 1e6, 3) + ' Myr' : 'off the dial') + '</b></div><div>Gradient at clock<b>' + fmt(r.gradientKperKm, 3) + ' K/km</b></div><div>Cooled skin at clock<b>' + fmt(r.skinKm, 3) + ' km</b></div><div>Probe depth<b>' + probeZ.toFixed(1) + ' km</b></div><div>Heat flow k·G<b>' + fmt(r.heatFlowWm2, 3) + ' W/m²</b></div>';
      } else { var f = furnRead(), lamp = function (on, t) { return '<div style="border-color:' + (f.warming ? 'var(--bad)' : on ? 'var(--ok)' : 'var(--line)') + '">' + t + '<b>' + (f.warming ? 'RED' : on ? 'LIT' : 'off') + '</b></div>'; };
        ro.innerHTML = '<div>Heat flow today<b>' + fmt(f.TW, 3) + ' TW</b></div><div>Radioactive share<b>' + fmt(100 * f.radShare, 3) + '%</b></div>' + lamp(f.lampTW, 'Lamp: 47 TW ± 10%') + lamp(f.lamp4000, 'Lamp: rocks kept from 4.0 Ga') + lamp(f.lamp4400, 'Lamp: zircons + water by 4.4 Ga') + '<div>' + (s.flow ? 'Mantle today' : 'Kelvin age factor') + '<b>' + (s.flow ? fmt(f.mantleK, 4) + ' K' : (isFinite(f.ageFactor) ? '× ' + fmt(f.ageFactor, 3) : '∞')) + '</b></div>' + (mission.id === 'M4' ? '<div>Granite q = H d<b>' + fmt(2.5 * (s.graniteKm || 0), 4) + ' mW/m²</b></div>' : '');
        if (f.warming) fb('bad', 'Planet warming, not cooling. Check your budget.');
      }
    }
    function drawSphere(T, skinFrac, flow, sparks, frost) {
      var g = cvS.getContext('2d'), W = cvS.width, H = cvS.height, cx = W / 2, cy = H / 2 + 10, R = Math.min(W, H) * 0.42;
      g.fillStyle = '#060c26'; g.fillRect(0, 0, W, H);
      var hot = Math.max(0, Math.min(1, (T - 300) / 3700));
      var grad = g.createRadialGradient(cx, cy, 10, cx, cy, R); grad.addColorStop(0, 'rgba(255,' + Math.round(220 - 120 * hot) + ',90,1)'); grad.addColorStop(0.7, 'rgba(' + Math.round(150 + 100 * hot) + ',' + Math.round(70 + 40 * hot) + ',40,1)'); grad.addColorStop(1, '#3a1d24');
      g.fillStyle = grad; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
      var sk = Math.max(3, Math.min(R * 0.6, skinFrac * R)); g.strokeStyle = frost ? '#e8f6ff' : '#4fa3ff'; g.lineWidth = sk; g.beginPath(); g.arc(cx, cy, R - sk / 2, 0, 7); g.stroke();
      if (flow) { g.strokeStyle = 'rgba(255,200,120,.65)'; g.lineWidth = 3; var ph = RM ? 0 : (performance.now() / 900); for (var i = 0; i < 6; i++) { var a = i / 6 * 2 * Math.PI + ph * 0.2; g.beginPath(); g.ellipse(cx + Math.cos(a) * R * 0.45, cy + Math.sin(a) * R * 0.45, R * 0.18, R * 0.1, a, 0, 7); g.stroke(); } }
      if (sparks) { var Rr = L.rng(7); g.fillStyle = '#ffe39b'; for (var j = 0; j < sparks; j++) { var aa = Rr() * 7, rr = R * (0.2 + 0.78 * Rr()); g.fillRect(cx + Math.cos(aa) * rr, cy + Math.sin(aa) * rr, 3, 3); } }
      g.fillStyle = '#a8b3d8'; g.font = '15px system-ui'; g.textAlign = 'left'; g.fillText('blue band: cooled skin (drawn ×5)', 12, 22);
    }
    function drawProbe() {
      var pl = new UI.Plot(cvP, { xmin: 0, xmax: Math.max(1000, s.T0C * 1.05), ymin: 100, ymax: 0, xlabel: 'temperature (°C)', ylabel: 'depth (km)' });
      self._probe = pl; pl.clear();
      var k = kap(), tS = s.tYr * C.year_s;
      if (s.flow) pl.curve(function (x) { return x / s.T0C * C.flow_lid_km; }, '#ffd36b', 0, Math.min(s.T0C, C.mantle_flow_C));
      else { var g = pl.g; g.strokeStyle = '#ffd36b'; g.lineWidth = 2.5; g.beginPath(); for (var i = 0; i <= 100; i++) { var z = i, T = s.T0C * erf(z * 1e3 / (2 * Math.sqrt(k * tS))); i ? g.lineTo(pl.X(T), pl.Y(z)) : g.moveTo(pl.X(T), pl.Y(z)); } g.stroke(); }
      var sk = P.skin(k, tS) / 1e3; if (sk < 100) pl.line(0, sk, pl.o.xmax, sk, '#4fa3ff', 1.5, [6, 6]);
      var Tz = s.flow ? Math.min(probeZ / C.flow_lid_km, 1) * Math.min(s.T0C, C.mantle_flow_C) : s.T0C * erf(probeZ * 1e3 / (2 * Math.sqrt(k * tS)));
      pl.line(0, probeZ, pl.o.xmax, probeZ, '#ff7a6b', 2); pl.pt(Tz, probeZ, '#ff7a6b', 11, 'probe ' + probeZ.toFixed(1) + ' km');
      pl.drags = [{ hit: function (px, py) { return Math.abs(py - pl.Y(probeZ)) < 30; }, move: function (q) { probeZ = Math.max(0, Math.min(100, pl.iY(q.py))); draw(); }, end: function () { } }];
    }
    function erf(x) { var t = 1 / (1 + 0.3275911 * Math.abs(x)), y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return x >= 0 ? y : -y; }
    function drawHistory() {
      var f = furnRead(); var pl = new UI.Plot(cvP, { xmin: 1e6, xmax: 4.54e9, logx: true, ymin: 0, ymax: Math.max(80, Math.min(400, (f.curve.reduce(function (m, p) { return Math.max(m, p[1]); }, 0)) * 1.1)), xlabel: 'time since formation (yr, log)', ylabel: 'heat out (TW)' });
      pl.clear(); var c = f.curve; var g = pl.g; g.strokeStyle = '#ffd36b'; g.lineWidth = 2.5; g.beginPath(); c.forEach(function (p, i) { var x = Math.max(1e6, p[0]); i ? g.lineTo(pl.X(x), pl.Y(Math.min(pl.o.ymax, p[1]))) : g.moveTo(pl.X(x), pl.Y(Math.min(pl.o.ymax, p[1]))); }); g.stroke();
      pl.line(1e6, 47, 4.54e9, 47, '#7bd88f', 1.5, [6, 6]); pl.line(s.tYr, 0, s.tYr, pl.o.ymax, '#ff7a6b', 2);
      var H = c.length ? f : null;
      // income bar
      var Hn = (!s.noRad && s.radio !== 'off') ? L.furnaceH(4.54e9 - s.tYr, s.U_ppb, s.Th_ppb, s.K_ppm) / 1e12 : 0;
      g.fillStyle = 'rgba(242,169,59,.85)'; g.fillRect(pl.W - 70, pl.Y(Math.min(pl.o.ymax, Hn)), 22, pl.Y(0) - pl.Y(Math.min(pl.o.ymax, Hn))); g.fillStyle = '#a8b3d8'; g.font = '12px system-ui'; g.fillText('decay', pl.W - 59, pl.Y(0) + 14);
    }
    function draw() {
      if (isK) { var r = kelvinRead(); drawSphere(s.T0C + 273, r.skinKm / 6371 * 5, s.flow || s.toggle === 'flow', s.toggle === 'crust' ? 40 : 0); drawProbe(); }
      else { var f = furnRead(); self._lastMantle = f.mantleK; drawSphere(f.mantleK || 1000, 0.03, s.flow, (!s.noRad && s.radio !== 'off') ? (s.radio === 'crust' ? 30 : 80) : 0); drawHistory(); }
      readouts();
    }
    function pick(m) { mission = m; mb.draw(m); briefEl.innerHTML = '<b>' + m.id + ' · ' + esc(m.t) + (m.bonus ? ' · STORM MODE' : '') + '</b><br>' + esc(m.brief); reset(); }
    function reset(sd) { if (sd !== undefined) seed = sd; s = defaults(); s.flow = false; brkIn.checked = false; hints = 0; changes = 0; commits = 0; wrong = 0; tried = {}; probeZ = 30; lastValid = Object.assign({}, s); build(); fb('info', 'Change the inputs, then press CHECK.'); draw(); }
    brkIn.onchange = function () {
      if (isK) { s.flow = brkIn.checked; if (brkIn.checked) fb('info', 'This is John Perry\'s 1895 objection. Hold that thought until I.2.'); }
      else { s.noRad = brkIn.checked; if (brkIn.checked) { var r = furnRead(); fb('info', s.flow ? 'Flow on, no radioactivity: the planet survives, but today\'s heat flow is only ' + fmt(r.TW, 3) + ' TW. Both inputs matter.' : 'No radioactivity, no flow: the surface heat runs out in tens of millions of years. Exactly Kelvin\'s number.'); } }
      draw();
    };
    actions.addEventListener('click', function (e) { var a = e.target.getAttribute('data-a'); if (a === 'check') check(); if (a === 'hint') hint(); if (a === 'reset') reset(); });
    extra.addEventListener('click', function (e) { if (e.target.getAttribute('data-a') === 'm4commit') check(); });
    function hint() {
      hints++; var H = isK ? { M1: 'Start ≈ 3,871 °C, G ≈ 36.5 K/km, and κ ≈ 1.18 × 10⁻⁶ m²/s (k ≈ 3.54 with ρ 3,000, c 1,000).', M2: 'Read the gradient at 4.54 Gyr. Gradient ∝ ΔT, and ∝ 1/√κ.', M3: 'Try G near 20 K/km with κ near 1 × 10⁻⁶. The skin is √(κt).', M4: 'Which switch changes the physics, not just the numbers?' } : { M1: 'Granite crust adds H·d/k to the gradient. Only the rest counts as cooling, and age ∝ 1/G².', M2: 'Flow on, MANTLE radioactivity, then thin the lid until 47 TW.', M3: 'Keep less accretion heat (a few %) so the surface cools early; lid near 40 km.', M4: 'd = q / H. Mind the units: mW/m² ÷ µW/m³ = km.' };
      fb('info', 'Hint (costs your third star): ' + H[mission.id]);
    }
    function done(st, msg) { var ok = st > 0; fb(ok ? 'ok' : 'bad', msg + (ok ? ' <span class="stars">' + stars(st) + '</span>' : '')); if (ok) { root.RTPCH.win(st, { sub: sub, kind: 'toy', mission: mission.id }); mb.draw(mission); } return { pass: ok, stars: st, changes: changes }; }
    function unitBad(c, want) { return !UI.unitOK(c.u, want); }
    function check() {
      commits++;
      if (isK) {
        var r = kelvinRead(), t = TG.I1, M = mission.id;
        if (M === 'M1') { var c = commitsEls.age.get(); if (unitBad(c, 'Myr')) return done(0, 'Units, {LEARNER}.');
          var inputsOK = Math.abs(s.T0C - t.M1.T0C) / t.M1.T0C <= 0.03 && Math.abs(s.G - t.M1.GKkm) / t.M1.GKkm <= 0.03 && Math.abs(r.kappa - t.M1.kappa) / t.M1.kappa <= 0.10;
          var v = UI.toUnit(c.v, c.u, 'Myr'), err = Math.abs(v - t.M1.ageMyr) / t.M1.ageMyr;
          if (!inputsOK) return done(0, 'Those are not Kelvin\'s inputs yet. Check the start temperature, the gradient and κ against his desk card.');
          if (!(Math.abs(v - r.ageYears / 1e6) / (r.ageYears / 1e6) <= 0.03)) return done(0, 'Read the age off the readout: your commit does not match what the model says.');
          return done(UI.score({ err: err, tol3: 0.10, tol2: 0.10, tol1: 0.10, used: changes, par: t.M1.par, hints: hints }), err <= 0.1 ? 'Kelvin\'s own number: about ' + fmt(r.ageYears / 1e6, 3) + ' million years.' : 'Outside 10% of Kelvin\'s number.'); }
        if (M === 'M2') { var a = commitsEls.fT.get(), b = commitsEls.fK.get(), imp = cm.querySelector('[data-imp]').checked;
          if (unitBad(a, 'none') || unitBad(b, 'none')) return done(0, 'Units, {LEARNER}. A factor has no unit.');
          if (Math.abs(s.tYr - 4.54e9) / 4.54e9 > 0.02) return done(0, 'Drag the clock to 4.54 billion years first.');
          var fT = t.M2.measuredKkm / r.gradientKperKm, fK = fT * fT, e1 = Math.abs(a.v - fT) / fT, e2 = Math.abs(b.v - fK) / fK;
          if (e1 > 0.1 || e2 > 0.1) return done(0, 'Not yet. Gradient is proportional to ΔT and to 1/√κ. Model: ' + fmt(r.gradientKperKm, 3) + ' K/km vs 36.5 measured.');
          if (!imp) return done(0, 'Check: a start near 26,000 °C is hotter than the Sun\'s surface. Possible?');
          return done(commits <= t.M2.par && !hints ? 3 : commits <= t.M2.par + 2 ? 2 : 1, 'Factors ' + fmt(fT, 3) + ' and ' + fmt(fK, 3) + ': both impossible. Conduction alone cannot reach 4.54 billion years.'); }
        if (M === 'M3') { var sk = commitsEls.skin.get(); if (unitBad(sk, 'km')) return done(0, 'Units, {LEARNER}.');
          var ageM = r.ageYears / 1e6;
          if (Math.abs(s.T0C - 1200) > 25) return done(0, 'Start at 1,200 °C for this mission.');
          if (r.kappa < t.M3.kappaMin || r.kappa > t.M3.kappaMax || s.G < t.M3.GMin || s.G > t.M3.GMax) return done(0, 'κ and G must stay inside the measured ranges.');
          if (ageM < 20 || ageM > 40) return done(0, 'Age ' + fmt(ageM, 3) + ' Myr is outside Kelvin\'s 1897 window.');
          var trueSk = P.skin(r.kappa, r.ageYears * C.year_s) / 1e3, sv = sk.u === 'm' ? sk.v / 1000 : sk.v, e3 = Math.abs(sv - trueSk) / trueSk;
          if (e3 > t.M3.skinTol) return done(0, 'Move the clock to Kelvin\'s age, then put the probe at the bottom of the skin (blue dashed line).');
          return done(UI.score({ err: e3, tol3: 0.15, tol2: 0.15, tol1: 0.15, used: changes, par: t.M3.par, hints: hints }), 'Inside 20 to 40 Myr with a skin of about ' + fmt(trueSk, 3) + ' km.'); }
        if (M === 'M4') { if (s.toggle !== 'flow') { if (s.toggle && !tried['x' + s.toggle]) { tried['x' + s.toggle] = 1; } return done(0, s.toggle ? 'That switch still leaves the gradient far too gentle.' : 'Pick a switch first.'); }
          return done(wrong === 0 && !hints ? 3 : wrong <= 1 ? 2 : wrong <= 2 ? 1 : 0, wrong <= 2 ? 'Interior flow: the lid stays thin and the gradient stays steep for billions of years.' : 'Right switch, but more than 2 wrong tries. Reset and reason it out first.'); }
      } else {
        var f = furnRead(), M2 = mission.id, tg = TG.I2;
        if (M2 === 'M1') { var cf = commitsEls.f.get(), vd = (cm.querySelector('input[name=vd]:checked') || {}).value; if (unitBad(cf, 'none')) return done(0, 'Units, {LEARNER}. A factor has no unit.');
          if (s.flow || s.radio !== 'crust') return done(0, 'Conduction only, with radioactivity in the CRUST.');
          var e = Math.abs(cf.v - f.ageFactor) / f.ageFactor; if (e > tg.M1.tol) return done(0, 'Read the factor again: the crust\'s heat steepens the gradient, so less of it is cooling.');
          if (vd !== 'm') return done(0, 'About ' + fmt(f.kelvinAgeMyr, 3) + ' Myr. Millions or billions?');
          return done(UI.score({ err: e, tol3: 0.25, tol2: 0.25, tol1: 0.25, used: changes, par: tg.M1.par, hints: hints }), 'Kelvin × ' + fmt(f.ageFactor, 3) + ' ≈ ' + fmt(f.kelvinAgeMyr, 3) + ' Myr. Still millions: a refill alone isn\'t enough.'); }
        if (M2 === 'M2') { var sh = commitsEls.share.get(); if (unitBad(sh, '%')) return done(0, 'Units, {LEARNER}.');
          var bulk = Math.abs(s.U_ppb - 20) <= 2 && Math.abs(s.Th_ppb - 80) <= 8 && Math.abs(s.K_ppm - 240) <= 24;
          if (!s.flow || s.radio !== 'mantle' || !bulk) return done(0, 'Flow on, radioactivity spread through the MANTLE, and bulk-Earth pucks.');
          if (!f.lampTW) return done(0, 'Today\'s heat flow is ' + fmt(f.TW, 3) + ' TW. Aim for 47 ± 4.7.');
          var e2b = Math.abs(sh.v - 100 * f.radShare); if (e2b > tg.M2.shareTolPts) return done(0, 'Share = decay heat ÷ heat out. Read both.');
          return done(UI.score({ err: 0, tol3: 1, tol2: 1, tol1: 1, used: changes, par: tg.M2.par, hints: hints }), fmt(f.TW, 3) + ' TW with ' + fmt(100 * f.radShare, 2) + '% from decay. About half.'); }
        if (M2 === 'M3') { if (f.warming) return done(0, 'Planet warming, not cooling. Check your budget.'); if (!(f.lampTW && f.lamp4000 && f.lamp4400)) return done(0, 'Lamps lit: ' + [f.lampTW ? '47 TW' : '', f.lamp4000 ? '4.0 Ga rocks' : '', f.lamp4400 ? '4.4 Ga water' : ''].filter(Boolean).join(', ') + '. Not all three yet.');
          return done(UI.score({ err: 0, tol3: 1, tol2: 1, tol1: 1, used: changes, par: tg.M3.par, hints: hints, slack: 3 }), 'All three lamps in one run.'); }
        if (M2 === 'M4') { var dd = commitsEls.d.get(); if (unitBad(dd, 'km')) return done(0, 'Units, {LEARNER}.'); var e4 = Math.abs(dd.v - tg.M4.d_km) / tg.M4.d_km; if (e4 > tg.M4.tol) return done(0, 'q = H d. 65 mW/m² from 2.5 µW/m³ means how many km?');
          return done(hints ? 2 : 3, 'About ' + fmt(tg.M4.d_km, 3) + ' km. A whole planet of granite would melt itself: the heat makers must sit in a thin crust.'); }
      }
    }
    var api = {
      reset: function (sd) { reset(sd || 1); return true; },
      set: function (o) { o = o || {}; if (isK) { if (o.T0C !== undefined) s.T0C = o.T0C; if (o.k !== undefined) s.k = o.k; if (o.rho !== undefined) s.rho = o.rho; if (o.c !== undefined) s.c = o.c; if (o.G !== undefined) s.G = o.G; if (o.toggles) { s.toggle = o.toggles; } if (o.flow !== undefined) s.flow = o.flow; } else { Object.keys(o).forEach(function (k) { if (k !== 'mode') s[k] = o[k]; }); }
        changes++; build(); if (!isK && self._paintSeg) self._paintSeg(); draw(); return api.read(); },
      runTo: function (y) { s.tYr = y; if (C1.t) C1.t.set(y, true); draw(); return api.read(); },
      read: function () { if (isK) { var r = kelvinRead(); return { ageYears: r.ageYears, gradientKperKm: r.gradientKperKm, skinKm: r.skinKm, heatFlowWm2: r.heatFlowWm2 }; } var f = furnRead(); return { TW: f.TW, radShare: f.radShare, mantleK: f.mantleK, lamp4000: f.lamp4000, lamp4400: f.lamp4400, lampTW: f.lampTW, ageFactor: f.ageFactor }; },
      mission: function (id) { if (id && id !== mission.id) pick(MISS.filter(function (m) { return m.id === id; })[0]); return check(); },
      pick: function (id) { pick(MISS.filter(function (m) { return m.id === id; })[0]); },
      current: function () { return mission.id; },
      answers: function () { var t = TG; if (isK) return '<p><b>M1</b> start 3,871 °C, G 36.45 K/km, k 3.54 (ρ 3,000, c 1,000) → <b>' + fmt(t.I1.M1.ageMyr, 3) + ' Myr</b>.</p><p><b>M2</b> clock 4.54 Gyr → gradient ' + fmt(t.I1.M2.gradKkm, 3) + ' K/km; factors <b>' + fmt(t.I1.M2.dTfactor, 3) + '</b> and <b>' + fmt(t.I1.M2.kappaFactor, 3) + '</b>, both impossible.</p><p><b>M3</b> 1,200 °C, κ 1.0 × 10⁻⁶ (k 3.0), G 20 → 36.3 Myr; probe at the skin ≈ 33.9 km.</p><p><b>M4</b> Interior flows (27 K/km).</p>'; return '<p><b>M1</b> radioactivity CRUST → factor <b>' + fmt(t.I2.M1.factor, 3) + '</b>, still millions.</p><p><b>M2/M3</b> flow on, MANTLE, pucks 20/80/240, lid 40 km, accretion kept 5%, no iron sink → ' + fmt(L.furnaceRun(L.FURNACE_REF.winSolution).TW, 3) + ' TW, share ' + fmt(100 * L.furnaceRun(L.FURNACE_REF.winSolution).radShare, 3) + '%, all lamps.</p><p><b>M4</b> <b>' + fmt(t.I2.M4.d_km, 3) + ' km</b>.</p>'; },
      solve: function () {
        var M = mission.id;
        if (isK) {
          if (M === 'M1') { s.T0C = TG.I1.M1.T0C; s.G = TG.I1.M1.GKkm; s.rho = 3000; s.c = 1000; s.k = TG.I1.M1.kappa * 3e6; build(); draw(); commitsEls.age.set((kelvinRead().ageYears / 1e6).toFixed(2), 'Myr'); }
          if (M === 'M2') { s.T0C = TG.I1.M1.T0C; s.G = TG.I1.M1.GKkm; s.rho = 3000; s.c = 1000; s.k = TG.I1.M1.kappa * 3e6; s.tYr = 4.54e9; build(); draw(); var fT = TG.I1.M2.measuredKkm / kelvinRead().gradientKperKm; commitsEls.fT.set(fT.toFixed(3), 'none'); commitsEls.fK.set((fT * fT).toFixed(2), 'none'); cm.querySelector('[data-imp]').checked = true; }
          if (M === 'M3') { s.T0C = 1200; s.k = 3.0; s.rho = 3000; s.c = 1000; s.G = 20; build(); var r = kelvinRead(); s.tYr = r.ageYears; probeZ = P.skin(r.kappa, r.ageYears * C.year_s) / 1e3; build(); draw(); commitsEls.skin.set(probeZ.toFixed(1), 'km'); }
          if (M === 'M4') { s.toggle = 'flow'; tried.flow = 1; draw(); }
        } else {
          if (M === 'M1') { s.radio = 'crust'; s.flow = false; build(); if (self._paintSeg) self._paintSeg(); draw(); commitsEls.f.set(furnRead().ageFactor.toFixed(2), 'none'); var rr = cm.querySelector('input[value=m]'); if (rr) rr.checked = true; }
          if (M === 'M2' || M === 'M3') { Object.assign(s, L.FURNACE_REF.winSolution); build(); if (self._paintSeg) self._paintSeg(); draw(); if (commitsEls.share) commitsEls.share.set((100 * furnRead().radShare).toFixed(1), '%'); }
          if (M === 'M4') { s.graniteKm = TG.I2.M4.d_km; build(); draw(); commitsEls.d.set(TG.I2.M4.d_km.toFixed(1), 'km'); }
        }
        var res = check(); return res;
      }
    };
    pick(mission);
    if (!RM && (isK || !isK)) { var raf = function () { if (box.isConnected && (s.flow || s.toggle === 'flow') && !document.hidden && box.offsetParent) drawSphere(isK ? s.T0C + 273 : (self._lastMantle || 1000), isK ? kelvinRead().skinKm / 6371 * 5 : 0.03, true, 0); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
    return api;
  }
  root.RTPToys = { CoolingBall: CoolingBall };

  /* ================= HALF-LIFE CLOCK ================= */
  function HalfLife(box, mode, sub) {
    var self = {}, isZ = mode === 'zircon', seed = 1, s, hints = 0, adj = 0, mission, fbEl, Z, placed, leakFlag, runs, tally, lastFitBeforeBlank;
    var MISS = isZ ? [
      { id: 'M1', t: 'Read the Stopwatch', brief: 'One grain, one clock (²³⁸U). Set the ²³⁸U half-life dial, scrub time until the simulated ratio matches the measured ratio, and commit the age with units. Par 4 adjustments.' },
      { id: 'M2', t: 'Two Clocks', brief: 'Same grain, both clocks. Set both half-life dials, find the single time where both ratios match, commit the age and confirm "concordant". Par 5.' },
      { id: 'M3', t: 'The Leaky Grain', brief: 'Three grains; one is cracked and lost lead. Drag all three chips onto the two-clock plot, drag the leaker\'s lead-loss arrow back toward the curve, and commit the age from the two good grains (± 1%). Par 6.' },
      { id: 'M4', t: "Holmes's Handicap", bonus: true, brief: 'BONUS: Before 1935 nobody could tell ²³⁵U from ²³⁸U. Switch on LUMPED, date the grain with one "uranium" clock, and commit how far off it is and which clock biases it, in which direction.' }
    ] : [
      { id: 'M1', t: 'Find the Blank', brief: 'Drag clean-up cards onto the lab floor plan, RUN BLANK, and subtract it. Get Canyon Diablo\'s starting ratios within ± 2% of 9.307 and 10.294. Dusty\'s tally of blank readings is pre-loaded (and correct). Par 3 cards.' },
      { id: 'M2', t: 'One Line', brief: 'Fit the isochron through the four meteorites (drag the two gold handles) and commit the age ± 1%. Clean first, measure second. Par 5 line adjustments.' },
      { id: 'M3', t: 'Same Birthday', brief: 'Add Earth\'s ocean-sediment lead. It must sit on the meteorite line. Commit Earth\'s age with an error bar and the sentence. Par: budget 8 units.' },
      { id: 'M4', t: 'The 1950s Budget', bonus: true, brief: 'BONUS: Half the budget (5 units) and a dirtier lab. Find the cheapest set of cards that still gets the age within ± 1%, and commit which single source matters most.' }
    ];
    mission = MISS[0];
    box.innerHTML = '';
    var top = h('<div></div>'); box.appendChild(top);
    var mb = UI.missionBar(top, MISS, mission, function (m) { pick(m); }, function (id) { return root.RTPStore.toyStars(1, sub, id); });
    var briefEl = h('<div class="brief"></div>'); top.appendChild(briefEl);
    var grid = h('<div class="toy"><div class="lcol"></div><div class="rcol"></div></div>'); box.appendChild(grid);
    var lcol = grid.querySelector('.lcol'), rcol = grid.querySelector('.rcol');
    var cvA = h('<canvas width="640" height="400"></canvas>'); lcol.appendChild(cvA);
    var cvB = h('<canvas width="640" height="420" style="margin-top:10px"></canvas>'); lcol.appendChild(cvB);
    var chipsEl = h('<div class="chips" style="margin-top:8px"></div>'); lcol.appendChild(chipsEl);
    var ro = h('<div class="readouts"></div>'); rcol.appendChild(ro);
    var ctrls = h('<div></div>'); rcol.appendChild(ctrls);
    var cm = h('<div></div>'); rcol.appendChild(cm);
    var actions = h('<div class="row"><button class="btn primary" data-a="check">CHECK</button><button class="btn" data-a="hint">HINT</button><button class="btn ghost" data-a="reset">RESET</button></div>'); rcol.appendChild(actions);
    fbEl = h('<div class="feedback info" aria-live="polite"></div>'); rcol.appendChild(fbEl);
    var brk = h('<label class="switch"><input type="checkbox"> <b>Break One Rule:</b>&nbsp;' + (isZ ? 'Let the crystal accept lead' : 'Open the lab door') + '</label>'); rcol.appendChild(brk);
    var brkIn = brk.querySelector('input'), CT = {}, CE = {}, plotB, line;
    function fb(kind, msg) { fbEl.className = 'feedback ' + kind; fbEl.innerHTML = msg; }
    function defaults() { return isZ ? { tYr: 1e9, th8: 0, th5: 0, lumped: false, acceptLead: false, grain: 0 } : { cards: [], blankSub: 0, doorOpen: false, dirty: false, ran: false }; }
    function grains() { return L.zirconGrains(seed, { acceptLead: s.acceptLead }); }
    function target() { var g = Z.grains; if (mission.id === 'M3') return Z.goodAge; var gi = g[firstGood()]; return gi.tTrue; }
    function firstGood() { for (var i = 0; i < 3; i++) if (!Z.grains[i].leaky) return i; return 0; }
    function simR(th, t) { return th ? Math.pow(2, t / th) - 1 : NaN; }
    /* ---- zircon ---- */
    function zBuild() {
      ctrls.innerHTML = ''; cm.innerHTML = ''; chipsEl.innerHTML = ''; CT = {}; CE = {};
      CT.t = UI.ctrl(ctrls, { label: 'Time scrubber', min: 0, max: 5e9, step: 1e6, fine: 1e6, value: s.tYr, unit: '', fmt: function (v) { return (v / 1e9).toFixed(3) + ' billion yr'; } }, function (v, ph) { s.tYr = v; if (ph === 'commit') adj++; draw(); });
      CT.h8 = UI.ctrl(ctrls, { label: '²³⁸U half-life dial', min: 0.1e9, max: 10e9, step: 1e6, fine: 1e6, value: s.th8 || 1e9, fmt: function (v) { return s.th8 ? (v / 1e9).toFixed(3) + ' billion yr' : '— not set (drag to set)'; } }, function (v, ph) { if (Math.abs(v - C.thalf_U238) / C.thalf_U238 < 0.02) { v = C.thalf_U238; CT.h8.set(v, true); } s.th8 = v; if (ph === 'commit') adj++; draw(); });
      if (mission.id !== 'M1') CT.h5 = UI.ctrl(ctrls, { label: '²³⁵U half-life dial', min: 0.1e9, max: 10e9, step: 1e6, fine: 1e6, value: s.th5 || 1e9, fmt: function (v) { return s.th5 ? (v / 1e9).toFixed(4) + ' billion yr' : '— not set (drag to set)'; } }, function (v, ph) { if (Math.abs(v - C.thalf_U235) / C.thalf_U235 < 0.02) { v = C.thalf_U235; CT.h5.set(v, true); } s.th5 = v; if (ph === 'commit') adj++; draw(); });
      CE.age = UI.commit(cm, mission.id === 'M4' ? 'Lumped age minus true age' : 'Age', ['Myr', 'Gyr', 'yr', 'km', '%']);
      if (mission.id === 'M2') cm.appendChild(h('<label class="switch"><input type="checkbox" data-conc> Both clocks agree: concordant</label>'));
      if (mission.id === 'M4') { cm.appendChild(h('<div><div class="row"><label class="switch"><input type="checkbox" data-lump> LUMPED uranium clock</label></div><div class="row"><b class="small">Biased by:</b><label class="switch"><input type="radio" name="bc" value="235"> ²³⁵U (fast)</label><label class="switch"><input type="radio" name="bc" value="238"> ²³⁸U (slow)</label></div><div class="row"><b class="small">Direction:</b><label class="switch"><input type="radio" name="bd" value="old"> too old</label><label class="switch"><input type="radio" name="bd" value="young"> too young</label></div></div>')); cm.querySelector('[data-lump]').onchange = function (e) { s.lumped = e.target.checked; draw(); }; }
      if (mission.id === 'M3') { Z.grains.forEach(function (g, i) { var c = h('<button class="chip" type="button">Grain ' + 'ABC'[i] + (g.leaky ? ' (cracked)' : '') + '</button>'); if (placed[i]) c.classList.add('placed'); UI.dragChip(c, function (t, ev) { if (t !== cvB) { fb('info', 'Drop the chip on the two-clock plot.'); return; } var q = plotB.ev(ev), x = plotB.iX(q.px), y = plotB.iY(q.py); var ex = Math.abs(plotB.X(x) - plotB.X(g.r207_235)), ey = Math.abs(plotB.Y(y) - plotB.Y(g.r206_238)); if (ex < 40 && ey < 40) { placed[i] = true; c.classList.add('placed'); adj++; fb('ok', 'Grain ' + 'ABC'[i] + ' placed at its two measured ratios.'); } else fb('bad', 'Not where its ratios put it: x is ²⁰⁷Pb/²³⁵U = ' + fmt(g.r207_235, 3) + ', y is ²⁰⁶Pb/²³⁸U = ' + fmt(g.r206_238, 3) + '.'); draw(); }); chipsEl.appendChild(c); }); }
      var gi = mission.id === 'M3' ? null : Z.grains[firstGood()];
      if (gi) chipsEl.appendChild(h('<div class="small muted">Measured grain: ²⁰⁶Pb/²³⁸U = <b>' + fmt(gi.r206_238, 5) + '</b>, ²⁰⁷Pb/²³⁵U = <b>' + fmt(gi.r207_235, 5) + '</b></div>'));
    }
    function zDraw() {
      var g = cvA.getContext('2d'), W = cvA.width, H = cvA.height; g.fillStyle = '#060b1f'; g.fillRect(0, 0, W, H);
      var th = s.lumped ? C.thalf_U238 : s.th8, frac = th ? Math.pow(0.5, s.tYr / th) : 1, Rr = L.rng(seed + 99), n = 20, cell = Math.min((W - 220) / n, (H - 20) / n);
      for (var i = 0; i < n * n; i++) { var u = Rr(), x = 10 + (i % n) * cell, y = 10 + Math.floor(i / n) * cell, parent = u < frac; g.fillStyle = parent ? '#ffd36b' : '#3b4a86'; g.beginPath(); g.arc(x + cell / 2, y + cell / 2, cell * 0.36, 0, 7); g.fill(); }
      // two ratio bars
      var gi = Z.grains[mission.id === 'M3' ? 0 : firstGood()], bx = W - 190;
      [['²⁰⁶Pb/²³⁸U', simR(s.lumped ? C.thalf_U238 : s.th8, s.tYr), gi.r206_238, 1.5], ['²⁰⁷Pb/²³⁵U', simR(s.th5, s.tYr), gi.r207_235, 60]].forEach(function (b, k) { if (mission.id === 'M1' && k === 1) return; var x = bx + k * 90, top = 30, hh = H - 70; g.strokeStyle = '#2c3d78'; g.strokeRect(x, top, 40, hh); var v = isFinite(b[1]) ? Math.min(1, b[1] / b[3]) : 0; g.fillStyle = '#f2a93b'; g.fillRect(x, top + hh * (1 - v), 40, hh * v); var mv = Math.min(1, b[2] / b[3]); g.strokeStyle = '#7bd88f'; g.lineWidth = 3; g.beginPath(); g.moveTo(x - 6, top + hh * (1 - mv)); g.lineTo(x + 46, top + hh * (1 - mv)); g.stroke(); g.fillStyle = '#a8b3d8'; g.font = '12px system-ui'; g.textAlign = 'center'; g.fillText(b[0], x + 20, H - 22); g.fillText(isFinite(b[1]) ? fmt(b[1], 3) : '—', x + 20, H - 8); });
      // concordia plot
      plotB = new UI.Plot(cvB, { xmin: 0, xmax: 60, ymin: 0, ymax: 1.1, xlabel: '²⁰⁷Pb*/²³⁵U', ylabel: '²⁰⁶Pb*/²³⁸U' }); plotB.clear();
      plotB.curve(function (x) { var t = Math.log(1 + x) / C.lambda_U235; return Math.exp(C.lambda_U238 * t) - 1; }, '#5fd1c8', 0, 60, 300);
      for (var tt = 1e9; tt <= 4.5e9; tt += 1e9) plotB.pt(P.r207(tt), P.r206(tt), '#5fd1c8', 4, (tt / 1e9) + ' Gyr');
      if (isFinite(simR(s.th5, s.tYr)) && isFinite(simR(s.th8, s.tYr))) plotB.pt(simR(s.th5, s.tYr), simR(s.th8, s.tYr), '#ffd36b', 9, 'scrubber');
      if (mission.id === 'M3') { Z.grains.forEach(function (gg, i) { if (!placed[i]) return; plotB.pt(gg.r207_235, gg.r206_238, gg.leaky ? '#ff7a6b' : '#eef2ff', 9, 'ABC'[i]); if (leakFlag[i]) { var t2 = gg.tTrue; plotB.line(gg.r207_235, gg.r206_238, P.r207(t2), P.r206(t2), '#ff7a6b', 3, [8, 5]); } });
        plotB.drags = [{ hit: function (px, py) { self._drag = -1; Z.grains.forEach(function (gg, i) { if (placed[i] && Math.hypot(px - plotB.X(gg.r207_235), py - plotB.Y(gg.r206_238)) < 28) self._drag = i; }); return self._drag >= 0; }, move: function (q) { self._end = q; }, end: function (q) { var i = self._drag, gg = Z.grains[i], dx = plotB.iX(q.px) - gg.r207_235, dy = plotB.iY(q.py) - gg.r206_238; adj++; if (dx > 0 && dy > 0) { leakFlag[i] = true; fb(gg.leaky ? 'ok' : 'bad', gg.leaky ? 'Lead-loss arrow: lead escaped, so the grain read too young. Back to the curve.' : 'That grain sits on the curve: nothing leaked.'); } else fb('info', 'Drag the arrow AWAY from the origin, back toward the curve.'); draw(); } }]; }
    }
    function zRead() { var th = s.lumped ? C.thalf_U238 : s.th8; return { r206: simR(th, s.tYr), r207: simR(s.th5, s.tYr) }; }
    /* ---- clean room ---- */
    var FLOOR = { air: { x: 0.18, y: 0.25, n: 'air' }, dust: { x: 0.75, y: 0.3, n: 'dust' }, glass: { x: 0.35, y: 0.7, n: 'glassware' }, reagents: { x: 0.62, y: 0.72, n: 'reagents' }, people: { x: 0.5, y: 0.45, n: 'people' } };
    function budget() { return (mission.id === 'M4') ? TG.I4.budgetM4 : TG.I4.budget; }
    function spent() { return s.cards.reduce(function (a, id) { return a + L.CLEAN.cards.filter(function (c) { return c.id === id; })[0].cost; }, 0); }
    function meas() { return L.cleanMeasure(seed, s.cards, s.dirty, s.doorOpen, runs || 1); }
    function corr() { return L.cleanCorrect(meas(), s.blankSub); }
    function cheapestM4() { var cs = L.CLEAN.cards, best = null, r = runs + 1; for (var mask = 0; mask < (1 << cs.length); mask++) { var ids = [], cost = 0; cs.forEach(function (c, i) { if (mask >> i & 1) { ids.push(c.id); cost += c.cost; } }); if (cost > TG.I4.budgetM4) continue; var bm = L.runBlankMeasure(seed, ids, true, false, r), f = L.lsq(L.cleanCorrect(L.cleanMeasure(seed, ids, true, false, r), bm).slice(0, 4)), e = Math.abs(P.slopeToAge(f.slope) - TG.I4.tTrue) / TG.I4.tTrue; if (e <= 0.01 && (!best || cost < best.cost || cost === best.cost && ids.length < best.ids.length)) best = { ids: ids, cost: cost, blank: bm }; } return best || { ids: ['acid', 'wash'], cost: 5, blank: L.cleanBlank(['acid', 'wash'], true, false), avg: true }; }
    function cBuild() {
      ctrls.innerHTML = ''; cm.innerHTML = ''; chipsEl.innerHTML = ''; CT = {}; CE = {};
      L.CLEAN.cards.forEach(function (cd) { var c = h('<button class="chip" type="button">' + esc(cd.name) + ' · ' + cd.cost + 'u</button>'); if (s.cards.indexOf(cd.id) >= 0) c.classList.add('placed'); UI.dragChip(c, function (t) { if (t !== cvA) { fb('info', 'Drop the card on the lab floor plan.'); return; } if (s.cards.indexOf(cd.id) >= 0) return; if (spent() + cd.cost > budget()) { fb('bad', 'Over budget (' + budget() + ' units).'); return; } s.cards.push(cd.id); c.classList.add('placed'); draw(); }); chipsEl.appendChild(c); });
      chipsEl.appendChild(h('<button class="btn ghost" type="button" data-a="clearcards">REMOVE CARDS</button>'));
      ctrls.appendChild(h('<div class="row"><button class="btn gold" type="button" data-a="blank">RUN BLANK</button><span class="small muted tal"></span></div>'));
      CT.sub = UI.ctrl(ctrls, { label: 'Blank subtraction', min: 0, max: 300, step: 0.1, fine: 0.1, value: s.blankSub, unit: 'ng' }, function (v, ph) { s.blankSub = v; draw(); });
      CE.age = UI.commit(cm, mission.id === 'M1' ? 'Canyon Diablo ²⁰⁶Pb/²⁰⁴Pb' : 'Age from the slope', mission.id === 'M1' ? ['none', 'ng', 'Gyr'] : ['Gyr', 'Myr', 'yr', 'ng']);
      if (mission.id === 'M1') CE.y = UI.commit(cm, 'Canyon Diablo ²⁰⁷Pb/²⁰⁴Pb', ['none', 'ng', 'Gyr']);
      if (mission.id === 'M3') { CE.err = UI.commit(cm, 'Error bar ±', ['Myr', 'Gyr', 'yr']); cm.appendChild(h('<label class="switch"><input type="checkbox" data-sent> Earth formed with the meteorites.</label>')); }
      if (mission.id === 'M4') cm.appendChild(h('<div class="row"><b class="small">Source that matters most:</b><select class="unit" data-src style="max-width:200px"><option value="">pick…</option><option value="air">air</option><option value="dust">dust</option><option value="glass">glassware</option><option value="reagents">reagents</option><option value="people">people</option></select></div>'));
    }
    function cDraw() {
      var g = cvA.getContext('2d'), W = cvA.width, H = cvA.height; g.fillStyle = '#060b1f'; g.fillRect(0, 0, W, H); g.strokeStyle = '#2c3d78'; g.lineWidth = 3; g.strokeRect(20, 20, W - 40, H - 40);
      g.fillStyle = s.doorOpen ? '#ff7a6b' : '#2c3d78'; g.fillRect(W - 24, H / 2 - 30, 8, 60);
      var by = L.cleanBlankBySource(s.cards, s.dirty);
      Object.keys(FLOOR).forEach(function (k) { var f = FLOOR[k], r = 8 + Math.sqrt(by[k] * (s.doorOpen ? 20 : 1)) * 7; var gr = g.createRadialGradient(f.x * W, f.y * H, 2, f.x * W, f.y * H, r); gr.addColorStop(0, 'rgba(255,122,107,.9)'); gr.addColorStop(1, 'rgba(255,122,107,0)'); g.fillStyle = gr; g.beginPath(); g.arc(f.x * W, f.y * H, r, 0, 7); g.fill(); g.fillStyle = '#eef2ff'; g.font = '14px system-ui'; g.textAlign = 'center'; g.fillText(f.n + ' ' + by[k].toFixed(1) + ' ng', f.x * W, f.y * H + 5); });
      g.fillStyle = '#ffd36b'; g.font = 'bold 15px system-ui'; g.textAlign = 'left'; g.fillText('Budget ' + spent() + ' / ' + budget() + ' units', 30, 44);
      var pts = corr(), showSed = mission.id === 'M3';
      plotB = new UI.Plot(cvB, { xmin: 5, xmax: 60, ymin: 5, ymax: 42, xlabel: '²⁰⁶Pb/²⁰⁴Pb', ylabel: '²⁰⁷Pb/²⁰⁴Pb' }); plotB.clear();
      plotB.pt(C.CDT_206_204, C.CDT_207_204, 'rgba(95,209,200,.35)', 14);
      pts.forEach(function (p, i) { if (i === 4 && !showSed) return; plotB.pt(p.x, p.y, i === 4 ? '#7bd88f' : '#eef2ff', 8, i === 0 ? 'Canyon Diablo' : i === 4 ? 'Earth (sediment)' : ''); });
      if (mission.id !== 'M1') { line.draw(); }
      plotB.drags = mission.id !== 'M1' ? lineDrags : [];
      var tl = ctrls.querySelector('.tal'); if (tl) tl.textContent = tally.length ? 'Blank runs (Dusty\'s tally): ' + tally.map(function (v) { return v.toFixed(1); }).join(', ') + ' ng' : 'No blank run yet.';
    }
    var lineDrags = [];
    function cRead() { var sl = line ? line.slope() : NaN; return { slope: sl, ageYears: P.slopeToAge(sl), blankNg: L.cleanBlank(s.cards, s.dirty, s.doorOpen), budget: spent() }; }
    function readouts() {
      if (isZ) { var r = zRead(); ro.innerHTML = '<div>Sim ²⁰⁶Pb/²³⁸U<b>' + (isFinite(r.r206) ? fmt(r.r206, 4) : '—') + '</b></div><div>Sim ²⁰⁷Pb/²³⁵U<b>' + (isFinite(r.r207) ? fmt(r.r207, 4) : '—') + '</b></div><div>Time<b>' + (s.tYr / 1e9).toFixed(3) + ' Gyr</b></div><div>Adjustments<b>' + adj + '</b></div>'; }
      else { var c = cRead(), p0 = corr()[0]; ro.innerHTML = '<div>CD ²⁰⁶/²⁰⁴ corrected<b>' + p0.x.toFixed(3) + '</b></div><div>CD ²⁰⁷/²⁰⁴ corrected<b>' + p0.y.toFixed(3) + '</b></div><div>Line slope<b>' + (mission.id === 'M1' ? '—' : c.slope.toFixed(4)) + '</b></div><div>Slope → age dial<b>' + (mission.id === 'M1' ? '—' : (c.ageYears / 1e9).toFixed(3) + ' Gyr') + '</b></div>'; }
    }
    function build() { if (isZ) zBuild(); else cBuild(); }
    function draw() { if (isZ) zDraw(); else cDraw(); readouts(); }
    function pick(m) { mission = m; mb.draw(m); briefEl.innerHTML = '<b>' + m.id + ' · ' + esc(m.t) + (m.bonus ? ' · STORM MODE' : '') + '</b><br>' + esc(m.brief); reset(); }
    function reset(sd) {
      if (sd !== undefined) seed = sd; s = defaults(); brkIn.checked = false; hints = 0; adj = 0; placed = [false, false, false]; leakFlag = [false, false, false]; runs = 0; tally = []; lastFitBeforeBlank = false;
      if (!isZ) { s.dirty = mission.id === 'M4'; var pl = new UI.Plot(cvB, { xmin: 5, xmax: 60, ymin: 5, ymax: 42 }); plotB = pl; line = UI.LineFit(pl, { x1: 10, y1: 12, x2: 55, y2: 36 }, function (ph) { if (ph === 'end') { adj++; if (s.blankSub === 0) lastFitBeforeBlank = true; } draw(); }); lineDrags = pl.drags; tally = [L.runBlankMeasure(seed, [], s.dirty, false, 101), L.runBlankMeasure(seed, [], s.dirty, false, 102)]; }
      Z = isZ ? grains() : null; build(); fb('info', 'Work the controls, then press CHECK.'); draw();
    }
    brkIn.onchange = function () { if (isZ) { s.acceptLead = brkIn.checked; Z = grains(); if (brkIn.checked) fb('info', 'Every grain now starts with lead inside, so every age comes out too old by hundreds of millions of years. This is why Dusty\'s crystal failed.'); }
      else { s.doorOpen = brkIn.checked; runs++; if (brkIn.checked) fb('info', 'Door open: 1950s contamination is back. Points scatter, the line tilts, and the age drifts by hundreds of millions of years, differently every run.'); } build(); draw(); };
    actions.addEventListener('click', function (e) { var a = e.target.getAttribute('data-a'); if (a === 'check') check(); if (a === 'hint') hint(); if (a === 'reset') reset(); });
    rcol.addEventListener('click', function (e) { var a = e.target.getAttribute && e.target.getAttribute('data-a'); if (a === 'blank') { runs++; s.ran = true; var b = L.runBlankMeasure(seed, s.cards, s.dirty, s.doorOpen, runs); tally.push(b); fb('info', 'Procedure blank: ' + b.toFixed(2) + ' ng of lead with no sample at all.'); draw(); } });
    lcol.addEventListener('click', function (e) { if (e.target.getAttribute && e.target.getAttribute('data-a') === 'clearcards') { s.cards = []; build(); draw(); } });
    function hint() { hints++; var H = isZ ? { M1: 'Snap the ²³⁸U dial to 4.468 billion years, then scrub until the gold bar meets the green line.', M2: 'Set ²³⁵U to 0.7038 billion years. At the right time both bars hit their lines together.', M3: 'The cracked grain sits below the curve. Good grains: average their ages.', M4: 'Lumped uses ²³⁸U\'s half-life for all the lead, but ²³⁵U makes lead six times faster.' } : { M1: 'Cards cut the blank; RUN BLANK measures what is left; set the subtraction to that reading.', M2: 'Subtract the blank first, then lay the line through the four meteorite points.', M3: 'Earth\'s sediment should fall on the same line. Error bar: try ±0.05 Gyr.', M4: 'Re-distilling the acids kills the biggest source.' }; fb('info', 'Hint (costs your third star): ' + H[mission.id]); }
    function done(st, msg) { var ok = st > 0; fb(ok ? 'ok' : 'bad', msg + (ok ? ' <span class="stars">' + stars(st) + '</span>' : '')); if (ok) { root.RTPCH.win(st, { sub: sub, kind: 'toy', mission: mission.id }); mb.draw(mission); } return { pass: ok, stars: st, adjustments: adj }; }
    function check() {
      var M = mission.id, tg = TG.I3;
      if (isZ) {
        var c = CE.age.get();
        if (!s.th8 || (M !== 'M1' && M !== 'M4' && !s.th5)) return done(0, 'A clock with no tick rate is a rock.');
        if (M === 'M4') { if (!s.lumped) return done(0, 'Switch on LUMPED first.'); if (!UI.unitOK(c.u, 'Myr')) return done(0, 'Units, {LEARNER}.'); var gi = Z.grains[firstGood()], la = L.lumpedAge(gi.tTrue), off = (la - gi.tTrue) / 1e6, v = UI.toUnit(c.v, c.u, 'Myr'), bc = (cm.querySelector('input[name=bc]:checked') || {}).value, bd = (cm.querySelector('input[name=bd]:checked') || {}).value;
          if (Math.abs(v - off) / off > 0.10) return done(0, 'Not yet. Lumped age = ²³⁸U half-life × log₂(1 + all lead / all uranium). Compare with the true age.');
          if (bc !== '235' || bd !== 'old') return done(0, 'Which clock makes lead faster, and does extra lead make a rock look older or younger?');
          return done(hints ? 2 : 3, 'Off by about ' + fmt(off, 3) + ' Myr, too old: ²³⁵U\'s fast lead gets counted on the slow clock.'); }
        if (!UI.unitOK(c.u, 'Myr')) return done(0, 'Units, {LEARNER}.');
        if (Math.abs(s.th8 - C.thalf_U238) / C.thalf_U238 > 0.01 || (M !== 'M1' && Math.abs(s.th5 - C.thalf_U235) / C.thalf_U235 > 0.01)) return done(0, 'Your half-life dial is off the measured value. Wrong tick rate, wrong age.');
        var tAge = target(), vv = UI.toUnit(c.v, c.u, 'Myr') * 1e6, err = Math.abs(vv - tAge) / tAge;
        if (M === 'M2' && !cm.querySelector('[data-conc]').checked) return done(0, 'Do both clocks agree? Say so.');
        if (M === 'M3') { if (placed.filter(Boolean).length < 3) return done(0, 'Place all three grains on the plot first.'); var li = Z.leaky; if (!leakFlag[li]) return done(0, 'One grain sits below the curve. Flag its lead loss.'); if (leakFlag.some(function (f, i) { return f && i !== li; })) return done(0, 'You flagged a grain that sits on the curve.'); }
        var st = UI.score({ err: err, tol3: tg.tol3, tol2: tg.tol2, tol1: tg.tol1, used: adj, par: tg.par[M], hints: hints, slack: 3 });
        return done(st, st ? 'Age ' + fmt(tAge / 1e9, 4) + ' Gyr; you said ' + fmt(vv / 1e9, 4) + ' (' + (err * 100).toFixed(2) + '% off).' : 'More than 5% off. Match the ratio bars more closely.');
      }
      var t4 = TG.I4, cc = cRead();
      if (M === 'M1') { var x = CE.age.get(), y = CE.y.get(); if (!UI.unitOK(x.u, 'none') || !UI.unitOK(y.u, 'none')) return done(0, 'Units, {LEARNER}. A ratio has no unit.'); if (!s.ran) return done(0, 'Run a blank first. You can\'t subtract what you never measured.');
        var p0 = corr()[0], ex = Math.abs(p0.x - C.CDT_206_204) / C.CDT_206_204, ey = Math.abs(p0.y - C.CDT_207_204) / C.CDT_207_204;
        if (Math.abs(x.v - p0.x) / p0.x > 0.005 || Math.abs(y.v - p0.y) / p0.y > 0.005) return done(0, 'Commit the corrected ratios you read off the dials.');
        if (ex > t4.cdTol || ey > t4.cdTol) return done(0, 'Still contaminated: ' + p0.x.toFixed(3) + ' and ' + p0.y.toFixed(3) + '. Cut the blank or subtract it better.');
        return done(s.cards.length <= t4.parCards && !hints ? 3 : s.cards.length <= t4.parCards + 1 ? 2 : 1, 'Starting lead recovered: ' + p0.x.toFixed(3) + ' and ' + p0.y.toFixed(3) + '.'); }
      var a = CE.age.get(); if (!UI.unitOK(a.u, 'Gyr')) return done(0, 'Units, {LEARNER}.');
      if (s.blankSub <= 0 || lastFitBeforeBlank && s.blankSub <= 0) return done(0, '<span class="stamp-big">CONTAMINATED</span> Clean first, measure second.');
      var blank = L.cleanBlank(s.cards, s.dirty, s.doorOpen); if (Math.abs(s.blankSub - blank) > Math.max(0.6 * blank, 1.5)) return done(0, '<span class="stamp-big">CONTAMINATED</span> Your subtraction does not match the blank. Clean first, measure second.');
      var av = UI.toUnit(a.v, a.u, 'Gyr') * 1e9, eDial = Math.abs(av - cc.ageYears) / cc.ageYears; if (eDial > 0.005) return done(0, 'Commit the age the slope dial gives for YOUR line.');
      var e = Math.abs(cc.ageYears - t4.tTrue) / t4.tTrue;
      if (M === 'M2') return done(UI.score({ err: e, tol3: t4.tol3, tol2: t4.tol2, tol1: t4.tol1, used: adj, par: t4.parLine, hints: hints, slack: 3 }), e <= t4.tol1 ? 'Isochron age ' + (cc.ageYears / 1e9).toFixed(3) + ' Gyr (' + (e * 100).toFixed(2) + '% off).' : 'Too far off. Is the line through the four meteorites?');
      if (M === 'M3') { var pts = corr(), sed = pts[4], yl = line.slope() * sed.x + line.icpt(); if (Math.abs(sed.y - yl) / sed.y > 0.015) return done(0, 'Earth\'s sediment is off your line.'); var er = CE.err.get(); if (!UI.unitOK(er.u, 'Gyr') || !(UI.toUnit(er.v, er.u, 'Gyr') > 0 && UI.toUnit(er.v, er.u, 'Gyr') <= 0.2)) return done(0, 'Give an error bar with units (a few tens of Myr).'); if (!cm.querySelector('[data-sent]').checked) return done(0, 'Say it: Earth formed with the meteorites.');
        return done(UI.score({ err: e, tol3: t4.tol3, tol2: t4.tol2, tol1: t4.tol1, used: spent(), par: t4.parBudget, hints: hints, slack: 2 }), 'Same line, same birthday: ' + (cc.ageYears / 1e9).toFixed(3) + ' Gyr.'); }
      if (M === 'M4') { var src = (cm.querySelector('[data-src]') || {}).value; if (src !== 'reagents') return done(0, 'Which glow is biggest on the floor plan with no cards?'); if (e > 0.01) return done(0, 'Not within 1% yet.'); return done(spent() <= 3 && !hints ? 3 : spent() <= 4 ? 2 : 1, 'Within 1% for ' + spent() + ' units. Reagents are the biggest source.'); }
    }
    var api = {
      reset: function (sd) { reset(sd || 1); return true; },
      set: function (o) { o = o || {}; if (isZ) { ['halfLife238', 'halfLife235'].forEach(function (k, i) { if (o[k] !== undefined) s[i ? 'th5' : 'th8'] = o[k]; }); if (o.lumped !== undefined) s.lumped = o.lumped; if (o.acceptLead !== undefined) { s.acceptLead = o.acceptLead; Z = grains(); } } else { if (o.cards) s.cards = o.cards.slice(); if (o.blankSub !== undefined) s.blankSub = o.blankSub; if (o.doorOpen !== undefined) s.doorOpen = o.doorOpen; } build(); draw(); return api.read(); },
      scrubTo: function (y) { s.tYr = y; if (CT.t) CT.t.set(y, true); draw(); return zRead(); },
      grains: function () { return Z.grains.map(function (g) { return { r206_238: g.r206_238, r207_235: g.r207_235, leaky: g.leaky }; }); },
      place: function (i) { placed[i] = true; build(); draw(); }, flagLeak: function (i) { leakFlag[i] = true; draw(); },
      commit: function (ageYears) { CE.age.set((ageYears / 1e6).toFixed(1), 'Myr'); return check(); },
      runBlank: function () { runs++; s.ran = true; var b = L.runBlankMeasure(seed, s.cards, s.dirty, s.doorOpen, runs); tally.push(b); draw(); return b; },
      fitLine: function (m, c) { line.set(m, c); adj++; draw(); return cRead(); },
      read: function () { return isZ ? zRead() : cRead(); },
      mission: function (id) { if (id && id !== mission.id) pick(MISS.filter(function (m) { return m.id === id; })[0]); return check(); },
      pick: function (id) { pick(MISS.filter(function (m) { return m.id === id; })[0]); }, current: function () { return mission.id; },
      answers: function () {
        if (isZ) { var gi = Z.grains[firstGood()]; return '<p>Half-lives: ²³⁸U <b>4.468</b>, ²³⁵U <b>0.7038</b> billion years.</p><p><b>M1/M2</b> grain age <b>' + fmt(gi.tTrue / 1e9, 5) + ' Gyr</b> (concordant).</p><p><b>M3</b> leaky grain ' + 'ABC'[Z.leaky] + '; age of the good grains <b>' + fmt(Z.goodAge / 1e9, 5) + ' Gyr</b>.</p><p><b>M4</b> lumped offset <b>' + fmt((L.lumpedAge(gi.tTrue) - gi.tTrue) / 1e6, 4) + ' Myr</b>, biased by ²³⁵U, too old.</p>'; }
        return '<p><b>M1</b> cards: re-distil acids, filter air, acid-wash; RUN BLANK; subtract the reading → CD ≈ 9.307 / 10.294.</p><p><b>M2/M3</b> least-squares line through the corrected points → ≈ <b>4.55 Gyr</b>; error ± 0.05 Gyr; sentence checked.</p><p><b>M4</b> source: <b>reagents</b>; cheapest cards that land within 1% for this lab run: <b>' + (function () { var b = cheapestM4(); return (b.ids.length ? b.ids.map(function (id) { return L.CLEAN.cards.filter(function (c) { return c.id === id; })[0].name; }).join(' + ') : 'no cards') + ' (' + b.cost + (b.cost === 1 ? ' unit' : ' units') + ')' + (b.avg ? ', with the blank averaged over several runs' : ''); })() + '</b>; RUN BLANK, subtract the reading, fit the four meteorites. Re-distil acids + acid-wash (5 units) is the safe answer.</p>';
      },
      solve: function () {
        var M = mission.id;
        if (isZ) { s.th8 = C.thalf_U238; s.th5 = C.thalf_U235; var gi = Z.grains[firstGood()]; s.tYr = gi.tTrue; if (M === 'M3') { placed = [true, true, true]; leakFlag = [false, false, false]; leakFlag[Z.leaky] = true; s.tYr = Z.goodAge; } if (M === 'M4') s.lumped = true; build(); draw();
          if (M === 'M4') { cm.querySelector('[data-lump]').checked = true; CE.age.set(((L.lumpedAge(gi.tTrue) - gi.tTrue) / 1e6).toFixed(1), 'Myr'); cm.querySelector('input[name=bc][value="235"]').checked = true; cm.querySelector('input[name=bd][value=old]').checked = true; }
          else { CE.age.set((s.tYr / 1e6).toFixed(1), 'Myr'); if (M === 'M2') cm.querySelector('[data-conc]').checked = true; }
          return check(); }
        if (M === 'M4') { var best = cheapestM4(); s.cards = best.ids; runs++; s.ran = true; tally.push(best.blank); s.blankSub = best.blank; build(); }
        else { s.cards = ['acid', 'air', 'wash']; runs++; s.ran = true; var b = L.runBlankMeasure(seed, s.cards, s.dirty, s.doorOpen, runs); tally.push(b); s.blankSub = L.cleanBlank(s.cards, s.dirty, s.doorOpen); build(); }
        var pts = corr(); if (M === 'M1') { draw(); CE.age.set(pts[0].x.toFixed(3), 'none'); CE.y.set(pts[0].y.toFixed(3), 'none'); return check(); }
        var f = L.lsq(M === 'M3' ? pts : pts.slice(0, 4)); line.set(f.slope, f.icpt); draw(); var c2 = cRead(); CE.age.set((c2.ageYears / 1e9).toFixed(4), 'Gyr');
        if (M === 'M3') { CE.err.set('0.05', 'Gyr'); cm.querySelector('[data-sent]').checked = true; } if (M === 'M4') cm.querySelector('[data-src]').value = 'reagents';
        return check();
      }
    };
    pick(mission);
    return api;
  }
  root.RTPToys.HalfLife = HalfLife;
  root.RTPToys.mount = function (box, sub) {
    if (root.RTPCH.ch !== 1 && root.RTPToys.mountChapter) return root.RTPToys.mountChapter(box, root.RTPCH.ch, sub);
    var spec = { 1: ['cool', 'kelvin', 'RTP_TOY_COOLING', 'COOLING_BALL'], 2: ['cool', 'furnace', 'RTP_TOY_COOLING', 'COOLING_BALL'], 3: ['half', 'zircon', 'RTP_TOY_HALFLIFE', 'HALF_LIFE_CLOCK'], 4: ['half', 'clean', 'RTP_TOY_HALFLIFE', 'HALF_LIFE_CLOCK'] }[sub];
    var api = spec[0] === 'cool' ? CoolingBall(box, spec[1], sub) : HalfLife(box, spec[1], sub);
    root[spec[2]] = api;
    root.RTP_QZ.register({ id: 'ch1-I' + sub + '-toy', ch: 1, sub: 'I.' + sub, kind: 'toy', toy: spec[3], mode: spec[1], missions: ['M1', 'M2', 'M3', 'M4'], bonus: ['M4'], tab: 'toy', answers: api.answers, solve: api.solve, api: api });
    return api;
  };
})(window);
