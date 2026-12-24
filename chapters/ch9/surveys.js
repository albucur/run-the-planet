/* Chapter IX Field Surveys. IX.1 Who Changed the Land; IX.2 Read the Old Winters; IX.3 Lead, Bubbles and Lags;
   IX.4 Size the Error Bar (flagship). Canvas labels are 16 px or larger. */
(function (root) {
  'use strict';
  var K = root.RTP_CH9, UI = root.RTPUI, h = UI.h, esc = UI.esc;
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
  function best(o, sub) { o.top.querySelector('.best').textContent = 'best ' + UI.stars(root.RTPStore.fieldStars(9, sub)); }
  function finish(o, sub, n, msg) { o.fb.className = 'feedback ' + (n ? 'ok' : 'bad'); o.fb.innerHTML = msg + (n ? ' <span class="stars">' + UI.stars(n) + '</span>' : ''); if (n && root.RTPCH) root.RTPCH.win(n, { sub: sub, kind: 'survey' }); best(o, sub); return { pass: n > 0, stars: n }; }
  function clearCommits(o) { o.ctr.querySelectorAll('.commit, .choice').forEach(function (e) { e.remove(); }); }
  function bg(g, W, H) { var b = g.createLinearGradient(0, 0, 0, H); b.addColorStop(0, '#071233'); b.addColorStop(1, '#0a1d4a'); g.fillStyle = b; g.fillRect(0, 0, W, H); }
  function choice(o, label, opts, stack) {
    var w = h('<div class="choice" style="margin:6px 0"><div class="small" style="margin-bottom:4px"></div><div class="row"></div></div>');
    w.querySelector('.small').textContent = label;
    var row = w.querySelector('.row'), api = { value: null };
    if (stack) { row.style.flexDirection = 'column'; row.style.alignItems = 'stretch'; }
    opts.forEach(function (op) { var b = h('<button class="btn" type="button" aria-pressed="false"></button>'); b.textContent = op[1]; b.style.fontSize = '16px'; b.dataset.v = op[0]; b.onclick = function () { api.value = op[0]; sync(); }; row.appendChild(b); });
    function sync() { row.querySelectorAll('button').forEach(function (b) { var on = b.dataset.v === api.value; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); }); }
    api.set = function (v) { api.value = v; sync(); };
    o.ctr.appendChild(w); return api;
  }
  function tagRow(o, label, opts) {
    var w = h('<div class="choice" style="margin:4px 0"><div class="small" style="margin-bottom:2px"></div><div class="row"></div></div>');
    w.querySelector('.small').textContent = label;
    var row = w.querySelector('.row'), api = { value: null };
    opts.forEach(function (op) { var b = h('<button class="btn" type="button" aria-pressed="false" style="font-size:16px;min-height:44px"></button>'); b.textContent = op[1]; b.dataset.v = op[0]; b.onclick = function () { api.value = op[0]; sync(); }; row.appendChild(b); });
    function sync() { row.querySelectorAll('button').forEach(function (b) { var on = b.dataset.v === api.value; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); }); }
    api.set = function (v) { api.value = v; sync(); };
    o.ctr.appendChild(w); return api;
  }
  function rng(seed) { return root.RTP_CH1.rng(seed); }
  function scoreN(good, tot) { var f = good / tot; return f >= 0.999 ? 3 : f >= 0.66 ? 2 : f >= 0.34 ? 1 : 0; }
  function info(o) { o.fb.className = 'feedback info'; o.fb.textContent = 'Work through the tasks, then submit.'; }

  /* IX.1 Who Changed the Land */
  var LAND = [
    { id: 'A', name: 'Megafauna bones vanish', tag: 'human', why: 'Giant animals disappear within a few thousand years of people arriving; hunting, fire and climate are still weighed.' },
    { id: 'B', name: 'Charcoal layers rise', tag: 'human', why: 'More charcoal in lake mud records more burning, including deliberate fire-stick burning.' },
    { id: 'C', name: 'Tree pollen drops, grass rises', tag: 'human', why: 'Forest clearing for fields, ships and grazing shifts pollen from trees to grasses and crops.' },
    { id: 'D', name: 'Lead rises in ice', tag: 'human', why: 'Roman smelting sent lead dust to Greenland, frozen into the ice.' },
    { id: 'E', name: 'Glacial scratches on bedrock', tag: 'natural', why: 'Straight scratches are cut by rocks dragged under moving ice.' },
    { id: 'F', name: 'Volcanic ash layer', tag: 'natural', why: 'Ash layers come from eruptions, not from people.' }
  ];
  function S1(box) {
    var o = shell(box, 'Who Changed the Land', 'Six traces from digs, lake mud and ice. Tag each one as a sign of human change or a natural process, then decide what the set shows about the time before factories.', '4 min');
    tasks(o, [['a', 'Tag all six traces.'], ['b', 'Decide what the set shows about the time before factories.']]);
    var cv = h('<canvas width="640" height="330" aria-label="six evidence traces labelled A to F"></canvas>'); o.l.appendChild(cv);
    var tags = {}, concl, seed = 1, order;
    function reset(sd) {
      seed = sd || seed; clearCommits(o); tags = {};
      var R = rng(seed); order = LAND.slice(); for (var i = order.length - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)); var t = order[i]; order[i] = order[j]; order[j] = t; }
      order.forEach(function (f, i) { tags[f.id] = tagRow(o, String.fromCharCode(65 + i) + ' · ' + f.name, [['human', 'Human change'], ['natural', 'Natural process']]); });
      concl = choice(o, 'What does the set show?', [['before', 'People changed land, animals and air long before factories'], ['none', 'People changed nothing before factories'], ['all', 'Every trace is made by people']], true);
      info(o); draw();
    }
    function draw() {
      var g = cv.getContext('2d'), W = cv.width, H = cv.height; bg(g, W, H);
      g.fillStyle = '#f4f7ff'; g.font = 'bold 18px system-ui'; g.textAlign = 'left'; g.fillText('TRACES FROM THE RECORD', 16, 30);
      (order || LAND).forEach(function (f, i) {
        var y = 56 + i * 44;
        g.fillStyle = 'rgba(127,209,255,.12)'; g.fillRect(16, y, W - 32, 38);
        g.fillStyle = '#ffd36b'; g.font = 'bold 18px system-ui'; g.fillText(String.fromCharCode(65 + i), 28, y + 26);
        g.fillStyle = '#eef2ff'; g.font = 'bold 17px system-ui'; g.fillText(f.name, 60, y + 26);
      });
    }
    function score() {
      var good = 0; order.forEach(function (f) { if (tags[f.id].value === f.tag) good++; });
      var cOK = concl.value === 'before';
      tick(o, 'a', good === 6); tick(o, 'b', cOK);
      if (!concl.value || order.some(function (f) { return !tags[f.id].value; })) return finish(o, 1, 0, 'Tag every trace and choose what the set shows first.');
      var n = scoreN(good + (cOK ? 1 : 0), 7);
      return finish(o, 1, n, good + ' of 6 traces tagged correctly. ' + (cOK ? 'Right: people changed land, animals and air long before factories.' : 'Look again: four of the traces are human changes from long before factories.') + ' ' + order.map(function (f, i) { return String.fromCharCode(65 + i) + ': ' + f.why; }).join(' '));
    }
    o.act.onclick = function (e) { var a = e.target.getAttribute('data-a'); if (a === 'score') score(); if (a === 'reset') reset(seed + 1); };
    reset(1); best(o, 1);
    return { reset: reset, score: score, answers: function () { return '<p>' + order.map(function (f, i) { return String.fromCharCode(65 + i) + ' ' + f.name + ': <b>' + (f.tag === 'human' ? 'human change' : 'natural process') + '</b>'; }).join('<br>') + '<br>Conclusion: <b>people changed land, animals and air long before factories</b>.</p>'; },
      solve: function () { order.forEach(function (f) { tags[f.id].set(f.tag); }); concl.set('before'); return score(); } };
  }

  /* IX.2 Read the Old Winters */
  var WINT = [
    { id: 'Green Sahara', tag: 'orbit', why: 'Orbital cycles strengthened northern summers and the monsoon.' },
    { id: 'Medieval Norse Greenland', tag: 'mixed', why: 'A regional warm period; causes are mixed and debated.' },
    { id: 'Thames Frost Fairs', tag: 'mixed', why: 'Little Ice Age cold: solar minima, volcanoes and ocean changes are all discussed.' },
    { id: 'Winter 1783–84 (Laki)', tag: 'volcano', why: 'The Laki fissure released sulphur gases for eight months.' },
    { id: '1816 Year Without a Summer', tag: 'volcano', why: 'Tambora erupted in 1815.' }
  ];
  var DOPT = [['volcano', 'Volcano'], ['orbit', 'Orbit'], ['mixed', 'Mixed / debated']];
  function S2(box) {
    var o = shell(box, 'Read the Old Winters', 'Five records from human history. Match each to its likely main driver: volcano, orbit, or mixed and debated.', '4 min');
    tasks(o, [['a', 'Match all five records to a driver.']]);
    var cv = h('<canvas width="640" height="320" aria-label="timeline of Holocene records"></canvas>'); o.l.appendChild(cv);
    var tags = {}, seed = 1, order;
    function reset(sd) {
      seed = sd || seed; clearCommits(o); tags = {};
      var R = rng(seed); order = WINT.slice(); for (var i = order.length - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)); var t = order[i]; order[i] = order[j]; order[j] = t; }
      order.forEach(function (f) { tags[f.id] = tagRow(o, f.id, DOPT); });
      info(o); draw();
    }
    function draw() {
      var g = cv.getContext('2d'), W = cv.width, H = cv.height; bg(g, W, H);
      g.fillStyle = '#f4f7ff'; g.font = 'bold 18px system-ui'; g.textAlign = 'left'; g.fillText('RECORDS FROM HUMAN HISTORY', 16, 30);
      var x0 = 60, x1 = 610, y = 170;
      g.strokeStyle = 'rgba(220,230,255,.4)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke();
      var pts = [[7000, 'Green Sahara'], [1000, 'Norse'], [350, 'Frost Fairs'], [167, 'Laki'], [134, '1816']];
      var X = function (a) { return x0 + (Math.log10(8000) - Math.log10(a + 50)) / (Math.log10(8000) - Math.log10(50)) * (x1 - x0); };
      pts.forEach(function (p, i) { var x = X(p[0]); g.fillStyle = '#7fd1ff'; g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); g.fillStyle = '#eef2ff'; g.font = 'bold 16px system-ui'; g.textAlign = 'center'; g.fillText(p[1], x, y + (i % 2 ? 44 : -18)); });
      g.fillStyle = '#dfe7ff'; g.font = 'bold 16px system-ui'; g.textAlign = 'center'; g.fillText('older ← years before 1950 (log scale) → recent', (x0 + x1) / 2, H - 14);
    }
    function score() {
      if (order.some(function (f) { return !tags[f.id].value; })) return finish(o, 2, 0, 'Match every record first.');
      var good = order.filter(function (f) { return tags[f.id].value === f.tag; }).length;
      tick(o, 'a', good === 5);
      return finish(o, 2, scoreN(good, 5), good + ' of 5 matched. ' + WINT.map(function (f) { return f.id + ': ' + f.why; }).join(' '));
    }
    o.act.onclick = function (e) { var a = e.target.getAttribute('data-a'); if (a === 'score') score(); if (a === 'reset') reset(seed + 1); };
    reset(1); best(o, 2);
    return { reset: reset, score: score, answers: function () { var nm = { volcano: 'volcano', orbit: 'orbit', mixed: 'mixed / debated' }; return '<p>' + WINT.map(function (f) { return f.id + ': <b>' + nm[f.tag] + '</b>. ' + f.why; }).join('<br>') + '</p>'; },
      solve: function () { WINT.forEach(function (f) { tags[f.id].set(f.tag); }); return score(); } };
  }

  /* IX.3 Lead, Bubbles and Lags */
  function S3(box) {
    var o = shell(box, 'Lead, Bubbles and Lags', 'Read the Greenland lead profile, then read a deglaciation in an Antarctic core: commit the lag in centuries and say which curve leads.', '5 min');
    tasks(o, [['a', 'Identify the Roman lead rise and the twentieth-century spike.'], ['b', 'Commit the lag between temperature and CO₂ (centuries).'], ['c', 'Say which curve leads coming out of the ice age.']]);
    var cv = h('<canvas width="640" height="340" aria-label="lead profile and ice-core temperature and CO2 curves"></canvas>'); o.l.appendChild(cv);
    var lead, cm, who, seed = 1, lagC;
    function reset(sd) {
      seed = sd || seed; clearCommits(o);
      var R = rng(seed); lagC = [6, 8, 10][Math.floor(R() * 3)];
      lead = choice(o, 'Which reading of the lead profile is right?', [['both', 'A small Roman rise, then a much larger twentieth-century spike that falls after phase-out'], ['roman', 'Only a Roman rise; nothing later'], ['flat', 'Lead stayed constant throughout']], true);
      cm = UI.commit(o.ctr, 'Lag', ['centuries', 'years'], '');
      who = choice(o, 'Coming out of the ice age, which leads?', [['temp', 'Temperature leads'], ['co2', 'CO₂ leads'], ['same', 'They move exactly together']]);
      info(o); draw();
    }
    function draw() {
      var g = cv.getContext('2d'), W = cv.width, H = cv.height; bg(g, W, H);
      g.fillStyle = '#f4f7ff'; g.font = 'bold 18px system-ui'; g.textAlign = 'left'; g.fillText('LEAD IN GREENLAND ICE', 16, 26);
      var x0 = 50, x1 = 620;
      function X(y) { return x0 + (y + 500) / 2510 * (x1 - x0); }
      g.strokeStyle = '#c9b8ff'; g.lineWidth = 2.4; g.beginPath();
      for (var y = -500; y <= 2010; y += 5) { var v = 1 + 6 * Math.exp(-Math.pow(y / 160, 2)); if (y > 1800) v += 3 * (y - 1800) / 150; var sp = 60 * Math.exp(-Math.pow((y - 1971) / 15, 2)); if (y > 1990) sp *= Math.exp(-(y - 1990) / 6); var yy = 140 - (v + sp) * 1.5; y === -500 ? g.moveTo(X(y), yy) : g.lineTo(X(y), yy); }
      g.stroke();
      g.fillStyle = '#dfe7ff'; g.font = 'bold 16px system-ui'; g.textAlign = 'center'; [-500, 0, 1000, 2000].forEach(function (y) { g.fillText(y < 0 ? '500 BCE' : String(y), X(y), 160); });
      // ice core
      g.fillStyle = '#f4f7ff'; g.font = 'bold 18px system-ui'; g.textAlign = 'left'; g.fillText('ANTARCTIC CORE · LEAVING AN ICE AGE', 16, 192);
      var k0 = 22, k1 = 8, yt = 205, yb = 310;
      var KX = function (k) { return x0 + (k0 - k) / (k0 - k1) * (x1 - x0); };
      function temp(k) { return 1 / (1 + Math.exp((k - 17) * 1.2)); }
      function co2(k) { return 1 / (1 + Math.exp((k - (17 - lagC / 10)) * 1.2)); }
      [['t', temp, '#ff8a6b'], ['c', co2, '#8ff0b8']].forEach(function (s) { g.strokeStyle = s[2]; g.lineWidth = 2.6; g.beginPath(); for (var k = k0; k >= k1; k -= 0.1) { var yy = yb - s[1](k) * (yb - yt); k === k0 ? g.moveTo(KX(k), yy) : g.lineTo(KX(k), yy); } g.stroke(); });
      g.fillStyle = '#ff8a6b'; g.font = 'bold 16px system-ui'; g.textAlign = 'left'; g.fillText('temperature', x0 + 6, yt + 14);
      g.fillStyle = '#8ff0b8'; g.fillText('CO₂', x0 + 120, yt + 14);
      g.fillStyle = '#dfe7ff'; g.textAlign = 'center'; [22, 18, 14, 10].forEach(function (k) { g.fillText(String(k), KX(k), yb + 20); });
      g.fillText('thousands of years ago →', (x0 + x1) / 2, H - 4);
    }
    function score() {
      var g = cm.get();
      if (!lead.value || !who.value || !isFinite(g.v)) return finish(o, 3, 0, 'Answer all three parts first.');
      var v = g.u === 'years' ? g.v / 100 : g.v; if (g.u !== 'years' && g.u !== 'centuries') return finish(o, 3, 0, 'Pick centuries or years.');
      var a = lead.value === 'both', b = Math.abs(v - lagC) <= 1.5, c = who.value === 'temp';
      tick(o, 'a', a); tick(o, 'b', b); tick(o, 'c', c);
      var good = (a ? 1 : 0) + (b ? 1 : 0) + (c ? 1 : 0);
      return finish(o, 3, good === 3 ? 3 : good === 2 ? 2 : good === 1 ? 1 : 0, good + '/3. The lag drawn is about ' + lagC + ' centuries; temperature rises first, and CO₂ follows as warming oceans release gas.');
    }
    o.act.onclick = function (e) { var a = e.target.getAttribute('data-a'); if (a === 'score') score(); if (a === 'reset') reset(seed + 1); };
    reset(1); best(o, 3);
    return { reset: reset, score: score, answers: function () { return '<p>Lead: <b>a small Roman rise, then a much larger twentieth-century spike that falls after phase-out</b>.<br>Lag: <b>' + lagC + '</b> centuries.<br>Leader: <b>temperature</b>.</p>'; },
      solve: function () { lead.set('both'); cm.set(lagC, 'centuries'); who.set('temp'); return score(); } };
  }

  /* IX.4 Size the Error Bar (flagship) */
  function S4(box) {
    var o = shell(box, 'Size the Error Bar', 'Compare a 72-hour storm-track cone with a century-scale ensemble fan. Commit the 2125 spread of the fan, decide which forecast leans more on assumptions that cannot be checked soon, and name sources of uncertainty.', '6 min');
    tasks(o, [['a', 'Commit the spread of the ensemble fan in 2125 (°C).'], ['b', 'Decide which forecast depends more on assumptions that cannot be checked for a long time.'], ['c', 'Pick two sources of uncertainty for the century-scale fan.']]);
    var cv = h('<canvas width="640" height="330" aria-label="storm-track cone over 72 hours and ensemble fan to 2125"></canvas>'); o.l.appendChild(cv);
    var cm, which, src = {}, seed = 1, lo, hi;
    var SRC = [['cloud', 'Cloud feedbacks'], ['ocean', 'Ocean heat uptake'], ['future', 'Future emissions and choices'], ['paint', 'The colour of the chart']];
    function reset(sd) {
      seed = sd || seed; clearCommits(o); src = {};
      var R = rng(seed); lo = Math.round((2.6 + R() * 0.6) * 10) / 10; hi = Math.round((lo + 1.8 + R() * 1.2) * 10) / 10;
      cm = UI.commit(o.ctr, '2125 spread', ['°C', 'K'], '');
      which = choice(o, 'Which depends more on assumptions that cannot be checked for a long time?', [['fan', 'The century-scale fan'], ['cone', 'The 72-hour cone'], ['same', 'Both equally']], true);
      SRC.forEach(function (s) { src[s[0]] = tagRow(o, s[1] + ' — a source of century-scale uncertainty?', [['yes', 'Yes'], ['no', 'No']]); });
      info(o); draw();
    }
    function draw() {
      var g = cv.getContext('2d'), W = cv.width, H = cv.height; bg(g, W, H);
      g.fillStyle = '#f4f7ff'; g.font = 'bold 18px system-ui'; g.textAlign = 'left'; g.fillText('72-HOUR STORM CONE', 16, 26);
      g.fillStyle = 'rgba(127,209,255,.25)'; g.beginPath(); g.moveTo(40, 90); g.lineTo(300, 50); g.lineTo(300, 130); g.closePath(); g.fill();
      g.strokeStyle = '#7fd1ff'; g.lineWidth = 2; g.beginPath(); g.moveTo(40, 90); g.lineTo(300, 90); g.stroke();
      g.fillStyle = '#dfe7ff'; g.font = 'bold 16px system-ui'; g.textAlign = 'center'; g.fillText('0 h', 40, 150); g.fillText('72 h', 300, 150);
      g.fillStyle = '#f4f7ff'; g.font = 'bold 18px system-ui'; g.textAlign = 'left'; g.fillText('ENSEMBLE FAN TO 2125', 330, 26);
      var x0 = 350, x1 = 620, yb = 300, yt = 160;
      g.fillStyle = 'rgba(143,240,184,.22)'; g.beginPath(); g.moveTo(x0, 250); g.lineTo(x1, yt + (7 - hi) * 18); g.lineTo(x1, yt + (7 - lo) * 18 + 20); g.closePath(); g.fill();
      g.strokeStyle = '#8ff0b8'; g.lineWidth = 2; g.beginPath(); g.moveTo(x0, 250); g.lineTo(x1, yt + (7 - hi) * 18); g.stroke(); g.beginPath(); g.moveTo(x0, 250); g.lineTo(x1, yt + (7 - lo) * 18 + 20); g.stroke();
      g.fillStyle = '#eef2ff'; g.font = 'bold 16px system-ui'; g.textAlign = 'right';
      g.fillText(hi.toFixed(1) + ' °C', x1 - 8, yt + (7 - hi) * 18 - 9); g.fillText(lo.toFixed(1) + ' °C', x1 - 8, yt + (7 - lo) * 18 + 20 + 19);
      g.fillStyle = '#dfe7ff'; g.textAlign = 'center'; g.fillText('2025', x0, yb + 18); g.fillText('2125', x1 - 10, yb + 18);
    }
    function score() {
      var g = cm.get();
      if (!isFinite(g.v) || !which.value || SRC.some(function (s) { return !src[s[0]].value; })) return finish(o, 4, 0, 'Complete all three parts first.');
      if (g.u !== '°C' && g.u !== 'K') return finish(o, 4, 0, 'Pick °C or K.');
      var spread = Math.round((hi - lo) * 10) / 10;
      var a = Math.abs(g.v - spread) <= 0.15, b = which.value === 'fan';
      var c = ['cloud', 'ocean', 'future'].filter(function (k) { return src[k].value === 'yes'; }).length + (src.paint.value === 'no' ? 1 : 0);
      tick(o, 'a', a); tick(o, 'b', b); tick(o, 'c', c === 4);
      var good = (a ? 1 : 0) + (b ? 1 : 0) + c;
      var n = good >= 6 ? 3 : good >= 4 ? 2 : good >= 2 ? 1 : 0;
      return finish(o, 4, n, good + '/6. The fan spans ' + hi.toFixed(1) + ' − ' + lo.toFixed(1) + ' = ' + spread.toFixed(1) + ' °C. A 72-hour cone can be checked within days; a century-scale fan leans on cloud feedbacks, ocean heat uptake and future choices that take far longer to test.');
    }
    o.act.onclick = function (e) { var a = e.target.getAttribute('data-a'); if (a === 'score') score(); if (a === 'reset') reset(seed + 1); };
    reset(1); best(o, 4);
    return { reset: reset, score: score, answers: function () { return '<p>Spread: <b>' + (Math.round((hi - lo) * 10) / 10).toFixed(1) + '</b> °C.<br>Depends more on long-untested assumptions: <b>the century-scale fan</b>.<br>Sources: cloud feedbacks <b>yes</b>, ocean heat uptake <b>yes</b>, future emissions and choices <b>yes</b>, chart colour <b>no</b>.</p>'; },
      solve: function () { cm.set((Math.round((hi - lo) * 10) / 10).toFixed(1), '°C'); which.set('fan'); ['cloud', 'ocean', 'future'].forEach(function (k) { src[k].set('yes'); }); src.paint.set('no'); return score(); } };
  }

  root.RTPField = root.RTPField || {};
  var prev = root.RTPField.mountChapter;
  root.RTPField.mountChapter = function (box, ch, sub) {
    if (ch !== 9) return prev ? prev(box, ch, sub) : null;
    var api = [null, S1, S2, S3, S4][sub](box);
    root['RTP_SURVEY_IX' + sub] = api;
    root.RTP_QZ.register({ id: 'ch9-IX' + sub + '-survey', ch: 9, sub: 'IX.' + sub, kind: 'survey', flagship: sub === 4, tab: 'field', answers: api.answers, solve: api.solve, api: api });
    return api;
  };
})(window);
