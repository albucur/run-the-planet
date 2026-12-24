/* Chapter X Field Surveys. X.1 Match the Links; X.2 Trace the Cascade; X.3 Order the Clocks;
   X.4 Settled or Still Open (flagship). Canvas labels are 16 px or larger. */
(function (root) {
  'use strict';
  var UI = root.RTPUI, h = UI.h, esc = UI.esc;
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
  function best(o, sub) { o.top.querySelector('.best').textContent = 'best ' + UI.stars(root.RTPStore.fieldStars(10, sub)); }
  function finish(o, sub, n, msg) { o.fb.className = 'feedback ' + (n ? 'ok' : 'bad'); o.fb.innerHTML = msg + (n ? ' <span class="stars">' + UI.stars(n) + '</span>' : ''); if (n && root.RTPCH) root.RTPCH.win(n, { sub: sub, kind: 'survey' }); best(o, sub); return { pass: n > 0, stars: n }; }
  function clearCommits(o) { o.ctr.querySelectorAll('.commit, .choice').forEach(function (e) { e.remove(); }); }
  function bg(g, W, H) { var b = g.createLinearGradient(0, 0, 0, H); b.addColorStop(0, '#071233'); b.addColorStop(1, '#0a1d4a'); g.fillStyle = b; g.fillRect(0, 0, W, H); }
  function choice(o, label, opts, stack) {
    var w = h('<div class="choice" style="margin:6px 0"><div class="small" style="margin-bottom:4px;font-size:16px"></div><div class="row"></div></div>');
    w.querySelector('.small').textContent = label;
    var row = w.querySelector('.row'), api = { value: null };
    if (stack) { row.style.flexDirection = 'column'; row.style.alignItems = 'stretch'; }
    opts.forEach(function (op) { var b = h('<button class="btn" type="button" aria-pressed="false"></button>'); b.textContent = op[1]; b.style.fontSize = '16px'; b.dataset.v = op[0]; b.onclick = function () { api.value = op[0]; sync(); }; row.appendChild(b); });
    function sync() { row.querySelectorAll('button').forEach(function (b) { var on = b.dataset.v === api.value; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); }); }
    api.set = function (v) { api.value = v; sync(); };
    o.ctr.appendChild(w); return api;
  }
  function rng(seed) { return root.RTP_CH1.rng(seed); }
  function shuffle(R, a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function scoreN(good, tot) { var f = good / tot; return f >= 0.999 ? 3 : f >= 0.66 ? 2 : f >= 0.34 ? 1 : 0; }
  function info(o) { o.fb.className = 'feedback info'; o.fb.textContent = 'Work through the tasks, then submit.'; }
  function wrap(g, text, x, y, maxW, lh) {
    var words = text.split(' '), line = '', yy = y;
    words.forEach(function (w) { var t = line ? line + ' ' + w : w; if (g.measureText(t).width > maxW && line) { g.fillText(line, x, yy); line = w; yy += lh; } else line = t; });
    g.fillText(line, x, yy); return yy;
  }

  /* generic matcher: rows with option buttons */
  function matcher(title, brief, mins, list, opts, concl, sub, heading, explainTail) {
    return function (box) {
      var o = shell(box, title, brief, mins);
      var tl = [['a', 'Match every row.']]; if (concl) tl.push(['b', 'Answer the closing question.']);
      tasks(o, tl);
      var cv = h('<canvas width="640" height="' + (70 + list.length * 46) + '" aria-label="' + esc(heading) + '"></canvas>'); o.l.appendChild(cv);
      var tags = {}, seed = 1, order, cq = null;
      function reset(sd) {
        seed = sd || seed; clearCommits(o); tags = {};
        order = shuffle(rng(seed), list);
        order.forEach(function (f, i) { tags[f.id] = choice(o, String.fromCharCode(65 + i) + ' · ' + f.name, opts, false); });
        if (concl) cq = choice(o, concl.q, concl.opts, true);
        info(o); draw();
      }
      function draw() {
        var g = cv.getContext('2d'), W = cv.width, H = cv.height; bg(g, W, H);
        g.fillStyle = '#f4f7ff'; g.font = 'bold 18px system-ui'; g.textAlign = 'left'; g.fillText(heading, 16, 30);
        (order || list).forEach(function (f, i) {
          var y = 48 + i * 46;
          g.fillStyle = 'rgba(127,209,255,.12)'; g.fillRect(16, y, W - 32, 40);
          g.fillStyle = '#ffd36b'; g.font = 'bold 18px system-ui'; g.fillText(String.fromCharCode(65 + i), 28, y + 26);
          g.fillStyle = '#eef2ff'; g.font = 'bold 17px system-ui'; wrap(g, f.name, 60, y + 26, W - 80, 18);
        });
      }
      function score() {
        if (order.some(function (f) { return !tags[f.id].value; }) || (concl && !cq.value)) return finish(o, sub, 0, 'Answer every part first.');
        var good = order.filter(function (f) { return tags[f.id].value === f.tag; }).length;
        var cOK = !concl || cq.value === concl.answer;
        tick(o, 'a', good === list.length); if (concl) tick(o, 'b', cOK);
        var n = scoreN(good + (concl ? (cOK ? 1 : 0) : 0), list.length + (concl ? 1 : 0));
        var nm = {}; opts.forEach(function (x) { nm[x[0]] = x[1]; });
        return finish(o, sub, n, good + ' of ' + list.length + ' matched. ' + (concl ? (cOK ? 'Closing answer right. ' : 'Check the closing answer again. ') : '') + list.map(function (f) { return f.name + ': ' + nm[f.tag] + '. ' + f.why; }).join(' ') + (explainTail ? ' ' + explainTail : ''));
      }
      o.act.onclick = function (e) { var a = e.target.getAttribute('data-a'); if (a === 'score') score(); if (a === 'reset') reset(seed + 1); };
      reset(1); best(o, sub);
      return { reset: reset, score: score,
        answers: function () { var nm = {}; opts.forEach(function (x) { nm[x[0]] = x[1]; }); return '<p>' + order.map(function (f, i) { return String.fromCharCode(65 + i) + ' ' + esc(f.name) + ': <b>' + esc(nm[f.tag]) + '</b>'; }).join('<br>') + (concl ? '<br>' + esc(concl.q) + ' <b>' + esc(concl.opts.filter(function (x) { return x[0] === concl.answer; })[0][1]) + '</b>' : '') + '</p>'; },
        solve: function () { order.forEach(function (f) { tags[f.id].set(f.tag); }); if (concl) cq.set(concl.answer); return score(); } };
    };
  }

  var S1 = matcher('Match the Links', 'Six links between planetary systems. Match each link to the system that supplies it.', '4 min', [
    { id: 'heat', name: 'Heat escaping the core keeps the liquid outer core stirring', tag: 'I', why: 'The dynamo needs convection driven by heat leaving the core.' },
    { id: 'shield', name: 'The magnetic field deflects much of the solar wind', tag: 'II', why: 'The dynamo makes the field.' },
    { id: 'volc', name: 'Volcanoes return buried carbon to the air', tag: 'III', why: 'Plate tectonics drives volcanism.' },
    { id: 'rain', name: 'Rain weathers rock and draws CO₂ down, faster when warm', tag: 'V', why: 'That is the carbon-silicate thermostat.' },
    { id: 'ozone', name: 'Oxygen from life built the ozone layer', tag: 'VI', why: 'Photosynthesis released the oxygen.' },
    { id: 'ice', name: 'Ice reflects sunlight, so more ice brings more cooling', tag: 'VIII', why: 'The ice-albedo feedback.' }
  ], [['I', 'I · Interior heat'], ['II', 'II · Dynamo'], ['III', 'III · Tectonics'], ['V', 'V · Thermostat'], ['VI', 'VI · Oxygen & ozone'], ['VIII', 'VIII · Ice & orbits']],
  { q: 'What do these links show?', opts: [['one', 'The nine systems form one coupled engine'], ['sep', 'Each system runs on its own'], ['none', 'Links between systems are too weak to matter']], answer: 'one' }, 1, 'LINKS BETWEEN SYSTEMS');

  var S2 = matcher('Trace the Cascade', 'Four systems are switched off. Match each to the cascade that follows.', '4 min', [
    { id: 'atm', name: 'System IV switched off: the atmosphere', tag: 'fast', why: 'Pressure and the greenhouse effect vanish within days to years.' },
    { id: 'oz', name: 'System VI switched off: oxygen and ozone', tag: 'uv', why: 'Ultraviolet light reaches the surface within years.' },
    { id: 'circ', name: 'System VII switched off: circulation', tag: 'poles', why: 'Heat stays in the tropics and the poles cool over decades to centuries.' },
    { id: 'plates', name: 'System III switched off: plate tectonics', tag: 'supply', why: 'Over millions of years volcanoes stop supplying CO₂ while weathering keeps removing it.' }
  ], [['fast', 'Surface water lost within days to years'], ['uv', 'Ultraviolet light reaches the surface within years'], ['poles', 'Poles cool over decades to centuries'], ['supply', 'Thermostat runs short of CO₂ over millions of years']],
  { q: 'What decides how fast a cascade runs?', opts: [['clock', 'The response time of each link in the chain'], ['size', 'The size of the console button'], ['alpha', 'The alphabetical order of the systems']], answer: 'clock' }, 2, 'SWITCHED-OFF SYSTEMS');

  var S3 = matcher('Order the Clocks', 'Five planetary processes. Match each to its typical timescale.', '4 min', [
    { id: 'weather', name: 'A passing weather system', tag: 'days', why: 'Weather changes over days.' },
    { id: 'conveyor', name: 'A shift in deep ocean circulation', tag: 'cent', why: 'Deep circulation adjusts over decades to centuries, and abrupt jumps can happen within decades.' },
    { id: 'sheets', name: 'Growth and retreat of ice sheets', tag: 'kyr', why: 'Ice sheets respond over thousands of years, paced by orbital cycles.' },
    { id: 'thermo', name: 'The carbon-silicate thermostat rebalancing CO₂', tag: 'myr', why: 'Weathering and volcanism balance over hundreds of thousands to millions of years.' },
    { id: 'mantle', name: 'Mantle overturn and supercontinent cycles', tag: 'hmyr', why: 'The mantle and continents rearrange over hundreds of millions of years.' }
  ], [['days', 'Days'], ['cent', 'Decades to centuries'], ['kyr', 'Thousands of years'], ['myr', 'Hundreds of thousands to millions of years'], ['hmyr', 'Hundreds of millions of years']],
  { q: 'Why does single-dial thinking fail?', opts: [['couple', 'Fast and slow loops answer each other across these timescales'], ['ok', 'It never fails'], ['clock', 'Because clocks run backwards']], answer: 'couple' }, 3, 'PLANETARY PROCESSES');

  var S4 = matcher('Settled or Still Open', 'Eight questions about Earth. Tag each as settled or still open.', '5 min', [
    { id: 'age', name: 'Is Earth about 4.54 billion years old?', tag: 'settled', why: 'Dated with meteorites and radiometric clocks (Chapter I).' },
    { id: 'core', name: 'How fast does the inner core turn relative to the mantle?', tag: 'open', why: 'Estimates differ and the question is still debated.' },
    { id: 'rev', name: 'What sets the timing of magnetic reversals?', tag: 'open', why: 'Reversals are recorded, but their timing is not predictable or fully explained.' },
    { id: 'plates', name: 'Do plates move a few centimetres per year?', tag: 'settled', why: 'Measured directly by satellites and sea-floor magnetic stripes.' },
    { id: 'venus', name: 'Why does Earth have plate tectonics and Venus does not?', tag: 'open', why: 'Water, temperature and crust strength are suspects; no agreed answer.' },
    { id: 'clouds', name: 'Exactly how much do clouds and airborne particles warm or cool the planet?', tag: 'open', why: 'One of the largest remaining uncertainties.' },
    { id: 'orbit', name: 'Do orbital cycles pace the ice ages?', tag: 'settled', why: 'Ice cores and sea-floor records match the orbital periods (Chapter VIII).' },
    { id: 'life', name: 'How did chemistry become the first living cells?', tag: 'open', why: 'The origin of life is still unknown.' }
  ], [['settled', 'Settled'], ['open', 'Still open']],
  { q: 'What does a list of open questions show?', opts: [['honest', 'Honest science says what it knows, how well, and what is still open'], ['weak', 'That nothing is known'], ['done', 'That science is finished']], answer: 'honest' }, 4, 'SETTLED OR STILL OPEN?');

  root.RTPField = root.RTPField || {};
  var prev = root.RTPField.mountChapter;
  root.RTPField.mountChapter = function (box, ch, sub) {
    if (ch !== 10) return prev ? prev(box, ch, sub) : null;
    var api = [null, S1, S2, S3, S4][sub](box);
    root['RTP_SURVEY_X' + sub] = api;
    root.RTP_QZ.register({ id: 'ch10-X' + sub + '-survey', ch: 10, sub: 'X.' + sub, kind: 'survey', flagship: sub === 4, tab: 'field', answers: api.answers, solve: api.solve, api: api });
    return api;
  };
})(window);
