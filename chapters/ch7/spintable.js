/* Chapter VII console · SPIN TABLE (signature toy).
   Set the planet's rotation rate and equator-to-pole heating; circulation cells, desert belts and rain belts form on the globe.
   Goal: match the desert belts and rain belts of a target climate map. Modes: map match (M1-M3), Break One Rule (M4 on VII.1-VII.3),
   STORM MODE (M4 on VII.4, BONUS). Model in assets/js/ch7lib.js. Static drawing only (no idle animation). */
(function (root) {
  'use strict';
  var K = root.RTP_CH7, C = K.C, UI = root.RTPUI, h = UI.h, stars = UI.stars;
  var MODES = { 1: 'Coriolis', 2: 'Hadley Cells', 3: 'Conveyor', 4: 'Pacific Slosh' };
  var RULE = 'BONUS: press BREAK ONE RULE to stop the rotation. One giant cell runs from equator to pole, the 30° deserts vanish and storms stop spinning. Then commit the number of cells between equator and pole.';
  var MISS = {
    1: [
      { id: 'M1', t: 'Slow World', b: 'This unknown planet spins slowly, so its deserts sit far from the equator. Change the rotation and the heating until your desert belts and cells match the target map (within 3°).' },
      { id: 'M2', t: 'Fast and Warm', b: 'The target planet spins slowly with normal heating. Match its desert belts and cell count.' },
      { id: 'M3', t: 'Narrow Tropics', b: 'The target has narrow circulation cells and deserts close to the equator. Match its desert belts and cell count.' },
      { id: 'M4', t: 'Break One Rule', b: RULE, bonus: true } ],
    2: [
      { id: 'M1', t: 'Wide Belts', b: 'Match the target map: desert belts and cell count, within 3°.' },
      { id: 'M2', t: 'Far Deserts', b: 'A slow spinner with strong heating. Match the target desert belts and cell count.' },
      { id: 'M3', t: 'High Contrast', b: 'Match the target desert belts and cell count, within 3°.' },
      { id: 'M4', t: 'Break One Rule', b: RULE, bonus: true } ],
    3: [
      { id: 'M1', t: 'Fast Conveyor Planet', b: 'A fast spinner: narrow cells. Match the target desert belts and cell count.' },
      { id: 'M2', t: 'Gentle Heating', b: 'Match the target desert belts and cell count, within 3°.' },
      { id: 'M3', t: 'Middle Ground', b: 'Match the target desert belts and cell count, within 3°.' },
      { id: 'M4', t: 'Break One Rule', b: RULE, bonus: true } ],
    4: [
      { id: 'M1', t: 'Tilted Bands', b: 'Match the target desert belts and cell count, within 3°.' },
      { id: 'M2', t: 'Cool Equator', b: 'Match the target desert belts and cell count, within 3°.' },
      { id: 'M3', t: 'Banded Neighbour', b: 'Match the target desert belts and cell count, within 3°.' },
      { id: 'M4', t: 'STORM MODE', b: 'BONUS: Spin the giant planet faster until at least 10 bands circle it (5 cells per hemisphere). Then commit the number of bands.', bonus: true } ]
  };

  function Spin(box, sub) {
    var M = MISS[sub], mission = M[0];
    var st = { R: 1, H: 1, rule: false, moves: 0 };
    box.innerHTML = '';
    var top = h('<div></div>'); box.appendChild(top);
    var mb = UI.missionBar(top, M, mission, function (m) { mission = m; setup(); }, function (id) { return root.RTPStore.toyStars(7, sub, id); });
    var brief = h('<div class="brief"></div>'); top.appendChild(brief);
    var grid = h('<div class="toy"><div class="lcol"></div><div class="rcol"></div></div>'); box.appendChild(grid);
    var lc = grid.querySelector('.lcol'), rc = grid.querySelector('.rcol');
    var cv = h('<canvas width="640" height="380" aria-label="SPIN TABLE: globe with circulation cells, desert belts and rain belts, beside the target map"></canvas>'); lc.appendChild(cv);
    var cards = h('<div class="readouts" data-summ></div>'); lc.appendChild(cards);
    var ctr = h('<div></div>'); rc.appendChild(ctr);
    var cR = UI.ctrl(ctr, { label: 'Rotation rate (× Earth)', min: 0, max: 3, step: 0.05, value: 1, fmt: function (v) { return v.toFixed(2); } }, function (v, kind) { st.R = v; if (kind === 'commit') moved(); else draw(); });
    var cH = UI.ctrl(ctr, { label: 'Equator-to-pole heating (× Earth)', min: 0.3, max: 2, step: 0.05, value: 1, fmt: function (v) { return v.toFixed(2); } }, function (v, kind) { st.H = v; if (kind === 'commit') moved(); else draw(); });
    var bRule = h('<button class="btn" type="button" data-rule aria-pressed="false">BREAK ONE RULE: STOP THE ROTATION</button>'); bRule.style.fontSize = '16px'; bRule.style.margin = '4px 0'; rc.appendChild(bRule);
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
    function result() { return K.runMission(key(), { R: st.R, H: st.H, rule: st.rule }); }

    function setup() {
      var s = spec().start;
      st.R = s.R; st.H = s.H; st.rule = false; st.moves = 0;
      cR.set(st.R, true); cH.set(st.H, true);
      brief.innerHTML = '<b>' + mission.id + ' · ' + mission.t + '</b> · ' + mission.b;
      bRule.style.display = kind() === 'rule' ? '' : 'none';
      bRule.setAttribute('aria-pressed', 'false'); bRule.classList.remove('sel');
      commitBox.innerHTML = ''; commit = null;
      if (kind() === 'rule') commit = UI.commit(commitBox, 'Cells between equator and pole', ['cells'], '');
      if (kind() === 'storm') commit = UI.commit(commitBox, 'Number of bands around the planet', ['bands'], '');
      say('info', 'Set the dials, then press CHECK.');
      draw();
    }

    function globe(g, cx, cy, r, cl, target) {
      var grd = g.createRadialGradient(cx - r * 0.35, cy - r * 0.35, r * 0.1, cx, cy, r);
      grd.addColorStop(0, '#2d6fd1'); grd.addColorStop(1, '#0b2358');
      g.save(); g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.clip();
      g.fillStyle = grd; g.fillRect(cx - r, cy - r, 2 * r, 2 * r);
      function yOf(lat) { return cy - Math.sin(lat * Math.PI / 180) * r; }
      function band(lat, halfW, col) {
        var y1 = yOf(Math.min(90, lat + halfW)), y2 = yOf(Math.max(-90, lat - halfW));
        g.fillStyle = col; g.fillRect(cx - r, y1, 2 * r, y2 - y1);
      }
      if (cl.stopped) {
        g.fillStyle = 'rgba(120,200,255,.25)'; g.fillRect(cx - r, cy - r, 2 * r, 2 * r);
      } else {
        [1, -1].forEach(function (sg) {
          band(sg * cl.desert, 7, 'rgba(226,178,94,.85)');
          band(sg * cl.rainMid, 5, 'rgba(120,230,180,.55)');
        });
        band(0, 6, 'rgba(120,230,180,.75)');
      }
      g.restore();
      g.strokeStyle = target ? 'rgba(255,211,107,.9)' : 'rgba(220,230,255,.7)'; g.lineWidth = 2;
      g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.stroke();
      g.strokeStyle = 'rgba(220,230,255,.35)'; g.lineWidth = 1;
      g.beginPath(); g.moveTo(cx - r, cy); g.lineTo(cx + r, cy); g.stroke();
      // latitude ticks
      g.fillStyle = '#dfe7ff'; g.font = 'bold 16px system-ui'; g.textAlign = 'right';
      [60, 30, 0, -30, -60].forEach(function (la) { var y = cy - Math.sin(la * Math.PI / 180) * r; g.fillText((la < 0 ? '−' : '') + Math.abs(la) + '°', cx - r - 6, y + 5); });
    }

    function draw() {
      var g = cv.getContext('2d'), W = cv.width, H = cv.height;
      var bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#050a1c'); bg.addColorStop(1, '#0a1d4a'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
      var res = result(), cl = res.climate, kd = kind();
      g.fillStyle = '#f4f7ff'; g.font = 'bold 19px system-ui'; g.textAlign = 'left';
      g.fillText('SPIN TABLE · VII.' + sub + ' ' + MODES[sub].toUpperCase(), 16, 30);
      var r = 118;
      globe(g, 205, 215, r, cl, false);
      g.fillStyle = '#dfe7ff'; g.font = 'bold 16px system-ui'; g.textAlign = 'center';
      g.fillText('YOUR PLANET', 205, 368);
      if (kd === 'map') {
        var t = K.climate({ R: spec().target.R, H: spec().target.H });
        globe(g, 490, 215, r, t, true);
        g.fillStyle = '#ffd36b'; g.fillText('TARGET MAP', 490, 368);
      } else {
        var x = 380;
        g.textAlign = 'left'; g.font = 'bold 17px system-ui';
        var lines = kd === 'rule'
          ? ['BREAK ONE RULE', cl.stopped ? 'Rotation: STOPPED' : 'Rotation: spinning', cl.stopped ? 'Cells equator to pole: 1' : 'Cells per hemisphere: ' + cl.cells, cl.stopped ? '30° deserts: vanished' : '30° deserts: present', cl.stopped ? 'Storms: not spinning' : 'Storms: spinning']
          : ['STORM MODE', 'Giant planet', 'Bands around planet: ' + cl.bands, 'Goal: 10 or more', 'Cells per hemisphere: ' + cl.cells];
        lines.forEach(function (s, i) { g.fillStyle = i === 0 ? '#ffd36b' : '#dfe7ff'; g.fillText(s, x, 120 + i * 34); });
      }
      // legend
      g.textAlign = 'left'; g.font = 'bold 16px system-ui';
      g.fillStyle = 'rgba(226,178,94,.95)'; g.fillRect(16, 44, 18, 10); g.fillStyle = '#dfe7ff'; g.fillText('desert belt', 40, 54);
      g.fillStyle = 'rgba(120,230,180,.85)'; g.fillRect(146, 44, 18, 10); g.fillStyle = '#dfe7ff'; g.fillText('rain belt', 170, 54);
      var dtxt = cl.stopped ? 'none' : Math.abs(cl.desert).toFixed(1) + '°';
      cards.innerHTML = '<div>Rotation<b>' + (st.rule && kd === 'rule' ? 'STOPPED' : st.R.toFixed(2) + ' ×') + '</b></div><div>Heating<b>' + st.H.toFixed(2) + ' ×</b></div>' +
        '<div>Desert belt<b>' + dtxt + '</b></div><div>' + (kd === 'storm' ? 'Bands<b>' + cl.bands + '</b>' : 'Cells per hemisphere<b>' + (cl.stopped ? '1 (giant cell)' : cl.cells) + '</b>') + '</div>' +
        (kd === 'map' ? '<div>Target desert belt<b>' + spec().targetDesert.toFixed(1) + '°</b></div><div>Target cells<b>' + spec().targetCells + '</b></div>' : '');
    }

    function readCommit() { if (!commit) return null; return commit.get(); }
    function finish(n, msg) { say(n ? 'ok' : 'bad', msg + (n ? ' <span class="stars">' + stars(n) + '</span>' : '')); if (n) root.RTPStore && root.RTPCH.win(n, { sub: sub, kind: 'toy', mission: mission.id }); if (n) mb.draw(mission); return { pass: n > 0, stars: n }; }

    function check() {
      var res = result(), cl = res.climate, v = K.verdict(key(), res), kd = kind();
      if (kd === 'map') {
        if (v === 'ok') { var n = st.moves <= 4 ? 3 : st.moves <= 8 ? 2 : 1; return finish(n, 'Match. Desert belts at ' + cl.desert.toFixed(1) + '° (target ' + spec().targetDesert.toFixed(1) + '°) with ' + cl.cells + ' cells per hemisphere. Setting changes: ' + st.moves + '.'); }
        if (v === 'cells') return finish(0, 'Desert belts are close (' + cl.desert.toFixed(1) + '°), but you have ' + cl.cells + ' cells per hemisphere and the target has ' + spec().targetCells + '. Adjust the rotation.');
        return finish(0, 'Desert belts at ' + cl.desert.toFixed(1) + '°, target ' + spec().targetDesert.toFixed(1) + '°. Your belts are too ' + (v === 'low' ? 'close to' : 'far from') + ' the equator. Faster spin pulls them equatorward; stronger heating pushes them poleward.');
      }
      var c = readCommit(), val = c ? c.v : NaN;
      if (kd === 'rule') {
        if (!st.rule) return finish(0, 'Press BREAK ONE RULE to stop the rotation first.');
        if (!isFinite(val)) return finish(0, 'Commit the number of cells between equator and pole.');
        if (Math.round(val) !== 1) return finish(0, 'With no spin there is one giant cell from equator to pole. Count again.');
        return finish(3, 'Rotation stopped: one giant cell runs from equator to pole, the 30° deserts vanish and storms stop spinning.');
      }
      if (v !== 'ok') return finish(0, 'Only ' + cl.bands + ' bands so far. Spin faster: fast rotation splits the circulation into many narrow bands.');
      if (!isFinite(val)) return finish(0, 'Commit the number of bands around the planet.');
      if (Math.round(val) !== cl.bands) return finish(0, 'Count again: the globe shows ' + cl.bands + ' bands.');
      return finish(3, 'STORM MODE: ' + cl.bands + ' bands. Fast spin makes the Coriolis effect strong, so the flow breaks into many narrow bands.');
    }
    bRule.onclick = function () { st.rule = !st.rule; bRule.setAttribute('aria-pressed', st.rule ? 'true' : 'false'); bRule.classList.toggle('sel', st.rule); moved(); };
    acts.querySelector('[data-check]').onclick = check;
    acts.querySelector('[data-reset]').onclick = function () { setup(); };

    function setAll(s) { st.R = s.R; st.H = s.H; st.rule = !!s.rule; cR.set(st.R, true); cH.set(st.H, true); bRule.setAttribute('aria-pressed', st.rule ? 'true' : 'false'); bRule.classList.toggle('sel', st.rule); draw(); }
    function setCommit(val, u) { if (commit) commit.set(String(val), u); }
    setup();
    return {
      mission: function (id) { M.forEach(function (m) { if (m.id === id) { mission = m; mb.draw(m); setup(); } }); },
      state: function () { return { mission: mission.id, R: st.R, H: st.H, rule: st.rule }; },
      answers: function () {
        var s = K.SOLVE[key()], r = K.runMission(key(), s);
        if (kind() === 'rule') return '<p>Press BREAK ONE RULE to stop the rotation, then commit <b>1</b> cell between equator and pole.</p>';
        if (kind() === 'storm') return '<p>Set rotation to <b>' + s.R.toFixed(2) + ' ×</b>, then commit <b>' + r.climate.bands + '</b> bands.</p>';
        return '<p>Set rotation <b>' + s.R.toFixed(2) + ' ×</b> and heating <b>' + s.H.toFixed(2) + ' ×</b>. Desert belts at ' + spec().targetDesert.toFixed(1) + '°, ' + spec().targetCells + ' cells per hemisphere.</p>';
      },
      solve: function () { var s = K.SOLVE[key()]; setAll(s); st.moves = Math.min(st.moves, 3); var r = K.runMission(key(), s); if (kind() === 'rule') setCommit(1, 'cells'); if (kind() === 'storm') setCommit(r.climate.bands, 'bands'); return check(); }
    };
  }

  root.RTPToys = root.RTPToys || {};
  root.RTPToys.mountChapter = function (box, ch, sub) {
    if (ch !== 7) return null;
    var api = Spin(box, sub);
    root.RTP_SPIN = api;
    root.RTP_QZ.register({ id: 'ch7-VII' + sub, ch: 7, sub: 'VII.' + sub, kind: 'toy', toy: 'SPIN TABLE', mode: MODES[sub], missions: ['M1', 'M2', 'M3', 'M4'], bonus: ['M4'], tab: 'toy', answers: api.answers, solve: api.solve, api: api });
    return api;
  };
})(window);
