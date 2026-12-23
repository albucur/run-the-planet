/* Chapter VI console · OXYGEN LEDGER (signature toy). Modes per file: VI.1 Iron Bands, VI.2 Sources & Sinks, VI.3 Methane, VI.4 Ozone.
   Model in ch6lib.js (RTP_CH6). Set the oxygen source (cyanobacteria + burial), the iron sink and the volcanic-gas sink, then RUN.
   The chart draws oxygen (log scale) and surface temperature from 2.8 to 1.8 billion years ago. Animation runs only in a short burst while the run plays. */
(function (root) {
  'use strict';
  var K = root.RTP_CH6, C = K.C, UI = root.RTPUI, h = UI.h, stars = UI.stars;
  var SUP = { '-1': '⁻¹', '-3': '⁻³', '-5': '⁻⁵', '-7': '⁻⁷' };
  var RM = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MODES = { 1: { name: 'Iron Bands', tag: 'VI.1' }, 2: { name: 'Sources & Sinks', tag: 'VI.2' }, 3: { name: 'Methane', tag: 'VI.3' }, 4: { name: 'Ozone', tag: 'VI.4' } };
  var RULE = 'BONUS: switch on BREAK ONE RULE: REMOVE ALL IRON FROM THE OCEAN, then RUN. Oxygen jumps at once and methane collapses. Commit the coldest surface temperature reached, in °C.';
  var MISS = {
    1: [
      { id: 'M1', t: 'Fill the Iron Sponge', brief: 'The oxygen source is weak, so the iron sink never fills and oxygen stays near zero. Raise the source until oxygen ends between 0.2% and 5% of today (0.002 to 0.05 PAL) without rising too fast. Then RUN.' },
      { id: 'M2', t: 'Too Much Iron', brief: 'A huge iron sink soaks up every bit of oxygen. Change the source or the sinks so oxygen still reaches 0.002 to 0.05 PAL by 1.8 billion years ago.' },
      { id: 'M3', t: 'Slow Rust', brief: 'Weak source, big sinks. Balance the ledger so oxygen builds up slowly into the goal band.' },
      { id: 'M4', t: 'Break One Rule', bonus: true, brief: RULE } ],
    2: [
      { id: 'M1', t: 'Too Fast', brief: 'A strong source and little iron: oxygen shoots up too fast for life to adapt. Slow the rise so oxygen ends in 0.002 to 0.05 PAL.' },
      { id: 'M2', t: 'Small Sinks', brief: 'Small sinks let a modest source climb too fast. Retune the ledger so the rise stays gentle and oxygen ends in the goal band.' },
      { id: 'M3', t: 'Big Burp Gases', brief: 'A strong source. Use the iron and volcanic-gas sinks to hold oxygen back without stopping it.' },
      { id: 'M4', t: 'Break One Rule', bonus: true, brief: RULE } ],
    3: [
      { id: 'M1', t: 'Methane Crash', brief: 'Oxygen rises fast, methane collapses and the planet freezes hard. Slow the rise so oxygen ends in 0.002 to 0.05 PAL without a runaway jump.' },
      { id: 'M2', t: 'Keep the Methane?', brief: 'A weak source never fills the sinks, so nothing changes. Bring oxygen into the goal band: some methane loss is fine if the rise is gentle.' },
      { id: 'M3', t: 'Gentle Oxidation', brief: 'Strong source, small iron sink. Find settings that end in the goal band with no fast jump.' },
      { id: 'M4', t: 'Break One Rule', bonus: true, brief: RULE } ],
    4: [
      { id: 'M1', t: 'Close the Ledger', brief: 'Weak source, big iron sink. Balance the ledger so oxygen ends in 0.002 to 0.05 PAL without rising too fast.' },
      { id: 'M2', t: 'Oxygen Overshoot', brief: 'Strong source: oxygen overshoots the goal band. Bring it back into 0.002 to 0.05 PAL.' },
      { id: 'M3', t: 'The Long Wait', brief: 'Huge iron sink. Adjust source and sinks so oxygen still arrives in the goal band by 1.8 billion years ago.' },
      { id: 'M4', t: 'STORM MODE · Ozone Shield', bonus: true, brief: 'BONUS: STORM MODE. Raise the oxygen source until oxygen ends at or above 50% of today (0.5 PAL), so the ozone shield is in place. Commit the oxygen at 1.8 billion years ago, as a percentage of today.' } ]
  };
  function fmtC(c) { return (c > 0 ? '+' : c < 0 ? '−' : '') + Math.abs(c).toFixed(1) + ' °C'; }
  function fmtO(o) { if (o >= 0.1) return (o * 100).toFixed(0) + '%'; if (o >= 0.001) return (o * 100).toFixed(2) + '%'; return (o * 100).toExponential(1).replace('e-', 'e−') + '%'; }
  function pct(o) { return o * 100; }

  function Ledger(box, sub) {
    var M = MISS[sub], mission = M[0];
    var st = { P: 1, Fe: 1, V: 1, rule: false, moves: 0, run: null };
    var raf = 0, prog = 1;
    box.innerHTML = '';
    var top = h('<div></div>'); box.appendChild(top);
    var mb = UI.missionBar(top, M, mission, function (m) { pick(m); }, function (id) { return root.RTPStore.toyStars(6, sub, id); });
    var briefEl = h('<div class="brief"></div>'); top.appendChild(briefEl);
    var grid = h('<div class="toy"><div class="lcol"></div><div class="rcol"></div></div>'); box.appendChild(grid);
    var lcol = grid.querySelector('.lcol'), rcol = grid.querySelector('.rcol');
    var cv = h('<canvas width="640" height="340" aria-label="OXYGEN LEDGER: oxygen and surface temperature from 2.8 to 1.8 billion years ago"></canvas>'); lcol.appendChild(cv);
    var cards = h('<div class="readouts" data-summ></div>'); lcol.appendChild(cards);
    var ctrls = h('<div></div>'); rcol.appendChild(ctrls);
    var cP = UI.ctrl(ctrls, { label: 'Oxygen source: cyanobacteria + burial (× today)', min: 0.1, max: 8, step: 0.1, value: 1, fmt: function (v) { return v.toFixed(1); } }, function (v, kind) { st.P = v; if (kind === 'commit') moved(); else draw(); });
    var cF = UI.ctrl(ctrls, { label: 'Iron sink (× standard)', min: 0.2, max: 2.5, step: 0.1, value: 1, fmt: function (v) { return v.toFixed(1); } }, function (v, kind) { st.Fe = v; if (kind === 'commit') moved(); else draw(); });
    var cV = UI.ctrl(ctrls, { label: 'Volcanic-gas sink (× standard)', min: 0.2, max: 2.5, step: 0.1, value: 1, fmt: function (v) { return v.toFixed(1); } }, function (v, kind) { st.V = v; if (kind === 'commit') moved(); else draw(); });
    var bRule = h('<button class="btn" type="button" data-rule aria-pressed="false">BREAK ONE RULE: REMOVE ALL IRON FROM THE OCEAN</button>'); rcol.appendChild(bRule); bRule.style.fontSize = '16px'; bRule.style.margin = '4px 0';
    var acts = h('<div class="row"></div>'); rcol.appendChild(acts);
    acts.appendChild(h('<button class="btn primary" type="button" data-run>RUN 1 BILLION YEARS</button>'));
    acts.appendChild(h('<button class="btn" type="button" data-check>CHECK</button>'));
    acts.appendChild(h('<button class="btn ghost" type="button" data-reset>RESET</button>'));
    var commitBox = h('<div></div>'); rcol.appendChild(commitBox);
    var fbEl = h('<div class="feedback info" aria-live="polite">Set the dials, then RUN.</div>'); rcol.appendChild(fbEl);

    function fb(k, m) { fbEl.className = 'feedback ' + k; fbEl.innerHTML = m; }
    function key() { return sub + '-' + mission.id; }
    function spec() { return K.MISSIONS[key()]; }
    function kind() { return spec().kind; }
    function moved() { st.moves++; st.run = null; draw(); }
    function syncRule() { bRule.setAttribute('aria-pressed', st.rule ? 'true' : 'false'); bRule.classList.toggle('sel', st.rule); bRule.style.display = kind() === 'rule' ? '' : 'none'; cF.disable(kind() === 'rule' && st.rule); }
    function compute() { return K.runMission(key(), { P: st.P, Fe: st.Fe, V: st.V, rule: st.rule }); }

    function setup() {
      var s0 = spec().start;
      briefEl.innerHTML = '<b>' + mission.id + ' · ' + mission.t + '</b> · ' + mission.brief;
      st.P = s0.P; st.Fe = s0.Fe; st.V = s0.V; st.rule = false; st.moves = 0; st.run = null;
      cP.set(st.P, true); cF.set(st.Fe, true); cV.set(st.V, true);
      commitBox.innerHTML = '';
      if (kind() === 'rule') UI.commit(commitBox, 'Coldest surface temperature', ['°C', 'K', '%'], '');
      if (kind() === 'storm') UI.commit(commitBox, 'Oxygen at 1.8 billion years ago', ['% of today', 'PAL', '°C'], '');
      syncRule(); draw();
      fb('info', 'Set the dials, then RUN 1 BILLION YEARS.');
    }
    function pick(m) { mission = m; mb.draw(m); setup(); }

    function draw() {
      var g = cv.getContext('2d'), W = cv.width, H = cv.height;
      var bgc = g.createLinearGradient(0, 0, 0, H); bgc.addColorStop(0, '#050a1c'); bgc.addColorStop(1, '#0a1d4a'); g.fillStyle = bgc; g.fillRect(0, 0, W, H);
      var L = 74, Rt = W - 62, T = 50, B = H - 44;
      var lo = -7, hi = 0.3;
      function X(t) { return L + t * (Rt - L); }
      function Y(o) { var v = Math.max(lo, Math.min(hi, Math.log10(Math.max(o, 1e-9)))); return B - (v - lo) / (hi - lo) * (B - T); }
      function YT(c) { return B - (c + 10) / 35 * (B - T); }
      g.fillStyle = 'rgba(63,224,200,.14)'; g.fillRect(L, Y(C.goal_hi_PAL), Rt - L, Y(C.goal_lo_PAL) - Y(C.goal_hi_PAL));
      g.strokeStyle = 'rgba(220,230,255,.5)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(L, T); g.lineTo(L, B); g.lineTo(Rt, B); g.lineTo(Rt, T); g.stroke();
      g.font = 'bold 16px system-ui'; g.fillStyle = '#7fe3ff'; g.textAlign = 'right';
      [-7, -5, -3, -1].forEach(function (e) { var y = Y(Math.pow(10, e)); g.fillText('10' + SUP[e], L - 6, y + 5); g.strokeStyle = 'rgba(220,230,255,.12)'; g.beginPath(); g.moveTo(L, y); g.lineTo(Rt, y); g.stroke(); });
      g.fillStyle = '#ffd36b'; g.textAlign = 'left';
      [-10, 0, 10, 20].forEach(function (c) { g.fillText((c < 0 ? '−' : '') + Math.abs(c) + '°', Rt + 6, YT(c) + 5); });
      g.fillStyle = '#dfe7ff'; g.textAlign = 'center';
      [[0, '2.8 Ga ago'], [0.4, '2.4'], [0.7, '2.1'], [1, '1.8']].forEach(function (a) { g.fillText(a[1], X(a[0]), B + 24); });
      g.fillStyle = '#3fe0c8'; g.textAlign = 'left'; g.fillText('GOAL 0.2% to 5%', L + 8, Y(0.012) + 5);
      g.fillStyle = '#f4f7ff'; g.font = 'bold 19px system-ui'; g.fillText('OXYGEN LEDGER · ' + MODES[sub].tag + ' ' + MODES[sub].name.toUpperCase(), 16, 30);
      g.fillStyle = '#7fe3ff'; g.font = 'bold 16px system-ui'; g.textAlign = 'right'; g.fillText('OXYGEN (share of today)', W - 16, 30);
      var res = st.run;
      var dials = '<div>Source<b>' + st.P.toFixed(1) + ' ×</b></div><div>Iron sink<b>' + (kind() === 'rule' && st.rule ? 'REMOVED' : st.Fe.toFixed(1) + ' ×') + '</b></div><div>Volcanic sink<b>' + st.V.toFixed(1) + ' ×</b></div>';
      if (!res) {
        g.fillStyle = '#9fd3ff'; g.font = 'bold 20px system-ui'; g.textAlign = 'center'; g.fillText('Press RUN 1 BILLION YEARS', (L + Rt) / 2, (T + B) / 2);
        cards.innerHTML = dials + '<div>Goal<b>0.2% to 5%</b></div>';
        return;
      }
      var ser = res.series, n = Math.max(2, Math.floor(ser.length * prog));
      g.lineWidth = 3.5; g.beginPath();
      for (var i = 0; i < n; i++) { var p = ser[i]; if (i === 0) g.moveTo(X(p.t), Y(p.O)); else g.lineTo(X(p.t), Y(p.O)); }
      g.strokeStyle = '#7fe3ff'; g.stroke();
      g.lineWidth = 2.5; g.beginPath();
      for (var j = 0; j < n; j++) { var q = ser[j]; if (j === 0) g.moveTo(X(q.t), YT(q.T)); else g.lineTo(X(q.t), YT(q.T)); }
      g.strokeStyle = '#ffd36b'; g.stroke();
      g.font = 'bold 16px system-ui'; g.textAlign = 'left'; g.fillStyle = '#7fe3ff'; g.fillText('— oxygen', L + 8, T + 18); g.fillStyle = '#ffd36b'; g.fillText('— temperature', L + 100, T + 18);
      var sc = res.score, last = ser[n - 1];
      g.fillStyle = '#7fe3ff'; g.beginPath(); g.arc(X(last.t), Y(last.O), 7, 0, 7); g.fill();
      if (sc.ironGoneT !== null && res.iron) { var xg = X(Math.min(1, sc.ironGoneT)); g.strokeStyle = 'rgba(255,138,90,.8)'; g.setLineDash([5, 5]); g.beginPath(); g.moveTo(xg, T); g.lineTo(xg, B); g.stroke(); g.setLineDash([]); }
      cards.innerHTML = '<div>Oxygen at end<b>' + fmtO(sc.endO) + ' of today</b></div><div>Coldest<b>' + fmtC(sc.minT) + '</b></div><div>Fastest rise<b>' + fmtO(sc.maxRise) + ' per 10 Myr</b></div><div>Ozone shield<b>' + (sc.endO >= C.ozone_on_PAL ? 'in place' : 'not yet') + '</b></div>';
    }
    function visible() { return cv.isConnected && !document.hidden && !!cv.offsetParent; }
    function stopAnim() { if (raf) cancelAnimationFrame(raf); raf = 0; }
    function play() {
      stopAnim();
      if (RM) { prog = 1; draw(); return; }
      var t0 = performance.now(); prog = 0;
      function loop(now) { raf = 0; if (!visible()) { prog = 1; draw(); return; } prog = Math.min(1, (now - t0) / 1800); draw(); if (prog < 1) raf = requestAnimationFrame(loop); }
      raf = requestAnimationFrame(loop);
    }
    document.addEventListener('visibilitychange', function () { if (document.hidden) { stopAnim(); prog = 1; } });
    function run(anim) { st.run = compute(); prog = 1; if (anim) play(); else draw(); return st.run; }
    function done(n, msg) { fb(n ? 'ok' : 'bad', msg + (n ? ' <span class="stars">' + stars(n) + '</span>' : '')); if (n) { root.RTPCH.win(n, { sub: sub, kind: 'toy', mission: mission.id }); mb.draw(mission); } return { pass: n > 0, stars: n }; }
    function readCommit() { var inp = commitBox.querySelector('input'); if (!inp) return null; var v = parseFloat(String(inp.value).replace('−', '-')); if (!isFinite(v)) return null; var sel = commitBox.querySelector('select'); return { v: v, u: sel ? sel.value : '' }; }
    function check() {
      var res = run(false), sc = res.score;
      if (kind() === 'storm') {
        var g = readCommit(); if (!g) return done(0, 'Commit the oxygen at 1.8 billion years ago.');
        if (g.u !== '% of today' && g.u !== 'PAL') return done(0, 'Units, please: pick % of today.');
        var val = g.u === 'PAL' ? g.v * 100 : g.v, e = Math.abs(val - pct(sc.endO));
        var msg = 'Oxygen ends at ' + fmtO(sc.endO) + ' of today. ';
        if (sc.endO < C.storm_goal_PAL) return done(0, msg + 'STORM MODE needs at least 50% so the ozone shield stays in place. Raise the source.');
        return done(e <= 3 ? 3 : e <= 8 ? 2 : e <= 15 ? 1 : 0, msg + 'The ozone shield is in place. Well run.');
      }
      if (kind() === 'rule') {
        if (!st.rule) return done(0, 'Switch on BREAK ONE RULE: REMOVE ALL IRON FROM THE OCEAN first.');
        var g2 = readCommit(); if (!g2) return done(0, 'Commit the coldest surface temperature.');
        if (g2.u !== '°C' && g2.u !== 'K') return done(0, 'Units, please: pick °C.');
        var tv = g2.u === 'K' ? g2.v - 273.15 : g2.v, e2 = Math.abs(tv - sc.minT);
        return done(e2 <= 1 ? 3 : e2 <= 2.5 ? 2 : e2 <= 5 ? 1 : 0, 'No iron to soak it up: oxygen jumps at once to ' + fmtO(sc.endO) + ' of today, methane collapses and the surface drops to ' + fmtC(sc.minT) + '. You said ' + fmtC(tv) + '.');
      }
      if (st.rule) return done(0, 'The iron is removed. Switch the rule off for this mission.');
      var v = K.verdict(sc);
      if (v === 'ok') { var n = st.moves <= 4 ? 3 : st.moves <= 8 ? 2 : 1; return done(n, 'Oxygen ends at ' + fmtO(sc.endO) + ' of today, inside the goal band, and the rise stayed gentle. Coldest ' + fmtC(sc.minT) + '. Dial moves: ' + st.moves + '.'); }
      if (v === 'low') return done(0, 'Oxygen ends at ' + fmtO(sc.endO) + ' of today: too low. The sinks soaked it up. Raise the source or shrink a sink.');
      if (v === 'high') return done(0, 'Oxygen ends at ' + fmtO(sc.endO) + ' of today: above the goal band. Lower the source or enlarge a sink.');
      return done(0, 'Oxygen ends at ' + fmtO(sc.endO) + ' of today, but it rose too fast (' + fmtO(sc.maxRise) + ' in 10 million years). Life needs a gentler rise: lower the source or enlarge a sink.');
    }
    acts.querySelector('[data-run]').onclick = function () { run(true); var sc = st.run.score; fb('info', 'Run complete. Oxygen ends at ' + fmtO(sc.endO) + ' of today. Press CHECK to log it.'); };
    acts.querySelector('[data-check]').onclick = check;
    bRule.onclick = function () { st.rule = !st.rule; moved(); syncRule(); };
    acts.querySelector('[data-reset]').onclick = function () { setup(); fb('info', 'Reset.'); };
    function setAll(s) { st.P = s.P; st.Fe = s.Fe; st.V = s.V; st.rule = !!s.rule; cP.set(st.P, true); cF.set(st.Fe, true); cV.set(st.V, true); syncRule(); }
    setup();
    var api = {
      mission: function (mid) { var m = M.filter(function (x) { return x.id === mid; })[0]; if (m) pick(m); },
      state: function () { return { mission: mission.id, P: st.P, Fe: st.Fe, V: st.V, rule: st.rule, score: st.run ? st.run.score : null }; },
      answers: function () {
        var s = K.SOLVE[key()], r = K.runMission(key(), s).score;
        if (kind() === 'storm') return '<p>Set the oxygen source to <b>' + s.P.toFixed(1) + ' ×</b>, RUN, and commit <b>' + pct(r.endO).toFixed(1) + '</b> % of today.</p>';
        if (kind() === 'rule') return '<p>Switch on BREAK ONE RULE, press RUN, and commit <b>' + r.minT.toFixed(1) + '</b> °C (the coldest point).</p>';
        return '<p>Source <b>' + s.P.toFixed(1) + ' ×</b>, iron sink <b>' + s.Fe.toFixed(1) + ' ×</b>, volcanic-gas sink <b>' + s.V.toFixed(1) + ' ×</b>. Then RUN and CHECK: oxygen ends at ' + fmtO(r.endO) + ' of today.</p>';
      },
      solve: function () {
        var s = K.SOLVE[key()]; setAll(s); run(false);
        var inp = commitBox.querySelector('input');
        if (inp) { var sc = st.run.score; if (kind() === 'storm') { inp.value = pct(sc.endO).toFixed(1); commitBox.querySelector('select').value = '% of today'; } else { inp.value = sc.minT.toFixed(1); commitBox.querySelector('select').value = '°C'; } }
        st.moves = Math.min(st.moves, 3);
        return check();
      }
    };
    return api;
  }
  root.RTPToys = root.RTPToys || {};
  root.RTPToys.mountChapter = function (box, ch, sub) {
    if (ch !== 6) return null;
    var api = Ledger(box, sub);
    root.RTP_TOY_LEDGER = api;
    root.RTP_QZ.register({ id: 'ch6-VI' + sub + '-toy', ch: 6, sub: 'VI.' + sub, kind: 'toy', toy: 'OXYGEN LEDGER', mode: MODES[sub].name, missions: ['M1', 'M2', 'M3', 'M4'], bonus: ['M4'], tab: 'toy', answers: api.answers, solve: api.solve, api: api });
    return api;
  };
})(window);
