/* Chapter IX console · ENSEMBLE LAB (signature toy).
   Tune an open-planet energy-balance model: climate sensitivity (cloud feedback), ocean heat-uptake lag,
   volcanic shading, solar changes, land-use albedo and CO2 radiative forcing. The model line is compared with a
   stylised record that carries the Thames Frost Fair winters, 1816 and the instrument era.
   M1/M2 fit a window of the record; M3 fit the whole record, then read the 2125 ensemble spread;
   M4 BREAK ONE RULE (IX.1-IX.3, BONUS): switch off CO2 forcing; M4 STORM MODE (IX.4, BONUS): compare two futures.
   Model in assets/js/ch9lib.js. Canvas labels are 16 px or larger. */
(function (root) {
  'use strict';
  var K = root.RTP_CH9, UI = root.RTPUI, h = UI.h;
  var MODES = { 1: 'Footprint', 2: 'Natural Swings', 3: 'Coupled Earth', 4: 'Forecast Fan' };
  var WNAME = { old: 'old winters 1600–1850', modern: 'instrument era 1958–2025', all: 'whole record 1600–2025' };
  var TITLES = { M1: 'Fit the Record', M2: 'Fit the Other Window', M3: 'Many Fits, One Fan' };
  function briefText(sub, m) {
    var sp = K.MISSIONS[sub + '-' + m.id];
    if (sp.kind === 'fit') return 'Adjust the dials until the model line follows the record over the ' + sp.win.map(function (w) { return WNAME[w]; }).join(' and the ') + ' (mismatch ' + K.TOL.toFixed(2) + ' °C or less).';
    if (sp.kind === 'fan') return 'Fit the whole record (1600–2025). Then run the ensemble: members that fit the past about equally well are projected to 2125. Commit how wide the fan is in 2125 (°C).';
    if (sp.kind === 'rule') return 'BONUS: press BREAK ONE RULE to switch off CO₂ radiative forcing, keep the old winters fitted, and commit the model\'s 2025 temperature anomaly (°C, relative to 1850–1900).';
    return 'BONUS: STORM MODE. Fit the whole record, run the ensemble, and pick which statement the fan supports. Then commit the 2125 spread (°C).';
  }
  var STORM_OPTS = [
    ['spread', 'Several settings fit the past about equally well, yet their futures spread apart'],
    ['one', 'Only one setting fits the past, so the future is fixed'],
    ['none', 'No setting fits the past, so models say nothing'],
    ['same', 'All settings that fit the past give the same future']
  ];

  function Ensemble(box, sub) {
    var M = ['M1', 'M2', 'M3', 'M4'].map(function (id) {
      var kind = K.MISSIONS[sub + '-' + id].kind;
      return { id: id, t: TITLES[id] || (kind === 'storm' ? 'STORM MODE' : 'Break One Rule'), bonus: id === 'M4', kind: kind };
    });
    M.forEach(function (m) { m.b = briefText(sub, m); });
    var mission = M[0];
    var st = {}, moves = 0, pick = null, ens = null;
    box.innerHTML = '';
    var top = h('<div></div>'); box.appendChild(top);
    var mb = UI.missionBar(top, M, mission, function (m) { mission = m; setup(); }, function (id) { return root.RTPStore.toyStars(9, sub, id); });
    var brief = h('<div class="brief"></div>'); top.appendChild(brief);
    var grid = h('<div class="toy"><div class="lcol"></div><div class="rcol"></div></div>'); box.appendChild(grid);
    var lc = grid.querySelector('.lcol'), rc = grid.querySelector('.rcol');
    var cv = h('<canvas width="680" height="400" aria-label="ENSEMBLE LAB: model temperature line against the record, with checkpoints"></canvas>'); lc.appendChild(cv);
    var cards = h('<div class="readouts" data-summ></div>'); lc.appendChild(cards);
    var ctr = h('<div></div>'); rc.appendChild(ctr);
    function dial(label, key, min, max, step, fmt) {
      return UI.ctrl(ctr, { label: label, min: min, max: max, step: step, value: K.START[key], fmt: fmt }, function (v, kind) { st[key] = v; if (kind === 'commit') moves++; draw(); });
    }
    var dSens = dial('Climate sensitivity · cloud feedback (°C per CO₂ doubling)', 'sens', 0.8, 6, 0.1, function (v) { return v.toFixed(1); });
    var dOcean = dial('Ocean heat-uptake lag (mixing factor)', 'ocean', 0.2, 3, 0.1, function (v) { return v.toFixed(1); });
    var dVolc = dial('Volcanic shading (× record)', 'volc', 0, 2, 0.1, function (v) { return v.toFixed(1) + '×'; });
    var dSolar = dial('Solar changes (× record)', 'solar', 0, 2, 0.1, function (v) { return v.toFixed(1) + '×'; });
    var dLand = dial('Land-use albedo (W/m² at full clearing)', 'land', -1, 1, 0.1, function (v) { return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(1); });
    var dCO2 = dial('CO₂ radiative forcing (× standard)', 'co2sens', 0, 1.5, 0.05, function (v) { return v.toFixed(2) + '×'; });
    var bRule = h('<button class="btn" type="button" data-rule aria-pressed="false">BREAK ONE RULE: CO₂ FORCING OFF</button>'); bRule.style.fontSize = '16px'; bRule.style.margin = '4px 0'; rc.appendChild(bRule);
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
    function show(el, on) { el.style.display = on ? '' : 'none'; }
    function params() { var q = Object.assign({}, K.defaults(), st); return q; }

    function setup() {
      st = Object.assign({}, K.START); moves = 0; pick = null; ens = null;
      [dSens, dOcean, dVolc, dSolar, dLand, dCO2].forEach(function (c, i) { c.set(st[['sens', 'ocean', 'volc', 'solar', 'land', 'co2sens'][i]], true); });
      brief.innerHTML = '<b>ENSEMBLE LAB · ' + MODES[sub] + ' · ' + mission.id + ' · ' + mission.t + '</b> · ' + mission.b;
      var kd = kind();
      show(bRule, kd === 'rule'); bRule.setAttribute('aria-pressed', 'false'); bRule.classList.remove('sel');
      show(dCO2.el, kd !== 'rule');
      stormBox.innerHTML = '';
      if (kd === 'storm') {
        stormBox.innerHTML = '<div class="small" style="margin-bottom:4px">What does the ensemble fan show?</div>';
        STORM_OPTS.forEach(function (op) { var b = h('<button class="btn" type="button" aria-pressed="false" style="display:block;width:100%;text-align:left;margin:3px 0;font-size:16px"></button>'); b.textContent = op[1]; b.dataset.v = op[0]; b.onclick = function () { pick = op[0]; stormBox.querySelectorAll('button').forEach(function (x) { var on = x === b; x.classList.toggle('sel', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); }); }; stormBox.appendChild(b); });
      }
      commitBox.innerHTML = ''; commit = null;
      if (kd === 'fan' || kd === 'storm') commit = UI.commit(commitBox, '2125 ensemble spread', ['°C', 'K'], '');
      if (kd === 'rule') commit = UI.commit(commitBox, '2025 anomaly with CO₂ forcing off', ['°C', 'K'], '');
      say('info', 'Set the dials, then press CHECK.');
      draw();
    }

    function bg(g, W, H) { var b = g.createLinearGradient(0, 0, 0, H); b.addColorStop(0, '#050a1c'); b.addColorStop(1, '#0a1d4a'); g.fillStyle = b; g.fillRect(0, 0, W, H); }
    var MARKS = [[1680, 'Frost Fair'], [1816, '1816'], [1958, '1958']];
    function draw() {
      var g = cv.getContext('2d'), W = cv.width, H = cv.height; bg(g, W, H);
      var kd = kind(), fan = (kd === 'fan' || kd === 'storm');
      var x0 = 76, x1 = W - 18, yt = 40, yb = H - 50;
      var t0 = 1600, t1 = fan ? 2125 : 2030;
      var ymin = -1.8, ymax = fan ? 7 : 2.2;
      var X = function (t) { return x0 + (t - t0) / (t1 - t0) * (x1 - x0); };
      var Y = function (v) { return yb - (v - ymin) / (ymax - ymin) * (yb - yt); };
      g.strokeStyle = 'rgba(220,230,255,.35)'; g.lineWidth = 1; g.strokeRect(x0, yt, x1 - x0, yb - yt);
      g.font = 'bold 16px system-ui'; g.fillStyle = '#dfe7ff'; g.textAlign = 'right';
      for (var v = Math.ceil(ymin); v <= ymax; v += (fan ? 2 : 1)) { g.fillText((v < 0 ? '−' : '') + Math.abs(v), x0 - 6, Y(v) + 5); g.strokeStyle = 'rgba(220,230,255,.12)'; g.beginPath(); g.moveTo(x0, Y(v)); g.lineTo(x1, Y(v)); g.stroke(); }
      g.save(); g.translate(24, (yt + yb) / 2); g.rotate(-Math.PI / 2); g.textAlign = 'center'; g.fillText('temperature anomaly (°C)', 0, 0); g.restore();
      g.textAlign = 'center'; var ticks = fan ? [1600, 1700, 1800, 1900, 2000, 2100] : [1600, 1700, 1800, 1900, 2000];
      ticks.forEach(function (t) { g.fillText(String(t), X(t), yb + 22); });
      g.fillText('year', (x0 + x1) / 2, yb + 44);
      // present line
      g.strokeStyle = 'rgba(255,211,107,.6)'; g.setLineDash([5, 4]); g.beginPath(); g.moveTo(X(2025), yt); g.lineTo(X(2025), yb); g.stroke(); g.setLineDash([]);
      g.fillStyle = '#ffd36b'; if (fan) { g.textAlign = 'left'; g.fillText('2025', X(2025) + 4, yt + 16); } else { g.textAlign = 'right'; g.fillText('2025', X(2025) - 5, yt + 16); }
      // windows highlighted
      (spec().win || []).forEach(function (w) { if (kd !== 'fit' && kd !== 'rule') return; var a = K.WINDOWS[w]; g.fillStyle = 'rgba(127,209,255,.08)'; g.fillRect(X(a[0]), yt, X(Math.min(a[1], t1)) - X(a[0]), yb - yt); });
      // ensemble fan
      var q = params();
      if (fan) {
        ens = K.ensemble(q, 0.12);
        ens.forEach(function (e) {
          g.strokeStyle = e.ok ? 'rgba(143,240,184,.55)' : 'rgba(200,200,220,.15)'; g.lineWidth = e.ok ? 1.6 : 1; g.beginPath();
          e.series.forEach(function (p, i) { if (p[0] < 1950) return; i && p[0] > 1950 ? g.lineTo(X(p[0]), Y(p[1])) : g.moveTo(X(p[0]), Y(p[1])); });
          g.stroke();
        });
      }
      // record
      var R = K.record();
      g.strokeStyle = '#ffd36b'; g.lineWidth = 2.2; g.beginPath();
      R.forEach(function (p, i) { if (p[0] < t0) return; i && p[0] > t0 ? g.lineTo(X(p[0]), Y(p[1])) : g.moveTo(X(p[0]), Y(p[1])); });
      g.stroke();
      // model
      var sr = K.run(q);
      g.strokeStyle = '#7fd1ff'; g.lineWidth = 2.6; g.beginPath();
      sr.forEach(function (p, i) { if (p[0] < t0 || (!fan && p[0] > t1)) return; i && p[0] > t0 ? g.lineTo(X(p[0]), Y(p[1])) : g.moveTo(X(p[0]), Y(p[1])); });
      g.stroke();
      // markers
      g.font = 'bold 16px system-ui';
      MARKS.forEach(function (m, i) { var x = X(m[0]); g.fillStyle = '#ff8a6b'; g.beginPath(); g.arc(x, Y(K.at(R, m[0])), 5, 0, 7); g.fill(); g.textAlign = 'center'; g.fillText(m[1], x, yt + 16 + (i === 1 ? 20 : 0)); });
      // legend
      g.textAlign = 'left'; g.fillStyle = '#ffd36b'; g.fillText('— record', x0 + 8, yb - 10); g.fillStyle = '#7fd1ff'; g.fillText('— model', x0 + 90, yb - 10);
      if (fan) { g.fillStyle = '#8ff0b8'; g.fillText('— ensemble members that fit', x0 + 170, yb - 10); }
      var ev = K.evaluate(key(), q);
      var html = '<div>Old winters mismatch<b>' + ev.errs.old.toFixed(2) + ' °C</b></div><div>Instrument era mismatch<b>' + ev.errs.modern.toFixed(2) + ' °C</b></div>';
      if (fan) html += '<div>Members fitting<b>' + ens.filter(function (e) { return e.ok; }).length + ' of ' + ens.length + '</b></div><div>2125 spread<b>' + ev.spread.toFixed(1) + ' °C</b></div>';
      else html += '<div>Whole record mismatch<b>' + ev.errs.all.toFixed(2) + ' °C</b></div><div>Dial moves<b>' + moves + '</b></div>';
      cards.innerHTML = html;
    }

    function finish(n, msg) { say(n ? 'ok' : 'bad', msg + (n ? ' <span class="stars">' + UI.stars(n) + '</span>' : '')); if (n && root.RTPCH) root.RTPCH.win(n, { sub: sub, kind: 'toy', mission: mission.id }); if (n) mb.draw(mission); return { pass: n > 0, stars: n }; }
    function starsByMoves(par) { return moves <= par ? 3 : moves <= par + 6 ? 2 : 1; }
    function tempC(c) { if (!c || !isFinite(c.v)) return NaN; if (c.u === '°C' || c.u === 'K') return c.v; return NaN; }

    function check() {
      var kd = kind(), sp = spec(), q = params(), ev = K.evaluate(key(), q);
      var c = commit ? commit.get() : null, val = tempC(c);
      if (kd === 'fit') {
        if (ev.ok) return finish(starsByMoves(sp.par), 'Good fit. Mismatch: ' + sp.win.map(function (w) { return WNAME[w] + ' ' + ev.errs[w].toFixed(2) + ' °C'; }).join(', ') + '. Dial moves: ' + moves + '.');
        return finish(0, 'Not yet. Mismatch: ' + sp.win.map(function (w) { return WNAME[w] + ' ' + ev.errs[w].toFixed(2) + ' °C'; }).join(', ') + '. Aim for ' + K.TOL.toFixed(2) + ' °C or less. Try the volcanic, solar and CO₂ dials, and watch the Frost Fair dip and the recent rise.');
      }
      if (kd === 'fan' || kd === 'storm') {
        if (!ev.ok) return finish(0, 'Fit the whole record first (mismatch ' + ev.errs.all.toFixed(2) + ' °C; aim for ' + K.TOL.toFixed(2) + ' or less).');
        if (kd === 'storm') { if (!pick) return finish(0, 'Pick a statement first.'); if (pick !== 'spread') return finish(0, 'Look at the fan: several green members track the past closely, yet they separate after 2025.'); }
        if (!isFinite(val)) return finish(0, 'Now commit the 2125 ensemble spread: highest minus lowest green member in 2125.');
        if (Math.abs(val - ev.spread) > 0.4) return finish(0, 'Read the spread again: the gap between the highest and lowest green member in 2125 is about ' + ev.spread.toFixed(1) + ' °C.');
        return finish(starsByMoves(sp.par), 'The past is fitted, yet members that fit it about equally well span about ' + ev.spread.toFixed(1) + ' °C by 2125. Agreement with the past does not pin down the future.');
      }
      // rule
      if (!st.rule) return finish(0, 'Press BREAK ONE RULE to switch off CO₂ forcing first.');
      if (!ev.ok) return finish(0, 'Keep the old winters fitted (mismatch ' + ev.errs.old.toFixed(2) + ' °C) using the volcanic and solar dials.');
      if (!isFinite(val)) return finish(0, 'Commit the 2025 anomaly with CO₂ forcing off.');
      if (Math.abs(val - ev.a2025) > 0.25) return finish(0, 'Read the model line at 2025 against the 1850–1900 level: about ' + ev.a2025.toFixed(2) + ' °C.');
      return finish(3, 'With CO₂ forcing off, the model keeps the old swings but the recent rise disappears (2025 anomaly about ' + ev.a2025.toFixed(2) + ' °C). That tests how much of the recent rise the model assigns to CO₂; it does not by itself settle how the real planet responds.');
    }
    bRule.onclick = function () { st.rule = !st.rule; bRule.setAttribute('aria-pressed', st.rule ? 'true' : 'false'); bRule.classList.toggle('sel', st.rule); moves++; draw(); };
    acts.querySelector('[data-check]').onclick = check;
    acts.querySelector('[data-reset]').onclick = function () { setup(); };

    setup();
    return {
      mission: function (id) { M.forEach(function (m) { if (m.id === id) { mission = m; mb.draw(m); setup(); } }); },
      state: function () { return Object.assign({ mission: mission.id, moves: moves }, st); },
      answers: function () {
        var kd = kind(), d = K.defaults();
        var base = 'Set sensitivity <b>' + d.sens.toFixed(1) + '</b>, ocean lag <b>' + d.ocean.toFixed(1) + '</b>, volcanic <b>' + d.volc.toFixed(1) + '×</b>, solar <b>' + d.solar.toFixed(1) + '×</b>, land use <b>' + d.land.toFixed(1) + '</b>, CO₂ forcing <b>' + d.co2sens.toFixed(2) + '×</b>.';
        if (kd === 'fan') return '<p>' + base + ' Then commit the 2125 spread: <b>' + K.evaluate(key(), d).spread.toFixed(1) + '</b> °C.</p>';
        if (kd === 'storm') return '<p>' + base + ' Pick “several settings fit the past about equally well, yet their futures spread apart”. Commit <b>' + K.evaluate(key(), d).spread.toFixed(1) + '</b> °C.</p>';
        if (kd === 'rule') { var qr = Object.assign({}, d, { rule: true }); return '<p>' + base + ' Press BREAK ONE RULE and commit <b>' + K.evaluate(key(), qr).a2025.toFixed(2) + '</b> °C.</p>'; }
        return '<p>' + base + '</p>';
      },
      solve: function () {
        var d = K.defaults(), kd = kind();
        st = Object.assign({}, d, { rule: kd === 'rule' });
        [dSens, dOcean, dVolc, dSolar, dLand, dCO2].forEach(function (c, i) { c.set(st[['sens', 'ocean', 'volc', 'solar', 'land', 'co2sens'][i]], true); });
        bRule.setAttribute('aria-pressed', st.rule ? 'true' : 'false'); bRule.classList.toggle('sel', st.rule);
        if (kd === 'storm') { pick = 'spread'; stormBox.querySelectorAll('button').forEach(function (x) { var on = x.dataset.v === 'spread'; x.classList.toggle('sel', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); }); }
        var ev = K.evaluate(key(), st);
        if (commit) { if (kd === 'rule') commit.set(ev.a2025.toFixed(2), '°C'); else commit.set(ev.spread.toFixed(1), '°C'); }
        moves = 0; draw();
        return check();
      }
    };
  }

  root.RTPToys = root.RTPToys || {};
  var prev = root.RTPToys.mountChapter;
  root.RTPToys.mountChapter = function (box, ch, sb) {
    if (ch !== 9) return prev ? prev(box, ch, sb) : null;
    var api = Ensemble(box, sb);
    root.RTP_ENSEMBLE = api;
    root.RTP_QZ.register({ id: 'ch9-IX' + sb, ch: 9, sub: 'IX.' + sb, kind: 'toy', toy: 'ENSEMBLE LAB', mode: MODES[sb], missions: ['M1', 'M2', 'M3', 'M4'], bonus: ['M4'], tab: 'toy', answers: api.answers, solve: api.solve, api: api });
    return api;
  };
})(window);
