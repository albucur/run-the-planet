/* Chapter III console · PLATE DRIVER (signature toy). Modes per file: III.1 drift, III.2 rift, III.3 stripes, III.4 subduction.
   Model in ch3lib.js (RTP_CH3). Three plates A (west), B (east), C (south) are driven by ridge push and slab pull.
   The map animates only while a run plays; idle and hidden = 0 frames. */
(function (root) {
  'use strict';
  var K = root.RTP_CH3, PD = K.PD, UI = root.RTPUI, h = UI.h, stars = UI.stars;
  var RM = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var IDS = K.IDS;
  var MODES = { 1: { name: 'Drift', tag: 'III.1' }, 2: { name: 'Rift', tag: 'III.2' }, 3: { name: 'Stripes', tag: 'III.3' }, 4: { name: 'Subduction', tag: 'III.4' } };
  var MISS = {
    1: [
      { id: 'M1', t: 'Close the Atlantic', brief: 'Plates A and B start far apart. Set ridge push and slab pull so both continents meet in the middle within 100 million years. Physically possible speeds only: 20 cm/yr or less. Par 3 force settings.' },
      { id: 'M2', t: 'Rebuild Pangaea', brief: 'Bring all three continents, A, B and C, to the ghost outlines of Pangaea within 100 million years, at 20 cm/yr or less. Par 3 force settings.' },
      { id: 'M3', t: 'Budget Rebuild', brief: 'Same Pangaea, but every slider move costs: keep the force changes low. Match the outlines. Par 3.' },
      { id: 'M4', t: 'Break One Rule', bonus: true, brief: 'BONUS: switch on LOCK THE PLATES. The plates freeze, volcano lines go quiet and carbon stops recycling. Run 100 million years and commit how many times today\'s CO₂ the air reaches.' } ],
    2: [
      { id: 'M1', t: 'Pull Toward the Middle', brief: 'Slab pull drags a plate toward its trench. Drive plates A and B toward Pangaea, using slab pull as the main driver. Meet within 100 million years. Par 3.' },
      { id: 'M2', t: 'Map and Move', brief: 'Rebuild Pangaea within 100 million years using slab pull and ridge push, at 20 cm/yr or less. Par 3.' },
      { id: 'M3', t: 'Slow and Steady', brief: 'Rebuild Pangaea with no plate faster than 5 cm/yr. Par 3.' },
      { id: 'M4', t: 'Break One Rule', bonus: true, brief: 'BONUS: LOCK THE PLATES, run 100 million years, and commit the CO₂ level reached (× today).' } ],
    3: [
      { id: 'M1', t: 'Stripe Speedometer', brief: 'Magnetic stripes record time. Drive the plates and watch the mirrored stripes. Rebuild Pangaea within 100 million years. Par 3.' },
      { id: 'M2', t: 'Mirror Image', brief: 'Rebuild Pangaea while the stripes stay mirrored about the ridge. Par 3.' },
      { id: 'M3', t: 'Budget Rebuild', brief: 'Rebuild Pangaea with few force changes. Par 3.' },
      { id: 'M4', t: 'STORM MODE · Rift the Supercontinent', bonus: true, brief: 'BONUS: STORM MODE. Pangaea is assembled. Pick the weak line and pull the supercontinent apart along it to open a new ocean at least 1,500 km wide.' } ],
    4: [
      { id: 'M1', t: 'Slab Pull', brief: 'Slab pull is the strongest driver. Rebuild Pangaea within 100 million years. Par 3.' },
      { id: 'M2', t: 'Trench Lines', brief: 'Rebuild Pangaea and keep the subduction zones (volcano arcs and deep quakes) active for the whole run. Par 3.' },
      { id: 'M3', t: 'Balance the Budget', brief: 'Rebuild Pangaea with few force changes and no collisions. Par 3.' },
      { id: 'M4', t: 'Break One Rule', bonus: true, brief: 'BONUS: LOCK THE PLATES. Volcano lines go quiet, carbon stops recycling, and the thermostat drifts (preview of Chapter V). Commit the CO₂ level reached (× today).' } ]
  };
  var NAMES = { A: 'PLATE A', B: 'PLATE B', C: 'PLATE C' };
  var COLS = { A: '#d9a441', B: '#3fb8a8', C: '#c8703f' };

  function PlateDriver(box, sub) {
    var M = MISS[sub], mission = M[0];
    var st = { f: K.zeroForces(), locked: false, result: null, prog: 1, running: false, changes: 0, storm: { line: 0, pull: 0, open: 0, ran: false } };
    var raf = 0;
    box.innerHTML = '';
    var top = h('<div></div>'); box.appendChild(top);
    var mb = UI.missionBar(top, M, mission, function (m) { pick(m); }, function (id) { return root.RTPStore.toyStars(3, sub, id); });
    var briefEl = h('<div class="brief"></div>'); top.appendChild(briefEl);
    var grid = h('<div class="toy"><div class="lcol"></div><div class="rcol"></div></div>'); box.appendChild(grid);
    var lcol = grid.querySelector('.lcol'), rcol = grid.querySelector('.rcol');
    var cv = h('<canvas width="640" height="380" aria-label="PLATE DRIVER map: three plates, ridges, trenches, volcano and earthquake lines"></canvas>'); lcol.appendChild(cv);
    var cvT = h('<canvas width="640" height="150" aria-label="plate speeds and thermostat over 100 million years" style="margin-top:10px"></canvas>'); lcol.appendChild(cvT);
    var ro = h('<div class="readouts"></div>'); rcol.appendChild(ro);
    var ctrls = h('<div></div>'); rcol.appendChild(ctrls);
    var ctl = {};
    IDS.forEach(function (k) {
      ctrls.appendChild(h('<div class="kicker" style="margin-top:6px">' + NAMES[k] + '</div>'));
      ctl[k] = {};
      ctl[k].push = UI.ctrl(ctrls, { label: NAMES[k] + ' ridge push', min: 0, max: 10, step: 0.1, value: 0, fmt: function (v) { return v.toFixed(1); } }, function (v) { st.f[k].push = v; changed(); });
      ctl[k].pull = UI.ctrl(ctrls, { label: NAMES[k] + ' slab pull', min: 0, max: 10, step: 0.1, value: 0, fmt: function (v) { return v.toFixed(1); } }, function (v) { st.f[k].pull = v; changed(); });
    });
    var stormBox = h('<div data-storm style="margin:8px 0"></div>'); rcol.appendChild(stormBox);
    var lineBtns = K.STORM.lines.map(function (L) { var b = h('<button class="btn" type="button" data-line="' + L.id + '" aria-pressed="false">LINE ' + L.id + ' · ' + L.name + '</button>'); stormBox.appendChild(b); b.onclick = function () { st.storm.line = L.id; st.storm.ran = false; st.storm.open = 0; st.changes++; draw(); syncLines(); }; return b; });
    var cPull = UI.ctrl(stormBox, { label: 'Rift pull', min: 0, max: 10, step: 0.5, value: 0, fmt: function (v) { return v.toFixed(1); } }, function (v) { st.storm.pull = v; st.storm.ran = false; st.storm.open = 0; draw(); });
    function syncLines() { lineBtns.forEach(function (b) { var on = +b.getAttribute('data-line') === st.storm.line; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); }); }
    var extra = h('<div class="row" style="margin:8px 0"></div>'); rcol.appendChild(extra);
    var bRun = h('<button class="btn primary" type="button" data-run>RUN 100 MILLION YEARS</button>'); extra.appendChild(bRun);
    var bLock = h('<button class="btn" type="button" data-lock aria-pressed="false">BREAK ONE RULE: LOCK THE PLATES</button>'); extra.appendChild(bLock);
    var commitBox = h('<div></div>'); rcol.appendChild(commitBox);
    var fbEl = h('<div class="feedback info" aria-live="polite">Set ridge push and slab pull, then run.</div>'); rcol.appendChild(fbEl);
    var acts = h('<div class="row"></div>'); rcol.appendChild(acts);
    acts.appendChild(h('<button class="btn primary" type="button" data-check>CHECK</button>'));
    acts.appendChild(h('<button class="btn ghost" type="button" data-reset>RESET</button>'));
    var bCheck = acts.querySelector('[data-check]'), bReset = acts.querySelector('[data-reset]');

    function fb(k, m) { fbEl.className = 'feedback ' + k; fbEl.innerHTML = m; }
    function isStorm() { return sub === 3 && mission.id === 'M4'; }
    function isLockMission() { return mission.id === 'M4' && !isStorm(); }
    function changed() { st.changes++; st.result = null; st.prog = 1; draw(); }
    function setup() {
      briefEl.innerHTML = '<b>' + mission.id + ' · ' + mission.t + '</b> · ' + mission.brief;
      commitBox.innerHTML = '';
      if (isLockMission()) UI.commit(commitBox, 'CO₂ reached (× today)', [], '');
      stormBox.hidden = !isStorm(); stormBox.style.display = isStorm() ? '' : 'none';
      ctrls.style.display = isStorm() ? 'none' : '';
      bLock.style.display = isStorm() ? 'none' : '';
      syncLines(); draw();
    }
    function pick(m) { mission = m; st.changes = 0; st.result = null; st.locked = false; st.storm = { line: 0, pull: 0, open: 0, ran: false }; bLock.setAttribute('aria-pressed', 'false'); bLock.classList.remove('sel'); mb.draw(m); setup(); fb('info', 'Set ridge push and slab pull, then run.'); }

    function schedule() { return [{ t: 0, f: K.clone(st.f) }]; }
    function simulate() { return K.simulate(schedule(), { locked: st.locked }); }

    var SC = 326 / PD.H, OY = 20, OX = (640 - PD.W * SC) / 2;   /* v1.4: map scaled to fit the shorter canvas so the whole map sits above the footer */
    function X(x) { return OX + x * SC; } function Y(y) { return OY + y * SC; }
    function block(g, k, p, ghost) {
      var b = PD.blocks[k];
      g.save();
      if (ghost) { g.setLineDash([7, 6]); g.strokeStyle = 'rgba(255,211,107,.85)'; g.lineWidth = 2.5; g.strokeRect(X(PD.target[k].x), Y(PD.target[k].y), b.w * SC, b.h * SC); g.setLineDash([]); g.fillStyle = 'rgba(255,211,107,.9)'; g.font = 'bold 16px system-ui'; g.textAlign = 'center'; g.fillText('TARGET ' + k, X(PD.target[k].x + b.w / 2), Y(PD.target[k].y + b.h / 2) + 6); }
      else {
        var grd = g.createLinearGradient(X(p.x), Y(p.y), X(p.x) + b.w * SC, Y(p.y) + b.h * SC); grd.addColorStop(0, COLS[k]); grd.addColorStop(1, '#1a2447');
        g.fillStyle = grd; g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 2;
        g.beginPath(); if (g.roundRect) g.roundRect(X(p.x), Y(p.y), b.w * SC, b.h * SC, 10); else g.rect(X(p.x), Y(p.y), b.w * SC, b.h * SC); g.fill(); g.stroke();
        g.fillStyle = '#f4f7ff'; g.font = 'bold 20px system-ui'; g.textAlign = 'center'; g.fillText(k, X(p.x + b.w / 2), Y(p.y + b.h / 2) + 7);
      }
      g.restore();
    }
    function arrow(g, x1, y1, x2, y2, col) {
      g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 3; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
      var a = Math.atan2(y2 - y1, x2 - x1); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - 12 * Math.cos(a - 0.4), y2 - 12 * Math.sin(a - 0.4)); g.lineTo(x2 - 12 * Math.cos(a + 0.4), y2 - 12 * Math.sin(a + 0.4)); g.closePath(); g.fill();
    }
    function volcano(g, x, y) { g.fillStyle = '#ff7a3a'; g.beginPath(); g.moveTo(x - 8, y + 6); g.lineTo(x, y - 8); g.lineTo(x + 8, y + 6); g.closePath(); g.fill(); }
    function quake(g, x, y) { g.strokeStyle = '#ff5d73'; g.lineWidth = 2.5; g.beginPath(); for (var i = 0; i < 5; i++) { var xx = x - 8 + i * 4, yy = y + (i % 2 ? -5 : 5); i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); }
    function posNow() {
      if (!st.result) return K.clone(PD.start);
      var tr = st.result.track, i = Math.min(tr.length - 1, Math.round(st.prog * (tr.length - 1)));
      return tr[i].pos;
    }
    function drawStorm(g, W, H) {
      var cx = W / 2, open = st.storm.open, half = Math.min(230, open * 0.07);
      g.fillStyle = '#0d3a6e'; g.fillRect(0, 0, W, H);
      if (open > 20) {
        var og = g.createLinearGradient(cx - half, 0, cx + half, 0); og.addColorStop(0, '#155a9c'); og.addColorStop(0.5, '#2f86c9'); og.addColorStop(1, '#155a9c'); g.fillStyle = og; g.fillRect(cx - half, 50, half * 2, H - 100);
        g.strokeStyle = '#ff8a3a'; g.lineWidth = 4; g.beginPath(); g.moveTo(cx, 60); g.lineTo(cx, H - 60); g.stroke();
        for (var y = 80; y < H - 70; y += 40) volcano(g, cx, y);
      }
      [[-1, '#c99a45'], [1, '#3fae9e']].forEach(function (s) {
        g.fillStyle = s[1];
        if (s[0] < 0) g.fillRect(30, 100, cx - half - 30, H - 200); else g.fillRect(cx + half, 100, cx - half - 30, H - 200);
      });
      if (open <= 20) {
        var xs = { 1: cx - 120, 2: cx, 3: cx + 130 };
        K.STORM.lines.forEach(function (L) { var x = xs[L.id]; g.strokeStyle = st.storm.line === L.id ? '#ffd36b' : 'rgba(255,255,255,.55)'; g.lineWidth = st.storm.line === L.id ? 4 : 2; g.setLineDash([8, 6]); g.beginPath(); g.moveTo(x + 30, 105); g.lineTo(x - 30, H - 105); g.stroke(); g.setLineDash([]); });
      }
      g.fillStyle = '#f4f7ff'; g.font = 'bold 20px system-ui'; g.textAlign = 'left';
      g.fillText('STORM MODE · new ocean ' + Math.round(open) + ' km wide (need 1,500 km)', 16, 32);
    }
    function draw() {
      var g = cv.getContext('2d'), W = cv.width, H = cv.height;
      var bgc = g.createLinearGradient(0, 0, 0, H); bgc.addColorStop(0, '#071233'); bgc.addColorStop(1, '#0a1d4a'); g.fillStyle = bgc; g.fillRect(0, 0, W, H);
      if (isStorm()) { drawStorm(g, W, H); drawTrace(); readouts(); return; }
      g.strokeStyle = 'rgba(90,140,220,.08)'; g.lineWidth = 1; for (var yy = 30; yy < H; yy += 28) { g.beginPath(); g.moveTo(0, yy); g.lineTo(W, yy); g.stroke(); }
      var pos = posNow(), s = K.speeds(st.f, st.locked), act = K.activity(st.f, st.locked);
      function ridge(x1, y1, x2, y2, on) { g.strokeStyle = on ? '#ff8a3a' : '#4a5578'; g.lineWidth = 5; g.setLineDash([14, 8]); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.setLineDash([]); }
      ridge(14, 30, 14, H - 30, act.ridges && st.f.A.push > 0);
      ridge(W - 14, 30, W - 14, H - 30, act.ridges && st.f.B.push > 0);
      ridge(30, H - 12, W - 30, H - 12, act.ridges && st.f.C.push > 0);
      IDS.forEach(function (k) { block(g, k, null, true); });
      if (sub === 3) { g.globalAlpha = 0.35; for (var i = 0; i < 9; i++) { g.fillStyle = i % 2 ? '#9fd3ff' : '#1b2c63'; g.fillRect(20 + i * 9, 40, 8, H - 80); g.fillRect(W - 28 - i * 9, 40, 8, H - 80); } g.globalAlpha = 1; }
      IDS.forEach(function (k) { block(g, k, pos[k], false); });
      IDS.forEach(function (k) {
        var b = PD.blocks[k], cx = X(pos[k].x + b.w / 2), cy = Y(pos[k].y + b.h / 2) + 30;
        if (s[k] > 0.01) { var Ln = Math.min(70, 10 + s[k] * 6); arrow(g, cx, cy, cx + PD.dir[k].x * Ln, cy + PD.dir[k].y * Ln, s[k] > PD.VMAX ? '#ff5d73' : '#ffffff'); }
      });
      function trench(x1, y1, x2, y2, on, horiz) {
        g.strokeStyle = on ? '#c58bff' : '#4a5578'; g.lineWidth = 4; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
        if (on) for (var j = 0; j < 4; j++) { var t = (j + 0.5) / 4; var x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t; if (horiz) { volcano(g, x, y - 16); quake(g, x, y + 14); } else { volcano(g, x + 16, y); quake(g, x - 14, y); } }
      }
      trench(X(pos.A.x + PD.blocks.A.w) + 12, Y(pos.A.y) - 4, X(pos.A.x + PD.blocks.A.w) + 12, Y(pos.A.y + PD.blocks.A.h) + 4, !st.locked && st.f.A.pull > 0, false);
      trench(X(pos.B.x) - 12, Y(pos.B.y) - 4, X(pos.B.x) - 12, Y(pos.B.y + PD.blocks.B.h) + 4, !st.locked && st.f.B.pull > 0, false);
      trench(X(pos.C.x) - 4, Y(pos.C.y) - 12, X(pos.C.x + PD.blocks.C.w) + 4, Y(pos.C.y) - 12, !st.locked && st.f.C.pull > 0, true);
      g.fillStyle = '#dfe7ff'; g.font = 'bold 18px system-ui'; g.textAlign = 'left';
      g.fillText('PLATE DRIVER · ' + MODES[sub].tag + ' ' + MODES[sub].name.toUpperCase(), 26, 24);
      g.font = 'bold 17px system-ui';
      g.fillStyle = st.locked ? '#9fd3ff' : '#ffd36b';
      g.fillText(st.locked ? 'PLATES LOCKED · VOLCANO LINES QUIET' : 'RIDGES ' + (act.ridges ? 'ACTIVE' : 'QUIET') + ' · TRENCHES ' + (act.trenches ? 'ACTIVE' : 'QUIET'), 26, H - 22);
      g.fillStyle = '#dfe7ff'; g.textAlign = 'right'; g.fillText('arrows: plate velocity v', W - 26, H - 22);
      drawTrace(); readouts();
    }
    function drawTrace() {
      var g = cvT.getContext('2d'), W = cvT.width, H = cvT.height; g.fillStyle = '#060b1f'; g.fillRect(0, 0, W, H);
      var l = 60, r = 16, t = 14, b = 34, pw = W - l - r, ph = H - t - b;
      g.strokeStyle = '#2c3d78'; g.strokeRect(l, t, pw, ph);
      g.font = '17px system-ui'; g.fillStyle = '#a8b3d8'; g.textAlign = 'center'; g.fillText('time (million years) 0 → 100', l + pw / 2, H - 10);
      if (isLockMission() && st.result) {
        var Y = function (v) { return t + ph - (v - 0.8) / 1.4 * ph; };
        g.strokeStyle = '#5ec8ff'; g.lineWidth = 3; g.beginPath();
        var n = Math.max(1, Math.floor(st.prog * 100));
        for (var i = 0; i <= n; i++) { var x = l + i / 100 * pw; i ? g.lineTo(x, Y(K.thermostat(i, st.locked))) : g.moveTo(x, Y(K.thermostat(i, st.locked))); }
        g.stroke();
        g.fillStyle = '#5ec8ff'; g.textAlign = 'left'; g.font = 'bold 17px system-ui'; g.fillText('THERMOSTAT · CO₂ (× today)', l + 10, t + 20);
        g.fillStyle = '#a8b3d8'; g.textAlign = 'right'; g.font = '16px system-ui'; g.fillText('1.0', l - 6, Y(1) + 5); g.fillText('1.9', l - 6, Y(1.9) + 5);
      } else if (st.result && !isStorm()) {
        var s = K.speeds(st.f, st.locked), Y2 = function (v) { return t + ph - Math.min(25, v) / 25 * ph; };
        g.strokeStyle = '#ffd36b'; g.setLineDash([6, 5]); g.beginPath(); g.moveTo(l, Y2(20)); g.lineTo(l + pw, Y2(20)); g.stroke(); g.setLineDash([]);
        g.fillStyle = '#ffd36b'; g.textAlign = 'right'; g.fillText('20', l - 6, Y2(20) + 5);
        IDS.forEach(function (k) { g.strokeStyle = COLS[k]; g.lineWidth = 3; g.beginPath(); g.moveTo(l, Y2(s[k])); g.lineTo(l + pw * st.prog, Y2(s[k])); g.stroke(); });
        g.fillStyle = '#dfe7ff'; g.textAlign = 'left'; g.font = 'bold 17px system-ui'; g.fillText('plate speed (cm/yr), limit 20', l + 10, t + 20);
      } else { g.fillStyle = '#a8b3d8'; g.textAlign = 'center'; g.fillText(isStorm() ? 'STORM MODE: pick a weak line, set the rift pull, then run' : 'press RUN to move the plates for 100 million years', l + pw / 2, t + ph / 2 + 6); }
    }
    function readouts() {
      if (isStorm()) { ro.innerHTML = '<div>Weak line<b>' + (st.storm.line ? K.STORM.lines[st.storm.line - 1].name : 'none picked') + '</b></div><div>Rift pull<b>' + st.storm.pull.toFixed(1) + '</b></div><div>Ocean width<b>' + Math.round(st.storm.open) + ' km</b></div>'; return; }
      var s = K.speeds(st.f, st.locked), mf = K.misfit(st.result ? st.result.pos : PD.start);
      ro.innerHTML = IDS.map(function (k) { return '<div>' + NAMES[k] + ' speed<b' + (s[k] > PD.VMAX ? ' style="color:#ff5d73"' : '') + '>' + s[k].toFixed(1) + ' cm/yr</b></div>'; }).join('') +
        '<div>Map misfit<b>' + Math.round(mf) + ' km</b></div><div>Force changes<b>' + st.changes + '</b></div>' + (st.locked ? '<div>CO₂<b>' + K.thermostat(100, true).toFixed(1) + ' × today</b></div>' : '');
    }
    function visible() { return box.isConnected && !document.hidden && !!box.offsetParent; }
    function stopAnim() { if (raf) cancelAnimationFrame(raf); raf = 0; }
    function stormOpen() { if (!st.storm.line) return 0; var L = K.STORM.lines[st.storm.line - 1]; return L.weak * st.storm.pull * 400; }
    function finishRun() { stopAnim(); st.prog = 1; st.running = false; if (isStorm()) { st.storm.open = stormOpen(); st.storm.ran = true; } draw(); }
    function animate() {
      stopAnim();
      if (RM || !visible()) { finishRun(); return; }
      var t0 = performance.now() - st.prog * 2400;
      function step(now) {
        raf = 0;
        if (!visible()) { finishRun(); return; }
        var p = Math.min(1, (now - t0) / 2400); st.prog = p;
        if (isStorm()) st.storm.open = stormOpen() * p;
        draw();
        if (p < 1) raf = requestAnimationFrame(step); else { st.running = false; if (isStorm()) { st.storm.open = stormOpen(); st.storm.ran = true; draw(); } }
      }
      raf = requestAnimationFrame(step);
    }
    document.addEventListener('visibilitychange', function () { if (document.hidden && st.running) finishRun(); });
    bRun.onclick = function () {
      if (!isStorm()) st.result = simulate(); else st.storm.open = 0;
      st.running = true; st.prog = 0; animate(); fb('info', 'Running 100 million years…');
      setTimeout(function () { fb('info', 'Run finished. Press CHECK.'); }, RM ? 10 : 2500);
    };
    bLock.onclick = function () { st.locked = !st.locked; bLock.setAttribute('aria-pressed', st.locked ? 'true' : 'false'); bLock.classList.toggle('sel', st.locked); st.changes++; st.result = null; draw(); };
    bReset.onclick = function () { st.changes = 0; st.result = null; st.locked = false; st.f = K.zeroForces(); IDS.forEach(function (k) { ctl[k].push.set(0, true); ctl[k].pull.set(0, true); }); st.storm = { line: 0, pull: 0, open: 0, ran: false }; cPull.set(0, true); bLock.setAttribute('aria-pressed', 'false'); draw(); fb('info', 'Reset.'); };

    function done(n, msg) { fb(n ? 'ok' : 'bad', msg + (n ? ' <span class="stars">' + stars(n) + '</span>' : '')); if (n) { root.RTPCH.win(n, { sub: sub, kind: 'toy', mission: mission.id }); mb.draw(mission); } return { pass: n > 0, stars: n }; }
    function check() {
      var id = mission.id;
      if (isStorm()) {
        if (!st.storm.ran) return done(0, 'Pick a weak line, set the rift pull, then press RUN.');
        if (st.storm.line !== K.STORM.right) return done(0, 'That line is not weak enough: the rift stalls or tears sideways. Look for the old suture.');
        if (st.storm.open >= K.STORM.openKm) return done(st.storm.open <= 2600 ? 3 : 2, 'The supercontinent rifts along the old suture and a new ocean opens, ' + Math.round(st.storm.open) + ' km wide. This is how the Atlantic began.');
        return done(0, 'The ocean is only ' + Math.round(st.storm.open) + ' km wide. Pull harder.');
      }
      if (isLockMission()) {
        if (!st.locked) return done(0, 'Switch on LOCK THE PLATES first, then RUN.');
        if (!st.result) return done(0, 'Press RUN first.');
        var v = parseFloat((commitBox.querySelector('input') || {}).value); if (!isFinite(v)) return done(0, 'Commit the CO₂ level reached.');
        var tru = K.thermostat(100, true), e = Math.abs(v - tru);
        return done(e <= 0.1 ? 3 : e <= 0.3 ? 2 : e <= 0.6 ? 1 : 0, 'With the plates locked, volcanoes go quiet and carbon stops recycling. CO₂ reaches ' + tru.toFixed(1) + ' × today and the thermostat drifts. You said ' + v.toFixed(1) + '.');
      }
      if (st.locked) return done(0, 'The plates are locked. Unlock them to move continents.');
      if (!st.result) return done(0, 'Press RUN 100 MILLION YEARS first.');
      var fast = K.tooFast(schedule(), st.locked);
      if (fast.length) return done(0, 'Plate ' + fast.join(', ') + ' moves faster than 20 cm/yr. No real plate moves that fast.');
      var pos = st.result.pos, need = (sub === 1 && id === 'M1') ? ['A', 'B'] : IDS;
      if (id === 'M2' && sub === 4) { var allPull = IDS.every(function (k) { return st.f[k].pull > 0; }); if (!allPull) return done(0, 'Keep every trench active: give each plate some slab pull.'); }
      var worst = Math.max.apply(null, need.map(function (k) { return Math.hypot(pos[k].x - PD.target[k].x, pos[k].y - PD.target[k].y); }));
      if (id === 'M3' && sub === 2 && Math.max.apply(null, IDS.map(function (k) { return K.speeds(st.f, false)[k]; })) > 5.01) return done(0, 'A plate moves faster than 5 cm/yr. Slow down.');
      if (worst <= PD.GAP_OK) {
        var n = st.changes <= 9 ? 3 : st.changes <= 14 ? 2 : 1;
        if (worst > 120) n = Math.min(n, 2);
        return done(n, 'Target reached: worst miss ' + Math.round(worst) + ' km, ' + st.changes + ' force changes.');
      }
      if (worst <= 900) return done(0, 'Close: worst miss ' + Math.round(worst) + ' km. Tune the forces.');
      return done(0, 'Not yet: worst miss ' + Math.round(worst) + ' km from the target outlines.' + (st.result.hit ? ' Continents collided.' : ''));
    }
    bCheck.onclick = check;
    setup();

    function setF(k, push, pull) { st.f[k] = { push: push, pull: pull }; ctl[k].push.set(push, true); ctl[k].pull.set(pull, true); }
    var api = {
      mission: function (id) { var m = M.filter(function (x) { return x.id === id; })[0]; if (m) pick(m); },
      state: function () { return { mission: mission.id, f: st.f, result: st.result, locked: st.locked }; },
      answers: function () {
        if (isStorm()) return '<p>Pick <b>LINE 2 · OLD SUTURE</b> and set rift pull to <b>6.0</b>, then RUN. The new ocean opens about 2,400 km wide.</p>';
        if (isLockMission()) return '<p>Switch on LOCK THE PLATES, press RUN, and commit <b>' + K.thermostat(100, true).toFixed(1) + '</b> (× today).</p>';
        var f = K.solveForces(), need = K.neededSpeeds();
        return '<p>' + IDS.map(function (k) { return NAMES[k] + ': ridge push <b>' + f[k].push.toFixed(1) + '</b>, slab pull <b>' + f[k].pull.toFixed(1) + '</b>, speed ' + need[k].toFixed(1) + ' cm/yr'; }).join('<br>') + '<br>Then RUN and CHECK.</p>';
      },
      solve: function () {
        if (isStorm()) { st.storm.line = K.STORM.right; st.storm.pull = 6; cPull.set(6, true); syncLines(); st.storm.open = stormOpen(); st.storm.ran = true; st.prog = 1; draw(); return check(); }
        if (isLockMission()) { st.locked = true; bLock.setAttribute('aria-pressed', 'true'); st.result = simulate(); st.prog = 1; commitBox.querySelector('input').value = K.thermostat(100, true).toFixed(1); draw(); return check(); }
        st.locked = false; var f = K.solveForces();
        if (mission.id === 'M3' && sub === 2) { /* slow */ }
        IDS.forEach(function (k) { setF(k, f[k].push, f[k].pull); });
        st.result = simulate(); st.prog = 1; st.changes = Math.min(st.changes, 3); draw(); return check();
      }
    };
    return api;
  }
  root.RTPToys = root.RTPToys || {};
  root.RTPToys.mountChapter = function (box, ch, sub) {
    if (ch !== 3) return null;
    var api = PlateDriver(box, sub);
    root.RTP_TOY_PLATEDRIVER = api;
    root.RTP_QZ.register({ id: 'ch3-III' + sub + '-toy', ch: 3, sub: 'III.' + sub, kind: 'toy', toy: 'PLATE DRIVER', mode: MODES[sub].name, missions: ['M1', 'M2', 'M3', 'M4'], bonus: ['M4'], tab: 'toy', answers: api.answers, solve: api.solve, api: api });
    return api;
  };
})(window);
