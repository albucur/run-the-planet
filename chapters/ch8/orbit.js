/* Chapter VIII console · ORBIT DIALS (signature toy).
   Tune three drum tracks (eccentricity ~100 kyr, tilt ~41 kyr, precession ~23 kyr) by shifting each track's phase.
   The tracks add up to the 65° N summer sunlight curve; the globe shows the northern ice sheets.
   M1 trigger an ice age at the cue (low summer sunlight); M2 end an ice age at the cue (high summer sunlight);
   M3 trigger a Snowball by cooling until ice-albedo runaway, then escape by building volcanic CO2;
   M4 BREAK ONE RULE (VIII.1-VIII.3): switch off ice-albedo feedback; M4 STORM MODE (VIII.4, BONUS): the Mid-Pleistocene Transition.
   Model in assets/js/ch8lib.js. Static drawing only. */
(function (root) {
  'use strict';
  var K = root.RTP_CH8, C = K.C, UI = root.RTPUI, h = UI.h;
  var MODES = { 1: 'Erratics', 2: 'Orbital Rhythms', 3: 'Ice Cores', 4: 'Snowball' };
  var RULE = 'BONUS: press BREAK ONE RULE to switch off the ice-albedo feedback, then cool the planet by 40 W/m² or more. Without the feedback the ice barely grows and no Snowball forms. Commit the planet\'s temperature.';
  function briefText(sub, m) {
    var cue = K.MISSIONS[sub + '-' + m.id] && K.MISSIONS[sub + '-' + m.id].cue;
    if (m.id === 'M1') return 'Shift the three drum tracks until 65° N summer sunlight drops to ' + C.ice_age_below + ' W/m² or less at the cue, ' + cue + ' kyr. Cool summers let winter snow survive, so ice sheets grow.';
    if (m.id === 'M2') return 'Shift the three drum tracks until 65° N summer sunlight rises to ' + C.end_above + ' W/m² or more at the cue, ' + cue + ' kyr. Warm summers melt the ice sheets back.';
    if (m.id === 'M3') return 'Cool the planet until the ice-albedo feedback runs away into a Snowball. Then, with weathering frozen off, let volcanic CO₂ build up until the ice melts. Commit the CO₂ level that freed the planet.';
    if (sub === 4) return 'BONUS: About a million years ago the ice ages switched from a 41 kyr pace to a 100 kyr pace. Pick the explanation that fits the evidence, then commit the new pacing in kyr.';
    return RULE;
  }
  var TITLES = { M1: 'Ice Age on Cue', M2: 'Thaw on Cue', M3: 'Snowball and Escape' };
  var STORM_OPTS = [
    ['skip', 'Bigger ice sheets respond slowly and skip some 41 kyr warm summers, lasting until eccentricity-paced bundles of weak summers end'],
    ['tilt', 'The tilt cycle itself slowed from 41 kyr to 100 kyr'],
    ['prec', 'Precession stopped affecting sunlight'],
    ['tide', 'Ocean tides changed the length of the year']
  ];

  function Orbit(box, sub) {
    var M = ['M1', 'M2', 'M3', 'M4'].map(function (id) {
      var kind = K.MISSIONS[sub + '-' + id].kind;
      return { id: id, t: TITLES[id] || (kind === 'storm' ? 'STORM MODE' : 'Break One Rule'), bonus: id === 'M4' };
    });
    M.forEach(function (m) { m.b = briefText(sub, m); });
    var mission = M[0];
    var st = { ae: 1, ao: 1, ap: 1, pe: 0, po: 0, pp: 0, cool: 0, co2: 1, rule: false, moves: 0, snowed: false, escaped: false, pick: null };
    box.innerHTML = '';
    var top = h('<div></div>'); box.appendChild(top);
    var mb = UI.missionBar(top, M, mission, function (m) { mission = m; setup(); }, function (id) { return root.RTPStore.toyStars(8, sub, id); });
    var brief = h('<div class="brief"></div>'); top.appendChild(brief);
    var grid = h('<div class="toy"><div class="lcol"></div><div class="rcol"></div></div>'); box.appendChild(grid);
    var lc = grid.querySelector('.lcol'), rc = grid.querySelector('.rcol');
    var cv = h('<canvas width="640" height="380" aria-label="ORBIT DIALS: three drum tracks, the 65 degree north summer sunlight curve, and a globe with northern ice"></canvas>'); lc.appendChild(cv);
    var cards = h('<div class="readouts" data-summ></div>'); lc.appendChild(cards);
    var ctr = h('<div></div>'); rc.appendChild(ctr);
    function phaseCtrl(label, key) {
      return UI.ctrl(ctr, { label: label, min: 0, max: 355, step: 5, value: 0, fmt: function (v) { return Math.round(v) + '°'; } }, function (v, kind) { st[key] = v; if (kind === 'commit') moved(); else draw(); });
    }
    var cE = phaseCtrl('Eccentricity track · ~100 kyr (shift)', 'pe');
    var cO = phaseCtrl('Tilt track · ~41 kyr (shift)', 'po');
    var cP = phaseCtrl('Precession track · ~23 kyr (shift)', 'pp');
    var cCool = UI.ctrl(ctr, { label: 'Cooling push (W/m²)', min: 0, max: 60, step: 1, value: 0, fmt: function (v) { return Math.round(v) + ''; } }, function (v, kind) { st.cool = v; if (kind === 'commit') moved(); else draw(); });
    var cCO2 = UI.ctrl(ctr, { label: 'Volcanic CO₂ (× today)', min: 1, max: 128, step: 1, value: 1, log: true, fmt: function (v) { return Math.round(v) + '×'; } }, function (v, kind) { st.co2 = v; if (kind === 'commit') moved(); else draw(); });
    var bRule = h('<button class="btn" type="button" data-rule aria-pressed="false">BREAK ONE RULE: ICE-ALBEDO FEEDBACK OFF</button>'); bRule.style.fontSize = '16px'; bRule.style.margin = '4px 0'; rc.appendChild(bRule);
    var stormBox = h('<div class="choice" style="margin:6px 0"></div>'); rc.appendChild(stormBox);
    var acts = h('<div class="row"></div>'); rc.appendChild(acts);
    acts.appendChild(h('<button class="btn primary" type="button" data-check>CHECK</button>'));
    acts.appendChild(h('<button class="btn ghost" type="button" data-reset>RESET</button>'));
    var commitBox = h('<div></div>'); rc.appendChild(commitBox);
    var fb = h('<div class="feedback info" aria-live="polite">Set the dials, then press CHECK.</div>'); rc.appendChild(fb);
    var commit = null;

    function key() { return sub + '-' + mission.id; }
    function spec() { return K.MISSIONS[key()]; }
    function kind() { return spec().kind; }
    function say(cls, msg) { fb.className = 'feedback ' + cls; fb.innerHTML = msg; }
    function moved() { st.moves++; draw(); }
    function orbital() { var k = kind(); return k === 'ice' || k === 'end'; }
    function show(el, on) { el.style.display = on ? '' : 'none'; }
    function snowState() {
      var fbOn = kind() === 'rule' ? !st.rule : true;
      var r = K.snowRun({ cool: st.cool, co2: st.co2, rule: !fbOn });
      return r;
    }

    function setup() {
      var s = spec().start || {};
      st.pe = s.pe || 0; st.po = s.po || 0; st.pp = s.pp || 0; st.cool = 0; st.co2 = 1; st.rule = false; st.moves = 0; st.pick = null;
      cE.set(st.pe, true); cO.set(st.po, true); cP.set(st.pp, true); cCool.set(0, true); cCO2.set(1, true);
      brief.innerHTML = '<b>' + mission.id + ' · ' + mission.t + '</b> · ' + mission.b;
      var orb = orbital(), kd = kind();
      [cE, cO, cP].forEach(function (c) { show(c.el, orb); });
      show(cCool.el, !orb && kd !== 'storm'); show(cCO2.el, kd === 'snow');
      show(bRule, kd === 'rule');
      bRule.setAttribute('aria-pressed', 'false'); bRule.classList.remove('sel');
      stormBox.innerHTML = '';
      if (kd === 'storm') {
        stormBox.innerHTML = '<div class="small" style="margin-bottom:4px">Why did the pacing switch?</div>';
        STORM_OPTS.forEach(function (op) { var b = h('<button class="btn" type="button" aria-pressed="false" style="display:block;width:100%;text-align:left;margin:3px 0;font-size:16px"></button>'); b.textContent = op[1]; b.dataset.v = op[0]; b.onclick = function () { st.pick = op[0]; stormBox.querySelectorAll('button').forEach(function (x) { var on = x.dataset.v === st.pick; x.classList.toggle('sel', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); }); }; stormBox.appendChild(b); });
      }
      commitBox.innerHTML = ''; commit = null;
      if (kd === 'snow') commit = UI.commit(commitBox, 'CO₂ that freed the planet', ['× today', 'ppm'], '');
      if (kd === 'rule') commit = UI.commit(commitBox, 'Planet temperature', ['°C', 'K'], '');
      if (kd === 'storm') commit = UI.commit(commitBox, 'New ice-age pacing', ['kyr', 'years'], '');
      say('info', 'Set the dials, then press CHECK.');
      draw();
    }

    function bg(g, W, H) { var b = g.createLinearGradient(0, 0, 0, H); b.addColorStop(0, '#050a1c'); b.addColorStop(1, '#0a1d4a'); g.fillStyle = b; g.fillRect(0, 0, W, H); }
    function globeIce(g, cx, cy, r, ice, snow) {
      var grd = g.createRadialGradient(cx - r * 0.35, cy - r * 0.35, r * 0.1, cx, cy, r);
      grd.addColorStop(0, '#2d6fd1'); grd.addColorStop(1, '#0b2358');
      g.save(); g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.clip();
      g.fillStyle = grd; g.fillRect(cx - r, cy - r, 2 * r, 2 * r);
      g.fillStyle = 'rgba(90,150,90,.55)'; g.beginPath(); g.ellipse(cx - r * 0.2, cy + r * 0.1, r * 0.45, r * 0.3, 0.3, 0, 7); g.fill();
      g.beginPath(); g.ellipse(cx + r * 0.45, cy + r * 0.35, r * 0.3, r * 0.22, -0.2, 0, 7); g.fill();
      if (snow) { g.fillStyle = 'rgba(235,245,255,.92)'; g.fillRect(cx - r, cy - r, 2 * r, 2 * r); }
      else if (ice > 0.02) {
        var yEdge = cy - r + 2 * r * (0.08 + 0.62 * ice);
        g.fillStyle = 'rgba(235,245,255,.9)'; g.beginPath(); g.moveTo(cx - r, cy - r); g.lineTo(cx + r, cy - r); g.lineTo(cx + r, yEdge - 6);
        for (var x = cx + r; x >= cx - r; x -= 12) g.lineTo(x, yEdge + 6 * Math.sin(x / 17));
        g.closePath(); g.fill();
        g.fillStyle = 'rgba(235,245,255,.85)'; g.fillRect(cx - r, cy + r - r * 0.22, 2 * r, r * 0.22);
      }
      g.restore();
      g.strokeStyle = 'rgba(220,230,255,.7)'; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.stroke();
      var y65 = cy - Math.sin(65 * Math.PI / 180) * r, hw = Math.cos(65 * Math.PI / 180) * r;
      g.strokeStyle = '#ffd36b'; g.setLineDash([5, 4]); g.beginPath(); g.moveTo(cx - hw, y65); g.lineTo(cx + hw, y65); g.stroke(); g.setLineDash([]);
      g.fillStyle = '#ffd36b'; g.font = 'bold 16px system-ui'; g.textAlign = 'left'; g.fillText('65° N', cx + hw + 4 > 640 - 50 ? cx - hw - 52 : cx + hw + 4, y65 + 5);
    }

    function drawOrbital(g, W, H) {
      var x0 = 60, x1 = 440, T0 = 0, T1 = 300;
      var X = function (t) { return x0 + (t - T0) / (T1 - T0) * (x1 - x0); };
      var tracks = [['e', 'pe', '#7fd1ff', '100 kyr'], ['o', 'po', '#b9a4ff', '41 kyr'], ['p', 'pp', '#8ff0b8', '23 kyr']];
      tracks.forEach(function (tr, i) {
        var yc = 52 + i * 34, k = tr[0];
        g.strokeStyle = 'rgba(220,230,255,.25)'; g.beginPath(); g.moveTo(x0, yc); g.lineTo(x1, yc); g.stroke();
        g.strokeStyle = tr[2]; g.lineWidth = 2; g.beginPath();
        for (var t = T0; t <= T1; t += 1) { var y = yc - 13 * Math.cos(2 * Math.PI * t / C['P_' + k] + st[tr[1]] * Math.PI / 180); t === T0 ? g.moveTo(X(t), y) : g.lineTo(X(t), y); }
        g.stroke();
        g.fillStyle = tr[2]; g.font = 'bold 16px system-ui'; g.textAlign = 'right'; g.fillText(tr[3], x0 - 6, yc + 5);
      });
      var yt = 160, yb = 350, qmin = 430, qmax = 530;
      var Y = function (q) { return yb - (q - qmin) / (qmax - qmin) * (yb - yt); };
      g.fillStyle = 'rgba(120,170,255,.10)'; g.fillRect(x0, Y(C.ice_age_below), x1 - x0, yb - Y(C.ice_age_below));
      g.fillStyle = 'rgba(255,211,107,.10)'; g.fillRect(x0, yt, x1 - x0, Y(C.end_above) - yt);
      g.strokeStyle = 'rgba(220,230,255,.35)'; g.strokeRect(x0, yt, x1 - x0, yb - yt);
      g.setLineDash([6, 5]); g.lineWidth = 1.5;
      g.strokeStyle = '#7fd1ff'; g.beginPath(); g.moveTo(x0, Y(C.ice_age_below)); g.lineTo(x1, Y(C.ice_age_below)); g.stroke();
      g.strokeStyle = '#ffd36b'; g.beginPath(); g.moveTo(x0, Y(C.end_above)); g.lineTo(x1, Y(C.end_above)); g.stroke();
      g.setLineDash([]);
      g.font = 'bold 16px system-ui'; g.textAlign = 'left';
      g.fillStyle = '#7fd1ff'; g.fillText('ice age ≤ ' + C.ice_age_below, x0 + 6, Y(C.ice_age_below) + 20);
      g.fillStyle = '#ffd36b'; g.fillText('thaw ≥ ' + C.end_above, x0 + 6, Y(C.end_above) - 8);
      g.strokeStyle = '#ffffff'; g.lineWidth = 2.5; g.beginPath();
      for (var t2 = T0; t2 <= T1; t2 += 1) { var q = K.insol(t2, st); t2 === T0 ? g.moveTo(X(t2), Y(q)) : g.lineTo(X(t2), Y(q)); }
      g.stroke();
      g.fillStyle = '#dfe7ff'; g.textAlign = 'right'; g.font = 'bold 16px system-ui';
      [440, 480, 520].forEach(function (q) { g.fillText(String(q), x0 - 6, Y(q) + 5); });
      g.textAlign = 'center'; [0, 100, 200, 300].forEach(function (t) { g.fillText(String(t), X(t), yb + 20); });
      g.fillText('time (kyr)  ·  65° N summer sunlight (W/m²)', (x0 + x1) / 2 + 30, yb + 20 > 0 ? 376 : 0);
      var cue = spec().cue, qc = K.insol(cue, st);
      g.strokeStyle = '#ff8a6b'; g.lineWidth = 2; g.beginPath(); g.moveTo(X(cue), 36); g.lineTo(X(cue), yb); g.stroke();
      g.fillStyle = '#ff8a6b'; g.textAlign = 'center'; g.fillText('CUE ' + cue, X(cue), 32 - 0);
      g.fillStyle = '#ff8a6b'; g.beginPath(); g.arc(X(cue), Y(qc), 7, 0, 7); g.fill();
      var ice = K.iceFromQ(qc);
      globeIce(g, 552, 200, 72, ice, false);
      g.fillStyle = '#dfe7ff'; g.font = 'bold 16px system-ui'; g.textAlign = 'center'; g.fillText('ICE AT CUE', 552, 300);
      g.fillText(Math.round(ice * 100) + '%', 552, 322);
      cards.innerHTML = '<div>Sunlight at cue<b>' + qc.toFixed(1) + ' W/m²</b></div><div>Cue<b>' + cue + ' kyr</b></div>' +
        '<div>Goal<b>' + (kind() === 'ice' ? '≤ ' + C.ice_age_below : '≥ ' + C.end_above) + ' W/m²</b></div><div>Dial moves<b>' + st.moves + '</b></div>';
    }

    function drawSnow(g, W, H) {
      var r = snowState(), kd = kind();
      var x0 = 64, x1 = 430, yt = 60, yb = 330;
      var X = function (F) { return x0 + (F + 60) / 70 * (x1 - x0); };
      var Y = function (T) { return yb - (T + 60) / 100 * (yb - yt); };
      g.strokeStyle = 'rgba(220,230,255,.35)'; g.strokeRect(x0, yt, x1 - x0, yb - yt);
      var hy = K.hysteresis(r.fb, 1);
      [['down', '#7fd1ff'], ['up', '#ffd36b']].forEach(function (b) {
        g.strokeStyle = b[1]; g.lineWidth = 2.5; g.beginPath();
        hy[b[0]].forEach(function (p, i) { var F = Math.max(-60, Math.min(10, p[0])); i ? g.lineTo(X(F), Y(p[1])) : g.moveTo(X(F), Y(p[1])); });
        g.stroke();
      });
      g.fillStyle = '#dfe7ff'; g.font = 'bold 16px system-ui'; g.textAlign = 'right';
      [-40, -20, 0, 20].forEach(function (T) { g.fillText(T + '°', x0 - 6, Y(T) + 5); });
      g.textAlign = 'center'; [-60, -40, -20, 0].forEach(function (F) { g.fillText(String(F).replace('-', '−'), X(F), yb + 20); });
      g.fillText('cooling push (W/m²)', (x0 + x1) / 2, 370);
      g.save(); g.translate(18, (yt + yb) / 2); g.rotate(-Math.PI / 2); g.fillText('temperature (°C)', 0, 0); g.restore();
      var cur = r.snowed && st.co2 > 1 ? r.afterCO2 : r.afterCool;
      var Fx = r.snowed && st.co2 > 1 ? 0 : -st.cool;
      g.fillStyle = cur.state === 'snowball' ? '#ffffff' : '#ff8a6b'; g.beginPath(); g.arc(X(Fx), Y(cur.T), 8, 0, 7); g.fill();
      g.font = 'bold 16px system-ui'; g.textAlign = 'left';
      g.fillStyle = '#7fd1ff'; g.fillText('cooling branch', x0 + 8, yt + 20);
      g.fillStyle = '#ffd36b'; g.fillText('warming branch', x0 + 8, yt + 42);
      g.fillStyle = '#f4f7ff'; g.fillText(r.fb ? 'ICE-ALBEDO FEEDBACK: ON' : 'ICE-ALBEDO FEEDBACK: OFF', x0 + 150, yt + 20);
      var snow = cur.state === 'snowball';
      globeIce(g, 545, 150, 78, snow ? 1 : Math.max(0, Math.min(1, (16 - cur.T) / 30)), snow);
      g.fillStyle = '#dfe7ff'; g.textAlign = 'center'; g.fillText(snow ? 'SNOWBALL' : (cur.state === 'warm' ? 'WARM' : 'COLD'), 545, 256);
      g.fillText(cur.T.toFixed(1) + ' °C', 545, 278);
      g.fillText('CO₂ ' + Math.round(st.co2) + '× today', 545, 300);
      cards.innerHTML = '<div>Cooling push<b>' + Math.round(st.cool) + ' W/m²</b></div><div>Temperature<b>' + cur.T.toFixed(1) + ' °C</b></div>' +
        '<div>State<b>' + (snow ? 'Snowball' : cur.state) + '</b></div><div>Feedback<b>' + (r.fb ? 'on' : 'off') + '</b></div>';
    }

    function drawStorm(g, W, H) {
      g.fillStyle = '#f4f7ff'; g.font = 'bold 18px system-ui'; g.textAlign = 'left'; g.fillText('ICE VOLUME FROM SEAFLOOR CORES · BONUS', 16, 30);
      var x0 = 60, x1 = 610, segs = [[60, 150, '#7fd1ff', '41 kyr pace'], [330, 160, '#ffd36b', '100 kyr pace']];
      [[150, 330], [490, 90]].forEach(function () {});
      function panel(x, w, per, col, lab, y0) {
        var yt = y0, yb = y0 + 120;
        g.strokeStyle = 'rgba(220,230,255,.3)'; g.strokeRect(x, yt, w, yb - yt);
        g.strokeStyle = col; g.lineWidth = 2.5; g.beginPath();
        for (var t = 0; t <= 500; t += 2) { var a = t / 500; var v = Math.cos(2 * Math.PI * t / per) * (per > 60 ? 1 : 0.6) + 0.15 * Math.sin(t / 9); var y = (yt + yb) / 2 - v * 42; t ? g.lineTo(x + a * w, y) : g.moveTo(x + a * w, y); }
        g.stroke();
        g.fillStyle = col; g.font = 'bold 16px system-ui'; g.textAlign = 'left'; g.fillText(lab, x + 8, yt + 20);
        g.fillStyle = '#dfe7ff'; g.textAlign = 'right'; g.fillText('500 kyr', x + w - 6, yb - 6);
      }
      panel(x0, 260, 41, '#7fd1ff', 'before: 41 kyr pace', 60);
      panel(350, 260, 100, '#ffd36b', 'after: 100 kyr pace', 60);
      g.fillStyle = '#f4f7ff'; g.font = 'bold 17px system-ui'; g.textAlign = 'center'; g.fillText('switch about 1 million years ago (Mid-Pleistocene Transition)', 335, 215);
      panel(x0, 550, 41, '#b9a4ff', '', 0);  // overwritten below
      // redraw lower band cleanly
      var yt = 235, yb = 355;
      g.fillStyle = '#071233'; g.fillRect(x0 - 2, yt - 2, 556, 126);
      var b = g.createLinearGradient(0, 0, 0, H); 
      g.strokeStyle = 'rgba(220,230,255,.3)'; g.strokeRect(x0, yt, 550, yb - yt);
      g.strokeStyle = '#b9a4ff'; g.lineWidth = 2.5; g.beginPath();
      for (var t = 0; t <= 1000; t += 2) { var per = t < 500 ? 41 : 100, v = Math.cos(2 * Math.PI * t / per) * (per > 60 ? 1 : 0.6); var y = (yt + yb) / 2 - v * 42; t ? g.lineTo(x0 + t / 1000 * 550, y) : g.moveTo(x0 + t / 1000 * 550, y); }
      g.stroke();
      g.strokeStyle = '#ff8a6b'; g.setLineDash([6, 5]); g.beginPath(); g.moveTo(x0 + 275, yt); g.lineTo(x0 + 275, yb); g.stroke(); g.setLineDash([]);
      g.fillStyle = '#dfe7ff'; g.font = 'bold 16px system-ui'; g.textAlign = 'left'; g.fillText('older', x0 + 6, yb - 6); g.textAlign = 'right'; g.fillText('younger', x0 + 544, yb - 6);
      cards.innerHTML = '<div>Before<b>41 kyr pace</b></div><div>After<b>100 kyr pace</b></div>';
    }

    function draw() {
      var g = cv.getContext('2d'); bg(g, cv.width, cv.height);
      g.fillStyle = '#f4f7ff'; g.font = 'bold 19px system-ui'; g.textAlign = 'left';
      if (kind() !== 'storm') g.fillText('ORBIT DIALS · VIII.' + sub + ' ' + MODES[sub].toUpperCase(), 16, 24);
      if (orbital()) drawOrbital(g, cv.width, cv.height);
      else if (kind() === 'storm') drawStorm(g, cv.width, cv.height);
      else drawSnow(g, cv.width, cv.height);
    }

    function finish(n, msg) { say(n ? 'ok' : 'bad', msg + (n ? ' <span class="stars">' + UI.stars(n) + '</span>' : '')); if (n) root.RTPStore && root.RTPCH.win(n, { sub: sub, kind: 'toy', mission: mission.id }); if (n) mb.draw(mission); return { pass: n > 0, stars: n }; }
    function starsByMoves(par) { return st.moves <= par ? 3 : st.moves <= par + 5 ? 2 : 1; }

    function check() {
      var kd = kind();
      if (kd === 'ice' || kd === 'end') {
        var v = K.verdict(key(), st), cue = spec().cue;
        if (v.ok) return finish(starsByMoves(6), (kd === 'ice' ? 'Ice age on cue. ' : 'Thaw on cue. ') + 'At ' + cue + ' kyr, 65° N summer sunlight is ' + v.q.toFixed(1) + ' W/m². Dial moves: ' + st.moves + '.');
        return finish(0, 'At ' + cue + ' kyr, sunlight is ' + v.q.toFixed(1) + ' W/m²; the goal is ' + (kd === 'ice' ? C.ice_age_below + ' or less' : C.end_above + ' or more') + '. Shift the tracks so their ' + (kd === 'ice' ? 'low' : 'high') + ' points line up at the cue.');
      }
      var r = snowState(), c = commit ? commit.get() : null, val = c ? c.v : NaN;
      if (kd === 'snow') {
        if (!r.snowed) return finish(0, 'No Snowball yet. Push the cooling further: once the ice spreads, it reflects more sunlight and the cooling runs away.');
        if (!r.escaped) return finish(0, 'The planet is frozen. Weathering is stopped, so let volcanic CO₂ build up (about ' + C.escape_co2 + '× today or more) until the ice melts.');
        if (!isFinite(val)) return finish(0, 'Snowball escaped. Now commit the CO₂ level that freed the planet.');
        var vv = c.u === 'ppm' ? val / 280 : val;
        if (c.u !== 'ppm' && c.u !== '× today') return finish(0, 'Pick a unit for CO₂.');
        if (vv < C.escape_co2 * 0.8) return finish(0, 'Too low: the snowball only melts once CO₂ is tens of times today\'s level.');
        return finish(starsByMoves(4), 'Snowball triggered by ice-albedo runaway, then escaped: volcanic CO₂ built up to about ' + Math.round(st.co2) + '× today while weathering was frozen off, and the ice melted.');
      }
      if (kd === 'rule') {
        if (!st.rule) return finish(0, 'Press BREAK ONE RULE to switch off the ice-albedo feedback first.');
        if (st.cool < 40) return finish(0, 'Now apply a cooling push of 40 W/m² or more and watch what the ice does.');
        if (!isFinite(val)) return finish(0, 'Commit the planet\'s temperature.');
        var T = c.u === 'K' ? val - 273.15 : val;
        if (c.u !== 'K' && c.u !== '°C') return finish(0, 'Pick °C or K.');
        if (Math.abs(T - r.afterCool.T) > 2) return finish(0, 'Read the temperature on the chart again: with the feedback off the planet only cools a little.');
        return finish(3, 'Feedback off: the same cooling leaves the planet at ' + r.afterCool.T.toFixed(1) + ' °C, with no runaway and no Snowball. The ice-albedo feedback is what turns a nudge into a freeze.');
      }
      if (!st.pick) return finish(0, 'Pick an explanation first.');
      if (st.pick !== 'skip') return finish(0, 'Look again: the orbital cycles did not change their periods. What changed was how the ice sheets responded.');
      if (!isFinite(val)) return finish(0, 'Commit the new pacing.');
      var p = c.u === 'years' ? val / 1000 : val;
      if (c.u !== 'years' && c.u !== 'kyr') return finish(0, 'Pick kyr or years.');
      if (Math.abs(p - 100) > 5) return finish(0, 'Read the spacing of the younger ice ages: about 100 kyr.');
      return finish(3, 'After the switch, ice ages come about every 100 kyr. The leading idea: bigger, slower ice sheets skipped some 41 kyr warm summers and melted only when eccentricity-paced runs of weak summers lined up.');
    }
    bRule.onclick = function () { st.rule = !st.rule; bRule.setAttribute('aria-pressed', st.rule ? 'true' : 'false'); bRule.classList.toggle('sel', st.rule); moved(); };
    acts.querySelector('[data-check]').onclick = check;
    acts.querySelector('[data-reset]').onclick = function () { setup(); };

    function setCommit(val, u) { if (commit) commit.set(String(val), u); }
    setup();
    return {
      mission: function (id) { M.forEach(function (m) { if (m.id === id) { mission = m; mb.draw(m); setup(); } }); },
      state: function () { return { mission: mission.id, pe: st.pe, po: st.po, pp: st.pp, cool: st.cool, co2: st.co2, rule: st.rule }; },
      answers: function () {
        var s = K.SOLVE[key()], kd = kind();
        if (kd === 'ice' || kd === 'end') return '<p>Shift eccentricity to <b>' + s.pe + '°</b>, tilt to <b>' + s.po + '°</b>, precession to <b>' + s.pp + '°</b>. Sunlight at the cue: ' + K.insol(spec().cue, s).toFixed(1) + ' W/m².</p>';
        if (kd === 'snow') return '<p>Cooling push <b>40 W/m²</b> to trigger the Snowball, then volcanic CO₂ to <b>64×</b> today; commit <b>64</b> × today.</p>';
        if (kd === 'rule') { var rr = K.snowRun(s); return '<p>Press BREAK ONE RULE, set cooling push <b>50 W/m²</b>, commit <b>' + rr.afterCool.T.toFixed(1) + '</b> °C.</p>'; }
        return '<p>Pick the explanation about bigger, slower ice sheets skipping 41 kyr warm summers; commit <b>100</b> kyr.</p>';
      },
      solve: function () {
        var s = K.SOLVE[key()], kd = kind();
        if (kd === 'ice' || kd === 'end') { st.pe = s.pe; st.po = s.po; st.pp = s.pp; cE.set(st.pe, true); cO.set(st.po, true); cP.set(st.pp, true); }
        else if (kd === 'snow') { st.cool = s.cool; st.co2 = s.co2; cCool.set(st.cool, true); cCO2.set(st.co2, true); setCommit(64, '× today'); }
        else if (kd === 'rule') { st.rule = true; st.cool = s.cool; cCool.set(st.cool, true); bRule.setAttribute('aria-pressed', 'true'); bRule.classList.add('sel'); setCommit(K.snowRun(s).afterCool.T.toFixed(1), '°C'); }
        else { st.pick = 'skip'; stormBox.querySelectorAll('button').forEach(function (x) { var on = x.dataset.v === 'skip'; x.classList.toggle('sel', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); }); setCommit(100, 'kyr'); }
        st.moves = Math.min(st.moves, 3);
        return check();
      }
    };
  }

  root.RTPToys = root.RTPToys || {};
  root.RTPToys.mountChapter = function (box, ch, sub) {
    if (ch !== 8) return null;
    var api = Orbit(box, sub);
    root.RTP_ORBIT = api;
    root.RTP_QZ.register({ id: 'ch8-VIII' + sub, ch: 8, sub: 'VIII.' + sub, kind: 'toy', toy: 'ORBIT DIALS', mode: MODES[sub], missions: ['M1', 'M2', 'M3', 'M4'], bonus: ['M4'], tab: 'toy', answers: api.answers, solve: api.solve, api: api });
    return api;
  };
})(window);
