/* Chapter VIII Field Surveys. VIII.1 Erratic Detective; VIII.2 Three-Track Rhythm; VIII.3 Bubble & Isotope Log;
   VIII.4 Build the Record (flagship). Generators in assets/js/ch8lib.js. Static drawing only. */
(function (root) {
  'use strict';
  var K = root.RTP_CH8, C = K.C, UI = root.RTPUI, h = UI.h, esc = UI.esc;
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
  function best(o, sub) { o.top.querySelector('.best').textContent = 'best ' + UI.stars(root.RTPStore.fieldStars(8, sub)); }
  function finish(o, sub, n, msg) { o.fb.className = 'feedback ' + (n ? 'ok' : 'bad'); o.fb.innerHTML = msg + (n ? ' <span class="stars">' + UI.stars(n) + '</span>' : ''); if (n) root.RTPCH.win(n, { sub: sub, kind: 'survey' }); best(o, sub); return { pass: n > 0, stars: n }; }
  function clearCommits(o) { o.ctr.querySelectorAll('.commit, .choice').forEach(function (e) { e.remove(); }); }
  function bg(g, W, H) { var b = g.createLinearGradient(0, 0, 0, H); b.addColorStop(0, '#071233'); b.addColorStop(1, '#0a1d4a'); g.fillStyle = b; g.fillRect(0, 0, W, H); }
  function choice(o, label, opts, stack) {
    var w = h('<div class="choice" style="margin:6px 0"><div class="small" style="margin-bottom:4px"></div><div class="row"></div></div>');
    w.querySelector('.small').textContent = label;
    var row = w.querySelector('.row'), api = { value: null };
    if (stack) { row.style.flexDirection = 'column'; row.style.alignItems = 'stretch'; }
    opts.forEach(function (op) { var b = h('<button class="btn" type="button" aria-pressed="false"></button>'); b.textContent = op[1]; b.style.fontSize = '16px'; b.dataset.v = op[0]; b.onclick = function () { api.value = op[0]; sync(); if (api.onchange) api.onchange(); }; row.appendChild(b); });
    function sync() { row.querySelectorAll('button').forEach(function (b) { var on = b.dataset.v === api.value; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); }); }
    api.set = function (v) { api.value = v; sync(); };
    o.ctr.appendChild(w); return api;
  }
  function scoreN(good, tot) { var f = good / tot; return f >= 0.999 ? 3 : f >= 0.66 ? 2 : f >= 0.34 ? 1 : 0; }

  /* VIII.1 Erratic Detective */
  function S1(box) {
    var o = shell(box, 'Erratic Detective', 'Giant boulders lie far from any matching bedrock, and the bedrock is scratched with straight parallel grooves. Decide what carried the boulders and which way the ice flowed.', '3 min');
    tasks(o, [['a', 'Match the boulders to their source bedrock.'], ['b', 'Decide what carried them.'], ['c', 'Read the scratches and give the ice-flow direction.']]);
    var cv = h('<canvas width="640" height="320" aria-label="map with source bedrock in the north, scattered boulders and scratched bedrock"></canvas>'); o.l.appendChild(cv);
    var ro = h('<div class="readouts"></div>'); o.ctr.appendChild(ro);
    var car, flow, d, seed = 1;
    function reset(sd) {
      seed = sd || seed; d = K.SV.VIII1(seed); clearCommits(o);
      car = choice(o, 'What carried the boulders?', [['glacier ice', 'Glacier ice'], ['river', 'A river flood'], ['wind', 'Strong wind'], ['volcano', 'A volcanic blast']]);
      flow = choice(o, 'Which way did the ice flow?', [['north to south', 'North → south'], ['north-east to south-west', 'North-east → south-west'], ['north-west to south-east', 'North-west → south-east'], ['south to north', 'South → north']]);
      o.fb.className = 'feedback info'; o.fb.textContent = 'Work through the tasks, then submit.'; draw();
    }
    function draw() {
      var g = cv.getContext('2d'), W = cv.width, H = cv.height; bg(g, W, H);
      g.fillStyle = '#1c3f2c'; g.fillRect(20, 40, W - 40, H - 60);
      var ang = [Math.PI / 2, Math.PI / 2 - 0.6, Math.PI / 2 + 0.6][d.dirIndex]; // direction of flow on canvas (y down)
      var sx = 320 - Math.cos(ang) * 0, sy = 80;
      // source in the up-ice direction
      var ux = -Math.cos(ang), uy = -Math.sin(ang);
      var srcX = 320 + ux * 0, srcY = 75;
      g.fillStyle = '#6b5a4a'; g.beginPath(); g.moveTo(200, 110); g.lineTo(320, 48); g.lineTo(440, 110); g.closePath(); g.fill();
      g.fillStyle = '#c0504a'; g.fillRect(290, 80, 60, 22);
      g.fillStyle = '#f4f7ff'; g.font = 'bold 16px system-ui'; g.textAlign = 'center'; g.fillText('SOURCE: ' + d.source.toUpperCase(), 320, 130 - 0 + 0 > 0 ? 128 : 0);
      // boulders spread down-ice in a train along the flow direction (v1.10 polish: even spacing, no bottom clamp)
      var dx = Math.cos(ang), dy = Math.sin(ang);
      var nB = d.boulders, y0 = 150, span = 128;
      for (var i = 0; i < nB; i++) {
        var f = nB > 1 ? i / (nB - 1) : 0.5;
        var t = f * span / Math.max(dy, 0.6);
        var off = ((i % 2) ? 1 : -1) * (9 + (i % 3) * 5);
        var bx = 320 + dx * t - dy * off, by = y0 + dy * t + dx * off * 0.6;
        bx = Math.max(50, Math.min(W - 50, bx)); by = Math.max(142, Math.min(H - 34, by));
        g.fillStyle = '#c0504a'; g.beginPath(); g.arc(bx, by, 11, 0, 7); g.fill(); g.strokeStyle = '#f4f7ff'; g.lineWidth = 1.5; g.stroke();
      }
      // striations
      g.strokeStyle = '#ffe28a'; g.lineWidth = 2;
      for (var j = -2; j <= 2; j++) { var ox = -dy * j * 10, oy = dx * j * 10; g.beginPath(); g.moveTo(520 + ox - dx * 30, 230 + oy - dy * 30); g.lineTo(520 + ox + dx * 30, 230 + oy + dy * 30); g.stroke(); }
      g.fillStyle = '#ffe28a'; g.font = 'bold 16px system-ui'; g.textAlign = 'center'; g.fillText('scratches', 520, 285);
      g.fillStyle = '#f4f7ff'; g.textAlign = 'left'; g.fillText('ERRATIC FIELD · ' + d.rock, 30, 30);
      g.textAlign = 'right'; g.fillText('N ↑', W - 30, 30);
      ro.innerHTML = '<div>Boulder rock<b>' + esc(d.rock) + '</b></div><div>Distance from source<b>' + d.distKm + ' km</b></div><div>Boulders found<b>' + d.boulders + '</b></div>';
    }
    function score() {
      if (!car.value || !flow.value) return finish(o, 1, 0, 'Answer both questions first.');
      var good = (car.value === 'glacier ice' ? 1 : 0) + (flow.value === d.dir ? 1 : 0);
      tick(o, 'a', true); tick(o, 'b', car.value === 'glacier ice'); tick(o, 'c', flow.value === d.dir);
      return finish(o, 1, good === 2 ? 3 : good === 1 ? 1 : 0, good + '/2. ' + d.why);
    }
    o.act.onclick = function (e) { var a = e.target.getAttribute('data-a'); if (a === 'score') score(); if (a === 'reset') reset(seed + 1); };
    reset(1); best(o, 1);
    return { reset: reset, data: function () { return d; }, score: score,
      answers: function () { return '<p>Carrier: <b>glacier ice</b>. Ice flow: <b>' + d.dir + '</b>. ' + d.why + '</p>'; },
      solve: function () { car.set('glacier ice'); flow.set(d.dir); return score(); } };
  }

  /* VIII.2 Three-Track Rhythm */
  function S2(box) {
    var o = shell(box, 'Three-Track Rhythm', 'A climate record from seafloor mud rises and falls. Measure the spacing between neighbouring peaks, commit the period in kyr, and name the orbital track.', '4 min');
    tasks(o, [['a', 'Find the peaks.'], ['b', 'Commit the period (spacing between peaks) in kyr.'], ['c', 'Name the orbital track.']]);
    var cv = h('<canvas width="640" height="320" aria-label="climate record curve with peaks over 300 thousand years"></canvas>'); o.l.appendChild(cv);
    var cm, tr, d, seed = 1;
    function reset(sd) {
      seed = sd || seed; d = K.SV.VIII2(seed); clearCommits(o);
      cm = UI.commit(o.ctr, 'Period', ['kyr', 'years'], '');
      tr = choice(o, 'Which orbital track is this?', [['e', 'Eccentricity (~100 kyr)'], ['o', 'Tilt (~41 kyr)'], ['p', 'Precession (~23 kyr)']]);
      draw();
    }
    function draw() {
      var g = cv.getContext('2d'), W = cv.width, H = cv.height; bg(g, W, H);
      var x0 = 50, x1 = 620, yt = 50, yb = 270;
      var X = function (t) { return x0 + t / 300 * (x1 - x0); }, Y = function (v) { return (yt + yb) / 2 - v / 1.4 * (yb - yt) / 2; };
      g.strokeStyle = 'rgba(220,230,255,.3)'; g.strokeRect(x0, yt, x1 - x0, yb - yt);
      g.strokeStyle = 'rgba(220,230,255,.25)'; g.setLineDash([4, 5]);
      for (var t = 0; t <= 300; t += 25) { g.beginPath(); g.moveTo(X(t), yt); g.lineTo(X(t), yb); g.stroke(); }
      g.setLineDash([]);
      g.strokeStyle = '#7fd1ff'; g.lineWidth = 2.5; g.beginPath();
      d.points.forEach(function (p, i) { i ? g.lineTo(X(p[0]), Y(p[1])) : g.moveTo(X(p[0]), Y(p[1])); }); g.stroke();
      g.fillStyle = '#dfe7ff'; g.font = 'bold 16px system-ui'; g.textAlign = 'center';
      for (var t2 = 0; t2 <= 300; t2 += 50) g.fillText(String(t2), X(t2), yb + 22);
      g.fillText('age (kyr)', (x0 + x1) / 2, H - 6);
      g.fillStyle = '#f4f7ff'; g.font = 'bold 18px system-ui'; g.textAlign = 'left'; g.fillText('SEAFLOOR MUD RECORD', 16, 30);
    }
    function score() {
      var g = cm.get(); if (!isFinite(g.v)) return finish(o, 2, 0, 'Commit the period first.');
      if (!tr.value) return finish(o, 2, 0, 'Name the orbital track.');
      var v = g.u === 'years' ? g.v / 1000 : g.v; if (g.u !== 'years' && g.u !== 'kyr') return finish(o, 2, 0, 'Pick kyr or years.');
      var e = Math.abs(v - d.period) / d.period;
      var pOK = e <= 0.08, tOK = tr.value === d.track;
      tick(o, 'a', true); tick(o, 'b', pOK); tick(o, 'c', tOK);
      var n = pOK && tOK ? 3 : (pOK || tOK) ? (e <= 0.2 || tOK ? 2 : 1) : 0;
      return finish(o, 2, n, 'Peaks are spaced about ' + d.period + ' kyr: ' + d.names[d.track] + '. Your period: ' + (isFinite(v) ? v.toFixed(0) : '?') + ' kyr.');
    }
    o.act.onclick = function (e) { var a = e.target.getAttribute('data-a'); if (a === 'score') score(); if (a === 'reset') reset(seed + 1); };
    reset(1); best(o, 2);
    return { reset: reset, data: function () { return d; }, score: score,
      answers: function () { return '<p>Period <b>' + d.period + '</b> kyr: <b>' + d.names[d.track] + '</b>. Peaks near ' + d.peaks.join(', ') + ' kyr.</p>'; },
      solve: function () { cm.set(String(d.period), 'kyr'); tr.set(d.track); return score(); } };
  }

  /* VIII.3 Bubble & Isotope Log */
  function S3(box) {
    var o = shell(box, 'Bubble & Isotope Log', 'An Antarctic ice core: the water-isotope value (δD) records temperature, and trapped bubbles give CO₂. Read the marked layers, find the sudden chill, and decide whether CO₂ and temperature move together.', '5 min');
    tasks(o, [['a', 'Find the layer of the sudden chill.'], ['b', 'Find the most recent marked layer (the warm spell near today).'], ['c', 'Decide whether CO₂ and temperature move together.']]);
    var cv = h('<canvas width="640" height="330" aria-label="ice core records of water isotopes and trapped CO2 over 800 thousand years"></canvas>'); o.l.appendChild(cv);
    var cold, warm, tog, d, seed = 1;
    function reset(sd) {
      seed = sd || seed; d = K.SV.VIII3(seed); clearCommits(o);
      var opts = d.marks.map(function (m) { return [m.id, 'Layer ' + m.id]; });
      cold = choice(o, 'Which marked layer is the sudden chill (the sharp dip soon after the last ice age)?', opts);
      warm = choice(o, 'Which marked layer is the most recent?', opts);
      tog = choice(o, 'Do CO₂ and temperature move together?', [['yes', 'Yes, they rise and fall together'], ['no', 'No, they move in opposite ways']]);
      draw();
    }
    function draw() {
      var g = cv.getContext('2d'), W = cv.width, H = cv.height; bg(g, W, H);
      var x0 = 64, x1 = 624;
      function panel(y0, y1, idx, col, lab, lo, hi) {
        var X = function (a) { return x1 - a / 800 * (x1 - x0); }; // younger (0) on the right
        var Y = function (v) { return y1 - (v - lo) / (hi - lo) * (y1 - y0); };
        g.strokeStyle = 'rgba(220,230,255,.3)'; g.strokeRect(x0, y0, x1 - x0, y1 - y0);
        g.strokeStyle = col; g.lineWidth = 2; g.beginPath();
        d.points.forEach(function (p, i) { i ? g.lineTo(X(p[0]), Y(p[idx])) : g.moveTo(X(p[0]), Y(p[idx])); }); g.stroke();
        g.fillStyle = col; g.font = 'bold 16px system-ui'; g.textAlign = 'left'; g.fillText(lab, x0 + 6, y0 + 18);
        d.marks.forEach(function (m) { var v = idx === 1 ? m.dD : m.co2; g.fillStyle = '#ffd36b'; g.beginPath(); g.arc(X(m.age), Y(v), 5, 0, 7); g.fill(); g.fillStyle = '#ffd36b'; g.textAlign = 'center'; g.font = 'bold 16px system-ui'; g.fillText(m.id, X(m.age), y0 + 36 > 0 ? Math.max(y0 + 14, Y(v) - 9) : 0); });
        return { X: X };
      }
      var p1 = panel(36, 170, 1, '#7fd1ff', 'δD (‰) · temperature proxy', -480, -390);
      panel(190, 300, 2, '#8ff0b8', 'CO₂ from bubbles (ppm)', 180, 300);
      g.fillStyle = '#dfe7ff'; g.font = 'bold 16px system-ui'; g.textAlign = 'center';
      [800, 600, 400, 200, 0].forEach(function (a) { g.fillText(String(a), p1.X(a), 322); });
      g.fillStyle = '#f4f7ff'; g.textAlign = 'left'; g.font = 'bold 18px system-ui'; g.fillText('ANTARCTIC ICE CORE · age (kyr before present)', 16, 26);
    }
    function score() {
      if (!cold.value || !warm.value || !tog.value) return finish(o, 3, 0, 'Answer all three questions first.');
      var good = (cold.value === 'B' ? 1 : 0) + (warm.value === 'A' ? 1 : 0) + (tog.value === 'yes' ? 1 : 0);
      tick(o, 'a', cold.value === 'B'); tick(o, 'b', warm.value === 'A'); tick(o, 'c', tog.value === 'yes');
      var B = d.marks[1];
      return finish(o, 3, good === 3 ? 3 : good === 2 ? 2 : good === 1 ? 1 : 0, good + '/3. The sudden chill is layer B, about ' + Math.round(B.age) + ' kyr ago (δD ' + B.dD.toFixed(0) + '‰, CO₂ ' + B.co2.toFixed(0) + ' ppm). Layer A is the most recent. CO₂ and temperature rise and fall together.');
    }
    o.act.onclick = function (e) { var a = e.target.getAttribute('data-a'); if (a === 'score') score(); if (a === 'reset') reset(seed + 1); };
    reset(1); best(o, 3);
    return { reset: reset, data: function () { return d; }, score: score,
      answers: function () { return '<p>Sudden chill: <b>layer B</b> (~' + Math.round(d.marks[1].age) + ' kyr). Warmest: <b>layer A</b>. CO₂ and temperature: <b>move together</b>.</p>'; },
      solve: function () { cold.set('B'); warm.set('A'); tog.set('yes'); return score(); } };
  }

  /* VIII.4 Build the Record (flagship) */
  var TAGS = [['orbital', 'Orbital'], ['ocean', 'Ocean circulation'], ['other', 'Other']];
  function S4(box) {
    var o = shell(box, 'Build the Record', 'Put an ice core, a seafloor sediment core and the computed orbital curve on one timeline. The sediment depth scale is offset: shift it until its peaks line up. Then tag each marked feature as orbital, ocean circulation or other.', '8 min');
    tasks(o, [['a', 'Cross-calibrate: shift the sediment core until it lines up.'], ['b', 'Tag all five features.']]);
    var cv = h('<canvas width="640" height="330" aria-label="ice core, sediment core and orbital curve on one timeline with five marked features"></canvas>'); o.l.appendChild(cv);
    var sh, tags = {}, d, seed = 1;
    o.ctr.classList.add('s4compact');
    o.r.parentElement.classList.add('s4grid', 's8s4');
    o.l.parentElement.parentElement.appendChild(o.fb); /* v1.10: result line spans the full width under both columns so it clears the bottom bar at 1024x768 */
    function reset(sd) {
      seed = sd || seed; d = K.SV.VIII4(seed); clearCommits(o); tags = {};
      o.ctr.querySelectorAll('.ctrl').forEach(function (e) { e.remove(); });
      sh = UI.ctrl(o.ctr, { label: 'Shift sediment core (kyr)', min: -10, max: 10, step: 1, value: 0, fmt: function (v) { return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(Math.round(v)); } }, function () { draw(); });
      d.feats.forEach(function (f) { tags[f.id] = choice(o, f.id + ' · ' + f.age + ' kyr', TAGS); o.ctr.lastChild.classList.add('s4row'); });
      o.fb.className = 'feedback info'; o.fb.textContent = 'Work through the tasks, then submit.';
      draw();
    }
    function draw() {
      var g = cv.getContext('2d'), W = cv.width, H = cv.height; bg(g, W, H);
      var x0 = 150, x1 = 626, X = function (a) { return x1 - a / 140 * (x1 - x0); };
      var rows = [['ICE CORE', d.ice, '#7fd1ff', 40], ['SEDIMENT', d.sed, '#ffd36b', 135], ['ORBIT', d.orbit, '#b9a4ff', 230]];
      var s = Math.round(sh.value);
      rows.forEach(function (r) {
        var y0 = r[3], hh = 78, Y = function (v) { return y0 + hh / 2 - v / 2.4 * hh / 2; };
        g.strokeStyle = 'rgba(220,230,255,.25)'; g.strokeRect(x0, y0, x1 - x0, hh);
        g.fillStyle = r[2]; g.font = 'bold 16px system-ui'; g.textAlign = 'right'; g.fillText(r[0], x0 - 8, y0 + hh / 2 + 5);
        g.strokeStyle = r[2]; g.lineWidth = 2; g.beginPath();
        r[1].forEach(function (p, i) { var a = r[0] === 'SEDIMENT' ? p[0] + d.shift + s : p[0]; var x = X(a); if (x < x0 - 1 || x > x1 + 1) return; i ? g.lineTo(x, Y(p[1])) : g.moveTo(x, Y(p[1])); }); g.stroke();
      });
      d.feats.forEach(function (f) {
        g.strokeStyle = 'rgba(255,138,107,.8)'; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(X(f.age), 30); g.lineTo(X(f.age), 310); g.stroke(); g.setLineDash([]);
        g.fillStyle = '#ff8a6b'; g.font = 'bold 16px system-ui'; g.textAlign = 'center'; g.fillText(f.id, X(f.age) + (f.id === 'F1' ? -12 : f.id === 'F4' ? 12 : 0), (f.id === 'F2' || f.id === 'F5') ? 14 : 30);
      });
      g.fillStyle = '#dfe7ff'; g.font = 'bold 16px system-ui'; g.textAlign = 'center';
      [140, 105, 70, 35, 0].forEach(function (a) { g.fillText(String(a), X(a), 328); });
      g.textAlign = 'right'; g.fillText('kyr ago', x0 - 8, 20);
    }
    function score() {
      var s = Math.round(sh.value), aligned = s === -d.shift;
      var missing = d.feats.filter(function (f) { return !tags[f.id].value; });
      if (missing.length) return finish(o, 4, 0, 'Tag every feature first (' + missing.map(function (f) { return f.id; }).join(', ') + ' left).');
      var tOK = d.feats.filter(function (f) { return tags[f.id].value === f.tag; }).length;
      var good = tOK + (aligned ? 1 : 0);
      tick(o, 'a', aligned); tick(o, 'b', tOK === 5);
      var n = good === 6 ? 3 : good >= 4 ? 2 : good >= 2 ? 1 : 0;
      var names = { orbital: 'orbital', ocean: 'ocean circulation', other: 'other' };
      return finish(o, 4, n, good + '/6. ' + (aligned ? 'Sediment core aligned.' : 'Sediment core is off by ' + Math.abs(s + d.shift) + ' kyr: shift it until its peaks match the orbital curve.') + ' ' + d.feats.map(function (f) { return f.id + ' ' + names[f.tag]; }).join(', ') + '.');
    }
    o.act.onclick = function (e) { var a = e.target.getAttribute('data-a'); if (a === 'score') score(); if (a === 'reset') reset(seed + 1); };
    reset(1); best(o, 4);
    return { reset: reset, data: function () { return d; }, score: score,
      answers: function () { var names = { orbital: 'orbital', ocean: 'ocean-circulation', other: 'other' }; return '<p>Shift the sediment core by <b>−' + d.shift + '</b> kyr.<br>' + d.feats.map(function (f) { return f.id + ': <b>' + names[f.tag] + '</b>. ' + f.why; }).join('<br>') + '</p>'; },
      solve: function () { sh.set(-d.shift, true); d.feats.forEach(function (f) { tags[f.id].set(f.tag); }); draw(); return score(); } };
  }

  root.RTPField = root.RTPField || {};
  root.RTPField.mountChapter = function (box, ch, sub) {
    if (ch !== 8) return null;
    var api = [null, S1, S2, S3, S4][sub](box);
    root['RTP_SURVEY_VIII' + sub] = api;
    root.RTP_QZ.register({ id: 'ch8-VIII' + sub + '-survey', ch: 8, sub: 'VIII.' + sub, kind: 'survey', flagship: sub === 4, tab: 'field', answers: api.answers, solve: api.solve, api: api });
    return api;
  };
})(window);
