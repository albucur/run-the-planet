/* Chapter X console · KILL ONE SYSTEM (signature toy).
   Switch off or perturb any of the nine planetary systems (I-IX) and watch the real physical cascade
   across the other eight: coupled status meters, cascade readout, a timeline from days to 100 million years,
   and COMPARE with the previous run. Model in assets/js/ch10lib.js. Canvas labels are 16 px or larger. */
(function (root) {
  'use strict';
  var K = root.RTP_CH10, UI = root.RTPUI, h = UI.h, esc = UI.esc;
  var MODES = { 1: 'Coupled Engine', 2: 'Pillars', 3: 'Clocks', 4: 'Still Open' };
  var LV = ['ON', 'WEAK', 'LOW', 'OFF'];
  function briefText(sub, m) {
    var sp = K.MISSIONS[sub + '-' + m.id], S = K.SYS;
    if (sp.kind === 'count') return 'Switch OFF system ' + S[sp.sys - 1].rn + ' (' + S[sp.sys - 1].short + '), move the timeline to ' + K.TIMES[sp.t].label + ', then commit how many of systems I–VIII are strained (health below 75%). Count the switched-off system too.';
    if (sp.kind === 'compare') return 'BONUS: switch OFF system ' + S[sp.sys - 1].rn + ' (' + S[sp.sys - 1].short + '), press COMPARE, then switch OFF system ' + S[sp.sys2 - 1].rn + ' (' + S[sp.sys2 - 1].short + ') instead. Pick the statement the two cascades support.';
    if (sp.kind === 'open') return (m.id === 'M4' ? 'BONUS: ' : '') + 'Explore the console freely if you like, then pick the question that is still open.';
    return (m.id === 'M4' ? 'BONUS: ' : '') + 'Switch OFF system ' + S[sp.sys - 1].rn + ' (' + S[sp.sys - 1].short + '), move the timeline to ' + K.TIMES[sp.t].label + ' or later, then pick what the cascade shows.';
  }

  function KillOne(box, sub) {
    var M = ['M1', 'M2', 'M3', 'M4'].map(function (id) { var m = K.MISSIONS[sub + '-' + id]; return { id: id, t: m.title, bonus: id === 'M4' }; });
    M.forEach(function (m) { m.b = briefText(sub, m); });
    var mission = M[0];
    var st, prev = null, wrong = 0;
    box.innerHTML = '';
    var top = h('<div></div>'); box.appendChild(top);
    var mb = UI.missionBar(top, M, mission, function (m) { mission = m; setup(); }, function (id) { return root.RTPStore.toyStars(10, sub, id); });
    var brief = h('<div class="brief"></div>'); top.appendChild(brief);
    var grid = h('<div class="toy k1grid"><div class="lcol"></div><div class="rcol"></div></div>'); box.appendChild(grid);
    var lc = grid.querySelector('.lcol'), rc = grid.querySelector('.rcol');
    var cv = h('<canvas width="680" height="440" aria-label="KILL ONE SYSTEM: nine coupled systems in a ring around Earth, with status meters"></canvas>'); lc.appendChild(cv);
    var readout = h('<div class="brief k1read" data-readout aria-live="polite" style="font-size:16px"></div>'); lc.appendChild(readout);
    var sysBox = h('<div class="k1sys" role="group" aria-label="Nine planetary systems" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:4px 0"></div>'); rc.appendChild(sysBox);
    var btns = [];
    K.SYS.forEach(function (s, i) {
      var b = h('<button class="btn k1btn" type="button" data-sys="' + s.id + '" style="font-size:16px;min-height:44px;padding:4px 6px;line-height:1.2;text-align:left"></button>');
      b.onclick = function () { cycle(i); };
      sysBox.appendChild(b); btns.push(b);
    });
    var tl = UI.ctrl(rc, { label: 'Timeline after the switch', min: 0, max: 7, step: 1, value: 0, fmt: function (v) { return K.TIMES[Math.round(v)].label; } }, function (v) { st.t = Math.round(v); draw(); });
    var pickBox = h('<div class="choice k1pick" style="margin:4px 0"></div>'); rc.appendChild(pickBox);
    var countBox = h('<div></div>'); rc.appendChild(countBox);
    var count = null;
    var acts = h('<div class="row"></div>'); rc.appendChild(acts);
    acts.appendChild(h('<button class="btn primary" type="button" data-check>CHECK</button>'));
    acts.appendChild(h('<button class="btn" type="button" data-compare>COMPARE</button>'));
    acts.appendChild(h('<button class="btn ghost" type="button" data-reset>RESET</button>'));
    var fb = h('<div class="feedback info" aria-live="polite">Switch a system, move the timeline, then press CHECK.</div>'); rc.appendChild(fb);
    var cmp = h('<div class="small k1cmp" data-compare-out style="font-size:16px;margin:4px 0"></div>'); lc.appendChild(cmp);

    function spec() { return K.MISSIONS[sub + '-' + mission.id]; }
    function say(cls, msg) { fb.className = 'feedback ' + cls; fb.innerHTML = msg; }
    function cycle(i) {
      st.off[i] = (st.off[i] + 1) % 4;
      if (st.off[i] === 3) st.seen[i + 1] = 1;
      draw();
    }
    function setup() {
      st = { off: [0, 0, 0, 0, 0, 0, 0, 0, 0], t: 0, pick: null, count: null, seen: {} };
      prev = null; wrong = 0; cmp.textContent = '';
      tl.set(0, true);
      var sp = spec();
      brief.innerHTML = '<b>KILL ONE SYSTEM · ' + MODES[sub] + ' · ' + mission.id + ' · ' + esc(mission.t.replace('BONUS: ', '')) + '</b> · ' + briefText(sub, mission);
      pickBox.innerHTML = ''; countBox.innerHTML = ''; count = null;
      if (sp.opts) {
        pickBox.innerHTML = '<div class="small" style="margin-bottom:4px;font-size:16px">' + (sp.kind === 'open' ? 'Which question is still open?' : 'What does the cascade show?') + '</div>';
        sp.opts.forEach(function (op) {
          var b = h('<button class="btn" type="button" aria-pressed="false" style="display:block;width:100%;text-align:left;margin:3px 0;font-size:16px;line-height:1.25"></button>');
          b.textContent = op[1]; b.dataset.v = op[0];
          b.onclick = function () { st.pick = op[0]; syncPick(); };
          pickBox.appendChild(b);
        });
      }
      if (sp.kind === 'count') count = UI.commit(countBox, 'Systems I–VIII strained (below 75%)', [], '');
      say('info', sp.kind === 'open' ? 'Pick the question that is still open, then press CHECK.' : 'Switch a system, move the timeline, then press CHECK.');
      draw();
    }
    function syncPick() { pickBox.querySelectorAll('button').forEach(function (x) { var on = x.dataset.v === st.pick; x.classList.toggle('sel', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); }); }

    function bg(g, W, H) { var b = g.createLinearGradient(0, 0, 0, H); b.addColorStop(0, '#050a1c'); b.addColorStop(1, '#0a1d4a'); g.fillStyle = b; g.fillRect(0, 0, W, H); }
    function col(x, off) { if (off === 3) return '#6b7394'; return x >= 0.9 ? '#8ff0b8' : x >= 0.75 ? '#ffd36b' : x >= 0.45 ? '#ffb347' : '#ff8a6b'; }
    function health() { return K.snapshot(st.off, K.TIMES[st.t].y); }

    function draw() {
      var g = cv.getContext('2d'), W = cv.width, H = cv.height; bg(g, W, H);
      var hh = health();
      var cx = 200, cy = 222, R = 150;
      // links
      for (var i = 0; i < 9; i++) for (var j = 0; j < 9; j++) {
        var w = K.W[i][j]; if (!w || i === 8) continue;
        var a1 = -Math.PI / 2 + i * 2 * Math.PI / 9, a2 = -Math.PI / 2 + j * 2 * Math.PI / 9;
        var x1 = cx + R * Math.cos(a1), y1 = cy + R * Math.sin(a1), x2 = cx + R * Math.cos(a2), y2 = cy + R * Math.sin(a2);
        var active = st.off[i] > 0;
        g.strokeStyle = active ? 'rgba(255,138,107,' + (0.35 + 0.6 * w) + ')' : 'rgba(127,209,255,' + (0.12 + 0.35 * w) + ')';
        g.lineWidth = 1 + 3 * w; g.beginPath(); g.moveTo(x1, y1); g.quadraticCurveTo(cx, cy, x2, y2); g.stroke();
      }
      // Earth
      var eg = g.createRadialGradient(cx - 18, cy - 18, 6, cx, cy, 62);
      eg.addColorStop(0, '#5fb3ff'); eg.addColorStop(1, '#123a7a');
      g.fillStyle = eg; g.beginPath(); g.arc(cx, cy, 60, 0, 7); g.fill();
      g.fillStyle = 'rgba(143,240,184,.55)'; g.beginPath(); g.ellipse(cx - 14, cy - 8, 22, 12, 0.5, 0, 7); g.fill(); g.beginPath(); g.ellipse(cx + 18, cy + 16, 16, 10, -0.3, 0, 7); g.fill();
      g.fillStyle = '#eef2ff'; g.font = 'bold 16px system-ui'; g.textAlign = 'center';
      var killed = []; st.off.forEach(function (l, k) { if (l) killed.push(K.SYS[k].rn + (l === 3 ? ' OFF' : ' ' + LV[l])); });
      g.fillText(K.TIMES[st.t].label, cx, cy + 4);
      // nodes
      for (var n = 0; n < 9; n++) {
        var a = -Math.PI / 2 + n * 2 * Math.PI / 9, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
        g.fillStyle = col(hh[n], st.off[n]); g.beginPath(); g.arc(x, y, 24, 0, 7); g.fill();
        g.lineWidth = 3; g.strokeStyle = st.off[n] ? '#ff8a6b' : 'rgba(238,242,255,.7)'; g.stroke();
        g.fillStyle = '#06102a'; g.font = 'bold 18px system-ui'; g.textAlign = 'center'; g.fillText(K.SYS[n].rn, x, y + 6);
      }
      // meters
      var mx = 392, mw = 190;
      g.textAlign = 'left'; g.fillStyle = '#dfe7ff'; g.font = 'bold 17px system-ui'; g.fillText('COUPLED STATUS', mx, 30);
      for (var q = 0; q < 9; q++) {
        var y0 = 46 + q * 42;
        g.fillStyle = '#eef2ff'; g.font = 'bold 16px system-ui'; g.textAlign = 'left';
        g.fillText(K.SYS[q].rn + ' · ' + K.SYS[q].short, mx, y0 + 14);
        g.fillStyle = 'rgba(220,230,255,.15)'; g.fillRect(mx, y0 + 20, mw, 14);
        g.fillStyle = col(hh[q], st.off[q]); g.fillRect(mx, y0 + 20, mw * hh[q], 14);
        // status sits on the label line, right-aligned, so label + bar + status read as one row
        var lvl = st.off[q];
        g.textAlign = 'right'; g.font = 'bold 16px system-ui';
        g.fillStyle = lvl === 3 ? '#ff8a6b' : (lvl ? '#ffd27a' : '#dfe7ff');
        g.fillText(lvl === 3 ? 'OFF' : Math.round(hh[q] * 100) + '%', mx + mw + 62, y0 + 14);
      }
      // buttons
      btns.forEach(function (b, k) {
        var l = st.off[k];
        b.innerHTML = '<b>' + K.SYS[k].rn + '</b> ' + esc(K.SYS[k].short) + '<br><span style="font-size:16px;color:' + (l ? '#ff8a6b' : '#8ff0b8') + '">' + LV[l] + '</span>';
        b.classList.toggle('sel', !!l); b.setAttribute('aria-pressed', l ? 'true' : 'false');
        b.setAttribute('aria-label', 'System ' + K.SYS[k].rn + ' ' + K.SYS[k].short + ': ' + LV[l] + '. Tap to change.');
      });
      // readout
      var txt;
      if (!killed.length) txt = '<b>ALL NINE SYSTEMS RUNNING.</b> Tap a system to weaken it (WEAK, LOW) or switch it OFF. Then move the timeline.';
      else {
        var parts = [];
        for (var z = 0; z < 9; z++) if (!st.off[z] && hh[z] < 0.9) parts.push(K.SYS[z].rn + ' ' + K.statusWord(hh[z]).toLowerCase() + ' (' + Math.round(hh[z] * 100) + '%)');
        var first = st.off.findIndex(function (l) { return l === 3; });
        txt = '<b>' + killed.join(' · ') + '</b> at ' + K.TIMES[st.t].label + '. ' + (parts.length ? 'Cascade: ' + parts.join(', ') + '.' : 'No other system has moved yet at this time.') +
          ' Strained in I–VIII: ' + K.strained(hh) + '.' + (first >= 0 ? ' ' + K.NOTES[first + 1] : '');
      }
      readout.innerHTML = txt;
    }

    function finish(n, msg) { if (!n) wrong++; else if (wrong && n > 2) n = 2; say(n ? 'ok' : 'bad', msg + (n ? ' <span class="stars">' + UI.stars(n) + '</span>' : '')); if (n && root.RTPCH) root.RTPCH.win(n, { sub: sub, kind: 'toy', mission: mission.id }); if (n) mb.draw(mission); return { pass: n > 0, stars: n }; }
    function check() {
      var sp = spec();
      if (count) { var c = count.get(); st.count = c && isFinite(c.v) ? c.v : null; }
      var ev = K.evaluate(sub + '-' + mission.id, st);
      if (ev.ok) {
        var extra = sp.kind === 'count' ? ' ' + ev.count + ' of systems I–VIII are strained.' : '';
        return finish(3, 'Correct.' + extra + ' ' + (sp.sys && sp.kind !== 'compare' ? K.NOTES[sp.sys] : sp.kind === 'open' ? 'Naming an open question honestly is part of the science.' : 'Cascades run on very different clocks.'));
      }
      if (ev.why === 'kill') return finish(0, 'Switch system ' + K.SYS[sp.sys - 1].rn + ' (' + K.SYS[sp.sys - 1].short + ') fully OFF first. Tap it until it reads OFF.');
      if (ev.why === 'time') return finish(0, 'Move the timeline to ' + K.TIMES[sp.t].label + ' or later so the cascade has time to run.');
      if (ev.why === 'see') return finish(0, 'Switch OFF system ' + K.SYS[sp.sys - 1].rn + ', then system ' + K.SYS[sp.sys2 - 1].rn + ', so you have watched both cascades.');
      if (ev.why === 'count') return finish(0, st.count === null ? 'Commit how many of systems I–VIII are strained (below 75%).' : 'Count again: look at the meters and count every system I–VIII below 75%, including the one switched off.');
      return finish(0, sp.kind === 'open' ? 'Not that one. Look for the question scientists still argue about, not something already settled.' : 'Not quite. Read the meters and the cascade note, and think about how fast each link acts.');
    }
    acts.querySelector('[data-check]').onclick = check;
    acts.querySelector('[data-reset]').onclick = function () { setup(); };
    acts.querySelector('[data-compare]').onclick = function () {
      var hh = health(), label = st.off.map(function (l, k) { return l ? K.SYS[k].rn + ' ' + LV[l] : ''; }).filter(Boolean).join(', ') || 'all running';
      if (prev) {
        var diffs = [];
        for (var i = 0; i < 9; i++) { var d = Math.round(hh[i] * 100) - Math.round(prev.h[i] * 100); if (Math.abs(d) >= 3) diffs.push(K.SYS[i].rn + ' ' + (d > 0 ? '+' : '−') + Math.abs(d)); }
        cmp.innerHTML = '<b>COMPARE</b> with previous run (' + esc(prev.label) + ' at ' + prev.time + '): ' + (diffs.length ? diffs.join(', ') + ' points.' : 'no meter moved by 3 points or more.');
      } else cmp.innerHTML = '<b>COMPARE</b> saved this run (' + esc(label) + '). Change a system and press COMPARE again.';
      prev = { h: hh, label: label, time: K.TIMES[st.t].label };
    };

    setup();
    return {
      mission: function (id) { M.forEach(function (m) { if (m.id === id) { mission = m; mb.draw(m); setup(); } }); },
      state: function () { return JSON.parse(JSON.stringify(st)); },
      kill: function (id, level) { st.off[id - 1] = level === undefined ? 3 : level; if (st.off[id - 1] === 3) st.seen[id] = 1; draw(); },
      time: function (t) { st.t = t; tl.set(t, true); draw(); },
      answers: function () {
        var sp = spec(), sol = K.solution(sub + '-' + mission.id);
        if (sp.kind === 'open') return '<p>Pick: <b>' + esc(sp.opts.filter(function (o) { return o[0] === sp.answer; })[0][1]) + '</b>.</p>';
        if (sp.kind === 'compare') return '<p>Switch OFF ' + K.SYS[sp.sys - 1].rn + ', press COMPARE, switch OFF ' + K.SYS[sp.sys2 - 1].rn + '. Pick: <b>' + esc(sp.opts.filter(function (o) { return o[0] === sp.answer; })[0][1]) + '</b>.</p>';
        var base = 'Switch OFF system <b>' + K.SYS[sp.sys - 1].rn + '</b> and set the timeline to <b>' + K.TIMES[sp.t].label + '</b>. ';
        if (sp.kind === 'count') return '<p>' + base + 'Commit <b>' + sol.count + '</b>.</p>';
        return '<p>' + base + 'Pick: <b>' + esc(sp.opts.filter(function (o) { return o[0] === sp.answer; })[0][1]) + '</b>.</p>';
      },
      solve: function () {
        var sp = spec(), sol = K.solution(sub + '-' + mission.id);
        setup();
        if (sp.kind === 'compare') { st.seen[sp.sys] = 1; st.seen[sp.sys2] = 1; st.off[sp.sys2 - 1] = 3; }
        else st.off = sol.off.slice();
        st.t = sol.t; tl.set(sol.t, true);
        st.pick = sol.pick; syncPick();
        if (count && sol.count !== null) count.set(String(sol.count), '');
        draw();
        return check();
      }
    };
  }

  root.RTPToys = root.RTPToys || {};
  var prevMount = root.RTPToys.mountChapter;
  root.RTPToys.mountChapter = function (box, ch, sb) {
    if (ch !== 10) return prevMount ? prevMount(box, ch, sb) : null;
    var api = KillOne(box, sb);
    root.RTP_KILLONE = api;
    root.RTP_QZ.register({ id: 'ch10-X' + sb, ch: 10, sub: 'X.' + sb, kind: 'toy', toy: 'KILL ONE SYSTEM', mode: MODES[sb], missions: ['M1', 'M2', 'M3', 'M4'], bonus: ['M4'], tab: 'toy', answers: api.answers, solve: api.solve, api: api });
    return api;
  };
})(window);
