/* Chapter IV Field Surveys. IV.1 Balance the Budget; IV.2 Read Foote's Jars; IV.3 Read Tyndall's Tube; IV.4 Mystery Planet (flagship).
   Seeded generators in ch4lib.js (RTP_CH4.SV). Static drawing only: no idle animation. */
(function (root) {
  'use strict';
  var K = root.RTP_CH4, P = K.P, C = K.C, UI = root.RTPUI, h = UI.h, esc = UI.esc;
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
  function best(o, sub) { o.top.querySelector('.best').textContent = 'best ' + UI.stars(root.RTPStore.fieldStars(4, sub)); }
  function finish(o, sub, st, msg) { setFb(o, st ? 'ok' : 'bad', msg + (st ? ' <span class="stars">' + UI.stars(st) + '</span>' : '')); if (st) root.RTPCH.win(st, { sub: sub, kind: 'survey' }); best(o, sub); return { stars: st }; }
  function bg(g, W, H) { var b = g.createLinearGradient(0, 0, 0, H); b.addColorStop(0, '#071233'); b.addColorStop(1, '#0a1d4a'); g.fillStyle = b; g.fillRect(0, 0, W, H); }
  function clearCommits(o) { o.ctrls.querySelectorAll('.commit, .choice').forEach(function (e) { e.remove(); }); }
  function choices(parent, label, opts, onpick) {
    var wrap = h('<div class="choice" style="margin:6px 0"><div class="small" style="margin-bottom:4px"></div><div class="row"></div></div>');
    wrap.querySelector('.small').textContent = label;
    var row = wrap.querySelector('.row'), api = { value: null };
    opts.forEach(function (op) { var b = h('<button class="btn" type="button" aria-pressed="false"></button>'); b.textContent = op[1]; b.onclick = function () { api.value = op[0]; sync(); if (onpick) onpick(op[0]); }; b.dataset.v = op[0]; row.appendChild(b); });
    function sync() { row.querySelectorAll('button').forEach(function (b) { var on = b.dataset.v === api.value; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); }); }
    api.set = function (v) { api.value = v; sync(); };
    parent.appendChild(wrap); return api;
  }
  function fmtC(c) { return (c < 0 ? '−' : '') + Math.abs(c).toFixed(1) + ' °C'; }

  /* ================= IV.1 Balance the Budget ================= */
  function S1(box) {
    var o = shell(box, 'Balance the Budget', 'A bare planet reflects a share A of the sunlight S that reaches it, and spreads what it absorbs over its whole surface: absorbed = S(1 − A)/4. In balance it glows that away as infrared, and σT⁴ gives the effective temperature. Find it. σ = 5.67 × 10⁻⁸ W/m²/K⁴.', '3 to 4 min');
    taskList(o, [['abs', 'Work out the absorbed sunlight per square metre of surface.'], ['teff', 'Commit the effective temperature in K.']]);
    var cv = h('<canvas width="640" height="340" aria-label="sunlight arriving at a bare planet, some reflected, the rest absorbed and glowed away as infrared"></canvas>'); o.l.appendChild(cv);
    var ro = h('<div class="readouts"></div>'); o.ctrls.appendChild(ro);
    var cm, d, seed = 1;
    function reset(sd) { seed = sd || seed; d = K.SV.IV1(seed); clearCommits(o); cm = UI.commit(o.ctrls, 'Effective temperature', ['K', '°C', 'W/m²'], ''); draw(); }
    function arrow(g, x1, y1, x2, y2, col, w) { g.strokeStyle = col; g.fillStyle = col; g.lineWidth = w || 3; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); var a = Math.atan2(y2 - y1, x2 - x1); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - 13 * Math.cos(a - 0.4), y2 - 13 * Math.sin(a - 0.4)); g.lineTo(x2 - 13 * Math.cos(a + 0.4), y2 - 13 * Math.sin(a + 0.4)); g.closePath(); g.fill(); }
    function draw() {
      var g = cv.getContext('2d'), W = cv.width, H = cv.height; bg(g, W, H);
      var cx = 380, cy = 190, R = 100;
      var sg = g.createRadialGradient(60, 80, 4, 60, 80, 55); sg.addColorStop(0, '#fff6c8'); sg.addColorStop(0.5, '#ffd36b'); sg.addColorStop(1, 'rgba(255,180,60,0)'); g.fillStyle = sg; g.beginPath(); g.arc(60, 80, 55, 0, 7); g.fill();
      var pg = g.createRadialGradient(cx - 30, cy - 30, 10, cx, cy, R); pg.addColorStop(0, '#9aa7c7'); pg.addColorStop(1, '#1a2447'); g.fillStyle = pg; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
      g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 2; g.stroke();
      for (var i = 0; i < 3; i++) arrow(g, 120, 90 + i * 50, cx - R - 6, 140 + i * 40, '#ffd36b', 4);
      arrow(g, cx - R + 20, cy + 60, 170, 310, 'rgba(255,240,190,.8)', 3);
      for (var j = 0; j < 3; j++) arrow(g, cx + R - 10, cy - 50 + j * 50, cx + R + 110, cy - 80 + j * 60, '#ff8a5a', 3);
      g.font = 'bold 18px system-ui'; g.textAlign = 'left'; g.fillStyle = '#ffd36b'; g.fillText('SUNLIGHT S = ' + d.S + ' W/m²', 16, 300);
      g.fillStyle = '#fff0be'; g.fillText('reflected: albedo A = ' + d.A.toFixed(2), 16, 326);
      g.fillStyle = '#ff8a5a'; g.textAlign = 'right'; g.fillText('infrared out', W - 16, 326);
      g.fillStyle = '#dfe7ff'; g.textAlign = 'center'; g.fillText('BARE PLANET', cx, cy + 6);
      ro.innerHTML = '<div>Sunlight S<b>' + d.S + ' W/m²</b></div><div>Albedo A<b>' + d.A.toFixed(2) + '</b></div><div>Constant σ<b>5.67 × 10⁻⁸ W/m²/K⁴</b></div>';
    }
    function score() {
      var g = cm.get(); if (!isFinite(g.v)) return finish(o, 1, 0, 'Commit the effective temperature.');
      if (g.u !== 'K') return finish(o, 1, 0, 'Units, please: pick K.');
      var e = Math.abs(g.v - d.teff), n = 0;
      if (e <= 8) n = 1; if (e <= 4) n = 2; if (e <= 1.5) n = 3;
      tick(o, 'abs', n > 0); tick(o, 'teff', n >= 2);
      return finish(o, 1, n, 'Absorbed = ' + d.S + ' × (1 − ' + d.A.toFixed(2) + ') ÷ 4 = ' + d.absorbed.toFixed(1) + ' W/m². Teff = ' + d.teff.toFixed(1) + ' K (' + fmtC(d.teffC) + ').');
    }
    o.act.addEventListener('click', function (e) { var a = e.target.getAttribute('data-a'); if (a === 'score') score(); if (a === 'reset') reset(seed + 1); });
    reset(1); best(o, 1);
    return { reset: function (sd) { reset(sd || 1); }, data: function () { return d; }, score: score,
      answers: function () { return '<p>Absorbed = ' + d.S + ' × (1 − ' + d.A.toFixed(2) + ') ÷ 4 = <b>' + d.absorbed.toFixed(1) + ' W/m²</b>. Teff = (absorbed ÷ σ)^(1/4) = <b>' + d.teff.toFixed(1) + ' K</b>.</p>'; },
      solve: function () { cm.set(d.teff.toFixed(1), 'K'); return score(); } };
  }

  /* ================= IV.2 Read Foote's Jars ================= */
  function S2(box) {
    var o = shell(box, "Read Foote's Jars", 'Two glass jars stand in the same sunlight, one filled with ordinary air and one with CO₂. Both start at the same temperature. Read both thermometers after an hour in the sun and commit how many degrees Fahrenheit more the CO₂ jar warmed.', '3 min');
    taskList(o, [['read', 'Read both thermometers.'], ['diff', 'Commit the extra warming of the CO₂ jar in °F.']]);
    var cv = h('<canvas width="640" height="340" aria-label="two jars in sunlight with thermometers"></canvas>'); o.l.appendChild(cv);
    var ro = h('<div class="readouts"></div>'); o.ctrls.appendChild(ro);
    var cm, d, seed = 1;
    function reset(sd) { seed = sd || seed; d = K.SV.IV2(seed); clearCommits(o); cm = UI.commit(o.ctrls, 'Extra warming of the CO₂ jar', ['°F', '°C', 'K'], ''); draw(); }
    function jar(g, x, temp, tint, label) {
      var top = 80, bot = 290, w = 120;
      g.fillStyle = tint; g.fillRect(x, top, w, bot - top);
      g.strokeStyle = '#cfe0ff'; g.lineWidth = 3; g.strokeRect(x, top, w, bot - top);
      g.fillStyle = '#9fb3e6'; g.fillRect(x + 30, top - 16, 60, 16);
      /* thermometer */
      var tx = x + w + 22, t0 = 100, t1 = 270, lo = 60, hi = 130;
      g.strokeStyle = '#dfe7ff'; g.lineWidth = 2; g.strokeRect(tx, t0, 12, t1 - t0);
      var y = t1 - (temp - lo) / (hi - lo) * (t1 - t0);
      g.fillStyle = '#ff5d73'; g.fillRect(tx + 2, y, 8, t1 - y + 6); g.beginPath(); g.arc(tx + 6, t1 + 12, 10, 0, 7); g.fill();
      g.fillStyle = '#f4f7ff'; g.font = 'bold 17px system-ui'; g.textAlign = 'left'; g.fillText(temp + ' °F', tx + 18, y + 6);
      g.textAlign = 'center'; g.fillStyle = '#dfe7ff'; g.fillText(label, x + w / 2, bot + 30);
    }
    function draw() {
      var g = cv.getContext('2d'), W = cv.width, H = cv.height; bg(g, W, H);
      g.fillStyle = 'rgba(255,211,107,.12)'; g.beginPath(); g.moveTo(0, 0); g.lineTo(300, 0); g.lineTo(560, H); g.lineTo(200, H); g.closePath(); g.fill();
      jar(g, 110, d.air, 'rgba(160,200,255,.18)', 'ORDINARY AIR');
      jar(g, 370, d.co2, 'rgba(255,190,110,.28)', 'CO₂');
      g.fillStyle = '#ffd36b'; g.font = 'bold 18px system-ui'; g.textAlign = 'left'; g.fillText('SUNLIGHT · both jars start at ' + d.start + ' °F', 16, 30);
    }
    function score() {
      var g = cm.get(); if (!isFinite(g.v)) return finish(o, 2, 0, 'Commit the extra warming.');
      var v = g.v; if (g.u === '°C' || g.u === 'K') v = v * 9 / 5; if (!g.u) return finish(o, 2, 0, 'Units, please: pick °F.');
      var e = Math.abs(v - d.extra), n = 0;
      if (e <= 3) n = 1; if (e <= 1.5) n = 2; if (e <= 0.5) n = 3;
      tick(o, 'read', true); tick(o, 'diff', n >= 2);
      return finish(o, 2, n, 'CO₂ jar ' + d.co2 + ' °F minus ordinary air ' + d.air + ' °F = ' + d.extra + ' °F (' + d.extraC.toFixed(1) + ' °C). Same sunlight, different gas: CO₂ holds heat better.');
    }
    o.act.addEventListener('click', function (e) { var a = e.target.getAttribute('data-a'); if (a === 'score') score(); if (a === 'reset') reset(seed + 1); });
    reset(1); best(o, 2);
    return { reset: function (sd) { reset(sd || 1); }, data: function () { return d; }, score: score,
      answers: function () { return '<p>' + d.co2 + ' °F − ' + d.air + ' °F = <b>' + d.extra + ' °F</b>.</p>'; },
      solve: function () { cm.set(String(d.extra), '°F'); return score(); } };
  }

  /* ================= IV.3 Read Tyndall's Tube ================= */
  function S3(box) {
    var o = shell(box, "Read Tyndall's Tube", 'Heat from a hot cube passes through a tube filled with one gas at a time, and a detector at the far end reads what gets through. Compare the reading with the empty tube, commit the share of heat the gas absorbed (as a percentage), and say whether the gas lets infrared pass or catches it.', '3 to 4 min');
    taskList(o, [['share', 'Commit the absorbed share in %.'], ['kind', 'Choose: lets infrared pass, or catches infrared.']]);
    var cv = h('<canvas width="640" height="320" aria-label="Tyndall absorption tube with heat source and detector"></canvas>'); o.l.appendChild(cv);
    var ro = h('<div class="readouts"></div>'); o.ctrls.appendChild(ro);
    var cm, ch, d, seed = 1;
    function reset(sd) { seed = sd || seed; d = K.SV.IV3(seed); clearCommits(o); cm = UI.commit(o.ctrls, 'Absorbed share', ['%', 'W/m²', 'K'], ''); ch = choices(o.ctrls, 'This gas…', [['pass', 'lets infrared pass'], ['catch', 'catches infrared']]); draw(); }
    function draw() {
      var g = cv.getContext('2d'), W = cv.width, H = cv.height; bg(g, W, H);
      var y = 150;
      var cg = g.createLinearGradient(30, 0, 110, 0); cg.addColorStop(0, '#ffb347'); cg.addColorStop(1, '#c8401a'); g.fillStyle = cg; g.fillRect(30, y - 45, 70, 90);
      g.fillStyle = '#ffe0a0'; g.font = 'bold 16px system-ui'; g.textAlign = 'center'; g.fillText('HOT CUBE', 65, y + 70);
      var frac = d.I / d.I0;
      var tg = g.createLinearGradient(110, 0, 500, 0); tg.addColorStop(0, 'rgba(255,170,80,.85)'); tg.addColorStop(1, 'rgba(255,170,80,' + (0.15 + 0.7 * frac).toFixed(2) + ')');
      g.fillStyle = tg; g.fillRect(110, y - 30, 390, 60);
      g.strokeStyle = '#d9a441'; g.lineWidth = 5; g.strokeRect(110, y - 30, 390, 60);
      g.fillStyle = '#0a1230'; g.font = 'bold 20px system-ui'; g.fillText(d.gas.toUpperCase(), 305, y + 7);
      g.fillStyle = '#8fa2d8'; g.fillRect(500, y - 40, 24, 80);
      g.strokeStyle = '#dfe7ff'; g.lineWidth = 2; g.beginPath(); g.moveTo(524, y); g.lineTo(560, y); g.stroke();
      g.strokeStyle = '#9fd3ff'; g.strokeRect(560, y - 40, 64, 80);
      g.fillStyle = '#9fd3ff'; g.font = 'bold 20px system-ui'; g.fillText(String(d.I), 592, y + 7);
      g.fillStyle = '#dfe7ff'; g.font = 'bold 16px system-ui'; g.fillText('DETECTOR', 592, y + 66);
      g.fillStyle = '#ffd36b'; g.font = 'bold 18px system-ui'; g.textAlign = 'left'; g.fillText('EMPTY TUBE READING: ' + d.I0, 16, 30);
      ro.innerHTML = '<div>Gas in tube<b>' + esc(d.gas) + '</b></div><div>Empty tube<b>' + d.I0 + '</b></div><div>With gas<b>' + d.I + '</b></div>';
    }
    function score() {
      var g = cm.get(); if (!isFinite(g.v)) return finish(o, 3, 0, 'Commit the absorbed share.');
      if (g.u !== '%') return finish(o, 3, 0, 'Units, please: pick %.');
      if (!ch.value) return finish(o, 3, 0, 'Choose whether the gas lets infrared pass or catches it.');
      var tru = d.absorbedShare * 100, e = Math.abs(g.v - tru), kok = ch.value === d.kind, n = 0;
      if (e <= 6) n = 1; if (e <= 3 && kok) n = 2; if (e <= 1 && kok) n = 3;
      tick(o, 'share', e <= 3); tick(o, 'kind', kok);
      return finish(o, 3, n, 'Absorbed share = (' + d.I0 + ' − ' + d.I + ') ÷ ' + d.I0 + ' = ' + tru.toFixed(1) + '%. ' + (d.kind === 'catch' ? d.gas + ' catches infrared.' : d.gas + ' lets almost all infrared pass.') + (kok ? '' : ' Check your choice.'));
    }
    o.act.addEventListener('click', function (e) { var a = e.target.getAttribute('data-a'); if (a === 'score') score(); if (a === 'reset') reset(seed + 1); });
    reset(1); best(o, 3);
    return { reset: function (sd) { reset(sd || 1); }, data: function () { return d; }, score: score,
      answers: function () { return '<p>Absorbed share = (' + d.I0 + ' − ' + d.I + ') ÷ ' + d.I0 + ' = <b>' + (d.absorbedShare * 100).toFixed(1) + '%</b>. The gas <b>' + (d.kind === 'catch' ? 'catches infrared' : 'lets infrared pass') + '</b>.</p>'; },
      solve: function () { cm.set((d.absorbedShare * 100).toFixed(1), '%'); ch.set(d.kind); return score(); } };
  }

  /* ================= IV.4 Mystery Planet (flagship) ================= */
  function S4(box) {
    var o = shell(box, 'Mystery Planet', 'A probe reports a planet around another star: the star’s brightness compared with the Sun, the planet’s distance, its cloud cover, the infrared glow leaving for space, and a lander reading of the surface. Find the albedo and the greenhouse strength, then decide whether liquid water is possible. Sunlight at the planet = 1,361 W/m² × brightness ÷ distance².', '6 to 8 min');
    taskList(o, [['alb', 'Deduce the albedo from the sunlight and the infrared glow: A = 1 − 4F ÷ S.'], ['gh', 'Deduce the greenhouse layers n = (Ts ÷ Teff)⁴ − 1.'], ['water', 'Decide whether liquid water is possible at the surface (0 °C to 100 °C).']]);
    var cv = h('<canvas width="640" height="250" aria-label="Mystery Planet seen from orbit with its star, clouds and infrared glow"></canvas>'); o.l.appendChild(cv);
    var ro = h('<div class="readouts"></div>'); o.l.appendChild(ro);
    var cA, cN, ch, d, seed = 1;
    function reset(sd) { seed = sd || seed; d = K.SV.IV4(seed); clearCommits(o); cA = UI.commit(o.ctrls, 'Albedo', ['none (0 to 1)', '%', 'W/m²'], ''); cN = UI.commit(o.ctrls, 'Greenhouse layers n', ['layers', 'K', '%'], ''); ch = choices(o.ctrls, 'Liquid water at the surface?', [['liquid', 'possible'], ['frozen', 'too cold: frozen'], ['steam', 'too hot: steam']]); draw(); }
    function draw() {
      var g = cv.getContext('2d'), W = cv.width, H = cv.height; bg(g, W, H);
      var sg = g.createRadialGradient(56, 60, 4, 56, 60, 50); sg.addColorStop(0, '#fff6c8'); sg.addColorStop(0.5, d.lum < 0.9 ? '#ffb15a' : '#ffd36b'); sg.addColorStop(1, 'rgba(255,180,60,0)'); g.fillStyle = sg; g.beginPath(); g.arc(56, 60, 50 * Math.sqrt(d.lum), 0, 7); g.fill();
      var cx = 350, cy = 180, R = 100;
      var pg = g.createRadialGradient(cx - 30, cy - 30, 10, cx, cy, R); pg.addColorStop(0, '#6f8fd8'); pg.addColorStop(1, '#16204a'); g.fillStyle = pg; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
      g.fillStyle = 'rgba(255,255,255,' + (0.15 + d.albedo * 0.8).toFixed(2) + ')'; for (var c = 0; c < 6; c++) { g.beginPath(); g.ellipse(cx - 60 + c * 24, cy - 30 + (c % 3) * 30, 28, 9, 0.3, 0, 7); g.fill(); }
      g.strokeStyle = 'rgba(120,230,210,' + Math.min(0.9, 0.2 + d.layers * 0.25).toFixed(2) + ')'; g.lineWidth = 4 + d.layers * 4; g.beginPath(); g.arc(cx, cy, R + 12, 0, 7); g.stroke();
      g.strokeStyle = '#ff8a5a'; g.lineWidth = 3; for (var j = 0; j < 3; j++) { var yy = cy - 50 + j * 50; g.beginPath(); g.moveTo(cx + R + 30, yy); g.lineTo(cx + R + 120, yy - 20); g.stroke(); }
      g.font = 'bold 17px system-ui'; g.textAlign = 'left';
      g.fillStyle = '#ffd36b'; g.fillText('STAR BRIGHTNESS ' + d.lum.toFixed(2) + ' × SUN · DISTANCE ' + d.d.toFixed(2) + ' AU', 16, 300);
      g.fillStyle = '#ff8a5a'; g.fillText('INFRARED GLOW TO SPACE ' + d.glow.toFixed(1) + ' W/m²', 16, 326);
      g.fillStyle = '#dfe7ff'; g.textAlign = 'right'; g.fillText('SURFACE ' + d.ts.toFixed(0) + ' K', W - 16, 326);
      ro.innerHTML = '<div>Star brightness<b>' + d.lum.toFixed(2) + ' × Sun</b></div><div>Distance<b>' + d.d.toFixed(2) + ' AU</b></div><div>Cloud cover<b>' + d.clouds + '%</b></div><div>Infrared glow<b>' + d.glow.toFixed(1) + ' W/m²</b></div><div>Lander surface<b>' + d.ts.toFixed(0) + ' K</b></div>';
    }
    function score() {
      var a = cA.get(), nn = cN.get();
      if (!isFinite(a.v) || !isFinite(nn.v)) return finish(o, 4, 0, 'Commit the albedo and the greenhouse layers.');
      if (!a.u || a.u === 'W/m²') return finish(o, 4, 0, 'Units, please: pick the albedo unit.');
      if (nn.u !== 'layers') return finish(o, 4, 0, 'Units, please: pick layers for n.');
      if (!ch.value) return finish(o, 4, 0, 'Decide whether liquid water is possible.');
      var av = a.u === '%' ? a.v / 100 : a.v;
      var ea = Math.abs(av - d.albedo), en = Math.abs(nn.v - d.layers), wok = ch.value === d.verdict, n = 0;
      var aok = ea <= 0.03, nok = en <= 0.15;
      if (ea <= 0.08 || en <= 0.4) n = 1;
      if (aok && nok) n = 2;
      if (ea <= 0.015 && en <= 0.06 && wok) n = 3;
      tick(o, 'alb', aok); tick(o, 'gh', nok); tick(o, 'water', wok);
      var verd = { liquid: 'liquid water is possible', frozen: 'it is too cold: frozen', steam: 'it is too hot: steam' }[d.verdict];
      return finish(o, 4, n, 'Sunlight at the planet ' + d.S.toFixed(0) + ' W/m². Albedo = 1 − 4 × ' + d.glow.toFixed(1) + ' ÷ ' + d.S.toFixed(0) + ' = ' + d.albedo.toFixed(3) + '. Teff = ' + d.teff.toFixed(0) + ' K, surface ' + d.ts.toFixed(0) + ' K, so n = ' + d.layers.toFixed(2) + ' layers. At ' + fmtC(d.tsC) + ', ' + verd + '.');
    }
    o.act.addEventListener('click', function (e) { var a = e.target.getAttribute('data-a'); if (a === 'score') score(); if (a === 'reset') reset(seed + 1); });
    reset(1); best(o, 4);
    return { reset: function (sd) { reset(sd || 1); }, data: function () { return d; }, score: score,
      answers: function () { return '<p>Sunlight at planet = 1,361 × ' + d.lum.toFixed(2) + ' ÷ ' + d.d.toFixed(2) + '² = <b>' + d.S.toFixed(0) + ' W/m²</b>.<br>Albedo = 1 − 4 × ' + d.glow.toFixed(1) + ' ÷ ' + d.S.toFixed(0) + ' = <b>' + d.albedo.toFixed(3) + '</b>.<br>Teff = <b>' + d.teff.toFixed(1) + ' K</b>; n = (' + d.ts.toFixed(0) + ' ÷ ' + d.teff.toFixed(1) + ')⁴ − 1 = <b>' + d.layers.toFixed(2) + '</b> layers.<br>Surface ' + fmtC(d.tsC) + ': <b>' + ({ liquid: 'liquid water possible', frozen: 'too cold, frozen', steam: 'too hot, steam' }[d.verdict]) + '</b>.</p>'; },
      solve: function () { cA.set(d.albedo.toFixed(3), 'none (0 to 1)'); cN.set(d.layers.toFixed(2), 'layers'); ch.set(d.verdict); return score(); } };
  }

  root.RTPField = root.RTPField || {};
  root.RTPField.mountChapter = function (box, ch, sub) {
    if (ch !== 4) return null;
    var api = [null, S1, S2, S3, S4][sub](box);
    root['RTP_SURVEY_IV' + sub] = api;
    root.RTP_QZ.register({ id: 'ch4-IV' + sub + '-survey', ch: 4, sub: 'IV.' + sub, kind: 'survey', flagship: sub === 4, tab: 'field', answers: api.answers, solve: api.solve, api: api });
    return api;
  };
})(window);
