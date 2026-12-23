/* Chapter III Field Surveys. III.1 Rebuild Pangaea (flagship: five continents, four kinds of clue); III.2 Read the Echo; III.3 Measure the Stripes; III.4 Trace the Slab.
   Seeded generators in ch3lib.js (RTP_CH3.SV). Static drawing only: no idle animation. */
(function (root) {
  'use strict';
  var K = root.RTP_CH3, UI = root.RTPUI, h = UI.h, esc = UI.esc, D2R = Math.PI / 180;
  function shell(box, title, brief, mins) {
    box.innerHTML = '';
    var top = h('<div><div class="row" style="justify-content:space-between"><div><div class="kicker">FIELD SURVEY · ' + mins + '</div><h2>' + esc(title) + '</h2></div><div class="stars best" aria-label="best stars"></div></div><div class="brief">' + brief + '</div></div>');
    box.appendChild(top);
    var grid = h('<div class="toy"><div class="lcol"></div><div class="rcol"></div></div>'); box.appendChild(grid);
    var o = { top: top, l: grid.querySelector('.lcol'), r: grid.querySelector('.rcol') };
    o.tasks = h('<ol class="small" style="padding-left:1.2em;margin:4px 0 8px"></ol>'); o.r.appendChild(o.tasks);
    o.ctrls = h('<div></div>'); o.r.appendChild(o.ctrls);
    o.act = h('<div class="row"><button class="btn primary" data-a="score">SUBMIT SURVEY</button><button class="btn ghost" data-a="reset">NEW SITE</button></div>'); o.r.appendChild(o.act);
    o.fb = h('<div class="feedback info" aria-live="polite">Work through the tasks, then submit.</div>'); o.r.appendChild(o.fb);
    return o;
  }
  function setFb(o, k, m) { o.fb.className = 'feedback ' + k; o.fb.innerHTML = m; }
  function taskList(o, items) { o.tasks.innerHTML = items.map(function (t) { return '<li data-t="' + t[0] + '">' + t[1] + ' <span class="tick"></span></li>'; }).join(''); }
  function tick(o, id, ok) { var li = o.tasks.querySelector('[data-t="' + id + '"] .tick'); if (li) li.textContent = ok ? '✔' : ''; }
  function best(o, sub) { o.top.querySelector('.best').textContent = 'best ' + UI.stars(root.RTPStore.fieldStars(3, sub)); }
  function finish(o, sub, st, msg) { setFb(o, st ? 'ok' : 'bad', msg + (st ? ' <span class="stars">' + UI.stars(st) + '</span>' : '')); if (st) root.RTPCH.win(st, { sub: sub, kind: 'survey' }); best(o, sub); return { stars: st }; }
  function xy(cv, ev) { var r = cv.getBoundingClientRect(); return { x: (ev.clientX - r.left) * cv.width / r.width, y: (ev.clientY - r.top) * cv.height / r.height }; }
  function bg(g, W, H) { var b = g.createLinearGradient(0, 0, 0, H); b.addColorStop(0, '#071233'); b.addColorStop(1, '#0a1d4a'); g.fillStyle = b; g.fillRect(0, 0, W, H); }

  /* ================= III.1 Rebuild Pangaea (flagship) ================= */
  var CLUES = { SA: { fossil: 'Mesosaurus' }, AF: { fossil: 'Mesosaurus' }, IN: { fossil: 'Glossopteris' }, AN: { fossil: 'Glossopteris' }, AU: { fossil: 'Glossopteris' } };
  var COL = { SA: '#d9a441', AF: '#3fb8a8', IN: '#c8703f', AN: '#8fb4ff', AU: '#b58cff' };
  function S1(box) {
    var o = shell(box, 'Rebuild Pangaea', 'Five continents, four kinds of clue: matching fossils, matching rock belts, glacial scratches and magnetic latitude. Drag each continent and rotate it until every clue lines up. Contradictions are flagged live: a clue that disagrees turns red.', '6 to 8 min');
    taskList(o, [['move', 'Drag each continent toward its place in Pangaea.'], ['rot', 'Rotate the selected continent with the rotate buttons so its clues point the right way.'], ['clues', 'Make all four clue types agree (the clue panel shows ✔ or ✘ live).'], ['submit', 'Submit when no contradiction is flagged.']]);
    var cv = h('<canvas width="640" height="420" aria-label="Rebuild Pangaea: drag and rotate five continents" style="touch-action:none"></canvas>'); o.l.appendChild(cv);
    var clue = h('<div class="readouts" data-clues></div>'); o.l.appendChild(clue);
    var ro = h('<div class="readouts"></div>'); o.ctrls.appendChild(ro);
    var rotRow = h('<div class="row" style="margin:6px 0"><button class="btn" type="button" data-r="-15">↺ 15°</button><button class="btn" type="button" data-r="-5">↺ 5°</button><button class="btn" type="button" data-r="5">5° ↻</button><button class="btn" type="button" data-r="15">15° ↻</button></div>');
    o.ctrls.appendChild(rotRow);
    var d, st, seed = 1, drag = null;
    function reset(sd) { seed = sd || seed; d = K.SV.III1(seed); st = { pose: K.clone(d.start), sel: 'SA' }; draw(); }
    function centroid(c) { var sx = 0, sy = 0; c.shape.forEach(function (p) { sx += p[0]; sy += p[1]; }); return { x: sx / c.shape.length, y: sy / c.shape.length }; }
    function world(c, pose, p) { var ce = centroid(c), a = pose.r * D2R, x = p[0] - ce.x, y = p[1] - ce.y; return { x: pose.x + x * Math.cos(a) - y * Math.sin(a), y: pose.y + x * Math.sin(a) + y * Math.cos(a) }; }
    function hit(p) { var b = null; d.conts.forEach(function (c) { var q = st.pose[c.id], dd = Math.hypot(p.x - q.x, p.y - q.y); if (dd < 85 && (!b || dd < b.d)) b = { id: c.id, d: dd }; }); return b && b.id; }
    var VS = 420 / 600, VOX = (640 - 640 * VS) / 2;   /* v1.4: board scaled to fit above the footer; fonts counter-scaled to keep their size */
    function bxy(e) { var p = xy(cv, e); return { x: (p.x - VOX) / VS, y: p.y / VS }; }
    cv.addEventListener('pointerdown', function (e) { var p = bxy(e), id = hit(p); if (!id) return; st.sel = id; drag = { id: id, dx: p.x - st.pose[id].x, dy: p.y - st.pose[id].y }; try { cv.setPointerCapture(e.pointerId); } catch (x) { } draw(); });
    cv.addEventListener('pointermove', function (e) { if (!drag) return; var p = bxy(e); st.pose[drag.id].x = Math.max(20, Math.min(620, p.x - drag.dx)); st.pose[drag.id].y = Math.max(20, Math.min(580, p.y - drag.dy)); draw(); });
    cv.addEventListener('pointerup', function () { drag = null; });
    rotRow.addEventListener('click', function (e) { var b = e.target.closest('[data-r]'); if (!b) return; st.pose[st.sel].r += +b.getAttribute('data-r'); draw(); });
    function angDiff(a, b) { return Math.abs(((a - b) % 360 + 540) % 360 - 180); }
    function errors() { return d.conts.map(function (c) { var p = st.pose[c.id], t = d.target[c.id]; return { id: c.id, pos: Math.hypot(p.x - t.x, p.y - t.y), rot: angDiff(p.r, t.r) }; }); }
    function clueState() {
      var er = errors(), out = { fossil: true, belt: true, ice: true, mag: true };
      er.forEach(function (e) { if (e.pos > d.tolPos) { out.fossil = false; out.belt = false; } if (e.rot > d.tolRot) { out.ice = false; out.mag = false; out.belt = false; } });
      return out;
    }
    function draw() {
      var g = cv.getContext('2d'); bg(g, cv.width, cv.height); g.save(); g.translate(VOX, 0); g.scale(VS, VS);
      var W = 640, H = 600;
      g.strokeStyle = 'rgba(90,140,220,.10)'; for (var y = 30; y < H; y += 30) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
      d.conts.forEach(function (c) { var t = d.target[c.id]; g.save(); g.setLineDash([6, 5]); g.strokeStyle = 'rgba(255,211,107,.6)'; g.lineWidth = 2; g.beginPath(); c.shape.forEach(function (p, i) { var w = world(c, t, p); i ? g.lineTo(w.x, w.y) : g.moveTo(w.x, w.y); }); g.closePath(); g.stroke(); g.restore(); });
      var cs = clueState();
      d.conts.forEach(function (c) {
        var p = st.pose[c.id];
        g.beginPath(); c.shape.forEach(function (q, i) { var w = world(c, p, q); i ? g.lineTo(w.x, w.y) : g.moveTo(w.x, w.y); }); g.closePath();
        g.fillStyle = COL[c.id]; g.globalAlpha = 0.88; g.fill(); g.globalAlpha = 1;
        g.lineWidth = st.sel === c.id ? 4 : 2; g.strokeStyle = st.sel === c.id ? '#ffffff' : 'rgba(255,255,255,.5)'; g.stroke();
        g.save(); g.translate(p.x, p.y); g.rotate(p.r * D2R);
        g.strokeStyle = cs.ice ? '#e8f4ff' : '#ff5d73'; g.lineWidth = 2.5;
        for (var s = -1; s <= 1; s++) { g.beginPath(); g.moveTo(s * 7 - 4, 16); g.lineTo(s * 7 + 4, 30); g.stroke(); }
        g.strokeStyle = cs.mag ? '#9ff0c8' : '#ff5d73'; g.fillStyle = g.strokeStyle; g.lineWidth = 2.5;
        g.beginPath(); g.moveTo(0, 14); g.lineTo(0, -6); g.stroke(); g.beginPath(); g.moveTo(0, -12); g.lineTo(-5, -3); g.lineTo(5, -3); g.closePath(); g.fill();
        g.restore();
        var ab = (20 + p.r) * D2R; g.strokeStyle = cs.belt ? '#ffe08a' : '#ff5d73'; g.lineWidth = 4; g.beginPath(); g.moveTo(p.x - Math.cos(ab) * 24, p.y - 22 - Math.sin(ab) * 24); g.lineTo(p.x + Math.cos(ab) * 24, p.y - 22 + Math.sin(ab) * 24); g.stroke();
        g.fillStyle = '#0a1230'; g.font = 'bold ' + Math.round(16 / VS) + 'px system-ui'; g.textAlign = 'center'; g.fillText(c.id, p.x, p.y + 5);
        g.fillStyle = cs.fossil ? '#f4f7ff' : '#ffb3bf'; g.font = 'bold ' + Math.round(16 / VS) + 'px system-ui'; (function () { var ce = centroid(c), bot = Math.max.apply(null, c.shape.map(function (q) { return q[1]; })) - ce.y; var ly = p.y + bot + 20; g.save(); g.lineWidth = 4 / VS; g.strokeStyle = 'rgba(6,11,31,.9)'; g.strokeText(CLUES[c.id].fossil, p.x, ly); g.fillText(CLUES[c.id].fossil, p.x, ly); g.restore(); })();
      });
      g.fillStyle = '#dfe7ff'; g.font = 'bold ' + Math.round(18 / VS) + 'px system-ui'; g.textAlign = 'left'; g.fillText('REBUILD PANGAEA · dashed gold = target outlines', 16, 26);
      var names = { fossil: 'Matching fossils', belt: 'Rock belts', ice: 'Glacial scratches', mag: 'Magnetic latitude' };
      clue.innerHTML = Object.keys(names).map(function (k) { return '<div>' + names[k] + '<b style="color:' + (cs[k] ? '#7ee0a8' : '#ff5d73') + '">' + (cs[k] ? '✔ lines up' : '✘ contradiction') + '</b></div>'; }).join('');
      var er = errors(), worst = Math.max.apply(null, er.map(function (e) { return e.pos; })), wr = Math.max.apply(null, er.map(function (e) { return e.rot; }));
      ro.innerHTML = '<div>Selected<b>' + d.conts.filter(function (c) { return c.id === st.sel; })[0].name + '</b></div><div>Worst position miss<b>' + Math.round(worst) + '</b></div><div>Worst rotation miss<b>' + Math.round(wr) + '°</b></div>';
      tick(o, 'move', worst <= d.tolPos * 2); tick(o, 'rot', wr <= d.tolRot); tick(o, 'clues', cs.fossil && cs.belt && cs.ice && cs.mag);
      g.restore();
    }
    function score() {
      var er = errors(), worst = Math.max.apply(null, er.map(function (e) { return e.pos; })), wr = Math.max.apply(null, er.map(function (e) { return e.rot; }));
      var n = 0;
      if (worst <= d.tolPos * 2.2 && wr <= d.tolRot * 2.5) n = 1;
      if (worst <= d.tolPos * 1.5 && wr <= d.tolRot * 1.6) n = 2;
      if (worst <= d.tolPos && wr <= d.tolRot) n = 3;
      tick(o, 'submit', n > 0);
      return finish(o, 1, n, n ? 'Pangaea rebuilt: fossils, rock belts, glacial scratches and magnetic latitudes agree. Worst miss ' + Math.round(worst) + ', rotation ' + Math.round(wr) + '°.' : 'Contradictions remain: worst position miss ' + Math.round(worst) + ', rotation miss ' + Math.round(wr) + '°. Line up all four clues.');
    }
    o.act.addEventListener('click', function (e) { var a = e.target.getAttribute('data-a'); if (a === 'score') score(); if (a === 'reset') reset(seed + 1); });
    reset(1); best(o, 1);
    return { reset: function (sd) { reset(sd || 1); }, data: function () { return d; }, score: score,
      answers: function () { return '<p>Place each continent on its dashed gold outline with rotation 0°: ' + d.conts.map(function (c) { var t = d.target[c.id]; return c.id + ' (' + t.x + ', ' + t.y + ')'; }).join(', ') + '.</p>'; },
      solve: function () { st.pose = K.clone(d.target); draw(); return score(); } };
  }

  /* ================= III.2 Read the Echo ================= */
  function S2(box) {
    var o = shell(box, 'Read the Echo', 'An echo sounder times the round trip of a sound pulse. Depth = sound speed × echo time ÷ 2, with sound at 1,500 m/s in seawater. Find the depth of the marked ping, then tap the rift valley: the deep notch on the ridge crest.', '3 to 4 min');
    taskList(o, [['depth', 'Commit the depth of the marked ping in metres.'], ['rift', 'Tap the profile where the rift valley sits.']]);
    var cv = h('<canvas width="640" height="420" aria-label="echo-sounding depth profile across the Mid-Atlantic Ridge" style="touch-action:none"></canvas>'); o.l.appendChild(cv);
    var ro = h('<div class="readouts"></div>'); o.ctrls.appendChild(ro);
    var cm, d, st, seed = 1;
    function reset(sd) { seed = sd || seed; d = K.SV.III2(seed); st = { rift: -1 }; o.ctrls.querySelectorAll('.commit').forEach(function (e) { e.remove(); }); cm = UI.commit(o.ctrls, 'Depth of marked ping', ['m', 'km', 's'], ''); draw(); }
    var L = 60, T = 40, PW = 550, PH = 320;
    function px(i) { return L + i / 40 * PW; }
    function py(dep) { return T + (dep - 1500) / 5000 * PH; }
    cv.addEventListener('pointerdown', function (e) { var p = xy(cv, e); var i = Math.round((p.x - L) / PW * 40); if (i < 0 || i > 40) return; st.rift = i; draw(); });
    function draw() {
      var g = cv.getContext('2d'), W = cv.width, H = cv.height; bg(g, W, H);
      g.strokeStyle = '#2c3d78'; g.strokeRect(L, T, PW, PH);
      g.fillStyle = '#a8b3d8'; g.font = '16px system-ui'; g.textAlign = 'right';
      [2000, 3000, 4000, 5000, 6000].forEach(function (v) { g.fillText(String(v), L - 6, py(v) + 5); g.strokeStyle = 'rgba(90,140,220,.15)'; g.beginPath(); g.moveTo(L, py(v)); g.lineTo(L + PW, py(v)); g.stroke(); });
      g.beginPath(); d.prof.forEach(function (p, i) { i ? g.lineTo(px(p.i), py(p.depth)) : g.moveTo(px(p.i), py(p.depth)); }); g.lineTo(L + PW, T + PH); g.lineTo(L, T + PH); g.closePath(); g.fillStyle = 'rgba(60,90,150,.55)'; g.fill();
      g.beginPath(); d.prof.forEach(function (p, i) { i ? g.lineTo(px(p.i), py(p.depth)) : g.moveTo(px(p.i), py(p.depth)); }); g.strokeStyle = '#9fd3ff'; g.lineWidth = 3; g.stroke();
      var pk = d.prof[d.probe]; g.fillStyle = '#ffd36b'; g.beginPath(); g.arc(px(pk.i), py(pk.depth), 8, 0, 7); g.fill();
      g.font = 'bold 16px system-ui'; g.textAlign = 'center'; g.fillText('ping ' + pk.t.toFixed(2) + ' s', px(pk.i), py(pk.depth) - 14);
      if (st.rift >= 0) { g.strokeStyle = '#ff8a3a'; g.lineWidth = 3; g.beginPath(); g.moveTo(px(st.rift), T); g.lineTo(px(st.rift), T + PH); g.stroke(); }
      g.fillStyle = '#dfe7ff'; g.font = 'bold 18px system-ui'; g.textAlign = 'left'; g.fillText('ECHO-SOUNDING PROFILE · MID-ATLANTIC RIDGE', L, 26);
      ro.innerHTML = '<div>Marked ping echo time<b>' + d.probeT.toFixed(2) + ' s</b></div><div>Rift tapped at<b>' + (st.rift < 0 ? 'none' : 'sample ' + st.rift) + '</b></div>';
    }
    function score() {
      var g = cm.get(); if (!isFinite(g.v)) return finish(o, 2, 0, 'Commit the depth first.');
      var v = g.v; if (g.u === 'km') v *= 1000; if (!g.u || g.u === 's') return finish(o, 2, 0, 'Units, please: pick m.');
      var e = Math.abs(v - d.probeDepth) / d.probeDepth, rok = Math.abs(st.rift - d.riftAt) <= 1, n = 0;
      if (e <= 0.10) n = 1; if (e <= 0.05 && rok) n = 2; if (e <= 0.02 && rok) n = 3;
      tick(o, 'depth', e <= 0.05); tick(o, 'rift', rok);
      return finish(o, 2, n, 'Depth = 1,500 m/s × ' + d.probeT.toFixed(2) + ' s ÷ 2 ≈ ' + Math.round(d.probeDepth) + ' m. ' + (rok ? 'Rift valley found.' : 'The rift valley is the deep notch on the crest.'));
    }
    o.act.addEventListener('click', function (e) { var a = e.target.getAttribute('data-a'); if (a === 'score') score(); if (a === 'reset') reset(seed + 1); });
    reset(1); best(o, 2);
    return { reset: function (sd) { reset(sd || 1); }, data: function () { return d; }, score: score,
      answers: function () { return '<p>Depth = 1,500 × ' + d.probeT.toFixed(3) + ' ÷ 2 = <b>' + Math.round(d.probeDepth) + ' m</b>. Rift valley at sample <b>' + d.riftAt + '</b>.</p>'; },
      solve: function () { cm.set(String(Math.round(d.probeDepth)), 'm'); st.rift = d.riftAt; draw(); return score(); } };
  }

  /* ================= III.3 Measure the Stripes ================= */
  function S3(box) {
    var o = shell(box, 'Measure the Stripes', 'A normal-polarity stripe on one side of the ridge is a stretch of seafloor made during one normal interval. Half-spreading rate = stripe width ÷ duration. Commit the half-spreading rate in cm/yr.', '3 min');
    taskList(o, [['read', 'Read the stripe width and the duration it records.'], ['rate', 'Commit the half-spreading rate.']]);
    var cv = h('<canvas width="640" height="380" aria-label="magnetic stripes mirrored across a mid-ocean ridge"></canvas>'); o.l.appendChild(cv);
    var ro = h('<div class="readouts"></div>'); o.ctrls.appendChild(ro);
    var cm, d, seed = 1;
    function reset(sd) { seed = sd || seed; d = K.SV.III3(seed); o.ctrls.querySelectorAll('.commit').forEach(function (e) { e.remove(); }); cm = UI.commit(o.ctrls, 'Half-spreading rate', ['cm/yr', 'km/Myr', 'm/yr'], ''); draw(); }
    function draw() {
      var g = cv.getContext('2d'), W = cv.width, H = cv.height; bg(g, W, H);
      var cx = W / 2, top = 80, hh = 200, wpx = 32;
      for (var i = -8; i <= 8; i++) { if (i === 0) continue; g.fillStyle = Math.abs(i) % 2 ? '#cfe6ff' : '#1d2f6b'; g.fillRect(cx + (i < 0 ? i * wpx : (i - 1) * wpx), top, wpx - 2, hh); }
      g.fillStyle = '#ff8a3a'; g.fillRect(cx - 4, top - 10, 8, hh + 20);
      g.strokeStyle = '#ffd36b'; g.lineWidth = 3; g.beginPath(); g.moveTo(cx + wpx, top + hh + 22); g.lineTo(cx + 2 * wpx - 2, top + hh + 22); g.stroke();
      g.fillStyle = '#ffd36b'; g.font = 'bold 18px system-ui'; g.textAlign = 'center'; g.fillText('width ' + d.width.toFixed(1) + ' km', cx + 1.5 * wpx, top + hh + 48);
      g.fillStyle = '#dfe7ff'; g.textAlign = 'left'; g.font = 'bold 18px system-ui'; g.fillText('MAGNETIC STRIPES · mirrored about the ridge', 16, 30);
      g.font = '17px system-ui'; g.fillText('This stripe records ' + d.dur.toFixed(1) + ' million years', 16, 58);
      ro.innerHTML = '<div>Stripe width<b>' + d.width.toFixed(1) + ' km</b></div><div>Duration recorded<b>' + d.dur.toFixed(1) + ' Myr</b></div>';
    }
    function score() {
      var g = cm.get(); if (!isFinite(g.v)) return finish(o, 3, 0, 'Commit the rate first.');
      var v = g.v; if (g.u === 'km/Myr') v = v / 10; if (g.u === 'm/yr') v = v * 100; if (!g.u) return finish(o, 3, 0, 'Units, please: pick cm/yr.');
      var e = Math.abs(v - d.half) / d.half, n = e <= 0.03 ? 3 : e <= 0.08 ? 2 : e <= 0.2 ? 1 : 0;
      tick(o, 'read', true); tick(o, 'rate', n > 0);
      return finish(o, 3, n, 'Half-spreading rate = ' + d.width.toFixed(1) + ' km ÷ ' + d.dur.toFixed(1) + ' Myr = ' + d.half.toFixed(2) + ' cm/yr (1 km/Myr = 0.1 cm/yr).');
    }
    o.act.addEventListener('click', function (e) { var a = e.target.getAttribute('data-a'); if (a === 'score') score(); if (a === 'reset') reset(seed + 1); });
    reset(1); best(o, 3);
    return { reset: function (sd) { reset(sd || 1); }, data: function () { return d; }, score: score,
      answers: function () { return '<p>Half-spreading rate = ' + d.width.toFixed(1) + ' km ÷ ' + d.dur.toFixed(1) + ' Myr = <b>' + d.half.toFixed(2) + ' cm/yr</b>.</p>'; },
      solve: function () { cm.set(d.half.toFixed(2), 'cm/yr'); draw(); return score(); } };
  }

  /* ================= III.4 Trace the Slab ================= */
  function S4(box) {
    var o = shell(box, 'Trace the Slab', 'Earthquakes near a trench start shallow and get deeper inland: they trace the sinking slab. Slab dip: tan(dip) = depth ÷ distance from the trench. Set the gold line onto the quakes and commit the dip in degrees.', '3 to 4 min');
    taskList(o, [['line', 'Move the dip slider so the gold line passes through the deep earthquakes.'], ['dip', 'Commit the slab dip.']]);
    var cv = h('<canvas width="640" height="420" aria-label="cross-section of a subduction zone with deep earthquakes"></canvas>'); o.l.appendChild(cv);
    var ro = h('<div class="readouts"></div>'); o.ctrls.appendChild(ro);
    var cm, cD, d, st, seed = 1;
    function reset(sd) { seed = sd || seed; d = K.SV.III4(seed); st = { dip: 10 }; o.ctrls.querySelectorAll('.ctrl,.commit').forEach(function (e) { e.remove(); });
      cD = UI.ctrl(o.ctrls, { label: 'Dip line', min: 5, max: 80, step: 1, value: 10, unit: '°', fmt: function (v) { return v.toFixed(0); } }, function (v) { st.dip = v; draw(); });
      cm = UI.commit(o.ctrls, 'Slab dip', ['°', 'rad'], ''); draw(); }
    function draw() {
      var g = cv.getContext('2d'), W = cv.width, H = cv.height; bg(g, W, H);
      var L = 50, T = 40, PW = 560, PH = 340, sx = PW / 700, sy = PH / 750, x0 = L + 220 * sx, y0 = T + 30;
      g.fillStyle = '#12305e'; g.fillRect(L, T, PW, PH);
      g.fillStyle = '#6b4a2a'; g.fillRect(x0, T, L + PW - x0, 30);
      g.strokeStyle = '#2c3d78'; g.strokeRect(L, T, PW, PH);
      var ang = st.dip * D2R; g.strokeStyle = '#ffd36b'; g.lineWidth = 3; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + Math.cos(ang) * 460 * sx, y0 + Math.sin(ang) * 460 * sy); g.stroke();
      d.pts.forEach(function (p) { g.fillStyle = '#ff5d73'; g.beginPath(); g.arc(x0 + p.dist * sx, y0 + p.depth * sy, 6, 0, 7); g.fill(); });
      g.fillStyle = '#dfe7ff'; g.font = 'bold 18px system-ui'; g.textAlign = 'left'; g.fillText('SUBDUCTION ZONE · earthquakes deepen inland', L, 26);
      ro.innerHTML = '<div>Dip line<b>' + st.dip.toFixed(0) + '°</b></div><div>Deepest quake<b>' + d.pts[d.pts.length - 1].depth + ' km</b></div>';
      tick(o, 'line', Math.abs(st.dip - d.dip) <= 4);
    }
    function score() {
      var g = cm.get(); if (!isFinite(g.v)) return finish(o, 4, 0, 'Commit the dip.');
      var v = g.v; if (g.u === 'rad') v = v / D2R; if (!g.u) return finish(o, 4, 0, 'Units, please: pick °.');
      var e = Math.abs(v - d.dip), el = Math.abs(st.dip - d.dip), n = 0;
      if (e <= 8) n = 1; if (e <= 4 && el <= 6) n = 2; if (e <= 2 && el <= 3) n = 3;
      tick(o, 'dip', n > 0);
      return finish(o, 4, n, 'Slab dip ≈ ' + d.dip + '°. Deep quakes trace the sinking plate.');
    }
    o.act.addEventListener('click', function (e) { var a = e.target.getAttribute('data-a'); if (a === 'score') score(); if (a === 'reset') reset(seed + 1); });
    reset(1); best(o, 4);
    return { reset: function (sd) { reset(sd || 1); }, data: function () { return d; }, score: score,
      answers: function () { return '<p>Slab dip = <b>' + d.dip + '°</b> (tan dip = depth ÷ distance).</p>'; },
      solve: function () { st.dip = d.dip; cD.set(d.dip, true); cm.set(String(d.dip), '°'); draw(); return score(); } };
  }

  root.RTPField = root.RTPField || {};
  root.RTPField.mountChapter = function (box, ch, sub) {
    if (ch !== 3) return null;
    var api = [null, S1, S2, S3, S4][sub](box);
    root['RTP_SURVEY_III' + sub] = api;
    root.RTP_QZ.register({ id: 'ch3-III' + sub + '-survey', ch: 3, sub: 'III.' + sub, kind: 'survey', flagship: sub === 1, tab: 'field', answers: api.answers, solve: api.solve, api: api });
    return api;
  };
})(window);
