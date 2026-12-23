/* Chapter II console · DYNAMO (signature toy). Modes per file: II.1 listening, II.2 self-winding, II.3 reversal, II.4 Mars.
   Model in ch2lib.js (RTP_CH2). Deterministic: storms come from seeded mulberry32. */
(function (root) {
  'use strict';
  var K = root.RTP_CH2, UI = root.RTPUI, h = UI.h, fmt = UI.fmt, stars = UI.stars;
  var RM = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MODES = {
    1: { name: 'Listening', tag: 'II.1' }, 2: { name: 'Self-winding', tag: 'II.2' }, 3: { name: 'Reversal', tag: 'II.3' }, 4: { name: 'Mars', tag: 'II.4' }
  };
  var MISS = {
    1: [
      { id: 'M1', t: 'Wake the Core', brief: 'The core is barely stirring. Set spin, core heat flow and conductivity so the field strength reaches at least 0.60 × Earth. Read the drive D = spin × heat × conductivity: the dynamo only starts above D = 0.15. Par 3 changes.' },
      { id: 'M2', t: 'One Billion Years of Weather', brief: 'Press RUN and hold the shield above 0.60 for 1 billion years of solar storms. Keep at least 90% of the atmosphere. Par 4 changes.' },
      { id: 'M3', t: 'Budget Run', brief: 'Same billion years, but every slider move costs energy: at most 5 changes. Finish with atmosphere at 92% or more and no stretch below the threshold longer than a moment. Par 5 changes.' },
      { id: 'M4', t: 'Break One Rule', bonus: true, brief: 'BONUS: switch on FREEZE THE CORE. Watch the dynamo stop, the field fade and the atmosphere bleed away, the way Mars lost its air. Then commit how much atmosphere is left after 1 billion years.' }
    ],
    2: [
      { id: 'M1', t: 'Three Ingredients', brief: 'A dynamo needs moving liquid metal, spin and a conductor. Set all three so the field is at least 0.60 × Earth, using the smallest drive you can. Commit the drive D. Par 3 changes.' },
      { id: 'M2', t: 'Self-Winding', brief: 'Run 1 billion years. The seed field is already there; your job is to keep convection going. Hold atmosphere at 90% or more. Par 4 changes.' },
      { id: 'M3', t: 'Slow Spinner', brief: 'The planet is tidally slowed: spin is locked at 0.45 × Earth. Compensate with heat flow and conductivity (conductivity max 1.5). Hold the shield for 1 billion years with atmosphere at 90% or more. Par 4 changes.' },
      { id: 'M4', t: 'Magnetic Reynolds Number', bonus: true, brief: 'BONUS: Rₘ = μ₀ σ U L. With σ = 6 × 10⁵ S/m and L = 2,260 km, dial the core flow speed U until Rₘ reaches 850 (the dynamo regime). Commit U in mm/s. Order of magnitude is the point.' }
    ],
    3: [
      { id: 'M1', t: 'Read the Flip', brief: 'Lava layers record field direction. Run the dynamo and watch the polarity log. Reach a field of at least 0.60 × Earth. Par 3 changes.' },
      { id: 'M2', t: 'Storm Season', brief: 'Run 1 billion years with a steady shield. Atmosphere at 90% or more. Par 4 changes.' },
      { id: 'M3', t: 'Hold Through the Wobble', brief: 'Mid-run the field weakens and flips. Keep the time below threshold short: finish with atmosphere at 85% or more. Par 5 changes.' },
      { id: 'M4', t: 'STORM MODE · Reversal Mid-Storm', bonus: true, brief: 'BONUS: STORM MODE. A reversal hits in the middle of a solar storm. Boost the dynamo before the flip and ease it after, so the shield never drops below 0.60 for long. Atmosphere at 85% or more.' }
    ],
    4: [
      { id: 'M1', t: 'Two Planets', brief: 'Earth holds its shield; a small planet cools faster. Set Earth-like controls to a field of at least 0.60 × Earth. Par 3 changes.' },
      { id: 'M2', t: 'Keep the Air', brief: 'Run 1 billion years. Atmosphere at 90% or more. Par 4 changes.' },
      { id: 'M3', t: 'Mars Run', brief: 'Switch the planet to MARS: its core heat flow fades over time. Adjust spin and conductivity as the core cools so atmosphere stays at 80% or more after 1 billion years. Par 6 changes.' },
      { id: 'M4', t: 'Break One Rule', bonus: true, brief: 'BONUS: FREEZE THE CORE on the Mars setting and watch the shield die. Commit the atmosphere left after 1 billion years, then explain in one choice what stripped it.' }
    ]
  };

  function Dynamo(box, sub) {
    var mode = MODES[sub], M = MISS[sub], mission = M[0], seed = 1, changes = 0, raf = 0;
    var st = { spin: 0.3, heat: 0.3, cond: 0.5, frozen: false, mars: false, result: null, running: false, prog: 0, boost: 1 };
    box.innerHTML = '';
    var top = h('<div></div>'); box.appendChild(top);
    var mb = UI.missionBar(top, M, mission, function (m) { pick(m); }, function (id) { return root.RTPStore.toyStars(2, sub, id); });
    var briefEl = h('<div class="brief"></div>'); top.appendChild(briefEl);
    var grid = h('<div class="toy"><div class="lcol"></div><div class="rcol"></div></div>'); box.appendChild(grid);
    var lcol = grid.querySelector('.lcol'), rcol = grid.querySelector('.rcol');
    var cv = h('<canvas width="640" height="520" aria-label="DYNAMO: planet, magnetic field lines and solar wind"></canvas>'); lcol.appendChild(cv);
    var cvT = h('<canvas width="640" height="220" aria-label="field strength and atmosphere over 1 billion years" style="margin-top:10px"></canvas>'); lcol.appendChild(cvT);
    var ro = h('<div class="readouts"></div>'); rcol.appendChild(ro);
    var ctrls = h('<div></div>'); rcol.appendChild(ctrls);
    var cS = UI.ctrl(ctrls, { label: 'Spin (× Earth)', min: 0, max: 2, step: 0.05, value: st.spin, fmt: function (v) { return v.toFixed(2); } }, function (v) { st.spin = v; changed(); });
    var cH = UI.ctrl(ctrls, { label: 'Core heat flow (× Earth)', min: 0, max: 1.5, step: 0.05, value: st.heat, fmt: function (v) { return v.toFixed(2); } }, function (v) { st.heat = v; changed(); });
    var cC = UI.ctrl(ctrls, { label: 'Conductivity (× Earth)', min: 0.2, max: 1.5, step: 0.05, value: st.cond, fmt: function (v) { return v.toFixed(2); } }, function (v) { st.cond = v; changed(); });
    var extra = h('<div class="row" style="margin:8px 0"></div>'); rcol.appendChild(extra);
    var bRun = h('<button class="btn primary" type="button" data-run>RUN 1 BILLION YEARS</button>'); extra.appendChild(bRun);
    var bFreeze = h('<button class="btn" type="button" data-freeze aria-pressed="false">BREAK ONE RULE: FREEZE THE CORE</button>'); extra.appendChild(bFreeze);
    var bMars = h('<button class="btn" type="button" data-mars aria-pressed="false">PLANET: EARTH</button>'); if (sub === 4) extra.appendChild(bMars);
    var bBoost = h('<button class="btn" type="button" data-boost aria-pressed="false">BOOST: OFF</button>');
    var boostBox = h('<div class="row" data-boostbox style="margin:8px 0"></div>'); boostBox.appendChild(bBoost);
    var boostHint = h('<span class="muted" style="align-self:center">Boost winds the dynamo harder from just before the flip until just after it.</span>'); boostBox.appendChild(boostHint);
    rcol.appendChild(boostBox);
    var commitBox = h('<div></div>'); rcol.appendChild(commitBox);
    var fbEl = h('<div class="feedback info" aria-live="polite">Set the controls, then run.</div>'); rcol.appendChild(fbEl);
    var acts = h('<div class="row"></div>'); rcol.appendChild(acts);
    var bCheck = h('<button class="btn primary" type="button" data-check>CHECK</button>'); acts.appendChild(bCheck);
    var bReset = h('<button class="btn ghost" type="button" data-reset>RESET</button>'); acts.appendChild(bReset);
    var commit = null;

    function fb(k, m) { fbEl.className = 'feedback ' + k; fbEl.innerHTML = m; }
    function changed() { changes++; st.result = null; draw(); }
    function lockedSpin() { return mission.id === 'M3' && sub === 2; }
    function boostMission() { return sub === 3 && (mission.id === 'M3' || mission.id === 'M4'); }
    var BOOST = { from: 0.38, to: 0.62, k: 1.6 };
    function setup() {
      briefEl.innerHTML = '<b>' + mission.id + ' · ' + mission.t + '</b> · ' + mission.brief;
      commitBox.innerHTML = ''; commit = null;
      if (mission.id === 'M4' && (sub === 1 || sub === 4)) commit = UI.commit(commitBox, 'Atmosphere left', ['%'], '');
      if (mission.id === 'M4' && sub === 2) commit = UI.commit(commitBox, 'Flow speed U', ['mm/s', 'm/s', 'km/s'], '');
      cS.disable(lockedSpin()); if (lockedSpin()) { st.spin = 0.45; cS.set(0.45, true); }
      st.boost = false; bBoost.textContent = 'BOOST: OFF'; bBoost.setAttribute('aria-pressed', 'false'); bBoost.classList.remove('sel');
      boostBox.hidden = !boostMission(); boostBox.style.display = boostMission() ? '' : 'none';
      draw();
    }
    function pick(m) { mission = m; changes = 0; st.result = null; st.frozen = false; bFreeze.setAttribute('aria-pressed', 'false'); mb.draw(m); setup(); fb('info', 'Set the controls, then run.'); }

    function marsHeat(t) { return st.heat * Math.max(0, 1 - 1.1 * t); }
    function simulate() {
      var o = { seed: seed, spin: st.spin, heat: st.heat, cond: st.cond, frozen: st.frozen };
      if (st.mars && sub === 4) o.heatAt = function (t) { return st.frozen ? 0 : marsHeat(t); };
      if (mission.id === 'M4' && sub === 3 || mission.id === 'M3' && sub === 3) { o.reversal = { at: 0.45, len: 0.10, dip: 0.3 }; if (mission.id === 'M4') o.stormBoost = 2.2; }
      if (st.boost && boostMission()) o.spinAt = function (t) { return st.spin * (t >= BOOST.from && t < BOOST.to ? BOOST.k : 1); };
      return K.run(o);
    }
    function Bnow() { return K.field(K.drive(st.spin, st.heat, st.cond, st.frozen)); }

    /* ---------- drawing ---------- */
    var parts = []; for (var i = 0; i < 46; i++) parts.push({ y: (i * 37 % 100) / 100, x: (i * 61 % 100) / 100, sp: 0.6 + (i % 5) * 0.12 });
    var phase = 0;
    function draw() {
      var g = cv.getContext('2d'), W = cv.width, H = cv.height, cx = W * 0.56, cy = H * 0.5, Rp = 118;
      var grd = g.createLinearGradient(0, 0, 0, H); grd.addColorStop(0, '#070d22'); grd.addColorStop(1, '#0b1433'); g.fillStyle = grd; g.fillRect(0, 0, W, H);
      var B = st.result && st.running ? st.result.series[Math.min(st.result.series.length - 1, Math.floor(st.prog * st.result.series.length))].B : Bnow();
      var atm = st.result ? st.result.series[Math.min(st.result.series.length - 1, Math.floor(st.prog * st.result.series.length))].atm : 1;
      // solar wind particles from the left, deflected by the field
      var shieldR = Rp * (1.25 + 1.3 * Math.min(1.5, B));
      parts.forEach(function (p) {
        var x = ((p.x + phase * p.sp * 0.004) % 1) * (cx - Rp * 0.2), y = 30 + p.y * (H - 60);
        var dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy);
        if (B > 0.05 && d < shieldR && x < cx) { var push = (shieldR - d) / shieldR; y += (dy >= 0 ? 1 : -1) * push * 70; x -= push * 20; }
        g.fillStyle = 'rgba(255,196,92,' + (0.45 + 0.4 * p.sp / 1.2) + ')'; g.beginPath(); g.arc(x, y, 2.6, 0, 7); g.fill();
        g.strokeStyle = 'rgba(255,196,92,.25)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x - 14, y); g.lineTo(x - 3, y); g.stroke();
      });
      g.fillStyle = '#ffd36b'; g.font = 'bold 20px system-ui'; g.textAlign = 'left'; g.fillText('SOLAR WIND →', 16, 30);
      // atmosphere halo
      if (atm > 0.01) { var ag = g.createRadialGradient(cx, cy, Rp, cx, cy, Rp + 10 + 26 * atm); ag.addColorStop(0, 'rgba(94,200,255,' + (0.55 * atm) + ')'); ag.addColorStop(1, 'rgba(94,200,255,0)'); g.fillStyle = ag; g.beginPath(); g.arc(cx, cy, Rp + 10 + 26 * atm, 0, 7); g.fill(); }
      // field lines (dipole loops), flip sign in reversal
      var flip = 1; if (st.result && mission.id !== 'M1') { var tt = st.prog; if ((sub === 3) && tt > 0.5) flip = -1; }
      if (B > 0.03) {
        for (var L = 1; L <= 4; L++) {
          var a = Rp * (1 + L * 0.42) * Math.min(1.3, 0.6 + 0.5 * B);
          g.strokeStyle = 'rgba(110,170,255,' + Math.min(0.95, 0.35 + 0.4 * B) + ')'; g.lineWidth = 2.2; g.beginPath();
          for (var th = -Math.PI / 2 + 0.18; th <= Math.PI / 2 - 0.18; th += 0.04) { var rr = a * Math.cos(th) * Math.cos(th); var px = cx + rr * Math.cos(th) * 0.95, py = cy + rr * Math.sin(th) * 1.25; th === -Math.PI / 2 + 0.18 ? g.moveTo(px, py) : g.lineTo(px, py); }
          g.stroke();
          g.beginPath(); for (th = -Math.PI / 2 + 0.18; th <= Math.PI / 2 - 0.18; th += 0.04) { rr = a * Math.cos(th) * Math.cos(th); px = cx - rr * Math.cos(th) * 0.95; py = cy + rr * Math.sin(th) * 1.25; th === -Math.PI / 2 + 0.18 ? g.moveTo(px, py) : g.lineTo(px, py); } g.stroke();
        }
      }
      // planet with cutaway core
      var mars = st.mars && sub === 4;
      var pg = g.createRadialGradient(cx - 30, cy - 30, 10, cx, cy, Rp); pg.addColorStop(0, mars ? '#e08a5a' : '#4f8fe0'); pg.addColorStop(1, mars ? '#7a3418' : '#0e2a5c');
      g.fillStyle = pg; g.beginPath(); g.arc(cx, cy, Rp, 0, 7); g.fill();
      g.save(); g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, Rp, 0.15, Math.PI / 2 - 0.15); g.closePath(); g.clip();
      g.fillStyle = mars ? '#8a3e1e' : '#3b2a22'; g.fillRect(cx - Rp, cy - Rp, 2 * Rp, 2 * Rp);
      var oc = g.createRadialGradient(cx, cy, 5, cx, cy, Rp * 0.55); oc.addColorStop(0, '#ffd27a'); oc.addColorStop(1, st.frozen ? '#5a4a55' : '#ff7a2a'); g.fillStyle = oc; g.beginPath(); g.arc(cx, cy, Rp * 0.55, 0, 7); g.fill();
      g.fillStyle = st.frozen ? '#9a8f99' : '#fff1c2'; g.beginPath(); g.arc(cx, cy, Rp * 0.2, 0, 7); g.fill();
      // convection swirls
      if (!st.frozen && st.heat > 0.05) { g.strokeStyle = 'rgba(255,240,200,.7)'; g.lineWidth = 2; for (var k = 0; k < 4; k++) { var aa = phase * 0.01 * (0.5 + st.spin) + k * Math.PI / 2; g.beginPath(); g.arc(cx + Math.cos(aa) * Rp * 0.37, cy + Math.sin(aa) * Rp * 0.37, 7, 0, 5); g.stroke(); } }
      g.restore();
      g.strokeStyle = 'rgba(200,220,255,.5)'; g.lineWidth = 1.5; g.beginPath(); g.arc(cx, cy, Rp, 0, 7); g.stroke();
      // polarity arrow
      g.strokeStyle = '#ffd36b'; g.lineWidth = 3; g.beginPath(); g.moveTo(cx, cy - Rp - 44); g.lineTo(cx, cy - Rp - 8); g.stroke();
      g.fillStyle = '#ffd36b'; g.beginPath(); if (flip > 0) { g.moveTo(cx, cy - Rp - 52); g.lineTo(cx - 8, cy - Rp - 40); g.lineTo(cx + 8, cy - Rp - 40); } else { g.moveTo(cx, cy - Rp - 2); g.lineTo(cx - 8, cy - Rp - 14); g.lineTo(cx + 8, cy - Rp - 14); } g.fill();
      // labels
      g.fillStyle = '#dfe7ff'; g.font = 'bold 20px system-ui'; g.textAlign = 'left';
      g.fillText('FIELD ' + B.toFixed(2) + ' × Earth', 16, H - 70);
      g.fillText('SHIELD ' + (B >= K.DY.BTH ? 'UP' : 'DOWN') + ' · threshold 0.60', 16, H - 42);
      g.fillText('AIR ' + Math.round(atm * 100) + '%', 16, H - 14);
      if (st.frozen) { g.fillStyle = '#9fd3ff'; g.fillText('CORE FROZEN', W - 170, 30); }
      drawTrace();
      var D = K.drive(st.spin, st.heat, st.cond, st.frozen);
      ro.innerHTML = '<div>Drive D<b>' + D.toFixed(2) + '</b></div><div>Field<b>' + Bnow().toFixed(2) + ' × Earth</b></div><div>Core<b>' + (st.frozen ? 'frozen' : 'liquid, moving') + '</b></div><div>Changes<b>' + changes + '</b></div>' +
        (st.result ? '<div>Air left<b>' + Math.round(st.result.atm * 100) + '%</b></div><div>Time shielded<b>' + Math.round(st.result.heldFrac * 100) + '%</b></div>' : '');
    }
    function drawTrace() {
      var g = cvT.getContext('2d'), W = cvT.width, H = cvT.height; g.fillStyle = '#060b1f'; g.fillRect(0, 0, W, H);
      var l = 60, r = 16, t = 16, b = 40, pw = W - l - r, ph = H - t - b;
      g.strokeStyle = '#2c3d78'; g.strokeRect(l, t, pw, ph);
      var Y = function (v) { return t + ph - Math.min(1.6, v) / 1.6 * ph; };
      g.strokeStyle = '#ffd36b'; g.setLineDash([6, 5]); g.beginPath(); g.moveTo(l, Y(K.DY.BTH)); g.lineTo(l + pw, Y(K.DY.BTH)); g.stroke(); g.setLineDash([]);
      g.fillStyle = '#ffd36b'; g.font = '18px system-ui'; g.textAlign = 'right'; g.fillText('0.60', l - 6, Y(K.DY.BTH) + 6);
      g.fillStyle = '#a8b3d8'; g.textAlign = 'center'; g.fillText('time (billion years)', l + pw / 2, H - 10); g.fillText('0', l, H - 22 + 12 - 12);
      g.fillText('1.0', l + pw, H - 10 - 0 + 0 > 0 ? H - 10 : 0);
      if (st.result) {
        var s = st.result.series, n = Math.max(1, Math.floor(st.prog * s.length));
        g.strokeStyle = '#6eaaff'; g.lineWidth = 3; g.beginPath(); for (var i = 0; i < n; i++) { var x = l + s[i].t * pw; i ? g.lineTo(x, Y(s[i].B)) : g.moveTo(x, Y(s[i].B)); } g.stroke();
        g.strokeStyle = '#5ec8ff'; g.lineWidth = 3; g.beginPath(); for (i = 0; i < n; i++) { x = l + s[i].t * pw; i ? g.lineTo(x, Y(s[i].atm * 1.0)) : g.moveTo(x, Y(s[i].atm)); } g.stroke();
        g.font = 'bold 18px system-ui'; g.textAlign = 'left'; g.fillStyle = '#6eaaff'; g.fillText('field', l + 10, t + 22); g.fillStyle = '#5ec8ff'; g.fillText('atmosphere', l + 70, t + 22);
      } else { g.fillStyle = '#a8b3d8'; g.font = '18px system-ui'; g.textAlign = 'center'; g.fillText('press RUN to trace 1 billion years', l + pw / 2, t + ph / 2); }
    }
    function visible() { return box.isConnected && !document.hidden && !!box.offsetParent; }
    function stopAnim() { if (raf) cancelAnimationFrame(raf); raf = 0; }
    function finishRun() { stopAnim(); st.prog = 1; st.running = false; draw(); }
    function animate() {
      stopAnim();
      if (RM || !visible()) { finishRun(); return; }
      var t0 = performance.now() - st.prog * 2600;
      function step(now) {
        raf = 0;
        if (!visible()) { finishRun(); return; }
        var p = Math.min(1, (now - t0) / 2600); st.prog = p; phase += 1; draw();
        if (p < 1) raf = requestAnimationFrame(step); else st.running = false;
      }
      raf = requestAnimationFrame(step);
    }
    document.addEventListener('visibilitychange', function () { if (document.hidden && st.running) finishRun(); });
    bRun.onclick = function () { st.result = simulate(); st.running = true; st.prog = 0; animate(); fb('info', 'Running 1 billion years…'); setTimeout(function () { if (st.result) fb('info', 'Run finished: atmosphere left ' + Math.round(st.result.atm * 100) + '%, shield held ' + Math.round(st.result.heldFrac * 100) + '% of the time. Press CHECK.'); }, RM ? 10 : 2700); };
    bFreeze.onclick = function () { st.frozen = !st.frozen; bFreeze.setAttribute('aria-pressed', st.frozen ? 'true' : 'false'); bFreeze.classList.toggle('sel', st.frozen); changes++; st.result = null; draw(); };
    bBoost.onclick = function () { st.boost = !st.boost; bBoost.textContent = 'BOOST: ' + (st.boost ? 'ON ×' + BOOST.k.toFixed(1) : 'OFF'); bBoost.setAttribute('aria-pressed', st.boost ? 'true' : 'false'); bBoost.classList.toggle('sel', st.boost); changes++; st.result = null; draw(); };
    bMars.onclick = function () { st.mars = !st.mars; bMars.textContent = 'PLANET: ' + (st.mars ? 'MARS' : 'EARTH'); bMars.setAttribute('aria-pressed', st.mars ? 'true' : 'false'); st.result = null; draw(); };
    bReset.onclick = function () { changes = 0; st.result = null; st.frozen = false; st.spin = lockedSpin() ? 0.45 : 0.3; st.heat = 0.3; st.cond = 0.5; cS.set(st.spin, true); cH.set(0.3, true); cC.set(0.5, true); draw(); fb('info', 'Reset.'); };

    function done(starsN, msg) { fb(starsN ? 'ok' : 'bad', msg + (starsN ? ' <span class="stars">' + stars(starsN) + '</span>' : '')); if (starsN) { root.RTPCH.win(starsN, { sub: sub, kind: 'toy', mission: mission.id }); mb.draw(mission); } return { pass: starsN > 0, stars: starsN, atm: st.result ? st.result.atm : null }; }
    function check() {
      var id = mission.id, B = Bnow();
      if (id === 'M4' && sub === 2) {
        var v = parseFloat(commit.input ? commit.input.value : (commitBox.querySelector('input') || {}).value), u = (commitBox.querySelector('select') || {}).value;
        if (!isFinite(v)) return done(0, 'Commit U first.');
        if (u === 'm/s') v *= 1000; if (u === 'km/s') v *= 1e6; if (!u) return done(0, 'Units, please: pick mm/s.');
        var target = 850 / (K.C.mu0 * K.C.sigma_core * K.C.L_core) * 1000, err = Math.abs(v - target) / target;
        return done(err <= 0.05 ? (changes <= 6 ? 3 : 2) : err <= 0.15 ? 1 : 0, 'U = Rₘ / (μ₀ σ L) ≈ ' + target.toFixed(2) + ' mm/s. You said ' + v.toFixed(2) + ' mm/s.');
      }
      if (id === 'M4' && (sub === 1 || sub === 4)) {
        if (!st.frozen) return done(0, 'Switch on FREEZE THE CORE first, then RUN.');
        if (!st.result) return done(0, 'Press RUN first.');
        var cvv = parseFloat((commitBox.querySelector('input') || {}).value); if (!isFinite(cvv)) return done(0, 'Commit the atmosphere left (%).');
        var tru = st.result.atm * 100, e2 = Math.abs(cvv - tru);
        return done(e2 <= 3 ? 3 : e2 <= 8 ? 2 : e2 <= 15 ? 1 : 0, 'With the core frozen the dynamo stops and the shield drops. Atmosphere left: ' + tru.toFixed(0) + '%.');
      }
      if (id === 'M1') {
        if (st.frozen) return done(0, 'The core is frozen. Unfreeze it.');
        if (B >= K.DY.BTH && B <= 1.35) return done(changes <= 3 ? 3 : changes <= 6 ? 2 : 1, 'Field ' + B.toFixed(2) + ' × Earth: the shield is up. Drive D = ' + K.drive(st.spin, st.heat, st.cond, false).toFixed(2) + '.');
        if (B > 1.35) return done(1, 'Field ' + B.toFixed(2) + ': strong, but overdriven. Aim for 0.60 to 1.35.');
        return done(0, 'Field ' + B.toFixed(2) + ' is below 0.60. Raise spin, heat flow or conductivity.');
      }
      if (!st.result) return done(0, 'Press RUN 1 BILLION YEARS first.');
      var atm = st.result.atm, need = id === 'M3' && sub === 4 ? 0.80 : (id === 'M3' && sub === 3 || id === 'M4') ? 0.85 : id === 'M3' && sub === 1 ? 0.92 : 0.90;
      if (sub === 4 && id === 'M3' && !st.mars) return done(0, 'Switch the planet to MARS first.');
      if (atm >= need) { var sN = atm >= need + 0.04 && changes <= 6 ? 3 : atm >= need + 0.02 ? 2 : 1; if (id === 'M3' && sub === 1 && changes > 5) sN = Math.min(sN, 1); return done(sN, 'Atmosphere left ' + Math.round(atm * 100) + '% (need ' + Math.round(need * 100) + '%). Shield held ' + Math.round(st.result.heldFrac * 100) + '% of the time.'); }
      return done(0, 'Atmosphere left ' + Math.round(atm * 100) + '%, below ' + Math.round(need * 100) + '%. Keep the field above 0.60 for the whole run.');
    }
    bCheck.onclick = check;
    setup(); draw();

    function setAll(s, hh, c) { st.spin = s; st.heat = hh; st.cond = c; cS.set(s, true); cH.set(hh, true); cC.set(c, true); }
    var api = {
      mission: function (id) { var m = M.filter(function (x) { return x.id === id; })[0]; if (m) pick(m); },
      set: function (s, hh, c) { setAll(s, hh, c); draw(); }, freeze: function (b) { st.frozen = !!b; draw(); }, mars: function (b) { st.mars = !!b; draw(); },
      run: function () { st.result = simulate(); st.prog = 1; st.running = false; draw(); return st.result; }, boost: function (b) { st.boost = !!b; draw(); }, check: check, state: function () { return { mission: mission.id, B: Bnow(), result: st.result, frozen: st.frozen }; },
      answers: function () {
        var id = mission.id;
        if (id === 'M4' && sub === 2) return '<p>U = Rₘ / (μ₀ σ L) = 850 / (μ₀ × 6 × 10⁵ × 2.26 × 10⁶) ≈ <b>' + (850 / (K.C.mu0 * K.C.sigma_core * K.C.L_core) * 1000).toFixed(2) + ' mm/s</b>.</p>';
        if (id === 'M4' && (sub === 1 || sub === 4)) { var keep = st.frozen; st.frozen = true; var r = simulate(); st.frozen = keep; return '<p>Freeze the core, RUN, then commit atmosphere left ≈ <b>' + Math.round(r.atm * 100) + '%</b>.</p>'; }
        if (id === 'M1') return '<p>Set spin 1.00, heat flow 1.00, conductivity 1.00: field 1.00 × Earth (threshold 0.60).</p>';
        return '<p>Set spin ' + (lockedSpin() ? '0.45' : '1.20') + ', heat flow 1.20, conductivity 1.20' + (sub === 4 && id === 'M3' ? ', planet MARS, and raise heat flow to 1.50' : '') + ', then RUN and CHECK. Field stays above 0.60.</p>';
      },
      solve: function () {
        var id = mission.id;
        if (id === 'M4' && sub === 2) { var target = 850 / (K.C.mu0 * K.C.sigma_core * K.C.L_core) * 1000; commitBox.querySelector('input').value = target.toFixed(2); commitBox.querySelector('select').value = 'mm/s'; return check(); }
        if (id === 'M4' && (sub === 1 || sub === 4)) { setAll(1, 1, 1); st.frozen = true; st.result = simulate(); st.prog = 1; commitBox.querySelector('input').value = (st.result.atm * 100).toFixed(0); commitBox.querySelector('select').value = '%'; return check(); }
        if (id === 'M1') { setAll(lockedSpin() ? 0.45 : 1, 1, 1); draw(); return check(); }
        if (lockedSpin()) setAll(0.45, 1.5, 1.5); else setAll(1.2, 1.2, 1.2);
        if (sub === 4 && id === 'M3') { st.mars = true; setAll(1.6, 1.5, 1.5); }
        if (id === 'M4' && sub === 3) { st.boost = true; bBoost.textContent = 'BOOST: ON ×' + BOOST.k.toFixed(1); bBoost.setAttribute('aria-pressed', 'true'); }
        st.frozen = false; st.result = simulate(); st.prog = 1; draw(); return check();
      }
    };
    return api;
  }
  root.RTPToys = root.RTPToys || {};
  root.RTPToys.mountChapter = function (box, ch, sub) {
    if (ch !== 2) return null;
    var api = Dynamo(box, sub);
    root.RTP_TOY_DYNAMO = api;
    root.RTP_QZ.register({ id: 'ch2-II' + sub + '-toy', ch: 2, sub: 'II.' + sub, kind: 'toy', toy: 'DYNAMO', mode: MODES[sub].name, missions: ['M1', 'M2', 'M3', 'M4'], bonus: ['M4'], tab: 'toy', answers: api.answers, solve: api.solve, api: api });
    return api;
  };
})(window);
