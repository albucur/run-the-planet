/* Chapter V Field Surveys. V.1 The Dim Sun Test; V.2 Weathering Budget; V.3 One Lap of the Loop; V.4 Diagnose a Hothouse (flagship).
   Seeded generators in ch5lib.js (RTP_CH5.SV). Static drawing only: no idle animation. */
(function (root) {
  'use strict';
  var K = root.RTP_CH5, C = K.C, UI = root.RTPUI, h = UI.h, esc = UI.esc;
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
  function best(o, sub) { o.top.querySelector('.best').textContent = 'best ' + UI.stars(root.RTPStore.fieldStars(5, sub)); }
  function finish(o, sub, st, msg) { setFb(o, st ? 'ok' : 'bad', msg + (st ? ' <span class="stars">' + UI.stars(st) + '</span>' : '')); if (st) root.RTPCH.win(st, { sub: sub, kind: 'survey' }); best(o, sub); return { stars: st }; }
  function bg(g, W, H) { var b = g.createLinearGradient(0, 0, 0, H); b.addColorStop(0, '#071233'); b.addColorStop(1, '#0a1d4a'); g.fillStyle = b; g.fillRect(0, 0, W, H); }
  function clearCommits(o) { o.ctrls.querySelectorAll('.commit, .choice').forEach(function (e) { e.remove(); }); }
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
  function sun(g, x, y, r, dim) { var sg = g.createRadialGradient(x, y, 3, x, y, r * 2); sg.addColorStop(0, '#fff6c8'); sg.addColorStop(0.5, dim ? '#e8a85a' : '#ffd36b'); sg.addColorStop(1, 'rgba(255,180,60,0)'); g.fillStyle = sg; g.beginPath(); g.arc(x, y, r * 2, 0, 7); g.fill(); g.fillStyle = dim ? '#f0b46a' : '#ffe9a0'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }

  /* ================= V.1 The Dim Sun Test ================= */
  function S1(box) {
    var o = shell(box, 'The Dim Sun Test', 'Star models give the Sun\'s brightness in the past: L = 1 ÷ [1 + 0.4(1 − t ÷ 4.57)], where t is the Sun\'s age. Commit how bright the Sun was then, as a percentage of today.', '3 min');
    taskList(o, [['age', 'Find the Sun\'s age at the given time.'], ['lum', 'Commit the Sun\'s brightness as a percentage of today.']]);
    var cv = h('<canvas width="640" height="340" aria-label="the young Sun beside today\'s Sun, with a young Earth"></canvas>'); o.l.appendChild(cv);
    var ro = h('<div class="readouts"></div>'); o.ctrls.appendChild(ro);
    var cm, d, seed = 1;
    function reset(sd) { seed = sd || seed; d = K.SV.V1(seed); clearCommits(o); cm = UI.commit(o.ctrls, "Sun's brightness then", ['%', 'W/m²', 'K'], ''); draw(); }
    function draw() {
      var g = cv.getContext('2d'), W = cv.width, H = cv.height; bg(g, W, H);
      sun(g, 150, 150, 34 * Math.sqrt(d.lum), true);
      sun(g, 470, 150, 34, false);
      g.font = 'bold 18px system-ui'; g.textAlign = 'center';
      g.fillStyle = '#f0b46a'; g.fillText('SUN ' + d.ageGa.toFixed(1) + ' BILLION YEARS AGO', 150, 270);
      g.fillStyle = '#ffe9a0'; g.fillText('SUN TODAY', 470, 270);
      g.fillStyle = '#dfe7ff'; g.fillText('Sun\'s age then: ' + (d.ageGa > 0 ? (4.57 - d.ageGa).toFixed(2) : '') + ' billion years', 150, 300);
      g.fillText('Sun\'s age today: 4.57 billion years', 470, 300);
      ro.innerHTML = '<div>Time<b>' + d.ageGa.toFixed(1) + ' billion years ago</b></div><div>Star model<b>L = 1 ÷ [1 + 0.4(1 − t ÷ 4.57)]</b></div>';
    }
    function score() {
      var g = cm.get(); if (!isFinite(g.v)) return finish(o, 1, 0, 'Commit the brightness.');
      if (g.u !== '%') return finish(o, 1, 0, 'Units, please: pick %.');
      var e = Math.abs(g.v - d.lumPct), n = 0;
      if (e <= 8) n = 1; if (e <= 4) n = 2; if (e <= 1.5) n = 3;
      tick(o, 'age', true); tick(o, 'lum', n >= 2);
      return finish(o, 1, n, 'The Sun was ' + d.lumPct.toFixed(1) + '% as bright as today. Bare rock would have been about ' + d.teff.toFixed(0) + ' K (' + fmtC(d.teffC) + '), yet water flowed.');
    }
    o.act.addEventListener('click', function (e) { var a = e.target.getAttribute('data-a'); if (a === 'score') score(); if (a === 'reset') reset(seed + 1); });
    reset(1); best(o, 1);
    return { reset: function (sd) { reset(sd || 1); }, data: function () { return d; }, score: score,
      answers: function () { var t = 4.57 - d.ageGa; return '<p>Sun\'s age t = 4.57 − ' + d.ageGa.toFixed(1) + ' = ' + t.toFixed(2) + ' billion years. L = 1 ÷ [1 + 0.4(1 − ' + t.toFixed(2) + ' ÷ 4.57)] = <b>' + d.lumPct.toFixed(1) + '%</b>.</p>'; },
      solve: function () { cm.set(d.lumPct.toFixed(1), '%'); return score(); } };
  }

  /* ================= V.2 Weathering Budget ================= */
  function S2(box) {
    var o = shell(box, 'Weathering Budget', 'Rivers carry dissolved calcium and magnesium from weathered silicate rock. Weathering uses 2 CO₂ for each calcium or magnesium ion: CaSiO₃ + 2CO₂ + H₂O → Ca²⁺ + 2HCO₃⁻ + SiO₂. Commit the CO₂ removed from the air each year.', '3 to 4 min');
    taskList(o, [['cat', 'Add the calcium and magnesium the rivers carry.'], ['co2', 'Commit the CO₂ removed each year, in 10¹² mol/yr.']]);
    var cv = h('<canvas width="640" height="340" aria-label="rain on a rocky slope, rivers carrying dissolved ions to the sea"></canvas>'); o.l.appendChild(cv);
    var ro = h('<div class="readouts"></div>'); o.ctrls.appendChild(ro);
    var cm, d, seed = 1;
    function reset(sd) { seed = sd || seed; d = K.SV.V2(seed); clearCommits(o); cm = UI.commit(o.ctrls, 'CO₂ removed each year', ['10¹² mol/yr', 'mol/yr', 'years'], ''); draw(); }
    function draw() {
      var g = cv.getContext('2d'), W = cv.width, H = cv.height; bg(g, W, H);
      g.fillStyle = '#3a4a78'; g.beginPath(); g.moveTo(0, 300); g.lineTo(150, 90); g.lineTo(300, 250); g.lineTo(420, 140); g.lineTo(560, 300); g.closePath(); g.fill();
      g.fillStyle = '#1d5fa8'; g.fillRect(0, 300, W, 40);
      g.strokeStyle = 'rgba(190,220,255,.7)'; g.lineWidth = 2; for (var i = 0; i < 14; i++) { var x = 20 + i * 44; g.beginPath(); g.moveTo(x, 20); g.lineTo(x - 8, 50); g.stroke(); }
      g.strokeStyle = '#7fd0ff'; g.lineWidth = 5; g.beginPath(); g.moveTo(150, 100); g.quadraticCurveTo(220, 240, 330, 300); g.stroke();
      g.font = 'bold 18px system-ui'; g.textAlign = 'left'; g.fillStyle = '#dfe7ff';
      g.fillText('RAIN + CO₂: weak carbonic acid', 330, 40);
      g.fillStyle = '#7fd0ff'; g.fillText('rivers carry Ca²⁺: ' + d.ca.toFixed(1) + ' × 10¹² mol/yr', 330, 70);
      g.fillText('rivers carry Mg²⁺: ' + d.mg.toFixed(1) + ' × 10¹² mol/yr', 330, 98);
      g.fillStyle = '#ffd36b'; g.fillText('to the sea, then carbonate rock', 330, 128);
    }
    function score() {
      var g = cm.get(); if (!isFinite(g.v)) return finish(o, 2, 0, 'Commit the CO₂ removed.');
      if (g.u !== '10¹² mol/yr') return finish(o, 2, 0, 'Units, please: pick 10¹² mol/yr.');
      var e = Math.abs(g.v - d.co2), n = 0;
      if (e <= 4) n = 1; if (e <= 1.5) n = 2; if (e <= 0.3) n = 3;
      tick(o, 'cat', true); tick(o, 'co2', n >= 2);
      return finish(o, 2, n, 'Cations = ' + d.ca.toFixed(1) + ' + ' + d.mg.toFixed(1) + ' = ' + d.cations.toFixed(1) + '. CO₂ removed = 2 × ' + d.cations.toFixed(1) + ' = ' + d.co2.toFixed(1) + ' × 10¹² mol/yr.');
    }
    o.act.addEventListener('click', function (e) { var a = e.target.getAttribute('data-a'); if (a === 'score') score(); if (a === 'reset') reset(seed + 1); });
    reset(1); best(o, 2);
    return { reset: function (sd) { reset(sd || 1); }, data: function () { return d; }, score: score,
      answers: function () { return '<p>Ca²⁺ + Mg²⁺ = ' + d.ca.toFixed(1) + ' + ' + d.mg.toFixed(1) + ' = ' + d.cations.toFixed(1) + ' × 10¹² mol/yr. Each ion takes 2 CO₂, so CO₂ removed = <b>' + d.co2.toFixed(1) + '</b> × 10¹² mol/yr.</p>'; },
      solve: function () { cm.set(d.co2.toFixed(1), '10¹² mol/yr'); return score(); } };
  }

  /* ================= V.3 One Lap of the Loop ================= */
  function S3(box) {
    var o = shell(box, 'One Lap of the Loop', 'Residence time = reservoir ÷ flux. Divide the surface carbon (atmosphere, ocean, life and soils) by the volcanic CO₂ flux to find how long one lap of the slow loop takes. Commit it in thousands of years.', '3 min');
    taskList(o, [['res', 'Read the surface carbon reservoir and the volcanic flux.'], ['tau', 'Commit the residence time in thousands of years.']]);
    var cv = h('<canvas width="640" height="340" aria-label="the carbon-silicate loop: volcanoes, weathering, ocean and subduction"></canvas>'); o.l.appendChild(cv);
    var ro = h('<div class="readouts"></div>'); o.ctrls.appendChild(ro);
    var cm, d, seed = 1;
    function reset(sd) { seed = sd || seed; d = K.SV.V3(seed); clearCommits(o); cm = UI.commit(o.ctrls, 'Residence time', ['thousand years', 'years', 'million years'], ''); draw(); }
    function arrow(g, x1, y1, x2, y2, col) { g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 4; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); var a = Math.atan2(y2 - y1, x2 - x1); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - 14 * Math.cos(a - 0.4), y2 - 14 * Math.sin(a - 0.4)); g.lineTo(x2 - 14 * Math.cos(a + 0.4), y2 - 14 * Math.sin(a + 0.4)); g.closePath(); g.fill(); }
    function node(g, x, y, label, col) { g.fillStyle = col; g.beginPath(); g.arc(x, y, 52, 0, 7); g.fill(); g.fillStyle = '#f4f7ff'; g.font = 'bold 16px system-ui'; g.textAlign = 'center'; g.fillText(label, x, y + 6); }
    function draw() {
      var g = cv.getContext('2d'), W = cv.width, H = cv.height; bg(g, W, H);
      node(g, 140, 100, 'VOLCANOES', '#8a3b2a'); node(g, 500, 100, 'AIR + SEA', '#1d5fa8'); node(g, 500, 260, 'WEATHERING', '#3d6b4a'); node(g, 140, 260, 'SEA FLOOR', '#4a3f78');
      arrow(g, 195, 100, 440, 100, '#ff8a5a'); arrow(g, 500, 155, 500, 205, '#7fd0ff'); arrow(g, 445, 260, 195, 260, '#7fd0ff'); arrow(g, 140, 205, 140, 155, '#ff8a5a');
      g.fillStyle = '#dfe7ff'; g.font = 'bold 17px system-ui'; g.textAlign = 'center';
      g.fillText('CO₂ out: ' + d.flux.toFixed(1) + ' × 10¹² mol/yr', 320, 86);
      g.fillText('carbon buried: ' + d.flux.toFixed(1) + ' × 10¹² mol/yr', 320, 250);
      g.fillStyle = '#ffd36b'; g.fillText('surface carbon: ' + (d.reservoir / 1e6).toFixed(2) + ' × 10¹⁸ mol', 320, 185);
    }
    function score() {
      var g = cm.get(); if (!isFinite(g.v)) return finish(o, 3, 0, 'Commit the residence time.');
      var v = g.v; if (g.u === 'years') v = v / 1000; else if (g.u === 'million years') v = v * 1000; else if (g.u !== 'thousand years') return finish(o, 3, 0, 'Units, please: pick thousand years.');
      var e = Math.abs(v - d.kyr) / d.kyr, n = 0;
      if (e <= 0.25) n = 1; if (e <= 0.1) n = 2; if (e <= 0.03) n = 3;
      tick(o, 'res', true); tick(o, 'tau', n >= 2);
      return finish(o, 3, n, 'Residence time = ' + (d.reservoir / 1e6).toFixed(2) + ' × 10¹⁸ ÷ ' + d.flux.toFixed(1) + ' × 10¹² per year = ' + Math.round(d.years).toLocaleString('en-US') + ' years, about ' + d.kyr.toFixed(0) + ' thousand years.');
    }
    o.act.addEventListener('click', function (e) { var a = e.target.getAttribute('data-a'); if (a === 'score') score(); if (a === 'reset') reset(seed + 1); });
    reset(1); best(o, 3);
    return { reset: function (sd) { reset(sd || 1); }, data: function () { return d; }, score: score,
      answers: function () { return '<p>Residence time = reservoir ÷ flux = ' + (d.reservoir / 1e6).toFixed(2) + ' × 10¹⁸ mol ÷ ' + d.flux.toFixed(1) + ' × 10¹² mol/yr = <b>' + d.kyr.toFixed(0) + ' thousand years</b>.</p>'; },
      solve: function () { cm.set(d.kyr.toFixed(0), 'thousand years'); return score(); } };
  }

  /* ================= V.4 Diagnose a Hothouse (flagship) ================= */
  function S4(box) {
    var o = shell(box, 'Diagnose a Hothouse', 'A 5-million-year record of CO₂, temperature and weathering from a model world. Identify the trigger, estimate how long the recovery takes (until the extra CO₂ falls to 0.1 × pre-industrial), and name the feedback that brought it back.', '5 min');
    taskList(o, [['trig', 'Identify the trigger: a volcanic CO₂ pulse, or a collapse of weathering.'], ['rec', 'Commit the recovery time in millions of years.'], ['fb', 'Name the feedback that brought it back.']]);
    var cv = h('<canvas width="640" height="360" aria-label="5-million-year record of CO2, temperature and weathering"></canvas>'); o.l.appendChild(cv);
    var chT, chR, chF, d, seed = 1;
    function reset(sd) {
      seed = sd || seed; d = K.SV.V4(seed); clearCommits(o);
      chT = choices(o.ctrls, 'Trigger', [['volcanic', 'Volcanic CO₂ pulse'], ['weathering', 'Weathering collapse']]);
      chR = UI.commit(o.ctrls, 'Recovery time', ['million years', 'thousand years', 'years'], '');
      chF = choices(o.ctrls, 'Feedback that brought it back', [['neg', 'Negative: warming speeds weathering'], ['pos', 'Positive: warming slows weathering'], ['none', 'None: CO₂ stays high']]);
      draw();
    }
    function panel(g, y0, y1, key, col, label, lo, hi) {
      var L = 64, Rt = 620;
      g.strokeStyle = 'rgba(220,230,255,.35)'; g.lineWidth = 1; g.strokeRect(L, y0, Rt - L, y1 - y0);
      g.beginPath();
      d.points.forEach(function (p, i) { var x = L + p.t / 5 * (Rt - L), y = y1 - (p[key] - lo) / (hi - lo) * (y1 - y0); y = Math.max(y0, Math.min(y1, y)); if (i === 0) g.moveTo(x, y); else g.lineTo(x, y); });
      g.strokeStyle = col; g.lineWidth = 3; g.stroke();
      g.fillStyle = col; g.font = 'bold 16px system-ui'; g.textAlign = 'left'; g.fillText(label, L + 8, y0 + 20);
      g.fillStyle = '#dfe7ff'; g.textAlign = 'right'; g.fillText(hi.toFixed(key === 'co2' ? 0 : 0), L - 6, y0 + 14); g.fillText(lo.toFixed(0), L - 6, y1);
    }
    function draw() {
      var g = cv.getContext('2d'), W = cv.width, H = cv.height; bg(g, W, H);
      var maxC = Math.max.apply(null, d.points.map(function (p) { return p.co2; }));
      var maxT = Math.max.apply(null, d.points.map(function (p) { return p.T; }));
      var maxW = Math.max.apply(null, d.points.map(function (p) { return p.W; }));
      panel(g, 36, 130, 'co2', '#ffd36b', 'CO₂ (× pre-industrial)', 0, Math.ceil(maxC));
      panel(g, 140, 234, 'T', '#ff8a5a', 'TEMPERATURE (°C)', 0, Math.ceil(maxT / 5) * 5);
      panel(g, 244, 330, 'W', '#3fe0c8', 'WEATHERING (× normal)', 0, Math.ceil(maxW));
      g.fillStyle = '#dfe7ff'; g.font = 'bold 16px system-ui'; g.textAlign = 'center';
      for (var t = 0; t <= 5; t++) g.fillText(t + '', 64 + t / 5 * 556, 350);
      g.textAlign = 'left'; g.fillText('million years', 520, 22 + 8);
      g.fillStyle = '#f4f7ff'; g.font = 'bold 18px system-ui'; g.fillText('HOTHOUSE RECORD · 5 MILLION YEARS', 64, 26);
    }
    function score() {
      if (!chT.value) return finish(o, 4, 0, 'Pick the trigger.');
      var g = chR.get(); if (!isFinite(g.v)) return finish(o, 4, 0, 'Commit the recovery time.');
      var v = g.v; if (g.u === 'thousand years') v = v / 1000; else if (g.u === 'years') v = v / 1e6; else if (g.u !== 'million years') return finish(o, 4, 0, 'Units, please: pick million years.');
      if (!chF.value) return finish(o, 4, 0, 'Pick the feedback.');
      var tok = chT.value === d.trigger, fok = chF.value === 'neg';
      var e = Math.abs(v - d.recoveryMyr) / d.recoveryMyr, rok = e <= 0.15;
      var n = 0;
      if (tok || rok || fok) n = 1;
      if (tok && rok && fok) n = 2;
      if (tok && fok && e <= 0.05) n = 3;
      tick(o, 'trig', tok); tick(o, 'rec', rok); tick(o, 'fb', fok);
      var tn = d.trigger === 'volcanic' ? 'a volcanic CO₂ pulse: CO₂, temperature and weathering all jump together' : 'a weathering collapse: weathering drops first, then CO₂ and temperature climb';
      return finish(o, 4, n, 'Trigger: ' + tn + '. CO₂ peaked at ' + d.peak.toFixed(1) + ' × pre-industrial (' + fmtC(d.peakT) + '). Recovery time = ' + d.tauMyr.toFixed(2) + ' × ln(' + (d.peak - 1).toFixed(1) + ' ÷ 0.1) = ' + d.recoveryMyr.toFixed(2) + ' million years. The feedback is negative: warmth speeds weathering, which draws CO₂ down.');
    }
    o.act.addEventListener('click', function (e) { var a = e.target.getAttribute('data-a'); if (a === 'score') score(); if (a === 'reset') reset(seed + 1); });
    reset(1); best(o, 4);
    return { reset: function (sd) { reset(sd || 1); }, data: function () { return d; }, score: score,
      answers: function () { return '<p>Trigger: <b>' + (d.trigger === 'volcanic' ? 'volcanic CO₂ pulse' : 'weathering collapse') + '</b>.<br>Recovery time = τ × ln((peak − 1) ÷ 0.1) = ' + d.tauMyr.toFixed(2) + ' × ln(' + (d.peak - 1).toFixed(1) + ' ÷ 0.1) = <b>' + d.recoveryMyr.toFixed(2) + ' million years</b>.<br>Feedback: <b>negative: warming speeds weathering</b>.</p>'; },
      solve: function () { chT.set(d.trigger); chR.set(d.recoveryMyr.toFixed(2), 'million years'); chF.set('neg'); return score(); } };
  }

  root.RTPField = root.RTPField || {};
  root.RTPField.mountChapter = function (box, ch, sub) {
    if (ch !== 5) return null;
    var api = [null, S1, S2, S3, S4][sub](box);
    root['RTP_SURVEY_V' + sub] = api;
    root.RTP_QZ.register({ id: 'ch5-V' + sub + '-survey', ch: 5, sub: 'V.' + sub, kind: 'survey', flagship: sub === 4, tab: 'field', answers: api.answers, solve: api.solve, api: api });
    return api;
  };
})(window);
