/* Chapter II Field Surveys. II.1 Find the Core (flagship seismometer / shadow-zone lab); II.2 Wind the Dynamo; II.3 Read the Lava Stack; II.4 Mars or Earth?
   Seeded generators in ch2lib.js (RTP_CH2.SV). */
(function (root) {
  'use strict';
  var K = root.RTP_CH2, UI = root.RTPUI, h = UI.h, fmt = UI.fmt, esc = UI.esc, D2R = Math.PI / 180;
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
  function best(o, sub) { o.top.querySelector('.best').textContent = 'best ' + UI.stars(root.RTPStore.fieldStars(2, sub)); }
  function finish(o, sub, st, msg) { setFb(o, st ? 'ok' : 'bad', msg + (st ? ' <span class="stars">' + UI.stars(st) + '</span>' : '')); if (st) root.RTPCH.win(st, { sub: sub, kind: 'survey' }); best(o, sub); return { stars: st }; }
  function xy(cv, ev) { var r = cv.getBoundingClientRect(); return { x: (ev.clientX - r.left) * cv.width / r.width, y: (ev.clientY - r.top) * cv.height / r.height }; }

  /* ================= II.1 Find the Core ================= */
  function S1(box) {
    var o = shell(box, 'Find the Core', 'One big quake. Place five seismometers around the planet, read which ones catch S waves, find where the S waves stop (the shadow edge), and estimate the core radius. Model: constant-speed mantle, straight rays, so the shadow edge sits at 2·acos(rᶜₒᵣₑ / R).', '4 to 5 min');
    taskList(o, [['place', 'Tap the globe to place all five seismometers at different distances from the quake.'], ['read', 'Tap READ STATIONS: each shows S waves (✔) or silence (✘).'], ['edge', 'Drag the gold shadow-edge marker to where S waves disappear.'], ['radius', 'Dial the core radius from r = R·cos(Δ/2).']]);
    var cv = h('<canvas width="640" height="560" aria-label="globe cross-section: place seismometers"></canvas>'); o.l.appendChild(cv);
    var tr = h('<canvas width="640" height="230" aria-label="seismometer traces" style="margin-top:10px"></canvas>'); o.l.appendChild(tr);
    var ro = h('<div class="readouts"></div>'); o.ctrls.appendChild(ro);
    var bRead = h('<button class="btn" type="button" data-read>READ STATIONS</button>'); o.ctrls.appendChild(bRead);
    var d, st, seed = 1, cEdge, cR;
    var CX = 320, CY = 290, RP = 230;
    function reset(sd) {
      seed = sd || seed; d = K.SV.II1(seed); st = { st: [], read: false, edge: 80, rc: 2500 };
      o.ctrls.querySelectorAll('.ctrl,.commit').forEach(function (e) { e.remove(); });
      cEdge = UI.ctrl(o.ctrls, { label: 'Shadow edge Δ', min: 60, max: 160, step: 0.5, value: 80, unit: '°', fmt: function (v) { return v.toFixed(1); } }, function (v) { st.edge = v; draw(); });
      cR = UI.ctrl(o.ctrls, { label: 'Core radius', min: 1500, max: 5500, step: 10, value: 2500, unit: 'km', fmt: function (v) { return v.toFixed(0); } }, function (v) { st.rc = v; draw(); });
      draw();
    }
    function angOf(p) { var a = Math.atan2(p.x - CX, CY - p.y) / D2R; return Math.abs(a); } // 0 at top (quake), 180 at bottom
    function pos(delta, side) { var a = delta * D2R; return { x: CX + side * RP * Math.sin(a), y: CY - RP * Math.cos(a) }; }
    cv.addEventListener('pointerdown', function (e) {
      var p = xy(cv, e), dx = p.x - CX, dy = p.y - CY, rr = Math.hypot(dx, dy);
      if (Math.abs(rr - RP) > 40) { setFb(o, 'info', 'Tap on the surface of the globe.'); return; }
      // edge marker drag?
      var ep = pos(st.edge, 1), ep2 = pos(st.edge, -1);
      if (Math.hypot(p.x - ep.x, p.y - ep.y) < 30 || Math.hypot(p.x - ep2.x, p.y - ep2.y) < 30) { st.dragEdge = true; return; }
      if (st.st.length >= 5) { setFb(o, 'info', 'All five seismometers are placed. Drag the gold marker to the shadow edge.'); return; }
      var delta = angOf(p); if (delta < 8) { setFb(o, 'info', 'Too close to the quake. Move further around.'); return; }
      st.st.push({ delta: delta, side: dx >= 0 ? 1 : -1 }); st.read = false; draw();
      setFb(o, 'ok', 'Seismometer ' + st.st.length + ' placed at Δ = ' + delta.toFixed(0) + '° from the quake.');
    });
    cv.addEventListener('pointermove', function (e) { if (!st.dragEdge) return; var p = xy(cv, e); var delta = angOf(p); st.edge = Math.max(60, Math.min(160, delta)); cEdge.set(st.edge, true); draw(); });
    cv.addEventListener('pointerup', function () { st.dragEdge = false; });
    bRead.onclick = function () { if (st.st.length < 5) { setFb(o, 'bad', 'Place all five seismometers first.'); return; } st.read = true; draw(); setFb(o, 'ok', 'Readings in. ✔ = S waves arrived, ✘ = silent (in the shadow).'); };
    function draw() {
      var g = cv.getContext('2d'), W = cv.width, H = cv.height;
      g.fillStyle = '#060b1f'; g.fillRect(0, 0, W, H);
      // mantle
      var mg = g.createRadialGradient(CX - 60, CY - 60, 20, CX, CY, RP); mg.addColorStop(0, '#3a2a24'); mg.addColorStop(1, '#1b1420'); g.fillStyle = mg; g.beginPath(); g.arc(CX, CY, RP, 0, 7); g.fill();
      // core (revealed only faintly as outline? show true core after read as a hidden interior: draw mantle only; core drawn as estimate ring)
      g.strokeStyle = 'rgba(255,170,80,.85)'; g.lineWidth = 2; g.setLineDash([8, 6]); g.beginPath(); g.arc(CX, CY, RP * st.rc / d.R, 0, 7); g.stroke(); g.setLineDash([]);
      g.fillStyle = '#ffb060'; g.font = 'bold 18px system-ui'; g.textAlign = 'center'; g.fillText('your core estimate', CX, CY + 6);
      g.strokeStyle = 'rgba(200,220,255,.6)'; g.lineWidth = 2; g.beginPath(); g.arc(CX, CY, RP, 0, 7); g.stroke();
      // quake
      g.fillStyle = '#ff5a4a'; g.beginPath(); g.arc(CX, CY - RP, 11, 0, 7); g.fill(); g.fillStyle = '#ffd36b'; g.font = 'bold 18px system-ui'; g.fillText('QUAKE', CX, CY - RP - 18);
      // rays to stations
      st.st.forEach(function (s, i) {
        var p = pos(s.delta, s.side), inShadow = s.delta > d.edge;
        g.strokeStyle = !st.read ? 'rgba(150,170,230,.35)' : inShadow ? 'rgba(255,110,100,.35)' : 'rgba(110,200,255,.8)'; g.lineWidth = 2;
        g.beginPath(); g.moveTo(CX, CY - RP); g.lineTo(p.x, p.y); g.stroke();
        g.fillStyle = !st.read ? '#dfe7ff' : inShadow ? '#ff7a6b' : '#5ec8ff'; g.beginPath(); g.arc(p.x, p.y, 10, 0, 7); g.fill();
        g.fillStyle = '#eef2ff'; g.font = 'bold 18px system-ui'; g.textAlign = s.side > 0 ? 'left' : 'right'; g.fillText((i + 1) + ' · ' + s.delta.toFixed(0) + '°' + (st.read ? (inShadow ? ' ✘' : ' ✔') : ''), p.x + s.side * 16, p.y + 6);
      });
      // edge markers
      [1, -1].forEach(function (sd) { var p = pos(st.edge, sd); g.strokeStyle = '#ffd36b'; g.lineWidth = 4; g.beginPath(); g.arc(p.x, p.y, 16, 0, 7); g.stroke(); });
      g.fillStyle = '#ffd36b'; g.font = 'bold 18px system-ui'; g.textAlign = 'left'; g.fillText('shadow edge Δ = ' + st.edge.toFixed(1) + '°', 14, 28);
      // traces
      var t = tr.getContext('2d'); t.fillStyle = '#060b1f'; t.fillRect(0, 0, tr.width, tr.height);
      t.fillStyle = '#a8b3d8'; t.font = '18px system-ui'; t.textAlign = 'left'; t.fillText('S-wave traces', 12, 24);
      for (var i = 0; i < 5; i++) {
        var y = 48 + i * 36, s = st.st[i]; t.strokeStyle = '#2c3d78'; t.beginPath(); t.moveTo(150, y); t.lineTo(620, y); t.stroke();
        t.fillStyle = '#dfe7ff'; t.font = '18px system-ui'; t.fillText('station ' + (i + 1), 14, y + 6);
        if (s && st.read) { var silent = s.delta > d.edge; t.strokeStyle = silent ? '#ff7a6b' : '#5ec8ff'; t.lineWidth = 2; t.beginPath();
          for (var x = 150; x < 620; x += 3) { var yy = y + Math.sin(x * 0.09 + i) * (silent ? 1.2 : (x > 300 && x < 470 ? 13 : 2)); x === 150 ? t.moveTo(x, yy) : t.lineTo(x, yy); } t.stroke(); }
      }
      ro.innerHTML = '<div>Stations placed<b>' + st.st.length + ' / 5</b></div><div>Shadow edge Δ<b>' + st.edge.toFixed(1) + '°</b></div><div>Core radius dial<b>' + st.rc.toFixed(0) + ' km</b></div><div>r = R·cos(Δ/2)<b>' + K.P.coreFromShadow(st.edge).toFixed(0) + ' km</b></div>';
      tick(o, 'place', st.st.length === 5); tick(o, 'read', st.read); tick(o, 'edge', st.read && Math.abs(st.edge - d.edge) <= 4); tick(o, 'radius', Math.abs(st.rc - d.rc) / d.rc <= 0.05);
    }
    function spread() { if (st.st.length < 5) return false; var a = st.st.map(function (s) { return s.delta; }); return Math.min.apply(null, a) < d.edge - 5 && Math.max.apply(null, a) > d.edge + 5; }
    function score() {
      if (st.st.length < 5) return finish(o, 1, 0, 'Place all five seismometers first.');
      if (!st.read) return finish(o, 1, 0, 'Tap READ STATIONS first.');
      if (!spread()) return finish(o, 1, 0, 'Your stations are all on one side of the shadow edge. Spread them out: some near, some far.');
      var ee = Math.abs(st.edge - d.edge), er = Math.abs(st.rc - d.rc) / d.rc, s = 0;
      if (ee <= 8) s = 1; if (ee <= 4 && er <= 0.08) s = 2; if (ee <= 2.5 && er <= 0.04) s = 3;
      return finish(o, 1, s, s ? 'Shadow edge at Δ = ' + d.edge.toFixed(1) + '°, so rᶜₒᵣₑ = R·cos(Δ/2) ≈ ' + d.rc + ' km (you dialled ' + st.rc.toFixed(0) + ' km).' : 'Edge off by ' + ee.toFixed(1) + '°. Put the marker between the last ✔ and the first ✘.');
    }
    o.act.addEventListener('click', function (e) { var a = e.target.getAttribute('data-a'); if (a === 'score') score(); if (a === 'reset') reset(seed + 1); });
    reset(1); best(o, 1);
    return { reset: function (sd) { reset(sd || 1); }, data: function () { return d; }, score: score,
      answers: function () { return '<p>Shadow edge Δ = <b>' + d.edge.toFixed(1) + '°</b>; core radius r = R·cos(Δ/2) = <b>' + d.rc + ' km</b>. Place stations on both sides of the edge.</p>'; },
      solve: function () { var e = d.edge; st.st = [{ delta: Math.max(15, e - 50), side: 1 }, { delta: e - 20, side: -1 }, { delta: e - 6, side: 1 }, { delta: e + 8, side: -1 }, { delta: Math.min(178, e + 40), side: 1 }]; st.read = true; st.edge = e; cEdge.set(e, true); st.rc = d.rc; cR.set(d.rc, true); draw(); return score(); } };
  }

  /* ================= II.2 Wind the Dynamo ================= */
  function S2(box) {
    var o = shell(box, 'Wind the Dynamo', 'Core flow speed decides whether the dynamo runs. Rₘ = μ₀ σ U L. Dial the flow speed until Rₘ matches the target, then commit.', '3 min');
    taskList(o, [['rm', 'Dial U so Rₘ reaches the target (± 5%).'], ['commit', 'Commit U with its unit.']]);
    var cv = h('<canvas width="640" height="380" aria-label="dynamo regime gauge"></canvas>'); o.l.appendChild(cv);
    var ro = h('<div class="readouts"></div>'); o.ctrls.appendChild(ro);
    var d, st, seed = 1, cU, cm;
    function reset(sd) {
      seed = sd || seed; d = K.SV.II2(seed); st = { U: 1e-4 };
      o.ctrls.querySelectorAll('.ctrl,.commit').forEach(function (e) { e.remove(); });
      cU = UI.ctrl(o.ctrls, { label: 'Core flow speed U', min: 0.05, max: 3, step: 0.01, value: 0.1, unit: 'mm/s', fmt: function (v) { return v.toFixed(2); } }, function (v) { st.U = v / 1000; draw(); });
      cm = UI.commit(o.ctrls, 'Commit U', ['mm/s', 'm/s'], '');
      draw();
    }
    function target() { return d.Rm; }
    function rm() { return K.P.Rm(d.sigma, st.U, d.L); }
    function draw() {
      var g = cv.getContext('2d'), W = cv.width, H = cv.height; g.fillStyle = '#060b1f'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#dfe7ff'; g.font = 'bold 22px system-ui'; g.textAlign = 'left'; g.fillText('MAGNETIC REYNOLDS NUMBER', 24, 40);
      var l = 40, w = W - 80, y = 120, mx = Math.max(2000, target() * 1.6);
      g.fillStyle = '#1b2550'; g.fillRect(l, y, w, 40);
      g.fillStyle = '#3f7f5f'; g.fillRect(l + 50 / mx * w, y, w - 50 / mx * w, 40);
      g.fillStyle = '#6eaaff'; g.fillRect(l, y, Math.min(1, rm() / mx) * w, 40);
      g.strokeStyle = '#ffd36b'; g.lineWidth = 4; var tx = l + target() / mx * w; g.beginPath(); g.moveTo(tx, y - 16); g.lineTo(tx, y + 56); g.stroke();
      g.fillStyle = '#ffd36b'; g.font = 'bold 20px system-ui'; g.fillText('target ' + target().toFixed(0), Math.min(tx, W - 150), y - 24);
      g.fillStyle = '#a8b3d8'; g.font = '18px system-ui'; g.fillText('Rₘ ≈ 50: dynamo possible', l + 50 / mx * w + 6, y + 84);
      g.fillStyle = '#dfe7ff'; g.font = 'bold 22px system-ui'; g.fillText('Rₘ = ' + rm().toFixed(0), l, y + 140);
      g.font = '18px system-ui'; g.fillStyle = '#a8b3d8'; g.fillText('σ = ' + (d.sigma / 1e5).toFixed(0) + ' × 10⁵ S/m · L = 2,260 km', l, y + 172);
      ro.innerHTML = '<div>U<b>' + (st.U * 1000).toFixed(2) + ' mm/s</b></div><div>Rₘ<b>' + rm().toFixed(0) + '</b></div><div>Target Rₘ<b>' + target().toFixed(0) + '</b></div>';
      tick(o, 'rm', Math.abs(rm() - target()) / target() <= 0.05);
    }
    function score() {
      var g = cm.get(); if (!isFinite(g.v)) return finish(o, 2, 0, 'Commit U first.');
      var v = g.v; if (g.u === 'm/s') v *= 1000; if (!g.u) return finish(o, 2, 0, 'Pick a unit.');
      var tru = d.U * 1000, e = Math.abs(v - tru) / tru, er = Math.abs(rm() - target()) / target(), s = 0;
      if (e <= 0.10) s = 1; if (e <= 0.05 && er <= 0.05) s = 2; if (e <= 0.02 && er <= 0.03) s = 3;
      tick(o, 'commit', s > 0);
      return finish(o, 2, s, s ? 'U = Rₘ / (μ₀ σ L) ≈ ' + tru.toFixed(2) + ' mm/s.' : 'U is off by ' + (e * 100).toFixed(0) + '%.');
    }
    o.act.addEventListener('click', function (e) { var a = e.target.getAttribute('data-a'); if (a === 'score') score(); if (a === 'reset') reset(seed + 1); });
    reset(1); best(o, 2);
    return { reset: function (sd) { reset(sd || 1); }, data: function () { return d; }, score: score,
      answers: function () { return '<p>Target Rₘ ' + d.Rm.toFixed(0) + ': U = <b>' + (d.U * 1000).toFixed(2) + ' mm/s</b>.</p>'; },
      solve: function () { cU.set(d.U * 1000, true); st.U = d.U; cm.set((d.U * 1000).toFixed(3), 'mm/s'); draw(); return score(); } };
  }

  /* ================= II.3 Read the Lava Stack ================= */
  function S3(box) {
    var o = shell(box, 'Read the Lava Stack', 'A stack of lava flows, oldest at the bottom. Each flow locked in the field direction when it cooled. Tap a layer to flip your reading of its polarity, then commit how many reversals the stack recorded.', '3 to 4 min');
    taskList(o, [['read', 'Tap layers until every arrow matches the recorded polarity.'], ['count', 'Commit the number of reversals (polarity changes between neighbouring layers).']]);
    var cv = h('<canvas width="640" height="520" aria-label="lava stack with polarity arrows"></canvas>'); o.l.appendChild(cv);
    var ro = h('<div class="readouts"></div>'); o.ctrls.appendChild(ro);
    var d, st, seed = 1, cm;
    function reset(sd) {
      seed = sd || seed; d = K.SV.II3(seed); st = { guess: d.layers.map(function () { return 0; }) };
      o.ctrls.querySelectorAll('.commit').forEach(function (e) { e.remove(); });
      cm = UI.commit(o.ctrls, 'Reversals recorded', [], '');
      draw();
    }
    var TOP = 40, LH = 62;
    cv.addEventListener('pointerdown', function (e) {
      var p = xy(cv, e), row = Math.floor((p.y - TOP) / LH); if (row < 0 || row >= d.layers.length) return;
      var idx = row; // drawn top = youngest = last
      var li = d.layers.length - 1 - idx; st.guess[li] = st.guess[li] === 0 ? 1 : st.guess[li] === 1 ? -1 : 1; draw();
    });
    function draw() {
      var g = cv.getContext('2d'); g.fillStyle = '#060b1f'; g.fillRect(0, 0, cv.width, cv.height);
      g.font = 'bold 20px system-ui'; g.textAlign = 'left';
      for (var row = 0; row < d.layers.length; row++) {
        var li = d.layers.length - 1 - row, L = d.layers[li], y = TOP + row * LH;
        g.fillStyle = li % 2 ? '#3a2a2a' : '#2c2230'; g.fillRect(30, y, 580, LH - 6);
        g.fillStyle = '#dfe7ff'; g.fillText('layer ' + (li + 1) + ' · ' + L.ageKa + ' ka', 46, y + 36);
        // recorded polarity shown as small marker colour band
        g.fillStyle = L.pol > 0 ? '#5ec8ff' : '#ffb060'; g.fillRect(330, y + 8, 14, LH - 22);
        var gp = st.guess[li];
        g.strokeStyle = gp === 0 ? '#667' : gp === L.pol ? '#7dffb0' : '#ff7a6b'; g.lineWidth = 5;
        var ax = 420, ay = y + LH / 2 - 3; g.beginPath();
        if (gp === 0) { g.moveTo(ax - 20, ay); g.lineTo(ax + 20, ay); } else { var dir = gp > 0 ? 1 : -1; g.moveTo(ax - 40 * dir, ay); g.lineTo(ax + 40 * dir, ay); g.lineTo(ax + 26 * dir, ay - 12); g.moveTo(ax + 40 * dir, ay); g.lineTo(ax + 26 * dir, ay + 12); }
        g.stroke();
      }
      g.fillStyle = '#a8b3d8'; g.font = '18px system-ui'; g.fillText('tap a layer to set your arrow · colour tab = recorded polarity', 30, cv.height - 12);
      var ok = d.layers.every(function (L, i) { return st.guess[i] === L.pol; });
      tick(o, 'read', ok);
      ro.innerHTML = '<div>Layers read correctly<b>' + d.layers.filter(function (L, i) { return st.guess[i] === L.pol; }).length + ' / ' + d.layers.length + '</b></div>';
    }
    function score() {
      var ok = d.layers.every(function (L, i) { return st.guess[i] === L.pol; });
      var g = cm.get(); if (!isFinite(g.v)) return finish(o, 3, 0, 'Commit the number of reversals.');
      if (!ok) return finish(o, 3, 0, 'Some arrows do not match the recorded polarity yet.');
      var good = Math.round(g.v) === d.flips; tick(o, 'count', good);
      return finish(o, 3, good ? 3 : Math.abs(g.v - d.flips) <= 1 ? 1 : 0, 'The stack recorded ' + d.flips + ' reversal' + (d.flips === 1 ? '' : 's') + '.');
    }
    o.act.addEventListener('click', function (e) { var a = e.target.getAttribute('data-a'); if (a === 'score') score(); if (a === 'reset') reset(seed + 1); });
    reset(1); best(o, 3);
    return { reset: function (sd) { reset(sd || 1); }, data: function () { return d; }, score: score,
      answers: function () { return '<p>Polarities (oldest first): ' + d.layers.map(function (L) { return L.pol > 0 ? 'N' : 'R'; }).join(' ') + '. Reversals: <b>' + d.flips + '</b>.</p>'; },
      solve: function () { d.layers.forEach(function (L, i) { st.guess[i] = L.pol; }); cm.set(String(d.flips)); draw(); return score(); } };
  }

  /* ================= II.4 Mars or Earth? ================= */
  function S4(box) {
    var o = shell(box, 'Mars or Earth?', 'A planet loses heat through its surface, and the surface grows as R², while the heat stored grows as R³. So heat loss per unit volume scales as 1/R: small planets cool faster. Dial a planet radius and compare its cooling rate with Earth\'s, then commit the ratio.', '3 min');
    taskList(o, [['dial', 'Dial the mystery planet\'s radius.'], ['ratio', 'Commit how many times faster it cools than Earth.']]);
    var cv = h('<canvas width="640" height="420" aria-label="two planets compared"></canvas>'); o.l.appendChild(cv);
    var ro = h('<div class="readouts"></div>'); o.ctrls.appendChild(ro);
    var d, st, seed = 1, cR, cm;
    function reset(sd) {
      seed = sd || seed; d = K.SV.II4(seed); st = { R: 5000 };
      o.ctrls.querySelectorAll('.ctrl,.commit').forEach(function (e) { e.remove(); });
      o.ctrls.insertBefore(h('<div class="card small">Mystery planet radius: <b>' + d.Rp + ' km</b> · Earth radius 6,371 km.</div>'), o.ctrls.firstChild);
      cR = UI.ctrl(o.ctrls, { label: 'Planet radius', min: 1500, max: 7000, step: 10, value: 5000, unit: 'km', fmt: function (v) { return v.toFixed(0); } }, function (v) { st.R = v; draw(); });
      cm = UI.commit(o.ctrls, 'Cools faster by a factor', [], '');
      draw();
    }
    function draw() {
      var g = cv.getContext('2d'), W = cv.width, H = cv.height; g.fillStyle = '#060b1f'; g.fillRect(0, 0, W, H);
      var sc = 150 / 7000;
      function planet(cx, R, col1, col2, label) { var r = R * sc; var pg = g.createRadialGradient(cx - r / 3, H / 2 - r / 3, 4, cx, H / 2, r); pg.addColorStop(0, col1); pg.addColorStop(1, col2); g.fillStyle = pg; g.beginPath(); g.arc(cx, H / 2, r, 0, 7); g.fill(); g.fillStyle = '#dfe7ff'; g.font = 'bold 20px system-ui'; g.textAlign = 'center'; g.fillText(label, cx, H - 24); }
      planet(180, d.Re, '#6aa6f0', '#0e2a5c', 'Earth · 6,371 km');
      planet(470, st.R, '#e89a6a', '#6a2c14', 'dial · ' + st.R.toFixed(0) + ' km');
      ro.innerHTML = '<div>Dial radius<b>' + st.R.toFixed(0) + ' km</b></div><div>Mystery radius<b>' + d.Rp + ' km</b></div><div>Cooling ratio Rₑ / R<b>' + (d.Re / st.R).toFixed(2) + '</b></div>';
      tick(o, 'dial', Math.abs(st.R - d.Rp) / d.Rp <= 0.03);
    }
    function score() {
      var g = cm.get(); if (!isFinite(g.v)) return finish(o, 4, 0, 'Commit the factor.');
      var e = Math.abs(g.v - d.ratio) / d.ratio, ed = Math.abs(st.R - d.Rp) / d.Rp, s = 0;
      if (e <= 0.10) s = 1; if (e <= 0.05 && ed <= 0.05) s = 2; if (e <= 0.02 && ed <= 0.03) s = 3;
      tick(o, 'ratio', s > 0);
      return finish(o, 4, s, s ? 'Cooling rate scales as 1/R: factor ≈ ' + d.ratio.toFixed(2) + '.' : 'Off by ' + (e * 100).toFixed(0) + '%. Use Rₑarth / R(planet).');
    }
    o.act.addEventListener('click', function (e) { var a = e.target.getAttribute('data-a'); if (a === 'score') score(); if (a === 'reset') { reset(seed + 1); } });
    reset(1); best(o, 4);
    return { reset: function (sd) { reset(sd || 1); }, data: function () { return d; }, score: score,
      answers: function () { return '<p>Radius ' + d.Rp + ' km; cooling factor Rₑ/R = <b>' + d.ratio.toFixed(3) + '</b>.</p>'; },
      solve: function () { st.R = d.Rp; cR.set(d.Rp, true); cm.set(d.ratio.toFixed(3)); draw(); return score(); } };
  }

  root.RTPField = root.RTPField || {};
  root.RTPField.mountChapter = function (box, ch, sub) {
    if (ch !== 2) return null;
    var api = [null, S1, S2, S3, S4][sub](box);
    root['RTP_SURVEY_II' + sub] = api;
    root.RTP_QZ.register({ id: 'ch2-II' + sub + '-survey', ch: 2, sub: 'II.' + sub, kind: 'survey', flagship: sub === 1, tab: 'field', answers: api.answers, solve: api.solve, api: api });
    return api;
  };
})(window);
