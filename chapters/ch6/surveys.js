/* Chapter VI Field Surveys. VI.1 Bands in the Core; VI.2 Oxygen Budget; VI.3 Methane Thermometer; VI.4 Read the Rock Core (flagship).
   Seeded generators in ch6lib.js (RTP_CH6.SV). Static drawing only: no idle animation. */
(function (root) {
  'use strict';
  var K = root.RTP_CH6, C = K.C, UI = root.RTPUI, h = UI.h, esc = UI.esc;
  var SUP = { '-2': '⁻²', '-3': '⁻³', '-4': '⁻⁴', '-5': '⁻⁵', '-6': '⁻⁶', '-7': '⁻⁷' };
  function shell(box, title, brief, mins) {
    box.innerHTML = '';
    var top = h('<div><div class="row" style="justify-content:space-between"><div><div class="kicker">FIELD SURVEY · ' + mins + '</div><h2>' + esc(title) + '</h2></div><div class="stars best" aria-label="best stars"></div></div><div class="brief">' + brief + '</div></div>');
    box.appendChild(top);
    var grid = h('<div class="toy"><div class="lcol"></div><div class="rcol"></div></div>'); box.appendChild(grid);
    var o = { top: top, l: grid.querySelector('.lcol'), r: grid.querySelector('.rcol') };
    o.tasks = h('<ol class="small" style="padding-left:1.2em;margin:4px 0 8px"></ol>'); o.l.appendChild(o.tasks);
    o.act = h('<div class="row"><button class="btn primary" data-a="score">SUBMIT SURVEY</button><button class="btn ghost" data-a="reset">NEW SITE</button></div>'); o.r.appendChild(o.act);
    o.ctrls = h('<div></div>'); o.r.appendChild(o.ctrls);
    o.fb = h('<div class="feedback info" aria-live="polite">Work through the tasks, then submit.</div>'); o.r.appendChild(o.fb);
    return o;
  }
  function setFb(o, k, m) { o.fb.className = 'feedback ' + k; o.fb.innerHTML = m; }
  function taskList(o, items) { o.tasks.innerHTML = items.map(function (t) { return '<li data-t="' + t[0] + '">' + t[1] + ' <span class="tick"></span></li>'; }).join(''); }
  function tick(o, id, ok) { var li = o.tasks.querySelector('[data-t="' + id + '"] .tick'); if (li) li.textContent = ok ? '✔' : ''; }
  function best(o, sub) { o.top.querySelector('.best').textContent = 'best ' + UI.stars(root.RTPStore.fieldStars(6, sub)); }
  function finish(o, sub, st, msg) { setFb(o, st ? 'ok' : 'bad', msg + (st ? ' <span class="stars">' + UI.stars(st) + '</span>' : '')); if (st) root.RTPCH.win(st, { sub: sub, kind: 'survey' }); best(o, sub); return { stars: st }; }
  function bg(g, W, H) { var b = g.createLinearGradient(0, 0, 0, H); b.addColorStop(0, '#071233'); b.addColorStop(1, '#0a1d4a'); g.fillStyle = b; g.fillRect(0, 0, W, H); }
  function clearCommits(o) { o.ctrls.querySelectorAll('.commit, .choice, .corelist').forEach(function (e) { e.remove(); }); }
  function choices(parent, label, opts) {
    var wrap = h('<div class="choice" style="margin:6px 0"><div class="small" style="margin-bottom:4px"></div><div class="row"></div></div>');
    wrap.querySelector('.small').textContent = label;
    var row = wrap.querySelector('.row'), api = { value: null };
    opts.forEach(function (op) { var b = h('<button class="btn" type="button" aria-pressed="false"></button>'); b.textContent = op[1]; b.onclick = function () { api.value = op[0]; sync(); }; b.dataset.v = op[0]; row.appendChild(b); });
    function sync() { row.querySelectorAll('button').forEach(function (b) { var on = b.dataset.v === api.value; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); }); }
    api.set = function (v) { api.value = v; sync(); };
    parent.appendChild(wrap); return api;
  }
  function fmtC(c) { return (c < 0 ? '−' : '') + Math.abs(c).toFixed(1) + ' °C'; }
  function fmtO(o) { return o >= 1e-3 ? (o * 100).toPrecision(3) + '%' : (o * 100).toExponential(2).replace('e-', 'e−') + '%'; }

  /* ================= VI.1 Bands in the Core ================= */
  function S1(box) {
    var o = shell(box, 'Bands in the Core', 'A drill core cuts through a banded iron formation. Count the bands and read the total thickness, then commit the average thickness of one band in millimetres.', '3 min');
    taskList(o, [['count', 'Read the number of bands and the total thickness.'], ['avg', 'Commit the average band thickness in mm.']]);
    var cv = h('<canvas width="640" height="320" aria-label="a drill core of banded iron formation with red and grey stripes"></canvas>'); o.l.appendChild(cv);
    var ro = h('<div class="readouts"></div>'); o.ctrls.appendChild(ro);
    var cm, d, seed = 1;
    function reset(sd) { seed = sd || seed; d = K.SV.VI1(seed); clearCommits(o); cm = UI.commit(o.ctrls, 'Average band thickness', ['mm', 'cm', 'm'], ''); draw(); }
    function draw() {
      var g = cv.getContext('2d'), W = cv.width, H = cv.height; bg(g, W, H);
      var x0 = 180, w = 280, y0 = 30, hh = 260, n = Math.min(d.bands, 80);
      for (var i = 0; i < n; i++) { g.fillStyle = i % 2 ? '#b5432a' : '#4b5168'; g.fillRect(x0, y0 + i * hh / n, w, hh / n + 0.5); }
      g.strokeStyle = '#dfe7ff'; g.lineWidth = 2; g.strokeRect(x0, y0, w, hh);
      g.fillStyle = '#dfe7ff'; g.font = 'bold 18px system-ui'; g.textAlign = 'left';
      g.fillText('BANDED IRON CORE', x0, 20);
      g.textAlign = 'right'; g.fillText(d.bands + ' bands', x0 - 16, 140);
      g.fillText(d.totalCm.toFixed(1) + ' cm thick', x0 - 16, 170);
      g.textAlign = 'left'; g.fillStyle = '#ffd36b'; g.fillText('average band = ?', x0 + w + 16, 150);
      ro.innerHTML = '<div>Bands<b>' + d.bands + '</b></div><div>Total thickness<b>' + d.totalCm.toFixed(1) + ' cm</b></div>';
    }
    function score() {
      var g = cm.get(); if (!isFinite(g.v)) return finish(o, 1, 0, 'Commit the average band thickness.');
      var v = g.v; if (g.u === 'cm') v = v * 10; else if (g.u === 'm') v = v * 1000; else if (g.u !== 'mm') return finish(o, 1, 0, 'Units, please: pick mm.');
      var e = Math.abs(v - d.avgMm) / d.avgMm, n = 0;
      if (e <= 0.25) n = 1; if (e <= 0.1) n = 2; if (e <= 0.03) n = 3;
      tick(o, 'count', true); tick(o, 'avg', n >= 2);
      return finish(o, 1, n, 'Average band = ' + d.totalCm.toFixed(1) + ' cm ÷ ' + d.bands + ' = ' + (d.totalCm * 10).toFixed(1) + ' mm ÷ ' + d.bands + ' = ' + d.avgMm.toFixed(2) + ' mm.');
    }
    o.act.addEventListener('click', function (e) { var a = e.target.getAttribute('data-a'); if (a === 'score') score(); if (a === 'reset') reset(seed + 1); });
    reset(1); best(o, 1);
    return { reset: function (sd) { reset(sd || 1); }, data: function () { return d; }, score: score,
      answers: function () { return '<p>Average band = total thickness ÷ bands = ' + d.totalCm.toFixed(1) + ' cm ÷ ' + d.bands + ' = <b>' + d.avgMm.toFixed(2) + ' mm</b>.</p>'; },
      solve: function () { cm.set(d.avgMm.toFixed(2), 'mm'); return score(); } };
  }

  /* ================= VI.2 Oxygen Budget ================= */
  function S2(box) {
    var o = shell(box, 'Oxygen Budget', 'Cyanobacteria make oxygen; respiration, decay and other sinks use most of it. Net oxygen added = production − respiration and decay − other sinks. Commit the net oxygen added each year, in 10¹² mol/yr.', '3 to 4 min');
    taskList(o, [['read', 'Read production, respiration and decay, and the other sinks.'], ['net', 'Commit the net oxygen added each year.']]);
    var cv = h('<canvas width="640" height="320" aria-label="oxygen budget: production against respiration, decay and other sinks"></canvas>'); o.l.appendChild(cv);
    var ro = h('<div class="readouts"></div>'); o.ctrls.appendChild(ro);
    var cm, d, seed = 1;
    function reset(sd) { seed = sd || seed; d = K.SV.VI2(seed); clearCommits(o); cm = UI.commit(o.ctrls, 'Net oxygen added each year', ['10¹² mol/yr', 'mol/yr', 'years'], ''); draw(); }
    function bar(g, x, val, max, col, label) { var hgt = val / max * 200; g.fillStyle = col; g.fillRect(x, 260 - hgt, 90, hgt); g.fillStyle = '#f4f7ff'; g.font = 'bold 17px system-ui'; g.textAlign = 'center'; g.fillText(val.toFixed(1), x + 45, 252 - hgt); g.fillStyle = '#dfe7ff'; g.fillText(label, x + 45, 286); }
    function draw() {
      var g = cv.getContext('2d'), W = cv.width, H = cv.height; bg(g, W, H);
      var max = 30;
      bar(g, 50, d.prod, max, '#2fa37a', 'made');
      bar(g, 200, d.resp, max, '#b5432a', 'used back');
      bar(g, 350, d.sinks, max, '#8a6a2a', 'other sinks');
      g.strokeStyle = 'rgba(220,230,255,.5)'; g.beginPath(); g.moveTo(30, 260); g.lineTo(470, 260); g.stroke();
      g.fillStyle = '#ffd36b'; g.font = 'bold 17px system-ui'; g.textAlign = 'center'; g.fillText('net = ?', 555, 150);
      g.fillStyle = '#dfe7ff'; g.font = 'bold 16px system-ui'; g.fillText('10¹² mol/yr', 555, 176);
      ro.innerHTML = '<div>Oxygen made<b>' + d.prod.toFixed(1) + '</b></div><div>Used back<b>' + d.resp.toFixed(1) + '</b></div><div>Other sinks<b>' + d.sinks.toFixed(1) + '</b></div>';
    }
    function score() {
      var g = cm.get(); if (!isFinite(g.v)) return finish(o, 2, 0, 'Commit the net oxygen added.');
      if (g.u !== '10¹² mol/yr') return finish(o, 2, 0, 'Units, please: pick 10¹² mol/yr.');
      var e = Math.abs(g.v - d.net), n = 0;
      if (e <= 3) n = 1; if (e <= 1) n = 2; if (e <= 0.2) n = 3;
      tick(o, 'read', true); tick(o, 'net', n >= 2);
      return finish(o, 2, n, 'Net = ' + d.prod.toFixed(1) + ' − ' + d.resp.toFixed(1) + ' − ' + d.sinks.toFixed(1) + ' = ' + d.net.toFixed(1) + ' × 10¹² mol/yr. At that net rate, filling today\'s air (3.7 × 10¹⁹ mol) would take about ' + d.fillMyr.toFixed(1) + ' million years.');
    }
    o.act.addEventListener('click', function (e) { var a = e.target.getAttribute('data-a'); if (a === 'score') score(); if (a === 'reset') reset(seed + 1); });
    reset(1); best(o, 2);
    return { reset: function (sd) { reset(sd || 1); }, data: function () { return d; }, score: score,
      answers: function () { return '<p>Net = ' + d.prod.toFixed(1) + ' − ' + d.resp.toFixed(1) + ' − ' + d.sinks.toFixed(1) + ' = <b>' + d.net.toFixed(1) + '</b> × 10¹² mol/yr.</p>'; },
      solve: function () { cm.set(d.net.toFixed(1), '10¹² mol/yr'); return score(); } };
  }

  /* ================= VI.3 Methane Thermometer ================= */
  function S3(box) {
    var o = shell(box, 'Methane Thermometer', 'Methane left = 1 ÷ [1 + (O ÷ 10⁻⁵)^1.5], where O is oxygen in PAL (share of today). Losing methane removes up to 20 °C of warmth. Commit the cooling from methane loss, in °C.', '3 to 4 min');
    taskList(o, [['share', 'Find the share of methane left at the given oxygen level.'], ['cool', 'Commit the cooling from methane loss in °C.']]);
    var cv = h('<canvas width="640" height="320" aria-label="methane share and cooling against oxygen level"></canvas>'); o.l.appendChild(cv);
    var ro = h('<div class="readouts"></div>'); o.ctrls.appendChild(ro);
    var cm, d, seed = 1;
    function reset(sd) { seed = sd || seed; d = K.SV.VI3(seed); clearCommits(o); cm = UI.commit(o.ctrls, 'Cooling from methane loss', ['°C', 'K', '%'], ''); draw(); }
    function draw() {
      var g = cv.getContext('2d'), W = cv.width, H = cv.height; bg(g, W, H);
      var L = 70, Rt = 600, T = 40, B = 260;
      function X(O) { return L + (Math.log10(O) + 7) / 5 * (Rt - L); }
      g.strokeStyle = 'rgba(220,230,255,.5)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(L, T); g.lineTo(L, B); g.lineTo(Rt, B); g.stroke();
      g.beginPath(); for (var i = 0; i <= 100; i++) { var O = Math.pow(10, -7 + 5 * i / 100), y = B - K.methane(O) * (B - T); if (i === 0) g.moveTo(X(O), y); else g.lineTo(X(O), y); }
      g.strokeStyle = '#ffb36b'; g.lineWidth = 3; g.stroke();
      g.fillStyle = '#dfe7ff'; g.font = 'bold 16px system-ui'; g.textAlign = 'center';
      [-7, -6, -5, -4, -3, -2].forEach(function (e) { g.fillText('10' + SUP[e], X(Math.pow(10, e)), B + 22); });
      g.fillText('oxygen (PAL)', (L + Rt) / 2, B + 46);
      g.textAlign = 'right'; g.fillText('100%', L - 6, T + 6); g.fillText('0%', L - 6, B);
      var x = X(d.O); g.strokeStyle = '#7fe3ff'; g.setLineDash([6, 5]); g.beginPath(); g.moveTo(x, T); g.lineTo(x, B); g.stroke(); g.setLineDash([]);
      g.fillStyle = '#7fe3ff'; g.textAlign = 'left'; g.fillText('this site', Math.min(x + 6, Rt - 80), T + 16);
      g.fillStyle = '#ffb36b'; g.fillText('methane left', L + 10, B - 12);
      ro.innerHTML = '<div>Oxygen at this site<b>' + d.O.toExponential(2).replace('e-', ' × 10⁻') + ' PAL</b></div><div>Methane warmth lost at most<b>20 °C</b></div>';
    }
    function score() {
      var g = cm.get(); if (!isFinite(g.v)) return finish(o, 3, 0, 'Commit the cooling.');
      if (g.u !== '°C' && g.u !== 'K') return finish(o, 3, 0, 'Units, please: pick °C.');
      var e = Math.abs(g.v - d.cooling), n = 0;
      if (e <= 4) n = 1; if (e <= 2) n = 2; if (e <= 0.5) n = 3;
      tick(o, 'share', true); tick(o, 'cool', n >= 2);
      return finish(o, 3, n, 'Methane left = ' + (d.methaneShare * 100).toFixed(1) + '%. Cooling = 20 °C × (1 − ' + d.methaneShare.toFixed(3) + ') = ' + d.cooling.toFixed(1) + ' °C, before the CO₂ thermostat warms the planet back.');
    }
    o.act.addEventListener('click', function (e) { var a = e.target.getAttribute('data-a'); if (a === 'score') score(); if (a === 'reset') reset(seed + 1); });
    reset(1); best(o, 3);
    return { reset: function (sd) { reset(sd || 1); }, data: function () { return d; }, score: score,
      answers: function () { return '<p>Methane left = 1 ÷ [1 + (' + d.O.toExponential(2) + ' ÷ 10⁻⁵)^1.5] = ' + (d.methaneShare * 100).toFixed(1) + '%. Cooling = 20 × (1 − ' + d.methaneShare.toFixed(3) + ') = <b>' + d.cooling.toFixed(1) + ' °C</b>.</p>'; },
      solve: function () { cm.set(d.cooling.toFixed(1), '°C'); return score(); } };
  }

  /* ================= VI.4 Read the Rock Core (flagship) ================= */
  var COL = { pyrite: '#8c8352', sif_on: '#5b5f78', bif: '#a8432c', sif_off: '#6d7290', glacial: '#9aa7b8', redbeds: '#c0532f' };
  function S4(box) {
    var o = shell(box, 'Read the Rock Core', 'Six core layers arrived jumbled. Put them in time order, oldest at the bottom, then pin the Great Oxidation at the depth where the odd sulfur signal switches off. Depths are measured down from the surface.', '5 min');
    taskList(o, [['order', 'Arrange the six layers, oldest at the bottom.'], ['pin', 'Commit the depth where the sulfur signal switches off.']]);
    var cv = h('<canvas width="640" height="404" aria-label="six jumbled rock core layers with their depths"></canvas>'); o.l.appendChild(cv);
    var list, cm, d, seed = 1, ord = [];
    function reset(sd) {
      seed = sd || seed; d = K.SV.VI4(seed); clearCommits(o); ord = d.shuffled.slice();
      list = h('<div class="corelist" style="margin:6px 0"></div>'); o.ctrls.appendChild(list);
      cm = UI.commit(o.ctrls, 'Great Oxidation depth', ['m', 'km', 'cm'], '');
      drawList(); draw();
    }
    function nameOf(id) { return d.layers.filter(function (l) { return l.id === id; })[0]; }
    function drawList() {
      list.innerHTML = '<div class="small" style="margin-bottom:4px">Your core, top to bottom (oldest at the bottom):</div>';
      ord.forEach(function (id, i) {
        var row = h('<div class="row" style="align-items:center;margin:2px 0"><span class="small" style="flex:1"></span><button class="btn step" type="button" aria-label="move up">▲</button><button class="btn step" type="button" aria-label="move down">▼</button></div>');
        row.querySelector('span').textContent = (i + 1) + '. ' + nameOf(id).name;
        var bs = row.querySelectorAll('button'); bs[0].style.fontSize = '16px'; bs[1].style.fontSize = '16px';
        bs[0].onclick = function () { if (i > 0) { var t = ord[i - 1]; ord[i - 1] = ord[i]; ord[i] = t; drawList(); draw(); } };
        bs[1].onclick = function () { if (i < ord.length - 1) { var t = ord[i + 1]; ord[i + 1] = ord[i]; ord[i] = t; drawList(); draw(); } };
        list.appendChild(row);
      });
    }
    function draw() {
      var g = cv.getContext('2d'), W = cv.width, H = cv.height; bg(g, W, H);
      g.font = 'bold 17px system-ui'; g.textAlign = 'left'; g.fillStyle = '#f4f7ff'; g.fillText('YOUR CORE (top → bottom)', 20, 26);
      ord.forEach(function (id, i) {
        var y = 40 + i * 58, dep = d.depths.filter(function (x) { return x.id === id; })[0];
        g.fillStyle = COL[id]; g.fillRect(20, y, 150, 50);
        if (id === 'bif') { g.fillStyle = '#4b5168'; for (var k = 0; k < 5; k++) g.fillRect(20, y + 4 + k * 10, 150, 4); }
        if (id === 'pyrite') { g.fillStyle = '#e0c060'; for (var q = 0; q < 9; q++) { g.beginPath(); g.arc(32 + (q * 37) % 130, y + 12 + (q * 13) % 30, 4, 0, 7); g.fill(); } }
        g.fillStyle = '#dfe7ff'; g.font = 'bold 16px system-ui'; g.fillText(nameOf(id).name, 184, y + 16);
        g.fillStyle = '#9fd3ff'; g.font = '16px system-ui';
        var note = nameOf(id).note, depT = 'depth ' + dep.top + '–' + dep.bottom + ' m', maxW = W - 184 - 12;
        if (g.measureText(note + ' · ' + depT).width <= maxW) { g.fillText(note + ' · ' + depT, 184, y + 38); }
        else {
          var words = note.split(' '), lines = [''];
          words.forEach(function (wd) { var t = lines[lines.length - 1] ? lines[lines.length - 1] + ' ' + wd : wd; if (g.measureText(t).width <= maxW) lines[lines.length - 1] = t; else lines.push(wd); });
          if (lines.length === 1) { g.fillText(note, 184, y + 34); g.fillText(depT, 184, y + 51); }
          else { g.fillText(lines[0], 184, y + 33); g.fillText(lines.slice(1).join(' ') + ' · ' + depT, 184, y + 51); }
        }
      });
    }
    function score() {
      var want = d.correct.slice().reverse();   // top to bottom = youngest first
      var good = 0; for (var i = 0; i < want.length; i++) if (ord[i] === want[i]) good++;
      var orderOK = good === want.length;
      var g = cm.get();
      if (!isFinite(g.v)) return finish(o, 4, 0, 'Commit the depth where the sulfur signal switches off.');
      var v = g.v; if (g.u === 'km') v = v * 1000; else if (g.u === 'cm') v = v / 100; else if (g.u !== 'm') return finish(o, 4, 0, 'Units, please: pick m.');
      var pinOK = v >= d.goeTop && v <= d.goeBottom;
      var n = 0;
      if (good >= 3 || pinOK) n = 1;
      if (orderOK && pinOK) n = 3; else if (orderOK || (pinOK && good >= 4)) n = 2;
      tick(o, 'order', orderOK); tick(o, 'pin', pinOK);
      return finish(o, 4, n, 'Layers in the right place: ' + good + ' of 6. Oldest at the bottom: rounded pyrite grains, mudstone with the odd sulfur signal, banded iron, mudstone with the signal switched off, glacial deposits, red beds. The sulfur signal switches off between ' + d.goeTop + ' and ' + d.goeBottom + ' m: that pins the Great Oxidation.');
    }
    o.act.addEventListener('click', function (e) { var a = e.target.getAttribute('data-a'); if (a === 'score') score(); if (a === 'reset') reset(seed + 1); });
    reset(1); best(o, 4);
    return { reset: function (sd) { reset(sd || 1); }, data: function () { return d; }, score: score, order: function () { return ord.slice(); },
      answers: function () { return '<p>Top to bottom: <b>' + d.correct.slice().reverse().map(function (id) { return nameOf(id).name; }).join(' → ') + '</b>.<br>Great Oxidation: the sulfur signal switches off at <b>' + d.goeTop + ' to ' + d.goeBottom + ' m</b> (any depth inside counts).</p>'; },
      solve: function () { ord = d.correct.slice().reverse(); drawList(); draw(); cm.set(String(Math.round((d.goeTop + d.goeBottom) / 2)), 'm'); return score(); } };
  }

  root.RTPField = root.RTPField || {};
  root.RTPField.mountChapter = function (box, ch, sub) {
    if (ch !== 6) return null;
    var api = [null, S1, S2, S3, S4][sub](box);
    root['RTP_SURVEY_VI' + sub] = api;
    root.RTP_QZ.register({ id: 'ch6-VI' + sub + '-survey', ch: 6, sub: 'VI.' + sub, kind: 'survey', flagship: sub === 4, tab: 'field', answers: api.answers, solve: api.solve, api: api });
    return api;
  };
})(window);
