/* Chapter IV console · ENERGY BALANCE (signature toy). Modes per file: IV.1 Balance, IV.2 Jars, IV.3 Tube, IV.4 Three Worlds.
   Model in ch4lib.js (RTP_CH4). Pick a planet, set albedo and greenhouse strength; golden sunlight-in arrows and warm infrared
   arrows are drawn live. The canvas animates only while visible and for a short burst after a change; idle and hidden = 0 frames. */
(function (root) {
  'use strict';
  var K = root.RTP_CH4, P = K.P, C = K.C, EB = K.EB, UI = root.RTPUI, h = UI.h, stars = UI.stars;
  var RM = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var IDS = K.IDS, PL = K.PLANETS;
  var MODES = { 1: { name: 'Balance', tag: 'IV.1' }, 2: { name: 'Jars', tag: 'IV.2' }, 3: { name: 'Tube', tag: 'IV.3' }, 4: { name: 'Three Worlds', tag: 'IV.4' } };
  var MISS = {
    1: [
      { id: 'M1', t: 'Warm the Earth', brief: 'Earth starts with no blanket: bare rock at about −18 °C. Raise the greenhouse strength until the surface sits at 15 °C (±3 °C). Keep the albedo at 0.30. Par 8 dial moves.' },
      { id: 'M2', t: 'Minus 18 on Purpose', brief: 'Switch on BREAK ONE RULE: atmosphere transparent to infrared. Then tune the albedo so Earth reads 255 K (−18 °C), ±2 K. Par 8.' },
      { id: 'M3', t: 'Three Worlds, One Budget', brief: 'Hit all three targets: Venus 464 °C, Earth 15 °C, Mars −63 °C (±3 °C), using physically possible settings. Stars for the fewest dial moves. Par 8.' },
      { id: 'M4', t: 'Break One Rule', bonus: true, brief: 'BONUS: make the atmosphere transparent to infrared. All three planets drop to their bare-rock temperatures. Commit Earth’s bare-rock temperature in K.' } ],
    2: [
      { id: 'M1', t: 'The CO₂ Jar', brief: 'Foote’s jars: raise Earth’s greenhouse strength until the surface passes 0 °C, then reach 15 °C (±3 °C). Par 8.' },
      { id: 'M2', t: 'Same Sun, Two Jars', brief: 'Set Earth to 15 °C (±3 °C) with albedo 0.30, then commit how many degrees warmer Earth’s surface is than its bare-rock temperature.' },
      { id: 'M3', t: 'Three Worlds, One Budget', brief: 'Hit Venus 464 °C, Earth 15 °C and Mars −63 °C (±3 °C). Par 8 dial moves.' },
      { id: 'M4', t: 'Break One Rule', bonus: true, brief: 'BONUS: transparent atmosphere. Commit Earth’s bare-rock temperature in K.' } ],
    3: [
      { id: 'M1', t: 'Catch the Infrared', brief: 'Greenhouse gases catch outgoing infrared. Bring Earth to 15 °C (±3 °C). Par 8.' },
      { id: 'M2', t: 'Clouds Change the Budget', brief: 'Set Earth’s albedo to 0.40 (more clouds), then find the greenhouse strength that still gives 15 °C (±3 °C). Par 8.' },
      { id: 'M3', t: 'Three Worlds, One Budget', brief: 'Hit Venus 464 °C, Earth 15 °C and Mars −63 °C (±3 °C). Par 8 dial moves.' },
      { id: 'M4', t: 'STORM MODE · Runaway Venus', bonus: true, brief: 'BONUS: STORM MODE. Venus reflects about 75% of sunlight. Find the setting where Venus tips into a runaway greenhouse: absorbed sunlight above 300 W/m² with a thick blanket (greenhouse strength at least 20).' } ],
    4: [
      { id: 'M1', t: 'Hell', brief: 'Venus is hotter than Mercury. Give Venus its thick blanket: reach 464 °C (±3 °C) with albedo 0.75. Par 8.' },
      { id: 'M2', t: 'Deep Freeze', brief: 'Mars has a thin blanket. Reach −63 °C (±3 °C) with albedo 0.25. Par 8.' },
      { id: 'M3', t: 'Three Worlds, One Budget', brief: 'Hit Venus 464 °C, Earth 15 °C and Mars −63 °C (±3 °C), with the fewest dial moves. Par 8.' },
      { id: 'M4', t: 'STORM MODE · Runaway Venus', bonus: true, brief: 'BONUS: STORM MODE. Find the setting where Venus tips into a runaway greenhouse: absorbed sunlight above 300 W/m² with greenhouse strength at least 20.' } ]
  };
  function fmtC(c) { return (c > 0 ? '+' : c < 0 ? '−' : '') + Math.abs(c).toFixed(1) + ' °C'; }
  function fmtK(k) { return k.toFixed(0) + ' K'; }

  function EnergyBalance(box, sub) {
    var M = MISS[sub], mission = M[0];
    var st = { sel: 'E', set: EB.startCopy(), moves: 0, transparent: false, hit: {}, ran: false };
    var raf = 0, phase = 0, burstUntil = 0;
    box.innerHTML = '';
    var top = h('<div></div>'); box.appendChild(top);
    var mb = UI.missionBar(top, M, mission, function (m) { pick(m); }, function (id) { return root.RTPStore.toyStars(4, sub, id); });
    var briefEl = h('<div class="brief"></div>'); top.appendChild(briefEl);
    var grid = h('<div class="toy"><div class="lcol"></div><div class="rcol"></div></div>'); box.appendChild(grid);
    var lcol = grid.querySelector('.lcol'), rcol = grid.querySelector('.rcol');
    var cv = h('<canvas width="640" height="340" aria-label="ENERGY BALANCE: a planet with sunlight-in arrows and infrared-out arrows, with temperature readouts"></canvas>'); lcol.appendChild(cv);
    var cards = h('<div class="readouts" data-planets></div>'); lcol.appendChild(cards);
    var pbtns = h('<div class="row" style="margin:4px 0"></div>'); rcol.appendChild(pbtns);
    var planetBtns = IDS.map(function (id) { var b = h('<button class="btn" type="button" data-planet="' + id + '" aria-pressed="false">' + PL[id].name + '</button>'); pbtns.appendChild(b); b.onclick = function () { st.sel = id; syncPlanet(); draw(); }; return b; });
    var ctrls = h('<div></div>'); rcol.appendChild(ctrls);
    var cA = UI.ctrl(ctrls, { label: 'Albedo (sunlight reflected)', min: 0, max: 0.95, step: 0.01, value: 0.3, fmt: function (v) { return v.toFixed(2); } }, function (v, kind) { st.set[st.sel].A = v; if (kind === 'commit') moved(); else { kick(); draw(); } });
    var cG = UI.ctrl(ctrls, { label: 'Greenhouse strength', min: 0, max: 100, step: 0.5, value: 0, fmt: function (v) { return v.toFixed(1); } }, function (v, kind) { st.set[st.sel].G = v; if (kind === 'commit') moved(); else { kick(); draw(); } });
    var acts = h('<div class="row"></div>'); rcol.appendChild(acts);
    acts.appendChild(h('<button class="btn primary" type="button" data-check>CHECK</button>'));
    acts.appendChild(h('<button class="btn ghost" type="button" data-reset>RESET</button>'));
    var ro = h('<div class="readouts"></div>'); rcol.appendChild(ro);
    var bRule = h('<button class="btn" type="button" data-rule aria-pressed="false">BREAK ONE RULE: TRANSPARENT TO INFRARED</button>'); pbtns.appendChild(bRule); bRule.style.fontSize='16px';
    var commitBox = h('<div></div>'); rcol.appendChild(commitBox);
    var fbEl = h('<div class="feedback info" aria-live="polite">Pick a planet, set albedo and greenhouse strength, then CHECK.</div>'); rcol.appendChild(fbEl);
    var bCheck = acts.querySelector('[data-check]'), bReset = acts.querySelector('[data-reset]');

    function fb(k, m) { fbEl.className = 'feedback ' + k; fbEl.innerHTML = m; }
    function isStorm() { return mission.id === 'M4' && sub >= 3; }
    function isBonusRule() { return mission.id === 'M4' && sub < 3; }
    function isAll() { return mission.id === 'M3'; }
    function moved() { st.moves++; kick(); draw(); }
    function syncPlanet() {
      planetBtns.forEach(function (b) { var on = b.getAttribute('data-planet') === st.sel; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      cA.set(st.set[st.sel].A, true); cG.set(st.set[st.sel].G, true);
    }
    function stateOf(id) { return EB.state(id, st.set[id], st.transparent); }
    function targetOf(id) { return PL[id].targetC; }
    function onTarget(id) { return Math.abs(stateOf(id).tsC - targetOf(id)) <= EB.tolC; }

    function setup() {
      briefEl.innerHTML = '<b>' + mission.id + ' · ' + mission.t + '</b> · ' + mission.brief;
      commitBox.innerHTML = '';
      if (isBonusRule() || (mission.id === 'M2' && sub === 2)) UI.commit(commitBox, isBonusRule() ? 'Earth bare-rock temperature' : 'Warming above bare rock', isBonusRule() ? ['K', '°C', 'W/m²'] : ['°C', 'K', 'W/m²'], '');
      if (isStorm()) { st.sel = 'V'; }
      else if (mission.id === 'M1' && sub === 4) st.sel = 'V';
      else if (mission.id === 'M2' && sub === 4) st.sel = 'M';
      else st.sel = 'E';
      syncPlanet(); draw();
    }
    function pick(m) { mission = m; st.moves = 0; st.transparent = false; st.hit = {}; bRule.setAttribute('aria-pressed', 'false'); bRule.classList.remove('sel'); mb.draw(m); setup(); fb('info', 'Pick a planet, set albedo and greenhouse strength, then CHECK.'); }

    /* ---------- drawing ---------- */
    function arrow(g, x1, y1, x2, y2, col, w) {
      g.strokeStyle = col; g.fillStyle = col; g.lineWidth = w || 3; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
      var a = Math.atan2(y2 - y1, x2 - x1); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - 13 * Math.cos(a - 0.4), y2 - 13 * Math.sin(a - 0.4)); g.lineTo(x2 - 13 * Math.cos(a + 0.4), y2 - 13 * Math.sin(a + 0.4)); g.closePath(); g.fill();
    }
    function draw() {
      var g = cv.getContext('2d'), W = cv.width, H = cv.height;
      var bgc = g.createLinearGradient(0, 0, 0, H); bgc.addColorStop(0, '#050a1c'); bgc.addColorStop(1, '#0a1d4a'); g.fillStyle = bgc; g.fillRect(0, 0, W, H);
      g.fillStyle = 'rgba(220,230,255,.5)'; for (var s = 0; s < 40; s++) { var sx = (s * 97) % W, sy = (s * 53) % H; g.fillRect(sx, sy, 2, 2); }
      var id = st.sel, p = PL[id], S = stateOf(id), set = st.set[id];
      var cx = 330, cy = 215, R = 92;
      /* Sun */
      var sg = g.createRadialGradient(60, 80, 6, 60, 80, 60); sg.addColorStop(0, '#fff6c8'); sg.addColorStop(0.4, '#ffd36b'); sg.addColorStop(1, 'rgba(255,180,60,0)');
      g.fillStyle = sg; g.beginPath(); g.arc(60, 80, 60, 0, 7); g.fill();
      g.fillStyle = '#ffe9a0'; g.beginPath(); g.arc(60, 80, 26, 0, 7); g.fill();
      g.fillStyle = '#ffd36b'; g.font = 'bold 17px system-ui'; g.textAlign = 'center'; g.fillText('SUN', 60, 150);
      /* atmosphere halo thickness grows with greenhouse */
      var halo = 14 + Math.min(46, S.layers * (id === 'V' ? 0.45 : 22));
      if (!st.transparent) { var hg = g.createRadialGradient(cx, cy, R, cx, cy, R + halo); hg.addColorStop(0, 'rgba(120,220,210,.45)'); hg.addColorStop(1, 'rgba(120,220,210,0)'); g.fillStyle = hg; g.beginPath(); g.arc(cx, cy, R + halo, 0, 7); g.fill(); }
      /* planet disc */
      var pg = g.createRadialGradient(cx - 30, cy - 30, 10, cx, cy, R); pg.addColorStop(0, p.col); pg.addColorStop(1, '#10183a');
      g.fillStyle = pg; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
      /* clouds by albedo */
      g.fillStyle = 'rgba(255,255,255,' + (0.15 + set.A * 0.75).toFixed(2) + ')';
      for (var c = 0; c < 5; c++) { g.beginPath(); g.ellipse(cx - 50 + c * 26, cy - 20 + (c % 2) * 40, 26, 9, 0.2, 0, 7); g.fill(); }
      g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke();
      g.fillStyle = '#f4f7ff'; g.font = 'bold 22px system-ui'; g.textAlign = 'center'; g.fillText(p.name, cx, cy + 8);
      /* sunlight in: arrow count and width scale with absorbed flux */
      var nIn = Math.max(1, Math.min(4, Math.round(S.absorbed / 80)));
      var flow = RM ? 0 : phase;
      for (var i = 0; i < nIn; i++) {
        var y0 = cy - 60 + i * 36, x1 = 120, x2 = cx - R - 8 - (id === 'V' ? 30 : 0);
        arrow(g, x1, y0 - 50 + (y0 - cy) * 0.3, x2, y0, '#ffd36b', 4);
        if (!RM) { var t = ((flow * 0.6 + i * 0.25) % 1); g.fillStyle = '#fff6c8'; g.beginPath(); g.arc(x1 + (x2 - x1) * t, (y0 - 50 + (y0 - cy) * 0.3) + (y0 - (y0 - 50 + (y0 - cy) * 0.3)) * t, 4, 0, 7); g.fill(); }
      }
      /* reflected sunlight */
      var nRef = Math.max(0, Math.round(set.A * 3));
      for (var r = 0; r < nRef; r++) arrow(g, cx - R + 10, cy - R + 10 + r * 6, 150 + r * 10, 300 + r * 22, 'rgba(255,240,190,.75)', 2.5);
      /* infrared out and trapped */
      var outX = cx + R + 6;
      for (var o = 0; o < 3; o++) { var yy = cy - 50 + o * 50; arrow(g, outX, yy, outX + (st.transparent ? 150 : 90), yy - 30, st.transparent ? '#ff8a5a' : 'rgba(255,138,90,.85)', 3.5); }
      if (!st.transparent && S.layers > 0.02) { for (var q = 0; q < 2; q++) arrow(g, cx + R + halo * 0.6, cy + 20 + q * 40, cx + R - 8, cy + 30 + q * 40, '#3fe0c8', 3); }
      /* labels */
      g.font = 'bold 17px system-ui'; g.textAlign = 'left';
      g.fillStyle = '#ffd36b'; g.fillText('SUNLIGHT IN ' + Math.round(S.absorbed) + ' W/m² absorbed', 16, H - 44);
      g.fillStyle = st.transparent ? '#ff8a5a' : '#3fe0c8'; g.fillText(st.transparent ? 'INFRARED ESCAPES FREELY · NO BLANKET' : 'INFRARED: some escapes, some returns (teal)', 16, H - 20);
      g.fillStyle = '#dfe7ff'; g.textAlign = 'right'; g.font = 'bold 18px system-ui';
      g.fillText('ENERGY BALANCE · ' + MODES[sub].tag + ' ' + MODES[sub].name.toUpperCase(), W - 16, 28);
      /* temperature badge */
      g.textAlign = 'left'; g.font = 'bold 20px system-ui';
      g.fillStyle = '#f4f7ff'; g.fillText('Surface ' + fmtC(S.tsC) + ' · ' + fmtK(S.ts), 16, 30);
      g.font = 'bold 17px system-ui'; g.fillStyle = '#9fd3ff'; g.fillText('Bare rock (effective) ' + fmtK(S.teff) + ' · ' + fmtC(P.toC(S.teff)), 16, 54);
      if (K.runaway(id, set.A, S.layers) && !st.transparent) { g.fillStyle = '#ff5d73'; g.font = 'bold 19px system-ui'; g.fillText('RUNAWAY GREENHOUSE', cx - 90, cy + R + 70); }
      readouts();
    }
    function readouts() {
      var id = st.sel, S = stateOf(id), set = st.set[id];
      ro.innerHTML = '<div>Sunlight at ' + PL[id].name + '<b>' + Math.round(S.S) + ' W/m²</b></div><div>Absorbed (1 − A)<b>' + Math.round(S.absorbed) + ' W/m²</b></div>' +
        '<div>Effective temperature<b>' + fmtK(S.teff) + '</b></div><div>Greenhouse layers<b>' + S.layers.toFixed(2) + '</b></div><div>Surface temperature<b>' + fmtC(S.tsC) + '</b></div><div>Dial moves<b>' + st.moves + '</b></div>';
      cards.innerHTML = IDS.map(function (k) { var s = stateOf(k), ok = onTarget(k); return '<div' + (k === id ? ' style="outline:2px solid #ffd36b"' : '') + '>' + PL[k].name + ' · target ' + fmtC(targetOf(k)) + '<b style="color:' + (ok ? '#7ee0a8' : '#f4f7ff') + '">' + fmtC(s.tsC) + (ok ? ' ✔' : '') + '</b></div>'; }).join('');
    }

    /* ---------- animation: burst only, paused when hidden ---------- */
    function visible() { return cv.isConnected && !document.hidden && !!cv.offsetParent; }
    function stopAnim() { if (raf) cancelAnimationFrame(raf); raf = 0; }
    function kick() {
      if (RM) return;
      burstUntil = performance.now() + 1600;
      if (!raf && visible()) raf = requestAnimationFrame(loop);
    }
    function loop(now) {
      raf = 0;
      if (!visible() || now > burstUntil) { draw(); return; }
      phase = now / 900; draw(); raf = requestAnimationFrame(loop);
    }
    document.addEventListener('visibilitychange', function () { if (document.hidden) stopAnim(); });

    /* ---------- checking ---------- */
    function done(n, msg) { fb(n ? 'ok' : 'bad', msg + (n ? ' <span class="stars">' + stars(n) + '</span>' : '')); if (n) { root.RTPCH.win(n, { sub: sub, kind: 'toy', mission: mission.id }); mb.draw(mission); } return { pass: n > 0, stars: n }; }
    function starMoves(all) { return st.moves <= EB.par ? 3 : st.moves <= EB.twoStar ? 2 : 1; }
    function check() {
      var id = st.sel;
      if (isStorm()) {
        var sv = st.set.V, abs = P.absorbed(P.insolation(PL.V.d), sv.A);
        if (st.transparent) return done(0, 'The rule is broken: with no infrared blanket Venus cannot run away. Switch it off.');
        if (abs <= C.runaway_limit_W_m2) return done(0, 'Venus absorbs ' + Math.round(abs) + ' W/m², below the 300 W/m² runaway line. Lower the albedo so less sunlight is reflected.');
        if (EB.layers('V', sv.G) < 1) return done(0, 'Enough sunlight is absorbed, but the blanket is too thin. Raise the greenhouse strength to at least 20.');
        return done(sv.A <= 0.5 ? 3 : 2, 'Runaway: Venus absorbs ' + Math.round(abs) + ' W/m². Oceans evaporate, water vapour thickens the blanket, and the warming feeds itself. Venus today is bright and cloudy, but its huge CO₂ blanket keeps it hot.');
      }
      if (isBonusRule()) {
        if (!st.transparent) return done(0, 'Switch on BREAK ONE RULE first.');
        var g = readCommit(); if (!g) return done(0, 'Commit Earth’s bare-rock temperature.');
        var tru = stateOf('E').teff, v = g.u === '°C' ? P.toK(g.v) : g.v;
        if (g.u === 'W/m²') return done(0, 'Units, please: pick K.');
        var e = Math.abs(v - tru);
        return done(e <= 2 ? 3 : e <= 6 ? 2 : e <= 15 ? 1 : 0, 'With no infrared blanket, every planet falls to its bare-rock temperature. Earth: ' + fmtK(tru) + ' (' + fmtC(P.toC(tru)) + '). You said ' + v.toFixed(0) + ' K.');
      }
      if (mission.id === 'M2' && sub === 1) {
        if (!st.transparent) return done(0, 'Switch on BREAK ONE RULE: TRANSPARENT TO INFRARED first.');
        var sE = stateOf('E'), eK = Math.abs(sE.ts - 255);
        return done(eK <= 2 ? 3 : eK <= 5 ? 2 : eK <= 10 ? 1 : 0, 'Bare-rock Earth reads ' + fmtK(sE.ts) + '. Target 255 K.');
      }
      if (mission.id === 'M2' && sub === 2) {
        var s2 = stateOf('E');
        if (Math.abs(s2.tsC - 15) > EB.tolC) return done(0, 'Set Earth to 15 °C first (now ' + fmtC(s2.tsC) + ').');
        var gc = readCommit(); if (!gc) return done(0, 'Commit the warming above bare rock.');
        if (gc.u !== '°C' && gc.u !== 'K') return done(0, 'Units, please: pick °C.');
        var warm = s2.ts - s2.teff, ev = Math.abs(gc.v - warm);
        return done(ev <= 2 ? 3 : ev <= 5 ? 2 : ev <= 10 ? 1 : 0, 'Earth’s surface is ' + warm.toFixed(1) + ' °C warmer than its bare-rock ' + fmtK(s2.teff) + '. That is the blanket.');
      }
      if (st.transparent) return done(0, 'The atmosphere is transparent to infrared, so the blanket is gone. Switch the rule off.');
      if (isAll()) {
        var miss = IDS.filter(function (k) { return !onTarget(k); });
        if (!miss.length) { var n = starMoves(); return done(n, 'All three worlds on target: Venus ' + fmtC(stateOf('V').tsC) + ', Earth ' + fmtC(stateOf('E').tsC) + ', Mars ' + fmtC(stateOf('M').tsC) + '. Dial moves: ' + st.moves + '.'); }
        return done(0, 'Not yet: ' + miss.map(function (k) { return PL[k].name + ' ' + fmtC(stateOf(k).tsC) + ' (target ' + fmtC(targetOf(k)) + ')'; }).join('; ') + '.');
      }
      if (mission.id === 'M2' && sub === 3 && Math.abs(st.set.E.A - 0.40) > 0.005) return done(0, 'Set Earth’s albedo to 0.40 first.');
      if ((mission.id === 'M1' && sub !== 4) || (mission.id === 'M2' && sub === 3)) id = 'E';
      if (mission.id === 'M1' && sub === 4) id = 'V';
      if (mission.id === 'M2' && sub === 4) id = 'M';
      var sT = stateOf(id), err = Math.abs(sT.tsC - targetOf(id));
      if (err <= EB.tolC) return done(starMoves(), PL[id].name + ' surface ' + fmtC(sT.tsC) + ', target ' + fmtC(targetOf(id)) + '. Dial moves: ' + st.moves + '.');
      if (err <= 10) return done(0, 'Close: ' + PL[id].name + ' is at ' + fmtC(sT.tsC) + ', target ' + fmtC(targetOf(id)) + '.');
      return done(0, PL[id].name + ' is at ' + fmtC(sT.tsC) + ', target ' + fmtC(targetOf(id)) + '. ' + (sT.tsC < targetOf(id) ? 'Thicken the blanket or lower the albedo.' : 'Thin the blanket or raise the albedo.'));
    }
    function readCommit() { var inp = commitBox.querySelector('input'); if (!inp) return null; var v = parseFloat(inp.value); if (!isFinite(v)) return null; var sel = commitBox.querySelector('select'); return { v: v, u: sel ? sel.value : '' }; }
    bCheck.onclick = check;
    bRule.onclick = function () { st.transparent = !st.transparent; bRule.setAttribute('aria-pressed', st.transparent ? 'true' : 'false'); bRule.classList.toggle('sel', st.transparent); st.moves++; kick(); draw(); };
    bReset.onclick = function () { st.set = EB.startCopy(); st.moves = 0; st.transparent = false; bRule.setAttribute('aria-pressed', 'false'); bRule.classList.remove('sel'); syncPlanet(); draw(); fb('info', 'Reset.'); };
    setup();

    function setPlanet(id, A, G) { st.set[id] = { A: A, G: G }; }
    var api = {
      mission: function (mid) { var m = M.filter(function (x) { return x.id === mid; })[0]; if (m) pick(m); },
      select: function (id) { st.sel = id; syncPlanet(); draw(); },
      state: function () { return { mission: mission.id, sel: st.sel, set: st.set, moves: st.moves, transparent: st.transparent, temps: IDS.map(function (k) { return stateOf(k).tsC; }) }; },
      answers: function () {
        var sol = EB.solution();
        if (isStorm()) return '<p>Pick <b>VENUS</b>, set albedo to <b>0.45</b> and greenhouse strength to <b>60</b>. Absorbed sunlight ≈ <b>' + Math.round(P.absorbed(P.insolation(PL.V.d), 0.45)) + ' W/m²</b>, above the 300 W/m² runaway line. Then CHECK.</p>';
        if (isBonusRule()) return '<p>Switch on BREAK ONE RULE. With no blanket each planet sits at its effective temperature: Earth <b>' + fmtK(K.planetTeff('E')) + '</b>, Venus ' + fmtK(K.planetTeff('V')) + ', Mars ' + fmtK(K.planetTeff('M')) + '. Commit <b>' + K.planetTeff('E').toFixed(0) + '</b> K.</p>';
        if (mission.id === 'M2' && sub === 1) return '<p>Switch on BREAK ONE RULE and set Earth’s albedo to <b>0.30</b>. Earth reads <b>255 K</b>.</p>';
        if (mission.id === 'M2' && sub === 2) return '<p>Earth: albedo <b>0.30</b>, greenhouse strength <b>' + sol.E.G.toFixed(1) + '</b> gives 15 °C. Commit <b>33</b> °C (288 K − 255 K).</p>';
        var list = isAll() ? IDS : [(mission.id === 'M1' && sub === 4) ? 'V' : (mission.id === 'M2' && sub === 4) ? 'M' : 'E'];
        return '<p>' + list.map(function (k) { var A = (mission.id === 'M2' && sub === 3 && k === 'E') ? 0.40 : sol[k].A; var G = (mission.id === 'M2' && sub === 3 && k === 'E') ? EB.Gfor('E', 0.40) : sol[k].G; return PL[k].name + ': albedo <b>' + A.toFixed(2) + '</b>, greenhouse strength <b>' + G.toFixed(1) + '</b>'; }).join('<br>') + '<br>Then CHECK.</p>';
      },
      solve: function () {
        var sol = EB.solution();
        st.transparent = false; bRule.setAttribute('aria-pressed', 'false'); bRule.classList.remove('sel');
        if (isStorm()) { st.sel = 'V'; setPlanet('V', 0.45, 60); st.moves = Math.min(st.moves, 2); syncPlanet(); draw(); return check(); }
        if (isBonusRule()) { st.transparent = true; bRule.setAttribute('aria-pressed', 'true'); setPlanet('E', 0.30, 0); var inp = commitBox.querySelector('input'); if (inp) { inp.value = K.planetTeff('E').toFixed(0); commitBox.querySelector('select').value = 'K'; } syncPlanet(); draw(); return check(); }
        if (mission.id === 'M2' && sub === 1) { st.transparent = true; setPlanet('E', 0.30, 0); st.sel = 'E'; syncPlanet(); draw(); return check(); }
        if (mission.id === 'M2' && sub === 2) { setPlanet('E', 0.30, sol.E.G); var i2 = commitBox.querySelector('input'); if (i2) { i2.value = '33'; commitBox.querySelector('select').value = '°C'; } st.sel = 'E'; syncPlanet(); draw(); return check(); }
        if (isAll()) { IDS.forEach(function (k) { setPlanet(k, sol[k].A, sol[k].G); }); }
        else if (mission.id === 'M2' && sub === 3) { setPlanet('E', 0.40, EB.Gfor('E', 0.40)); }
        else { var id = (mission.id === 'M1' && sub === 4) ? 'V' : (mission.id === 'M2' && sub === 4) ? 'M' : 'E'; setPlanet(id, sol[id].A, sol[id].G); st.sel = id; }
        st.moves = Math.min(st.moves || 3, 3); syncPlanet(); draw(); return check();
      }
    };
    return api;
  }
  root.RTPToys = root.RTPToys || {};
  root.RTPToys.mountChapter = function (box, ch, sub) {
    if (ch !== 4) return null;
    var api = EnergyBalance(box, sub);
    root.RTP_TOY_ENERGY = api;
    root.RTP_QZ.register({ id: 'ch4-IV' + sub + '-toy', ch: 4, sub: 'IV.' + sub, kind: 'toy', toy: 'ENERGY BALANCE', mode: MODES[sub].name, missions: ['M1', 'M2', 'M3', 'M4'], bonus: ['M4'], tab: 'toy', answers: api.answers, solve: api.solve, api: api });
    return api;
  };
})(window);
