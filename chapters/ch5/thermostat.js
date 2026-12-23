/* Chapter V console · THERMOSTAT (signature toy). Modes per file: V.1 Faint Sun, V.2 Weathering, V.3 Slow Loop, V.4 Feedback.
   Model in ch5lib.js (RTP_CH5). Set volcanism, land area and continent position, then RUN 4 BILLION YEARS. The chart draws the
   surface temperature against time with the liquid-water band (0 to 35 °C). Animation runs only in a short burst while the run plays. */
(function (root) {
  'use strict';
  var K = root.RTP_CH5, C = K.C, UI = root.RTPUI, h = UI.h, stars = UI.stars;
  var RM = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MODES = { 1: { name: 'Faint Sun', tag: 'V.1' }, 2: { name: 'Weathering', tag: 'V.2' }, 3: { name: 'Slow Loop', tag: 'V.3' }, 4: { name: 'Feedback', tag: 'V.4' } };
  var POSN = { eq: 'NEAR EQUATOR', mix: 'MIXED', pole: 'AT THE POLES' };
  var MISS = {
    1: [
      { id: 'M1', t: 'Wake the Young Earth', brief: 'Volcanism starts low, so the young Earth is frozen. Raise volcanism until the oceans stay liquid (0 to 35 °C) across all 4 billion years. Then RUN.' },
      { id: 'M2', t: 'Cool the Hothouse', brief: 'Little land and strong volcanism: CO₂ piles up and the planet runs hot. Change volcanism or land area so the surface stays inside 0 to 35 °C for all 4 billion years.' },
      { id: 'M3', t: 'Ride Out Big Burp', brief: 'Big Burp throws two volcanic CO₂ pulses (×8 CO₂). Tune volcanism and land so the pulses never push the surface past 35 °C and it never drops below 0 °C.' },
      { id: 'M4', t: 'Break One Rule', bonus: true, brief: 'BONUS: switch on BREAK ONE RULE: STOP PLATE TECTONICS, then RUN. Without volcanoes, weathering drains the CO₂. Commit the surface temperature today, in °C.' } ],
    2: [
      { id: 'M1', t: 'Too Much Rock', brief: 'Lots of land weathers CO₂ away fast, so the early Earth is cold. Change land area or volcanism to keep the oceans liquid for all 4 billion years.' },
      { id: 'M2', t: 'Rocks Breathe In', brief: 'Big Burp throws two CO₂ pulses. Weathering is the lung that breathes them in. Give the planet enough land to absorb the pulses without leaving 0 to 35 °C.' },
      { id: 'M3', t: 'Mountains at the Equator', brief: 'Two CO₂ pulses again. Use land area, volcanism and continent position so the surface stays in the liquid band for the whole run.' },
      { id: 'M4', t: 'Break One Rule', bonus: true, brief: 'BONUS: switch on BREAK ONE RULE: STOP PLATE TECTONICS, then RUN. Commit the surface temperature today, in °C.' } ],
    3: [
      { id: 'M1', t: 'One Lap', brief: 'Two CO₂ pulses hit the slow loop. Tune the loop so it recovers without leaving 0 to 35 °C.' },
      { id: 'M2', t: 'Break One Rule', brief: 'Switch on BREAK ONE RULE: STOP PLATE TECTONICS, then RUN. No volcanic return means the loop jams. Commit the surface temperature today, in °C.' },
      { id: 'M3', t: 'Big Burp, Big Land', brief: 'Strong volcanism, little land and two pulses. Rebalance the loop so the oceans stay liquid for all 4 billion years.' },
      { id: 'M4', t: 'Deep Freeze Start', bonus: true, brief: 'BONUS: low volcanism and lots of land freeze the early Earth. Retune so the surface stays in 0 to 35 °C through both pulses.' } ],
    4: [
      { id: 'M1', t: 'Close the Case', brief: 'Two CO₂ pulses under a brightening Sun. Keep the surface inside 0 to 35 °C for all 4 billion years.' },
      { id: 'M2', t: 'Dim Sun, Cold Start', brief: 'Low volcanism leaves the young Earth frozen under the faint Sun. Retune so the thermostat keeps it liquid from the start.' },
      { id: 'M3', t: 'Feedback Under Fire', brief: 'Two pulses again. Find settings that keep every moment of the 4 billion years inside 0 to 35 °C.' },
      { id: 'M4', t: 'STORM MODE · Land at the Poles', bonus: true, brief: 'BONUS: STORM MODE. All land sits at the poles. RUN, watch what happens, then say why the thermostat fails and commit the highest surface temperature reached, in °C.' } ]
  };
  var EXPL = [['weathering', 'Cold polar land weathers slowly, so CO₂ piles up'], ['volcano', 'Polar land makes volcanoes erupt more'], ['sun', 'The poles get more sunlight']];
  function fmtC(c) { return (c > 0 ? '+' : c < 0 ? '−' : '') + Math.abs(c).toFixed(1) + ' °C'; }
  function fmtCO2(x) { return x >= 100 ? x.toFixed(0) : x >= 10 ? x.toFixed(1) : x.toFixed(2); }

  function Thermostat(box, sub) {
    var M = MISS[sub], mission = M[0];
    var st = { V: 1, land: 1, pos: 'mix', rule: false, moves: 0, run: null, explain: null };
    var raf = 0, prog = 1, burstUntil = 0;
    box.innerHTML = '';
    var top = h('<div></div>'); box.appendChild(top);
    var mb = UI.missionBar(top, M, mission, function (m) { pick(m); }, function (id) { return root.RTPStore.toyStars(5, sub, id); });
    var briefEl = h('<div class="brief"></div>'); top.appendChild(briefEl);
    var grid = h('<div class="toy"><div class="lcol"></div><div class="rcol"></div></div>'); box.appendChild(grid);
    var lcol = grid.querySelector('.lcol'), rcol = grid.querySelector('.rcol');
    var cv = h('<canvas width="640" height="360" aria-label="THERMOSTAT: surface temperature across 4 billion years, with the liquid-water band shaded"></canvas>'); lcol.appendChild(cv);
    var cards = h('<div class="readouts" data-summ></div>'); lcol.appendChild(cards);
    var ctrls = h('<div></div>'); rcol.appendChild(ctrls);
    var cV = UI.ctrl(ctrls, { label: 'Volcanism (× today)', min: 0.1, max: 5, step: 0.1, value: 1, fmt: function (v) { return v.toFixed(1); } }, function (v, kind) { st.V = v; if (kind === 'commit') moved(); else preview(); });
    var cL = UI.ctrl(ctrls, { label: 'Land area (× today)', min: 0.3, max: 2.2, step: 0.1, value: 1, fmt: function (v) { return v.toFixed(1); } }, function (v, kind) { st.land = v; if (kind === 'commit') moved(); else preview(); });
    var pbtns = h('<div class="row" style="margin:4px 0"></div>'); rcol.appendChild(pbtns);
    var posBtns = ['eq', 'mix', 'pole'].map(function (p) { var b = h('<button class="btn" type="button" data-pos="' + p + '" aria-pressed="false">' + POSN[p] + '</button>'); pbtns.appendChild(b); b.onclick = function () { if (isStorm()) return; st.pos = p; moved(); syncPos(); }; return b; });
    var bRule = h('<button class="btn" type="button" data-rule aria-pressed="false">BREAK ONE RULE: STOP PLATE TECTONICS</button>'); rcol.appendChild(bRule); bRule.style.fontSize = '16px'; bRule.style.margin = '4px 0';
    var acts = h('<div class="row"></div>'); rcol.appendChild(acts);
    acts.appendChild(h('<button class="btn primary" type="button" data-run>RUN 4 BILLION YEARS</button>'));
    acts.appendChild(h('<button class="btn" type="button" data-check>CHECK</button>'));
    acts.appendChild(h('<button class="btn ghost" type="button" data-reset>RESET</button>'));
    var commitBox = h('<div></div>'); rcol.appendChild(commitBox);
    var fbEl = h('<div class="feedback info" aria-live="polite">Set the dials, then RUN.</div>'); rcol.appendChild(fbEl);

    function fb(k, m) { fbEl.className = 'feedback ' + k; fbEl.innerHTML = m; }
    function key() { return sub + '-' + mission.id; }
    function spec() { return K.MISSIONS[key()]; }
    function isStorm() { return !!spec().storm; }
    function isRule() { return !!spec().rule; }
    function moved() { st.moves++; st.run = null; preview(); }
    function syncPos() { posBtns.forEach(function (b) { var on = b.getAttribute('data-pos') === st.pos; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.disabled = isStorm(); }); bRule.setAttribute('aria-pressed', st.rule ? 'true' : 'false'); bRule.classList.toggle('sel', st.rule); }
    function compute() { return K.runMission(key(), { V: st.V, land: st.land, pos: st.pos, rule: st.rule }); }

    function setup() {
      var s0 = spec().start;
      briefEl.innerHTML = '<b>' + mission.id + ' · ' + mission.t + '</b> · ' + mission.brief;
      st.V = s0.V; st.land = s0.land; st.pos = spec().pos || s0.pos; st.rule = false; st.moves = 0; st.run = null; st.explain = null;
      cV.set(st.V, true); cL.set(st.land, true);
      commitBox.innerHTML = '';
      if (isRule() || isStorm()) UI.commit(commitBox, isStorm() ? 'Highest surface temperature' : 'Surface temperature today', ['°C', 'K', 'ppm'], '');
      if (isStorm()) {
        var wrap = h('<div class="choice" style="margin:6px 0"><div class="small" style="margin-bottom:4px">Why does the thermostat fail?</div><div class="row"></div></div>');
        EXPL.forEach(function (e) { var b = h('<button class="btn" type="button" aria-pressed="false"></button>'); b.textContent = e[1]; b.dataset.v = e[0]; b.onclick = function () { st.explain = e[0]; wrap.querySelectorAll('button').forEach(function (x) { var on = x.dataset.v === st.explain; x.classList.toggle('sel', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); }); }; wrap.querySelector('.row').appendChild(b); });
        commitBox.appendChild(wrap);
      }
      bRule.style.display = isStorm() ? 'none' : '';
      syncPos(); preview();
      fb('info', 'Set the dials, then RUN 4 BILLION YEARS.');
    }
    function pick(m) { mission = m; mb.draw(m); setup(); }

    /* ---------- drawing ---------- */
    function draw() {
      var g = cv.getContext('2d'), W = cv.width, H = cv.height;
      var bgc = g.createLinearGradient(0, 0, 0, H); bgc.addColorStop(0, '#050a1c'); bgc.addColorStop(1, '#0a1d4a'); g.fillStyle = bgc; g.fillRect(0, 0, W, H);
      var L = 62, Rt = W - 18, T = 50, B = H - 46;
      var tmin = -45, tmax = 60;
      function X(t) { return L + t / 4 * (Rt - L); }
      function Y(c) { return B - (c - tmin) / (tmax - tmin) * (B - T); }
      /* band */
      g.fillStyle = 'rgba(63,224,200,.16)'; g.fillRect(L, Y(C.band_hi_C), Rt - L, Y(C.band_lo_C) - Y(C.band_hi_C));
      g.strokeStyle = 'rgba(63,224,200,.7)'; g.lineWidth = 1.5; g.setLineDash([6, 5]);
      [C.band_lo_C, C.band_hi_C].forEach(function (c) { g.beginPath(); g.moveTo(L, Y(c)); g.lineTo(Rt, Y(c)); g.stroke(); }); g.setLineDash([]);
      /* axes */
      g.strokeStyle = 'rgba(220,230,255,.5)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(L, T); g.lineTo(L, B); g.lineTo(Rt, B); g.stroke();
      g.fillStyle = '#dfe7ff'; g.font = 'bold 16px system-ui'; g.textAlign = 'right';
      [-40, -20, 0, 20, 40, 60].forEach(function (c) { g.fillText((c < 0 ? '−' : '') + Math.abs(c) + '°', L - 6, Y(c) + 5); g.strokeStyle = 'rgba(220,230,255,.12)'; g.beginPath(); g.moveTo(L, Y(c)); g.lineTo(Rt, Y(c)); g.stroke(); });
      g.textAlign = 'center';
      [[0, '4.0 Ga ago'], [1, '3.0'], [2, '2.0'], [3, '1.0'], [4, 'today']].forEach(function (a) { g.fillText(a[1], X(a[0]), B + 24); });
      g.fillStyle = '#3fe0c8'; g.textAlign = 'left'; g.fillText('LIQUID BAND 0 to 35 °C', L + 8, Y(8) + 6);
      /* header */
      g.fillStyle = '#f4f7ff'; g.font = 'bold 19px system-ui'; g.textAlign = 'left'; g.fillText('THERMOSTAT · ' + MODES[sub].tag + ' ' + MODES[sub].name.toUpperCase(), 16, 30);
      var Lv = K.lum(0);
      g.fillStyle = '#ffd36b'; g.font = 'bold 16px system-ui'; g.textAlign = 'right'; g.fillText('SUN 4 Ga ago: ' + Math.round(Lv * 100) + '% of today → 100%', W - 16, 30);
      var res = st.run;
      if (!res) {
        g.fillStyle = '#9fd3ff'; g.font = 'bold 20px system-ui'; g.textAlign = 'center'; g.fillText('Press RUN 4 BILLION YEARS', (L + Rt) / 2, (T + B) / 2);
        cards.innerHTML = '<div>Volcanism<b>' + st.V.toFixed(1) + ' ×</b></div><div>Land area<b>' + st.land.toFixed(1) + ' ×</b></div><div>Continents<b>' + POSN[st.pos].toLowerCase() + '</b></div><div>Plates<b>' + (st.rule && !isStorm() ? 'STOPPED' : 'moving') + '</b></div>';
        return;
      }
      var ser = res.series, n = Math.max(2, Math.floor(ser.length * prog));
      /* burp markers */
      spec().burps.forEach(function (b) { var x = X(b[0]); g.fillStyle = 'rgba(255,138,90,.9)'; g.beginPath(); g.moveTo(x, T + 2); g.lineTo(x - 7, T + 14); g.lineTo(x + 7, T + 14); g.closePath(); g.fill(); g.font = 'bold 16px system-ui'; g.textAlign = 'center'; g.fillText('BURP', x, T + 32); });
      g.lineWidth = 3.5; g.beginPath();
      for (var i = 0; i < n; i++) { var p = ser[i], x = X(p.t), y = Y(Math.max(tmin, Math.min(tmax, p.T))); if (i === 0) g.moveTo(x, y); else g.lineTo(x, y); }
      g.strokeStyle = '#ffd36b'; g.stroke();
      var last = ser[n - 1];
      /* planet state marker */
      var px = X(last.t), py = Y(Math.max(tmin, Math.min(tmax, last.T)));
      g.fillStyle = last.T < 0 ? '#bfe6ff' : last.T > 35 ? '#ff8a5a' : '#3fe0c8'; g.beginPath(); g.arc(px, py, 8, 0, 7); g.fill();
      if (!RM && prog < 1) { g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 2; g.beginPath(); g.moveTo(px, T); g.lineTo(px, B); g.stroke(); }
      var sc = res.score;
      cards.innerHTML = '<div>In liquid band<b>' + Math.round(sc.frac * 100) + '%</b></div><div>Coldest · warmest<b>' + fmtC(sc.minT) + ' · ' + fmtC(sc.maxT) + '</b></div><div>CO₂ start → today<b>' + fmtCO2(sc.startCO2) + ' → ' + fmtCO2(sc.endCO2) + ' × pre-industrial</b></div><div>Today<b>' + fmtC(sc.endT) + '</b></div>';
    }
    function preview() { if (!st.run) draw(); else draw(); }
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
    function toC(g) { return g.u === 'K' ? g.v - 273.15 : g.v; }
    function check() {
      var res = run(false), sc = res.score;
      if (isStorm()) {
        var g = readCommit();
        if (!st.explain) return done(0, 'Pick why the thermostat fails.');
        if (!g) return done(0, 'Commit the highest surface temperature reached.');
        if (g.u !== '°C' && g.u !== 'K') return done(0, 'Units, please: pick °C.');
        var e = Math.abs(toC(g) - sc.maxT), ok = st.explain === 'weathering';
        var msg = 'With all land at the poles, cold and dry land weathers very slowly, so volcanic CO₂ piles up (today about ' + fmtCO2(sc.endCO2) + ' × pre-industrial) and the surface climbs to ' + fmtC(sc.maxT) + '. ';
        if (!ok) return done(0, msg + 'That is not the reason you picked.');
        return done(e <= 2 ? 3 : e <= 5 ? 2 : e <= 10 ? 1 : 0, msg + 'Highest temperature ' + fmtC(sc.maxT) + '.');
      }
      if (isRule()) {
        if (!st.rule) return done(0, 'Switch on BREAK ONE RULE: STOP PLATE TECTONICS first.');
        var g2 = readCommit(); if (!g2) return done(0, 'Commit the surface temperature today.');
        if (g2.u !== '°C' && g2.u !== 'K') return done(0, 'Units, please: pick °C.');
        var e2 = Math.abs(toC(g2) - sc.endT);
        return done(e2 <= 2 ? 3 : e2 <= 5 ? 2 : e2 <= 10 ? 1 : 0, 'Plates stopped: no volcanic CO₂ return, but weathering keeps drawing CO₂ down. Today the surface is ' + fmtC(sc.endT) + ', a frozen world. You said ' + fmtC(toC(g2)) + '.');
      }
      if (st.rule) return done(0, 'Plates are stopped, so the thermostat is jammed. Switch the rule off for this mission.');
      var pct = Math.round(sc.frac * 100);
      if (sc.frac >= spec().pass) {
        var n = st.moves <= 4 ? 3 : st.moves <= 8 ? 2 : 1;
        return done(n, 'Oceans liquid for ' + pct + '% of 4 billion years. Coldest ' + fmtC(sc.minT) + ', warmest ' + fmtC(sc.maxT) + '. Dial moves: ' + st.moves + '.');
      }
      if (sc.frac >= 0.9) return done(0, 'Almost: liquid for ' + pct + '% of the run. ' + (sc.hotFrac > sc.iceFrac ? 'The warmest point is ' + fmtC(sc.maxT) + ': lower volcanism or add land.' : 'The coldest point is ' + fmtC(sc.minT) + ': raise volcanism or reduce land.'));
      return done(0, 'Not yet: liquid for only ' + pct + '% of the run. Coldest ' + fmtC(sc.minT) + ', warmest ' + fmtC(sc.maxT) + '. ' + (sc.hotFrac > sc.iceFrac ? 'Too hot: lower volcanism, add land, or move continents away from the poles.' : 'Too cold: raise volcanism or reduce land area.'));
    }
    acts.querySelector('[data-run]').onclick = function () { run(true); var sc = st.run.score; fb('info', 'Run complete. Liquid for ' + Math.round(sc.frac * 100) + '% of 4 billion years. Press CHECK to log it.'); };
    acts.querySelector('[data-check]').onclick = check;
    bRule.onclick = function () { st.rule = !st.rule; moved(); syncPos(); };
    acts.querySelector('[data-reset]').onclick = function () { setup(); fb('info', 'Reset.'); };

    function setAll(s) { st.V = s.V; st.land = s.land; if (!isStorm()) st.pos = s.pos || 'mix'; st.rule = !!s.rule; cV.set(st.V, true); cL.set(st.land, true); syncPos(); }
    setup();
    var api = {
      mission: function (mid) { var m = M.filter(function (x) { return x.id === mid; })[0]; if (m) pick(m); },
      state: function () { return { mission: mission.id, V: st.V, land: st.land, pos: st.pos, rule: st.rule, score: st.run ? st.run.score : null }; },
      answers: function () {
        var s = K.SOLVE[key()];
        if (isStorm()) { var r = K.runMission(key(), s).score; return '<p>RUN with all land at the poles. Pick <b>Cold polar land weathers slowly, so CO₂ piles up</b> and commit <b>' + r.maxT.toFixed(1) + '</b> °C.</p>'; }
        if (isRule()) { var r2 = K.runMission(key(), s).score; return '<p>Switch on BREAK ONE RULE, press RUN, and commit <b>' + r2.endT.toFixed(1) + '</b> °C (today, after CO₂ is drained).</p>'; }
        var r3 = K.runMission(key(), s).score;
        return '<p>Volcanism <b>' + s.V.toFixed(1) + ' ×</b>, land area <b>' + s.land.toFixed(1) + ' ×</b>, continents <b>' + POSN[s.pos] + '</b>. Then RUN and CHECK: liquid for ' + Math.round(r3.frac * 100) + '% of the run (' + fmtC(r3.minT) + ' to ' + fmtC(r3.maxT) + ').</p>';
      },
      solve: function () {
        var s = K.SOLVE[key()]; setAll(s);
        if (isStorm()) { st.explain = 'weathering'; commitBox.querySelectorAll('.choice button').forEach(function (x) { var on = x.dataset.v === 'weathering'; x.classList.toggle('sel', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); }); }
        run(false);
        var inp = commitBox.querySelector('input');
        if (inp) { var sc = st.run.score; inp.value = (isStorm() ? sc.maxT : sc.endT).toFixed(1); commitBox.querySelector('select').value = '°C'; }
        st.moves = Math.min(st.moves, 3);
        return check();
      }
    };
    return api;
  }
  root.RTPToys = root.RTPToys || {};
  root.RTPToys.mountChapter = function (box, ch, sub) {
    if (ch !== 5) return null;
    var api = Thermostat(box, sub);
    root.RTP_TOY_THERMOSTAT = api;
    root.RTP_QZ.register({ id: 'ch5-V' + sub + '-toy', ch: 5, sub: 'V.' + sub, kind: 'toy', toy: 'THERMOSTAT', mode: MODES[sub].name, missions: ['M1', 'M2', 'M3', 'M4'], bonus: ['M4'], tab: 'toy', answers: api.answers, solve: api.solve, api: api });
    return api;
  };
})(window);
