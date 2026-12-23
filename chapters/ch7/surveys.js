/* Chapter VII Field Surveys. VII.1 Bend the Wind; VII.2 Find the Desert Belt; VII.3 Weigh the Seawater;
   VII.4 Forecast an El Niño Year (flagship). Generators in assets/js/ch7lib.js. Static drawing only. */
(function (root) {
  'use strict';
  var K = root.RTP_CH7, C = K.C, UI = root.RTPUI, h = UI.h, esc = UI.esc;
  function shell(box, title, brief, mins) {
    box.innerHTML = '';
    var top = h('<div><div class="row" style="justify-content:space-between"><div><div class="kicker">FIELD SURVEY · ' + mins + '</div><h2>' + esc(title) + '</h2></div><div class="stars best" aria-label="best stars"></div></div><div class="brief">' + brief + '</div></div>');
    box.appendChild(top);
    var grid = h('<div class="toy"><div class="lcol"></div><div class="rcol"></div></div>'); box.appendChild(grid);
    var o = { top: top, l: grid.querySelector('.lcol'), r: grid.querySelector('.rcol') };
    o.tasks = h('<ol class="small" style="padding-left:1.2em;margin:4px 0 8px"></ol>'); o.l.appendChild(o.tasks);
    o.ctr = h('<div></div>'); o.r.appendChild(o.ctr);
    o.act = h('<div class="row"><button class="btn primary" type="button" data-a="score">SUBMIT SURVEY</button><button class="btn ghost" type="button" data-a="reset">NEW SITE</button></div>'); o.r.appendChild(o.act);
    o.fb = h('<div class="feedback info" aria-live="polite">Work through the tasks, then submit.</div>'); o.r.appendChild(o.fb);
    return o;
  }
  function tasks(o, list) { o.tasks.innerHTML = list.map(function (t) { return '<li data-t="' + t[0] + '">' + t[1] + ' <span class="tick"></span></li>'; }).join(''); }
  function tick(o, id, ok) { var e = o.tasks.querySelector('[data-t="' + id + '"] .tick'); if (e) e.textContent = ok ? '✔' : ''; }
  function best(o, sub) { o.top.querySelector('.best').textContent = 'best ' + UI.stars(root.RTPStore.fieldStars(7, sub)); }
  function finish(o, sub, n, msg) { o.fb.className = 'feedback ' + (n ? 'ok' : 'bad'); o.fb.innerHTML = msg + (n ? ' <span class="stars">' + UI.stars(n) + '</span>' : ''); if (n) root.RTPCH.win(n, { sub: sub, kind: 'survey' }); best(o, sub); return { pass: n > 0, stars: n }; }
  function clearCommits(o) { o.ctr.querySelectorAll('.commit, .choice').forEach(function (e) { e.remove(); }); }
  function bg(g, W, H) { var b = g.createLinearGradient(0, 0, 0, H); b.addColorStop(0, '#071233'); b.addColorStop(1, '#0a1d4a'); g.fillStyle = b; g.fillRect(0, 0, W, H); }
  function choice(o, label, opts) {
    var w = h('<div class="choice" style="margin:6px 0"><div class="small" style="margin-bottom:4px"></div><div class="row"></div></div>');
    w.querySelector('.small').textContent = label;
    var row = w.querySelector('.row'), api = { value: null };
    opts.forEach(function (op) { var b = h('<button class="btn" type="button" aria-pressed="false"></button>'); b.textContent = op[1]; b.dataset.v = op[0]; b.onclick = function () { api.value = op[0]; sync(); }; row.appendChild(b); });
    function sync() { row.querySelectorAll('button').forEach(function (b) { var on = b.dataset.v === api.value; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); }); }
    api.set = function (v) { api.value = v; sync(); };
    o.ctr.appendChild(w); return api;
  }

  /* VII.1 */
  function S1(box) {
    var o = shell(box, 'Bend the Wind', 'Read the latitude of the site. Commit the Coriolis parameter f = 2Ω sin φ in units of 10⁻⁵ per second. Ω = 7.2921 × 10⁻⁵ per second.', '3 min');
    tasks(o, [['a', 'Read the latitude.'], ['b', 'Commit f in 10⁻⁵ per second.']]);
    var cv = h('<canvas width="640" height="320" aria-label="globe with the survey site marked at a latitude"></canvas>'); o.l.appendChild(cv);
    var ro = h('<div class="readouts"></div>'); o.ctr.appendChild(ro);
    var cm, d, seed = 1;
    function reset(sd) { seed = sd || seed; d = K.SV.VII1(seed); clearCommits(o); cm = UI.commit(o.ctr, 'Coriolis parameter f', ['10⁻⁵ per second', 'per second'], ''); o.fb.className = 'feedback info'; o.fb.textContent = 'Work through the tasks, then submit.'; draw(); }
    function draw() {
      var g = cv.getContext('2d'), W = cv.width, H = cv.height; bg(g, W, H);
      var cx = 320, cy = 170, r = 125;
      g.fillStyle = '#1d4f9e'; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill();
      g.strokeStyle = 'rgba(220,230,255,.7)'; g.lineWidth = 2; g.stroke();
      g.strokeStyle = 'rgba(220,230,255,.35)'; [-60, -30, 0, 30, 60].forEach(function (la) { var y = cy - Math.sin(la * Math.PI / 180) * r, hw = Math.cos(la * Math.PI / 180) * r; g.beginPath(); g.moveTo(cx - hw, y); g.lineTo(cx + hw, y); g.stroke(); });
      var y = cy - Math.sin(d.lat * Math.PI / 180) * r;
      g.fillStyle = '#ffd36b'; g.beginPath(); g.arc(cx + 30, y, 8, 0, 7); g.fill();
      g.fillStyle = '#f4f7ff'; g.font = 'bold 18px system-ui'; g.textAlign = 'left'; g.fillText('SITE · ' + d.lat + '° N', cx + 46, y + 6 > H - 10 ? H - 10 : y + 6);
      g.fillStyle = '#dfe7ff'; g.font = 'bold 16px system-ui'; g.textAlign = 'right'; g.fillText('wind ' + d.speed + ' m/s', W - 16, 28);
      ro.innerHTML = '<div>Latitude<b>' + d.lat + '° N</b></div><div>Wind speed<b>' + d.speed + ' m/s</b></div>';
    }
    function score() {
      var g = cm.get(); if (!isFinite(g.v)) return finish(o, 1, 0, 'Commit f first.');
      var v = g.v; if (g.u === 'per second') v = v * 1e5; else if (g.u !== '10⁻⁵ per second') return finish(o, 1, 0, 'Pick a unit for f.');
      var e = Math.abs(v - d.f1e5) / d.f1e5, n = e <= 0.03 ? 3 : e <= 0.1 ? 2 : e <= 0.25 ? 1 : 0;
      tick(o, 'a', true); tick(o, 'b', n >= 2);
      return finish(o, 1, n, 'f = 2 × 7.2921 × 10⁻⁵ × sin ' + d.lat + '° = ' + d.f1e5.toFixed(2) + ' × 10⁻⁵ per second.');
    }
    o.act.onclick = function (e) { var a = e.target.getAttribute('data-a'); if (a === 'score') score(); if (a === 'reset') reset(seed + 1); };
    reset(1); best(o, 1);
    return { reset: reset, data: function () { return d; }, score: score,
      answers: function () { return '<p>f = 2Ω sin φ = <b>' + d.f1e5.toFixed(2) + '</b> × 10⁻⁵ per second at ' + d.lat + '° N.</p>'; },
      solve: function () { cm.set(d.f1e5.toFixed(2), '10⁻⁵ per second'); return score(); } };
  }

  /* VII.2 */
  function S2(box) {
    var o = shell(box, 'Find the Desert Belt', 'An unknown planet has a rotation rate and heating. The desert belt sits near 30° × H^0.25 ÷ √R. Commit its latitude.', '3 min');
    tasks(o, [['a', 'Read rotation and heating.'], ['b', 'Commit the desert-belt latitude.']]);
    var cv = h('<canvas width="640" height="320" aria-label="unknown planet with unknown desert belts"></canvas>'); o.l.appendChild(cv);
    var ro = h('<div class="readouts"></div>'); o.ctr.appendChild(ro);
    var cm, d, seed = 1;
    function reset(sd) { seed = sd || seed; d = K.SV.VII2(seed); clearCommits(o); cm = UI.commit(o.ctr, 'Desert-belt latitude', ['degrees', 'radians'], ''); draw(); }
    function draw() {
      var g = cv.getContext('2d'), W = cv.width, H = cv.height; bg(g, W, H);
      var cx = 320, cy = 165, r = 125;
      g.fillStyle = '#1d4f9e'; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill(); g.strokeStyle = '#dfe7ff'; g.lineWidth = 2; g.stroke();
      g.fillStyle = '#f4f7ff'; g.font = 'bold 34px system-ui'; g.textAlign = 'center'; g.fillText('?', cx, cy + 12);
      g.fillStyle = '#ffd36b'; g.font = 'bold 18px system-ui'; g.fillText('UNKNOWN PLANET', cx, 28);
      ro.innerHTML = '<div>Rotation<b>' + d.rot.toFixed(2) + ' × Earth</b></div><div>Heating<b>' + d.heat.toFixed(2) + ' × Earth</b></div>';
    }
    function score() {
      var g = cm.get(); if (!isFinite(g.v)) return finish(o, 2, 0, 'Commit the latitude first.');
      var v = g.v; if (g.u === 'radians') v = v * 180 / Math.PI; else if (g.u !== 'degrees') return finish(o, 2, 0, 'Pick degrees.');
      var e = Math.abs(v - d.desert), n = e <= 1.5 ? 3 : e <= 4 ? 2 : e <= 8 ? 1 : 0;
      tick(o, 'a', true); tick(o, 'b', n >= 2);
      return finish(o, 2, n, 'Desert belt near 30° × ' + d.heat.toFixed(2) + '^0.25 ÷ √' + d.rot.toFixed(2) + ' = ' + d.desert.toFixed(1) + '°, with ' + d.cells + ' cells per hemisphere.');
    }
    o.act.onclick = function (e) { var a = e.target.getAttribute('data-a'); if (a === 'score') score(); if (a === 'reset') reset(seed + 1); };
    reset(1); best(o, 2);
    return { reset: reset, data: function () { return d; }, score: score,
      answers: function () { return '<p>Desert belt at <b>' + d.desert.toFixed(1) + '°</b>.</p>'; },
      solve: function () { cm.set(d.desert.toFixed(1), 'degrees'); return score(); } };
  }

  /* VII.3 */
  function S3(box) {
    var o = shell(box, 'Weigh the Seawater', 'Density ρ = 1027 − 0.15(T − 10) + 0.78(S − 35) kg/m³, with T in °C and S in practical salinity units. Commit the density.', '4 min');
    tasks(o, [['a', 'Read temperature and salinity.'], ['b', 'Commit the density in kg/m³.']]);
    var cv = h('<canvas width="640" height="320" aria-label="seawater sample with temperature and salinity"></canvas>'); o.l.appendChild(cv);
    var ro = h('<div class="readouts"></div>'); o.ctr.appendChild(ro);
    var cm, d, seed = 1;
    function reset(sd) { seed = sd || seed; d = K.SV.VII3(seed); clearCommits(o); cm = UI.commit(o.ctr, 'Seawater density', ['kg/m³', 'g/cm³'], ''); draw(); }
    function draw() {
      var g = cv.getContext('2d'), W = cv.width, H = cv.height; bg(g, W, H);
      g.fillStyle = '#1f5fae'; g.fillRect(220, 70, 200, 210); g.strokeStyle = '#dfe7ff'; g.lineWidth = 3; g.strokeRect(220, 70, 200, 210);
      g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(230, 80, 30, 190);
      g.fillStyle = '#f4f7ff'; g.font = 'bold 20px system-ui'; g.textAlign = 'center'; g.fillText('SEAWATER SAMPLE', 320, 44);
      g.fillStyle = '#ffd36b'; g.font = 'bold 20px system-ui'; g.textAlign = 'left';
      g.fillText('T = ' + d.T.toFixed(1) + ' °C', 440, 140); g.fillText('S = ' + d.S.toFixed(1), 440, 180);
      g.fillStyle = '#dfe7ff'; g.font = 'bold 18px system-ui'; g.fillText('ρ = ?', 440, 222);
      ro.innerHTML = '<div>Temperature<b>' + d.T.toFixed(1) + ' °C</b></div><div>Salinity<b>' + d.S.toFixed(1) + '</b></div>';
    }
    function score() {
      var g = cm.get(); if (!isFinite(g.v)) return finish(o, 3, 0, 'Commit the density first.');
      var v = g.v; if (g.u === 'g/cm³') v = v * 1000; else if (g.u !== 'kg/m³') return finish(o, 3, 0, 'Pick kg/m³.');
      var e = Math.abs(v - d.rho), n = e <= 0.3 ? 3 : e <= 1 ? 2 : e <= 2.5 ? 1 : 0;
      tick(o, 'a', true); tick(o, 'b', n >= 2);
      return finish(o, 3, n, 'ρ = 1027 − 0.15 × (' + d.T.toFixed(1) + ' − 10) + 0.78 × (' + d.S.toFixed(1) + ' − 35) = ' + d.rho.toFixed(2) + ' kg/m³.' + (d.rho > 1027.5 ? ' Denser than the reference: this water tends to sink.' : ''));
    }
    o.act.onclick = function (e) { var a = e.target.getAttribute('data-a'); if (a === 'score') score(); if (a === 'reset') reset(seed + 1); };
    reset(1); best(o, 3);
    return { reset: reset, data: function () { return d; }, score: score,
      answers: function () { return '<p>ρ = <b>' + d.rho.toFixed(2) + '</b> kg/m³.</p>'; },
      solve: function () { cm.set(d.rho.toFixed(2), 'kg/m³'); return score(); } };
  }

  /* VII.4 flagship */
  var SHORT = { peru: 'Peru / Ecuador', aus: 'Australia / Indonesia', cal: 'California', wpac: 'W. Pacific islands' };
  var MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function S4(box) {
    var o = shell(box, 'Forecast an El Niño Year', 'Read the eastern Pacific sea-surface temperature anomaly, the trade-wind strength and the thermocline depths. Decide El Niño or La Niña, then forecast wetter or drier for each coast, and the month of the peak.', '6 min');
    tasks(o, [['a', 'Read the Pacific data and decide El Niño or La Niña.'], ['b', 'Forecast wetter or drier for all four coasts.'], ['c', 'Commit the month of the peak.']]);
    var cv = h('<canvas width="640" height="330" aria-label="Pacific Ocean map with sea-surface temperature anomaly, trade winds and thermocline depths"></canvas>'); o.l.appendChild(cv);
    var d, seed = 1, kind, coasts = {}, peak;
    o.ctr.classList.add('s4compact');
    o.r.parentElement.classList.add('s4grid');
    function reset(sd) {
      seed = sd || seed; d = K.SV.VII4(seed); clearCommits(o);
      kind = choice(o, 'Which state is this?', [['nino', 'El Niño'], ['nina', 'La Niña']]);
      coasts = {};
      d.coasts.forEach(function (c) { coasts[c.id] = choice(o, c.name, [['wetter', 'Wetter'], ['drier', 'Drier']]); });
      peak = UI.commit(o.ctr, 'Peak month (1 = Jan … 12 = Dec)', ['month number'], '');
      o.ctr.querySelectorAll('.choice').forEach(function (c) { c.classList.add('s4row'); });
      o.fb.className = 'feedback info'; o.fb.textContent = 'Work through the tasks, then submit.';
      draw();
    }
    function draw() {
      var g = cv.getContext('2d'), W = cv.width, H = cv.height; bg(g, W, H);
      g.fillStyle = '#f4f7ff'; g.font = 'bold 19px system-ui'; g.textAlign = 'left'; g.fillText('TROPICAL PACIFIC · FORECAST DESK', 16, 30);
      var x0 = 40, x1 = 600, yt = 60, yb = 210;
      var grd = g.createLinearGradient(x0, 0, x1, 0);
      if (d.kind === 'nino') { grd.addColorStop(0, '#2b6cb0'); grd.addColorStop(0.5, '#d98a3a'); grd.addColorStop(1, '#e0523a'); }
      else { grd.addColorStop(0, '#e08a3a'); grd.addColorStop(0.6, '#2b6cb0'); grd.addColorStop(1, '#1b3f8a'); }
      g.fillStyle = grd; g.fillRect(x0, yt, x1 - x0, yb - yt);
      g.strokeStyle = '#dfe7ff'; g.lineWidth = 2; g.strokeRect(x0, yt, x1 - x0, yb - yt);
      g.fillStyle = '#f4f7ff'; g.font = 'bold 16px system-ui'; g.textAlign = 'left'; g.fillText('WEST · Australia / Indonesia', x0 + 8, yt + 22);
      g.textAlign = 'right'; g.fillText('EAST · Peru / Ecuador', x1 - 8, yt + 22);
      // thermocline
      g.strokeStyle = '#ffe28a'; g.lineWidth = 3; g.setLineDash([8, 6]); g.beginPath();
      var yW = yt + 40 + d.thermoW * 0.5, yE = yt + 40 + d.thermoE * 0.5;
      g.moveTo(x0 + 10, Math.min(yW, yb - 8)); g.lineTo(x1 - 10, Math.min(yE, yb - 8)); g.stroke(); g.setLineDash([]);
      g.fillStyle = '#ffe28a'; g.font = 'bold 16px system-ui'; g.textAlign = 'left'; g.fillText('thermocline ' + d.thermoW + ' m', x0 + 8, yb - 10);
      g.textAlign = 'right'; g.fillText(d.thermoE + ' m', x1 - 8, yb - 10);
      // wind arrows
      g.strokeStyle = '#ffffff'; g.fillStyle = '#ffffff'; g.lineWidth = 3;
      var n = Math.max(1, Math.round(d.wind / 35));
      for (var i = 0; i < 3; i++) { var ax = 250 + i * 60, ay = yt + 70; g.beginPath(); g.moveTo(ax + 40, ay); g.lineTo(ax, ay); g.stroke(); g.beginPath(); g.moveTo(ax, ay); g.lineTo(ax + 10, ay - 6); g.lineTo(ax + 10, ay + 6); g.closePath(); g.fill(); }
      g.fillStyle = '#dfe7ff'; g.font = 'bold 16px system-ui'; g.textAlign = 'left';
      g.fillText('East Pacific SST anomaly: ' + (d.sst > 0 ? '+' : '−') + Math.abs(d.sst).toFixed(1) + ' °C', 40, 246);
      g.fillText('Trade winds: ' + d.wind + '% of normal', 40, 272);
      g.fillText('Onset: ' + MON[d.onset] + ' · peaks months later', 40, 298);
    }
    function score() {
      var good = 0, tot = 6;
      var kOK = kind.value === d.kind; if (kOK) good++;
      var cOK = 0; d.coasts.forEach(function (c) { if (coasts[c.id].value === d.answer[c.id]) cOK++; });
      good += cOK;
      var p = peak.get(), pOK = isFinite(p.v) && Math.round(p.v) === d.peak + 1; if (pOK) good++;
      if (!kind.value) return finish(o, 4, 0, 'Decide El Niño or La Niña first.');
      var n = good === 6 ? 3 : good >= 4 ? 2 : good >= 2 ? 1 : 0;
      tick(o, 'a', kOK); tick(o, 'b', cOK === 4); tick(o, 'c', pOK);
      var fc = d.coasts.map(function (c) { return c.name + ': ' + d.answer[c.id]; }).join('; ');
      return finish(o, 4, n, (d.kind === 'nino' ? 'El Niño' : 'La Niña') + '. ' + d.coasts.map(function (c) { return SHORT[c.id] + ' ' + d.answer[c.id]; }).join(', ') + '. Peak ' + MON[d.peak].slice(0, 3) + '. ' + good + '/' + tot + '.');
    }
    o.act.onclick = function (e) { var a = e.target.getAttribute('data-a'); if (a === 'score') score(); if (a === 'reset') reset(seed + 1); };
    reset(1); best(o, 4);

    return { reset: reset, data: function () { return d; }, score: score,
      answers: function () { return '<p><b>' + (d.kind === 'nino' ? 'El Niño' : 'La Niña') + '</b>. ' + d.mech + '<br>' + d.coasts.map(function (c) { return c.name + ': <b>' + d.answer[c.id] + '</b>'; }).join('; ') + '.<br>Peak: <b>' + MON[d.peak] + '</b> (month ' + (d.peak + 1) + ').</p>'; },
      solve: function () { kind.set(d.kind); d.coasts.forEach(function (c) { coasts[c.id].set(d.answer[c.id]); }); peak.set(String(d.peak + 1), 'month number'); return score(); } };
  }

  root.RTPField = root.RTPField || {};
  root.RTPField.mountChapter = function (box, ch, sub) {
    if (ch !== 7) return null;
    var api = [null, S1, S2, S3, S4][sub](box);
    root['RTP_SURVEY_VII' + sub] = api;
    root.RTP_QZ.register({ id: 'ch7-VII' + sub + '-survey', ch: 7, sub: 'VII.' + sub, kind: 'survey', flagship: sub === 4, tab: 'field', answers: api.answers, solve: api.solve, api: api });
    return api;
  };
})(window);
