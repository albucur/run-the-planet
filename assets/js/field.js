/* Run the Planet · Chapter I Field Surveys (multi-variable synthesis; no multiple choice). Data from RTP_CH1.SURVEY (seeded). */
(function (root) {
  'use strict';
  var L = root.RTP_CH1, C = L.C, P = L.P, UI = root.RTPUI, h = UI.h, fmt = UI.fmt, esc = UI.esc;
  function shell(box, title, brief, mins) {
    box.innerHTML = '';
    var top = h('<div><div class="row" style="justify-content:space-between"><div><div class="kicker">FIELD SURVEY · ' + mins + '</div><h2>' + esc(title) + '</h2></div><div class="stars best" aria-label="best stars"></div></div><div class="brief">' + brief + '</div></div>');
    box.appendChild(top);
    var grid = h('<div class="toy"><div class="lcol"></div><div class="rcol"></div></div>'); box.appendChild(grid);
    var o = { top: top, l: grid.querySelector('.lcol'), r: grid.querySelector('.rcol') };
    o.tasks = h('<ol class="small" style="padding-left:1.2em;margin:4px 0 8px"></ol>'); o.r.appendChild(o.tasks);
    o.ctrls = h('<div></div>'); o.r.appendChild(o.ctrls);
    o.act = h('<div class="row"><button class="btn primary" data-a="score">SUBMIT SURVEY</button><button class="btn ghost" data-a="reset">NEW SITE</button></div>'); o.r.appendChild(o.act);
    o.fb = h('<div class="feedback info" aria-live="polite">Work through the tasks, then submit.</div>'); o.r.appendChild(o.fb);
    return o;
  }
  function setFb(o, k, m) { o.fb.className = 'feedback ' + k; o.fb.innerHTML = m; }
  function taskList(o, items) { o.tasks.innerHTML = items.map(function (t) { return '<li data-t="' + t[0] + '">' + t[1] + ' <span class="tick"></span></li>'; }).join(''); }
  function tick(o, id, ok) { var li = o.tasks.querySelector('[data-t="' + id + '"] .tick'); if (li) li.textContent = ok ? '✔' : ''; }
  function finish(o, sub, st, msg) { setFb(o, st ? 'ok' : 'bad', msg + (st ? ' <span class="stars">' + UI.stars(st) + '</span>' : '')); if (st) root.RTPCH.win(st, { sub: sub, kind: 'survey' }); best(o, sub); return { stars: st }; }
  function best(o, sub) { o.top.querySelector('.best').textContent = 'best ' + UI.stars(root.RTPStore.fieldStars(1, sub)); }

  /* ---------- I.1 Lava Lake Drill ---------- */
  function I1(box) {
    var o = shell(box, 'Lava Lake Drill', 'A lava lake in a crater, roofed over by its own crust. Drill crews come back each year and measure the crust. Numbers follow the square-root law (generated, not a historical data set).', '3 to 4 min'), d, st, seed = 1;
    taskList(o, [['place', 'Drag the five readings onto thickness vs √time.'], ['fit', 'Rotate and slide the line through the good points.'], ['reject', 'Drag the bad reading onto its spot on the crater map (the vent).'], ['pred', 'Set the time marker to the year the crust reaches the lake floor.'], ['kap', 'Dial κ from a = c₀√κ.']]);
    var map = h('<canvas width="640" height="300" aria-label="crater map"></canvas>'); o.l.appendChild(map);
    var cv = h('<canvas width="640" height="400" style="margin-top:10px" aria-label="crust thickness against square root of time"></canvas>'); o.l.appendChild(cv);
    var chips = h('<div class="chips" style="margin-top:8px"></div>'); o.l.appendChild(chips);
    var plot, line, ro = h('<div class="readouts"></div>');
    function reset(sd) {
      seed = sd || seed; d = L.SURVEY.I1(seed); st = { placed: [], rejected: false, rejectTried: 0, tPred: 10, kappa: 0.5e-6 };
      plot = new UI.Plot(cv, { xmin: 0, xmax: 3.5, ymin: 0, ymax: Math.ceil(d.a * 3.4 / 5) * 5, xlabel: '√(time in years)', ylabel: 'crust thickness (m)' });
      line = UI.LineFit(plot, { x1: 0.3, y1: plot.o.ymax * 0.6, x2: 3.2, y2: plot.o.ymax * 0.8 }, function () { draw(); });
      o.ctrls.innerHTML = ''; o.ctrls.appendChild(ro);
      o.ctrls.appendChild(h('<div class="card small">Lake depth gauge: <b>' + d.depth + ' m</b> · melt factor c₀ = <b>' + d.c0.toFixed(3) + '</b> · a is in m per √year; κ needs √(seconds): 1 yr = 3.156 × 10⁷ s.</div>'));
      st.cT = UI.ctrl(o.ctrls, { label: 'Time marker', min: 1, max: 1000, log: true, value: 10, unit: 'yr', fmt: function (v) { return v.toFixed(1); } }, function (v) { st.tPred = v; draw(); });
      st.cK = UI.ctrl(o.ctrls, { label: 'κ dial', min: 0.1e-6, max: 3e-6, step: 0.01e-6, fine: 0.01e-6, value: 0.5e-6, unit: 'm²/s' }, function (v) { st.kappa = v; draw(); });
      chips.innerHTML = '';
      d.readings.forEach(function (r, i) { var c = h('<button class="chip" type="button">Year ' + r.t + ': ' + r.th.toFixed(1) + ' m</button>'); UI.dragChip(c, function (t, ev) {
        if (t === cv) { var q = plot.ev(ev), x = plot.iX(q.px), y = plot.iY(q.py); if (Math.abs(plot.X(x) - plot.X(Math.sqrt(r.t))) < 34 && Math.abs(plot.Y(y) - plot.Y(r.th)) < 34) { if (st.placed.indexOf(i) < 0) st.placed.push(i); c.classList.add('placed'); setFb(o, 'ok', 'Placed. x is √' + r.t + ' = ' + Math.sqrt(r.t).toFixed(2) + '.'); } else setFb(o, 'bad', 'Check: x is √(years), y is thickness.'); }
        else if (t === map) { if (st.placed.indexOf(i) < 0) { setFb(o, 'info', 'Plot it first, then reject it.'); return; } var rr = map.getBoundingClientRect(), mx = (ev.clientX - rr.left) / rr.width, my = (ev.clientY - rr.top) / rr.height; st.rejectTried++; if (r.bad && Math.hypot(mx - d.vent.x, (my - d.vent.y) * 0.5) < 0.09) { st.rejected = true; c.disabled = true; setFb(o, 'ok', 'Rejected: that hole sits over the hot inflow vent, so its crust grew thin.'); } else setFb(o, 'bad', r.bad ? 'Drop it on the vent, where it was drilled.' : 'That reading lies on the trend. Nothing wrong with it.'); }
        draw(); }); chips.appendChild(c); });
      draw();
    }
    function draw() {
      var g = map.getContext('2d'), W = map.width, H = map.height; g.fillStyle = '#2a1714'; g.fillRect(0, 0, W, H); g.fillStyle = '#4a2a22'; g.beginPath(); g.ellipse(W / 2, H / 2, W * 0.45, H * 0.42, 0, 0, 7); g.fill();
      var vg = g.createRadialGradient(d.vent.x * W, d.vent.y * H, 2, d.vent.x * W, d.vent.y * H, 40); vg.addColorStop(0, 'rgba(255,150,60,.95)'); vg.addColorStop(1, 'rgba(255,150,60,0)'); g.fillStyle = vg; g.beginPath(); g.arc(d.vent.x * W, d.vent.y * H, 40, 0, 7); g.fill();
      d.readings.forEach(function (r) { g.fillStyle = '#eef2ff'; g.beginPath(); g.arc(r.map.x * W, r.map.y * H, 6, 0, 7); g.fill(); g.font = '13px system-ui'; g.fillText('yr ' + r.t, r.map.x * W + 8, r.map.y * H - 6); });
      g.fillStyle = '#ffd36b'; g.font = 'bold 14px system-ui'; g.fillText('hot inflow vent', d.vent.x * W - 50, d.vent.y * H + 54);
      plot.clear(); st.placed.forEach(function (i) { var r = d.readings[i]; if (r.bad && st.rejected) return; plot.pt(Math.sqrt(r.t), r.th, r.bad ? '#ff7a6b' : '#eef2ff', 8); }); line.draw();
      var a = line.slope(); ro.innerHTML = '<div>Line slope a<b>' + a.toFixed(2) + ' m/√yr</b></div><div>Intercept<b>' + line.icpt().toFixed(2) + ' m</b></div><div>Time marker<b>' + st.tPred.toFixed(1) + ' yr</b></div><div>κ<b>' + fmt(st.kappa, 3) + ' m²/s</b></div>';
      tick(o, 'place', st.placed.length === 5); tick(o, 'reject', st.rejected); tick(o, 'fit', Math.abs(a - d.a) / d.a < 0.05);
    }
    function score() {
      if (st.placed.length < 5) return finish(o, 1, 0, 'Place all five readings first.');
      var ep = Math.abs(st.tPred - d.tTrue) / d.tTrue, ek = Math.abs(st.kappa - d.kappa) / d.kappa, s = 0;
      if (ep <= 0.10) s = 1; if (ep <= 0.05 && st.rejected) s = 2; if (ep <= 0.03 && st.rejected && ek <= 0.20) s = 3;
      return finish(o, 1, s, s ? 'Crust meets the floor after about ' + d.tTrue.toFixed(0) + ' years (you said ' + st.tPred.toFixed(0) + '). κ ≈ ' + fmt(d.kappa, 3) + ' m²/s.' : 'Prediction more than 10% off. Use t = (depth / a)².');
    }
    o.act.addEventListener('click', function (e) { var a = e.target.getAttribute('data-a'); if (a === 'score') score(); if (a === 'reset') reset(seed + 1); });
    reset(1); best(o, 1);
    var api = { reset: function (sd) { reset(sd || 1); }, place: function (i) { if (st.placed.indexOf(i) < 0) st.placed.push(i); draw(); }, fit: function (m, c) { line.set(m, c); draw(); }, reject: function (i) { if (d.readings[i].bad) st.rejected = true; draw(); return st.rejected; }, predict: function (y) { st.tPred = y; st.cT.set(y, true); draw(); }, setKappa: function (v) { st.kappa = v; st.cK.set(v, true); draw(); }, score: score, data: function () { return d; },
      answers: function () { return '<p>a = <b>' + d.a.toFixed(3) + ' m/√yr</b>; bad reading: year ' + d.readings[d.bad].t + ' (vent); prediction <b>' + d.tTrue.toFixed(1) + ' yr</b>; κ = <b>' + fmt(d.kappa, 4) + ' m²/s</b>.</p>'; },
      solve: function () { for (var i = 0; i < 5; i++) api.place(i); api.fit(d.a, 0); api.reject(d.bad); api.predict(d.tTrue); api.setKappa(d.kappa); return score(); } };
    return api;
  }

  /* ---------- I.2 Granite Heat Hunt ---------- */
  function I2(box) {
    var o = shell(box, 'Granite Heat Hunt', 'A granite highland. Five heat-flow stations, each with a drill hole and a rock sample.', '3 to 4 min'), d, st, seed = 1;
    taskList(o, [['meas', 'At each station: drag the probe down the borehole and dial the sample\'s conductivity k.'], ['plot', 'Drag each measured station onto q against H.'], ['fit', 'Fit q = q_m + D·H: read q_m and D.'], ['pred', 'Commit station 6\'s heat flow before the reveal.']]);
    var map = h('<canvas width="640" height="260" aria-label="terrain map"></canvas>'); o.l.appendChild(map);
    var bore = h('<canvas width="640" height="200" style="margin-top:10px" aria-label="borehole: drag the probe down"></canvas>'); o.l.appendChild(bore);
    var cv = h('<canvas width="640" height="380" style="margin-top:10px" aria-label="heat flow against heat production"></canvas>'); o.l.appendChild(cv);
    var chips = h('<div class="chips" style="margin-top:8px"></div>'); o.l.appendChild(chips);
    var plot, line, bplot, ro = h('<div class="readouts"></div>'), pred;
    function reset(sd) {
      seed = sd || seed; d = L.SURVEY.I2(seed); st = { sel: 0, depth: [0, 0, 0, 0, 0], k: [2, 2, 2, 2, 2], measured: [false, false, false, false, false], placed: [] };
      plot = new UI.Plot(cv, { xmin: 0, xmax: 6, ymin: 0, ymax: 100, xlabel: 'H (µW/m³)', ylabel: 'q (mW/m²)' });
      line = UI.LineFit(plot, { x1: 0.5, y1: 20, x2: 5.5, y2: 60 }, function () { draw(); });
      bplot = new UI.Plot(bore, { xmin: 0, xmax: 1, ymin: 600, ymax: 0, ylabel: 'depth (m)' });
      bplot.drags = [{ hit: function (px, py) { return Math.abs(py - bplot.Y(st.depth[st.sel])) < 30; }, move: function (q) { st.depth[st.sel] = Math.max(0, Math.min(600, bplot.iY(q.py))); draw(); } }];
      o.ctrls.innerHTML = ''; o.ctrls.appendChild(ro);
      var sel = h('<div class="row" role="group" aria-label="stations"></div>'); for (var i = 0; i < 5; i++) sel.appendChild(h('<button class="btn" type="button" data-st="' + i + '">S' + (i + 1) + '</button>')); o.ctrls.appendChild(sel);
      sel.addEventListener('click', function (e) { var v = e.target.getAttribute('data-st'); if (v === null) return; st.sel = +v; st.cK.set(st.k[st.sel], true); draw(); });
      st.cK = UI.ctrl(o.ctrls, { label: 'Conductivity dial k', min: 1.5, max: 4.5, step: 0.05, fine: 0.05, value: 2, unit: 'W/(m·K)' }, function (v) { st.k[st.sel] = v; draw(); });
      pred = UI.commit(o.ctrls, 'Station 6 (H = ' + d.H6 + ' µW/m³) predicted heat flow', ['mW/m²', 'W/m²', 'µW/m³']);
      chips.innerHTML = ''; d.stations.forEach(function (s, i) { var c = h('<button class="chip" type="button">S' + (i + 1) + ' · H ' + s.H + '</button>'); UI.dragChip(c, function (t, ev) { if (!st.measured[i]) { setFb(o, 'info', 'Measure S' + (i + 1) + ' first (probe to the bottom, dial k).'); return; } if (t !== cv) return; var q = plot.ev(ev); if (Math.abs(q.px - plot.X(s.H)) < 34 && Math.abs(q.py - plot.Y(s.q)) < 34) { if (st.placed.indexOf(i) < 0) st.placed.push(i); c.classList.add('placed'); setFb(o, 'ok', 'S' + (i + 1) + ' plotted.'); } else setFb(o, 'bad', 'x is the granite\'s H, y is its measured q = k·G.'); draw(); }); chips.appendChild(c); });
      draw();
    }
    function draw() {
      var g = map.getContext('2d'), W = map.width, H = map.height; g.fillStyle = '#20301f'; g.fillRect(0, 0, W, H);
      for (var i = 0; i < 8; i++) { g.strokeStyle = 'rgba(160,190,140,.25)'; g.beginPath(); g.ellipse(W * 0.5, H * 0.55, W * (0.1 + i * 0.06), H * (0.08 + i * 0.05), 0, 0, 7); g.stroke(); }
      d.stations.forEach(function (s, j) { g.fillStyle = j === st.sel ? '#ffd36b' : st.measured[j] ? '#7bd88f' : '#eef2ff'; g.beginPath(); g.arc(s.pos.x * W, s.pos.y * H, 9, 0, 7); g.fill(); g.font = '13px system-ui'; g.fillText('S' + (j + 1), s.pos.x * W + 11, s.pos.y * H - 8); });
      var s = d.stations[st.sel]; bplot.clear(); var gg = bplot.g; gg.fillStyle = '#3a2e28'; gg.fillRect(bplot.X(0.45), bplot.Y(0), bplot.X(0.55) - bplot.X(0.45), bplot.Y(600) - bplot.Y(0));
      gg.fillStyle = '#ff7a6b'; gg.beginPath(); gg.arc(bplot.X(0.5), bplot.Y(st.depth[st.sel]), 12, 0, 7); gg.fill(); gg.fillStyle = '#eef2ff'; gg.font = '14px system-ui'; gg.textAlign = 'left';
      var readG = st.depth[st.sel] >= 200 ? s.G : null; gg.fillText(readG ? 'gradient ' + readG.toFixed(2) + ' K/km (below the surface noise)' : 'drag the probe below 200 m', bplot.X(0.6), bplot.Y(300));
      gg.fillText('sample card: k = ' + s.k.toFixed(1) + ' W/(m·K)', bplot.X(0.6), bplot.Y(450));
      st.measured[st.sel] = st.measured[st.sel] || (readG !== null && Math.abs(st.k[st.sel] - s.k) <= 0.05 + 1e-9);
      plot.clear(); st.placed.forEach(function (i) { plot.pt(d.stations[i].H, d.stations[i].q, '#eef2ff', 8, 'S' + (i + 1)); }); line.draw();
      ro.innerHTML = '<div>S' + (st.sel + 1) + ' q = k·G<b>' + (st.measured[st.sel] ? (s.k * s.G).toFixed(1) + ' mW/m²' : '—') + '</b></div><div>Measured<b>' + st.measured.filter(Boolean).length + ' / 5</b></div><div>Intercept q_m<b>' + line.icpt().toFixed(1) + ' mW/m²</b></div><div>Slope D<b>' + line.slope().toFixed(2) + ' km</b></div>';
      tick(o, 'meas', st.measured.every(Boolean)); tick(o, 'plot', st.placed.length === 5); tick(o, 'fit', Math.abs(line.slope() - d.D) / d.D < 0.1);
    }
    function score() {
      if (st.placed.length < 5) return finish(o, 2, 0, 'Measure and plot all five stations first.');
      var p = pred.get(); if (!UI.unitOK(p.u, 'mW/m²')) return finish(o, 2, 0, 'Units, {LEARNER}.');
      var ep = Math.abs(p.v - d.q6) / d.q6, eD = Math.abs(line.slope() - d.D) / d.D, eq = Math.abs(line.icpt() - d.qm) / d.qm, s = 0;
      if (ep <= 0.15) s = 1; if (ep <= 0.08 && eD <= 0.20) s = 2; if (ep <= 0.05 && eD <= 0.10 && eq <= 0.10) s = 3;
      return finish(o, 2, s, s ? 'Station 6 reads ' + d.q6.toFixed(1) + ' mW/m². Heat from below ≈ ' + d.qm.toFixed(1) + ' mW/m²; heat-producing layer ≈ ' + d.D.toFixed(1) + ' km.' : 'Prediction more than 15% off.');
    }
    o.act.addEventListener('click', function (e) { var a = e.target.getAttribute('data-a'); if (a === 'score') score(); if (a === 'reset') reset(seed + 1); });
    reset(1); best(o, 2);
    var api = { reset: function (sd) { reset(sd || 1); }, probe: function (i, k) { st.sel = i; st.depth[i] = 400; st.k[i] = k; draw(); return st.measured[i]; }, place: function (i) { if (st.placed.indexOf(i) < 0) st.placed.push(i); draw(); }, fit: function (qm, D) { line.set(D, qm); draw(); }, predict: function (q) { pred.set(q.toFixed(1), 'mW/m²'); }, score: score, data: function () { return d; },
      answers: function () { return '<p>k per station: ' + d.stations.map(function (s, i) { return 'S' + (i + 1) + ' ' + s.k.toFixed(1); }).join(', ') + '. Fit q_m = <b>' + d.qm.toFixed(2) + '</b> mW/m², D = <b>' + d.D.toFixed(2) + '</b> km. Station 6: <b>' + d.q6.toFixed(1) + ' mW/m²</b>.</p>'; },
      solve: function () { d.stations.forEach(function (s, i) { api.probe(i, s.k); api.place(i); }); api.fit(d.qm, d.D); api.predict(d.q6); return score(); } };
    return api;
  }

  /* ---------- I.3 Date the Zircon (flagship) ---------- */
  function I3(box) {
    var o = shell(box, 'Date the Zircon', 'Sand from a riverbank below an old granite. Three zircon grains; one is visibly cracked.<br><i>A metronome keeps a fixed beat. A half-life keeps a fixed ratio. Your job: read the beat.</i>', 'flagship · 4 to 5 min'), d, st, seed = 1;
    taskList(o, [['meas', 'Drag the probe onto each grain\'s polished core (not the rim).'], ['plot', 'Drag the three points onto the two-clock curve.'], ['rej', 'Drag the cracked grain\'s lead-loss arrow back to the curve.'], ['rep', 'Set the half-life dial, the age marker and the error bar.']]);
    var gcv = h('<canvas width="640" height="240" aria-label="zircon grains: drag the probe onto a grain"></canvas>'); o.l.appendChild(gcv);
    var cv = h('<canvas width="640" height="400" style="margin-top:10px" aria-label="two-clock concordia plot"></canvas>'); o.l.appendChild(cv);
    var chips = h('<div class="chips" style="margin-top:8px"></div>'); o.l.appendChild(chips);
    var plot, ro = h('<div class="readouts"></div>');
    var GP = [{ x: 0.2, y: 0.5 }, { x: 0.5, y: 0.5 }, { x: 0.8, y: 0.5 }];
    function reset(sd) {
      seed = sd || seed; d = L.SURVEY.I3(seed); st = { spot: [null, null, null], placed: [false, false, false], arrow: false, th: 0, age: 2e9, err: 50e6, probe: { x: 0.5, y: 0.9 } };
      var maxx = Math.ceil(Math.max.apply(null, d.grains.map(function (g) { return g.core.r207; })) * 1.25);
      plot = new UI.Plot(cv, { xmin: 0, xmax: maxx, ymin: 0, ymax: Math.max.apply(null, d.grains.map(function (g) { return g.core.r206; })) * 1.3, xlabel: '²⁰⁷Pb*/²³⁵U', ylabel: '²⁰⁶Pb*/²³⁸U' });
      plot.drags = [{ hit: function (px, py) { var cg = d.grains[d.crack]; return st.placed[d.crack] && Math.hypot(px - plot.X(cg.core.r207), py - plot.Y(cg.core.r206)) < 30; }, move: function () { }, end: function (q) { var cg = d.grains[d.crack]; if (plot.iX(q.px) > cg.core.r207 && plot.iY(q.py) > cg.core.r206) { st.arrow = true; setFb(o, 'ok', 'Lead escaped, so the cracked grain reads too young. Rejected.'); } else setFb(o, 'info', 'Drag the arrow up and right, back toward the curve.'); draw(); } }];
      o.ctrls.innerHTML = ''; o.ctrls.appendChild(ro);
      var hl = h('<div class="row" role="group" aria-label="half-life dial"><b class="small">Half-life dial:</b><button class="btn" data-h="' + C.thalf_U238 + '">4.468 Gyr (²³⁸U)</button><button class="btn" data-h="' + C.thalf_U235 + '">0.704 Gyr (²³⁵U)</button><button class="btn" data-h="5730">5,730 yr</button></div>'); o.ctrls.appendChild(hl);
      hl.addEventListener('click', function (e) { var v = e.target.getAttribute('data-h'); if (!v) return; st.th = +v; hl.querySelectorAll('[data-h]').forEach(function (b) { b.classList.toggle('sel', +b.getAttribute('data-h') === st.th); }); draw(); });
      st.cA = UI.ctrl(o.ctrls, { label: 'Age marker', min: 0.5e9, max: 4e9, step: 1e6, fine: 1e6, value: 2e9, fmt: function (v) { return (v / 1e9).toFixed(3) + ' Gyr'; } }, function (v) { st.age = v; draw(); });
      st.cE = UI.ctrl(o.ctrls, { label: 'Error bar ±', min: 1e6, max: 300e6, step: 1e6, fine: 1e6, value: 50e6, fmt: function (v) { return (v / 1e6).toFixed(0) + ' Myr'; } }, function (v) { st.err = v; draw(); });
      chips.innerHTML = ''; d.grains.forEach(function (g, i) { var c = h('<button class="chip" type="button">Grain ' + 'ABC'[i] + '</button>'); UI.dragChip(c, function (t, ev) { var sp = st.spot[i]; if (!sp) { setFb(o, 'info', 'Probe grain ' + 'ABC'[i] + ' first.'); return; } if (t !== cv) return; var r = g[sp], q = plot.ev(ev); if (Math.abs(q.px - plot.X(r.r207)) < 34 && Math.abs(q.py - plot.Y(r.r206)) < 34) { st.placed[i] = true; c.classList.add('placed'); } else setFb(o, 'bad', 'Put it at its two measured ratios.'); draw(); }); chips.appendChild(c); });
      // probe drag on grain canvas
      gcv.onpointerdown = function (e) { gcv.setPointerCapture(e.pointerId); mv(e); gcv.onpointermove = mv; };
      gcv.onpointerup = function () { gcv.onpointermove = null; var p = st.probe; GP.forEach(function (gp, i) { var dd = Math.hypot((p.x - gp.x) * 640, (p.y - gp.y) * 240); if (dd < 22) { st.spot[i] = 'core'; setFb(o, 'ok', 'Core of grain ' + 'ABC'[i] + ': ²⁰⁶Pb/²³⁸U ' + d.grains[i].core.r206.toFixed(4) + ', ²⁰⁷Pb/²³⁵U ' + d.grains[i].core.r207.toFixed(3) + '.'); } else if (dd < 60) { st.spot[i] = 'rim'; setFb(o, 'bad', 'That is the rim of grain ' + 'ABC'[i] + ' (younger overgrowth). Aim for the core.'); } }); draw(); };
      function mv(e) { var r = gcv.getBoundingClientRect(); st.probe = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height }; draw(); }
      draw();
    }
    function draw() {
      var g = gcv.getContext('2d'), W = gcv.width, H = gcv.height; g.fillStyle = '#1a1410'; g.fillRect(0, 0, W, H);
      GP.forEach(function (gp, i) { g.save(); g.translate(gp.x * W, gp.y * H); g.fillStyle = '#c98a3a'; g.beginPath(); g.ellipse(0, 0, 70, 46, 0.2, 0, 7); g.fill(); g.fillStyle = '#f2c46b'; g.beginPath(); g.ellipse(0, 0, 26, 18, 0.2, 0, 7); g.fill(); if (d.grains[i].cracked) { g.strokeStyle = '#2a1a05'; g.lineWidth = 3; g.beginPath(); g.moveTo(-50, -20); g.lineTo(-10, 5); g.lineTo(30, -8); g.lineTo(60, 20); g.stroke(); } g.restore(); g.fillStyle = '#eef2ff'; g.font = 'bold 14px system-ui'; g.fillText('ABC'[i] + (st.spot[i] ? ' · ' + st.spot[i] : ''), gp.x * W - 20, gp.y * H + 66); });
      g.strokeStyle = '#5fd1c8'; g.lineWidth = 3; g.beginPath(); g.arc(st.probe.x * W, st.probe.y * H, 12, 0, 7); g.stroke(); g.beginPath(); g.moveTo(st.probe.x * W, st.probe.y * H - 18); g.lineTo(st.probe.x * W, st.probe.y * H + 18); g.stroke();
      plot.clear(); plot.curve(function (x) { var t = Math.log(1 + x) / C.lambda_U235; return Math.exp(C.lambda_U238 * t) - 1; }, '#5fd1c8', 0, plot.o.xmax, 300);
      d.grains.forEach(function (gr, i) { if (!st.placed[i]) return; var r = gr[st.spot[i]]; plot.pt(r.r207, r.r206, gr.cracked ? '#ff7a6b' : '#eef2ff', 8, 'ABC'[i]); if (gr.cracked && st.arrow) plot.line(r.r207, r.r206, P.r207(gr.t), P.r206(gr.t), '#ff7a6b', 3, [8, 5]); });
      plot.pt(P.r207(st.age), P.r206(st.age), '#ffd36b', 7, 'age marker');
      ro.innerHTML = '<div>Age marker<b>' + (st.age / 1e9).toFixed(3) + ' Gyr</b></div><div>Error bar<b>± ' + (st.err / 1e6).toFixed(0) + ' Myr</b></div><div>Half-life dial<b>' + (st.th ? fmt(st.th / 1e9, 4) + ' Gyr' : '—') + '</b></div><div>Cores probed<b>' + st.spot.filter(function (s) { return s === 'core'; }).length + ' / 3</b></div>';
      tick(o, 'meas', st.spot.every(function (s) { return s === 'core'; })); tick(o, 'plot', st.placed.every(Boolean)); tick(o, 'rej', st.arrow);
    }
    function score() {
      if (!st.placed.every(Boolean)) return finish(o, 3, 0, 'Probe and plot all three grains first.');
      if (!st.spot.every(function (s) { return s === 'core'; })) return finish(o, 3, 0, 'One reading came from a rim. Rims grew later: probe the cores.');
      if (!st.th) return finish(o, 3, 0, 'A clock with no tick rate is a rock.');
      var e = Math.abs(st.age - d.age) / d.age, eb = st.err / d.spread, s = 0;
      if (e <= 0.03) s = 1; if (e <= 0.02 && st.arrow) s = 2; if (e <= 0.01 && st.arrow && eb >= 0.5 && eb <= 2 && st.th === C.thalf_U238) s = 3;
      return finish(o, 3, s, s ? 'Grain age ' + (d.age / 1e9).toFixed(3) + ' ± ' + (d.spread / 1e6).toFixed(0) + ' Myr. You said ' + (st.age / 1e9).toFixed(3) + ' ± ' + (st.err / 1e6).toFixed(0) + '.' : 'More than 3% off. Read the beat again.');
    }
    o.act.addEventListener('click', function (e) { var a = e.target.getAttribute('data-a'); if (a === 'score') score(); if (a === 'reset') reset(seed + 1); });
    reset(1); best(o, 3);
    var api = { reset: function (sd) { reset(sd || 1); }, probe: function (i, spot) { st.spot[i] = spot || 'core'; draw(); }, place: function (i) { if (st.spot[i]) st.placed[i] = true; draw(); }, lossArrow: function (i, dx, dy) { if (i === d.crack && dx > 0 && dy > 0) st.arrow = true; draw(); return st.arrow; }, report: function (age, err, th) { st.age = age; st.err = err; st.th = th; st.cA.set(age, true); st.cE.set(err, true); draw(); }, score: score, data: function () { return d; },
      answers: function () { return '<p>Cracked grain: ' + 'ABC'[d.crack] + '. Half-life dial <b>4.468 Gyr</b>. Age <b>' + (d.age / 1e9).toFixed(4) + ' Gyr</b>, error ± <b>' + (d.spread / 1e6).toFixed(1) + ' Myr</b>.</p>'; },
      solve: function () { for (var i = 0; i < 3; i++) { api.probe(i, 'core'); api.place(i); } api.lossArrow(d.crack, 1, 1); api.report(d.age, d.spread, C.thalf_U238); return score(); } };
    return api;
  }

  /* ---------- I.4 Blue-Ice Meteorites ---------- */
  function I4(box) {
    var o = shell(box, 'Blue-Ice Meteorites', 'An Antarctic blue-ice field: the wind strips the snow and meteorites collect on the surface.', '4 min'), d, st, seed = 1;
    taskList(o, [['col', 'Drag the sled to each dark stone; bag it BEFORE you touch it.'], ['lea', 'Leach each stone step by step and mark the plateau.'], ['fit', 'Plot the plateaus and fit the line.'], ['rep', 'Read the slope, set the age dial, pinch the error bar.']]);
    var map = h('<canvas width="640" height="280" aria-label="blue ice map: drag the sled"></canvas>'); o.l.appendChild(map);
    var cv = h('<canvas width="640" height="380" style="margin-top:10px" aria-label="lead-lead plot"></canvas>'); o.l.appendChild(cv);
    var plot, line, ro = h('<div class="readouts"></div>');
    function reset(sd) {
      seed = sd || seed; d = L.SURVEY.I4(seed); st = { sled: { x: 0.05, y: 0.9 }, at: -1, bagged: [false, false, false, false, false], got: [false, false, false, false, false], steps: [0, 0, 0, 0, 0], plat: [null, null, null, null, null], age: 4.4e9, err: 0.1e9, sel: 0 };
      plot = new UI.Plot(cv, { xmin: 5, xmax: 60, ymin: 5, ymax: 42, xlabel: '²⁰⁶Pb/²⁰⁴Pb', ylabel: '²⁰⁷Pb/²⁰⁴Pb' });
      line = UI.LineFit(plot, { x1: 10, y1: 12, x2: 55, y2: 36 }, function () { draw(); });
      o.ctrls.innerHTML = ''; o.ctrls.appendChild(ro);
      o.ctrls.appendChild(h('<div class="row"><button class="btn" type="button" data-b="bag">BAG IT</button><button class="btn" type="button" data-b="pick">PICK UP</button><button class="btn" type="button" data-b="leach">LEACH STEP</button></div>'));
      var sel = h('<div class="row" role="group" aria-label="stones"></div>'); for (var i = 0; i < 5; i++) sel.appendChild(h('<button class="btn" type="button" data-s="' + i + '">Stone ' + (i + 1) + '</button>')); o.ctrls.appendChild(sel);
      st.cP = UI.ctrl(o.ctrls, { label: 'Plateau marker ²⁰⁶Pb/²⁰⁴Pb', min: 5, max: 60, step: 0.01, fine: 0.01, value: 18.6, unit: '' }, function (v) { st.plat[st.sel] = v; draw(); });
      st.cA = UI.ctrl(o.ctrls, { label: 'Slope → age dial', min: 3.5e9, max: 5.0e9, step: 1e6, fine: 1e6, value: 4.4e9, fmt: function (v) { return (v / 1e9).toFixed(3) + ' Gyr (S = ' + P.slope(v).toFixed(4) + ')'; } }, function (v) { st.age = v; draw(); });
      st.cE = UI.ctrl(o.ctrls, { label: 'Error bar ±', min: 0.005e9, max: 0.3e9, step: 1e6, fine: 1e6, value: 0.1e9, fmt: function (v) { return (v / 1e6).toFixed(0) + ' Myr'; } }, function (v) { st.err = v; draw(); });
      o.ctrls.onclick = function (e) { var b = e.target.getAttribute('data-b'), s = e.target.getAttribute('data-s'); if (s !== null && s !== undefined) { st.sel = +s; if (st.plat[st.sel]) st.cP.set(st.plat[st.sel], true); draw(); return; }
        if (b === 'bag') { if (st.at < 0) return setFb(o, 'info', 'Drive the sled to a stone first.'); st.bagged[st.at] = true; setFb(o, 'ok', 'Sterile bag over stone ' + (st.at + 1) + '.'); }
        if (b === 'pick') { if (st.at < 0) return setFb(o, 'info', 'Drive the sled to a stone first.'); st.got[st.at] = true; if (!st.bagged[st.at]) setFb(o, 'bad', 'Touched without a bag: a handling blank is now in stone ' + (st.at + 1) + '.'); else setFb(o, 'ok', 'Stone ' + (st.at + 1) + ' collected clean.'); st.sel = st.at; }
        if (b === 'leach') { if (!st.got[st.sel]) return setFb(o, 'info', 'Collect stone ' + (st.sel + 1) + ' first.'); st.steps[st.sel]++; }
        draw(); };
      map.onpointerdown = function (e) { map.setPointerCapture(e.pointerId); mv(e); map.onpointermove = mv; }; map.onpointerup = function () { map.onpointermove = null; };
      function mv(e) { var r = map.getBoundingClientRect(); st.sled = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height }; st.at = -1; d.stones.forEach(function (s, i) { if (Math.hypot((s.pos.x - st.sled.x) * 640, (s.pos.y - st.sled.y) * 280) < 30) st.at = i; }); draw(); }
      draw();
    }
    function cur(i) { return L.SURVEY.leach(d.stones[i], st.steps[i], st.bagged[i] || !st.got[i]); }
    function draw() {
      var g = map.getContext('2d'), W = map.width, H = map.height; var bg = g.createLinearGradient(0, 0, W, H); bg.addColorStop(0, '#bfe6ff'); bg.addColorStop(1, '#7fb8e0'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
      d.stones.forEach(function (s, i) { g.fillStyle = st.got[i] ? 'rgba(20,20,30,.3)' : '#1b1b26'; g.beginPath(); g.ellipse(s.pos.x * W, s.pos.y * H, 13, 9, 0.3, 0, 7); g.fill(); g.fillStyle = '#0a1330'; g.font = 'bold 13px system-ui'; g.fillText((i + 1) + (st.bagged[i] ? ' ✓bag' : ''), s.pos.x * W + 14, s.pos.y * H - 10); });
      g.fillStyle = '#d9673b'; g.fillRect(st.sled.x * W - 18, st.sled.y * H - 10, 36, 20); g.fillStyle = '#0a1330'; g.font = '12px system-ui'; g.fillText('sled', st.sled.x * W - 12, st.sled.y * H + 24);
      plot.clear(); for (var i = 0; i < 5; i++) { if (!st.got[i]) continue; var c = cur(i); plot.pt(c.x, c.y, 'rgba(255,122,107,.6)', 5); if (st.plat[i]) { var yv = c.plateauY + (st.plat[i] - c.plateauX) * 0; var pp = platPoint(i); plot.pt(pp.x, pp.y, '#eef2ff', 8, '' + (i + 1)); } } line.draw();
      var c0 = st.got[st.sel] ? cur(st.sel) : null;
      ro.innerHTML = '<div>Stone ' + (st.sel + 1) + ' now<b>' + (c0 ? c0.x.toFixed(3) : '—') + '</b></div><div>Leach steps<b>' + st.steps[st.sel] + '</b></div><div>Line slope<b>' + line.slope().toFixed(4) + '</b></div><div>Dial S(t)<b>' + P.slope(st.age).toFixed(4) + '</b></div>';
      tick(o, 'col', st.got.every(Boolean)); tick(o, 'lea', st.plat.every(function (v) { return v; })); tick(o, 'fit', Math.abs(line.slope() - d.slope) / d.slope < 0.02);
    }
    function platPoint(i) { var c = L.SURVEY.leach(d.stones[i], 99, st.bagged[i]); var x = st.plat[i]; // a marked plateau value carries its matching 207/204 on the stone's mixing line
      var t = (x - c.plateauX), slopeMix = (d.stones[i].rind.y - c.plateauY) / (d.stones[i].rind.x - c.plateauX); return { x: x, y: c.plateauY + t * slopeMix }; }
    function score() {
      if (!st.got.every(Boolean) || !st.plat.every(function (v) { return v; })) return finish(o, 4, 0, 'Collect, leach and mark all five stones first.');
      var e = Math.abs(st.age - d.t) / d.t, allBag = st.bagged.every(Boolean), platOK = d.stones.every(function (s, i) { return Math.abs(st.plat[i] - s.x) / s.x <= 0.01; }), dialMatch = Math.abs(P.slope(st.age) - line.slope()) / line.slope() < 0.01, s2 = 0;
      if (!dialMatch) return finish(o, 4, 0, 'Set the age dial so its S(t) matches YOUR line\'s slope.');
      if (e <= 0.03) s2 = 1; if (e <= 0.02 && allBag) s2 = 2; if (e <= 0.01 && allBag && platOK) s2 = 3;
      return finish(o, 4, s2, s2 ? 'Age ' + (d.t / 1e9).toFixed(3) + ' Gyr; you said ' + (st.age / 1e9).toFixed(3) + ' ± ' + (st.err / 1e6).toFixed(0) + ' Myr.' : 'More than 3% off.');
    }
    o.act.addEventListener('click', function (e) { var a = e.target.getAttribute('data-a'); if (a === 'score') score(); if (a === 'reset') reset(seed + 1); });
    reset(1); best(o, 4);
    var api = { reset: function (sd) { reset(sd || 1); }, bag: function (i) { st.bagged[i] = true; st.got[i] = true; draw(); }, leach: function (i, n) { st.got[i] = true; st.steps[i] = n; draw(); return cur(i); }, plateau: function (i, v) { st.plat[i] = v; draw(); }, fit: function (m, c) { line.set(m, c); draw(); }, report: function (age, err) { st.age = age; st.err = err; st.cA.set(age, true); st.cE.set(err, true); draw(); }, score: score, data: function () { return d; },
      answers: function () { return '<p>Bag every stone. Plateaus (²⁰⁶Pb/²⁰⁴Pb): ' + d.stones.map(function (s) { return s.x.toFixed(2); }).join(', ') + '. Slope <b>' + d.slope.toFixed(4) + '</b> → age <b>' + (d.t / 1e9).toFixed(3) + ' Gyr</b>.</p>'; },
      solve: function () { d.stones.forEach(function (s, i) { api.bag(i); api.leach(i, 8); api.plateau(i, s.x); }); var f = L.lsq(d.stones.map(function (s) { return { x: s.x, y: s.y }; })); api.fit(f.slope, f.icpt); api.report(P.slopeToAge(f.slope), 0.02e9); return score(); } };
    return api;
  }
  root.RTPField = { mount: function (box, sub) {
    var chN = (root.RTP_LESSON && root.RTP_LESSON.ch) || 1;
    if (chN !== 1 && root.RTPField.mountChapter) return root.RTPField.mountChapter(box, chN, sub); var api = [null, I1, I2, I3, I4][sub](box); root['RTP_SURVEY_I' + sub] = api; root.RTP_QZ.register({ id: 'ch1-I' + sub + '-survey', ch: 1, sub: 'I.' + sub, kind: 'survey', flagship: sub === 3, tab: 'field', answers: api.answers, solve: api.solve, api: api }); return api; } };
})(window);
