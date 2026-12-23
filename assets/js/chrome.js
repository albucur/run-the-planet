/* RTPChrome (v1.2, Deep Time Control): shared 64px top bar on every page (status LED, kicker, title, step counter,
   Rox LED, top-right control strip with BACK + CONTROL), 64px bottom instructions board with the gold Go ring and the
   discreet "build vX" label (3-second long-press opens Professor mode), session back trail, unified modal helper,
   learner-name substitution, and the portrait "rotate to landscape" prompt. */
(function (root) {
  'use strict';
  var BASE = root.RTP_BASE || '', bar = null, board = null, S = root.RTPStore;
  var GO = '<svg class="go" viewBox="0 0 48 48" aria-hidden="true"><circle class="ring" cx="24" cy="24" r="21" fill="none" stroke="#F2B84B" stroke-width="2" opacity=".45"/><circle cx="24" cy="24" r="15" fill="#F2B84B"/><path d="M20 15 L32 24 L20 33 Z" fill="#0B1426"/></svg>';
  function I(n) { return root.RTPIcons ? root.RTPIcons.i(n) : ''; }
  function sub(s) { return S && S.sub ? S.sub(s) : String(s == null ? '' : s); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ss() { try { return root.sessionStorage; } catch (e) { return null; } }
  function isHub() { return !!document.querySelector('[data-hub]'); }
  function buildLabelHTML() { return '<div class="build-label" data-build aria-label="build ' + (root.RTP_BUILD || '') + '">build ' + (root.RTP_BUILD || '') + '</div>'; }

  /* ---------- session back trail ---------- */
  var TRAIL = 'rtp.trail';
  function here() { return location.pathname + location.search + location.hash; }
  function trail() { var s = ss(); try { return JSON.parse((s && s.getItem(TRAIL)) || '[]') || []; } catch (e) { return []; } }
  function saveTrail(t) { var s = ss(); if (s) try { s.setItem(TRAIL, JSON.stringify(t.slice(-30))); } catch (e) { } }
  function recordTrail() {
    var s = ss(); if (!s) return;
    if (isHub()) { saveTrail([]); try { s.setItem('rtp.trail.cur', here()); } catch (e) { } return; }
    var cur = null; try { cur = s.getItem('rtp.trail.cur'); } catch (e) { }
    var t = trail();
    if (cur && cur !== here() && t[t.length - 1] !== cur) t.push(cur);
    // returning to a page already on the trail trims the loop
    var idx = t.lastIndexOf(here()); if (idx >= 0) t = t.slice(0, idx);
    saveTrail(t);
    try { s.setItem('rtp.trail.cur', here()); } catch (e) { }
  }
  root.addEventListener('hashchange', function () {
    var s = ss(); if (!s) return; var cur = null; try { cur = s.getItem('rtp.trail.cur'); } catch (e) { }
    var t = trail(); if (cur && cur !== here() && t[t.length - 1] !== cur) t.push(cur);
    saveTrail(t); try { s.setItem('rtp.trail.cur', here()); } catch (e) { }
  });
  function goBack(fallback) {
    var t = trail(), target = null;
    while (t.length && !target) { var c = t.pop(); if (c && c !== here()) target = c; }
    saveTrail(t);
    var s = ss(); if (s) try { s.setItem('rtp.trail.cur', ''); } catch (e) { }
    location.href = target || fallback || (BASE + 'index.html');
  }

  /* ---------- top bar ---------- */
  function ensure() {
    if (bar) return bar;
    bar = document.createElement('header'); bar.className = 'appbar'; bar.setAttribute('data-appbar', '');
    bar.innerHTML = '<span class="led" data-led aria-hidden="true"></span><span class="logo" data-logo hidden>' + I('globe') + '</span>' +
      '<div class="ttl"><div class="kick" data-kick></div><div class="name" data-name></div></div>' +
      '<div class="psteps" data-steps hidden></div>' +
      '<span class="rox" data-rox><span class="led teal" aria-hidden="true"></span><span class="rox-t">ROX</span></span>' +
      '<div class="ctl" data-ctl>' +
      '<span class="hubtools" data-hubtools hidden><button class="abtn key" type="button" data-save>' + I('save') + '<span class="lbl">SAVE / RESTORE</span></button><button class="abtn key" type="button" data-demo-btn>' + I('demo') + '<span class="lbl">DEMO</span></button></span>' +
      '<a class="abtn back" data-back hidden></a>' +
      '<a class="abtn home" data-home href="' + BASE + 'index.html" aria-label="CONTROL" title="CONTROL">' + I('globe') + '<span class="lbl">CONTROL</span></a>' +
      '</div>';
    var main = document.querySelector('main') || document.body.firstChild;
    main.parentNode.insertBefore(bar, main);
    if (isHub()) bar.querySelector('[data-hubtools]').hidden = false;
    return bar;
  }
  var backFallback = null;
  function set(o) {
    o = o || {}; var b = ensure(), back = b.querySelector('[data-back]'), logo = b.querySelector('[data-logo]'), home = b.querySelector('[data-home]');
    if (o.back) {
      backFallback = o.back.href;
      back.hidden = false; back.href = o.back.href;
      var lbl = String(o.back.label || '').replace(/^\s*[←◂]\s*/, '');
      back.innerHTML = '<span class="tri" aria-hidden="true">◂</span><span class="lbl">' + esc(sub(lbl)) + '</span>'; back.setAttribute('aria-label', 'BACK · ' + sub(lbl));
      back.onclick = function (e) { e.preventDefault(); goBack(backFallback); };
      logo.hidden = true;
    } else { back.hidden = true; logo.hidden = !!b.querySelector('[data-led]'); }
    b.querySelector('[data-kick]').textContent = sub(o.kicker || ''); b.querySelector('[data-name]').textContent = sub(o.title || '');
    home.hidden = o.home === false || isHub() || !!(o.back && /CONTROL\s*$/.test(String(o.back.label || '')));
    if (o.steps) setSteps(o.steps.i, o.steps.n);
  }
  function setSteps(i, n) {
    var b = ensure(), st = b.querySelector('[data-steps]');
    if (!n) { st.hidden = true; return; }
    var h = ''; for (var k = 0; k < n; k++) h += '<i class="' + (k <= i ? 'on' : '') + (k === i ? ' cur' : '') + '"></i>';
    st.innerHTML = h + '<span class="cnt">' + (i + 1) + ' OF ' + n + '</span>'; st.hidden = false; st.setAttribute('aria-label', 'Panel ' + (i + 1) + ' of ' + n);
  }

  /* ---------- bottom instructions board ---------- */
  function ensureBoard() {
    if (board) return board;
    board = document.createElement('footer'); board.className = 'board'; board.setAttribute('data-board', '');
    board.innerHTML = '<div class="board-l" data-board-l></div><div class="instr passive" data-instr>' + GO + '<span class="lbl" data-ilbl>NEXT STEP</span><span class="msg" data-imsg></span></div><div class="board-r" data-board-r></div>' + buildLabelHTML();
    document.body.appendChild(board);
    document.body.classList.add('has-board');
    return board;
  }
  /* o: {msg, label, active, left: html, right: html} ; left/right may hold buttons (e.g. story BACK / NEXT) */
  function setBoard(o) {
    o = o || {}; var b = ensureBoard();
    if (o.left !== undefined) b.querySelector('[data-board-l]').innerHTML = o.left;
    if (o.right !== undefined) b.querySelector('[data-board-r]').innerHTML = o.right;
    var ins = b.querySelector('[data-instr]');
    if (o.msg !== undefined) b.querySelector('[data-imsg]').textContent = sub(o.msg);
    if (o.label !== undefined) b.querySelector('[data-ilbl]').textContent = o.label;
    ins.classList.toggle('act', !!o.active); ins.classList.toggle('passive', !o.active);
    b.classList.toggle('has-l', !!b.querySelector('[data-board-l]').children.length);
    b.classList.toggle('has-r', !!b.querySelector('[data-board-r]').children.length);
    return b;
  }

  /* ---------- unified modal ---------- */
  var openModals = [];
  function modal(o) {
    o = o || {};
    var back = document.createElement('div'); back.className = 'modal-back dtc-modal'; back.setAttribute('role', 'dialog'); back.setAttribute('aria-modal', 'true');
    back.innerHTML = '<div class="modal' + (o.wide ? ' wide' : '') + '"><div class="mh"><div class="mttl"><div class="kicker stencil">' + esc(sub(o.kicker || 'DEEP TIME CONTROL')) + '</div><h2>' + esc(sub(o.title || '')) + '</h2></div><button class="btn xclose" type="button" data-x aria-label="Close">✕ CLOSE</button></div>' +
      (o.sub ? '<p class="msub">' + esc(sub(o.sub)) + '</p>' : '') + '<div class="mbody">' + (o.html || '') + '</div>' + (o.foot ? '<div class="mf">' + o.foot + '</div>' : '') + '</div>';
    document.body.appendChild(back);
    function close() { if (!back.parentNode) return; back.remove(); openModals = openModals.filter(function (m) { return m !== api; }); if (o.onClose) o.onClose(); }
    var api = { el: back, body: back.querySelector('.mbody'), close: close };
    back.querySelector('[data-x]').onclick = close;
    back.addEventListener('click', function (e) { if (e.target === back) close(); });
    openModals.push(api);
    if (root.RTPMath && o.math !== false) root.RTPMath.render(back);
    subTree(back);
    var f = back.querySelector('input,textarea,button.primary'); if (f && o.focus !== false) try { f.focus(); } catch (e) { }
    return api;
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && openModals.length) openModals[openModals.length - 1].close(); });
  /* upgrade existing .modal-back dialogs (passcode, save/restore, hints, answers) to the unified standard */
  function upgradeModal(back) {
    if (!back || back.nodeType !== 1 || !back.classList || !back.classList.contains('modal-back') || back.dataset.dtc) return;
    back.dataset.dtc = '1'; back.classList.add('dtc-modal');
    var m = back.querySelector('.modal'); if (!m) return;
    if (!m.querySelector('.xclose')) {
      var x = document.createElement('button'); x.type = 'button'; x.className = 'btn xclose'; x.setAttribute('data-dtc-x', ''); x.setAttribute('aria-label', 'Close'); x.textContent = '✕ CLOSE';
      x.onclick = function () { back.remove(); };
      m.insertBefore(x, m.firstChild);
    }
    m.classList.add('has-x');
  }
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var all = document.querySelectorAll('.modal-back:not(.dtc-owned)'); if (all.length) all[all.length - 1].remove();
  });

  /* ---------- learner name in rendered text ---------- */
  function subTree(node) {
    if (!node) return;
    if (node.nodeType === 3) { var v = node.nodeValue; if (/Avram|AVRAM|\{LEARNER/.test(v)) { var nv = sub(v); if (nv !== v) node.nodeValue = nv; } return; }
    if (node.nodeType !== 1 && node.nodeType !== 11) return;
    if (node.nodeType === 1 && /^(SCRIPT|STYLE|TEXTAREA)$/.test(node.tagName)) return;
    var w = document.createTreeWalker(node, NodeFilter.SHOW_TEXT, null), n; while ((n = w.nextNode())) subTree(n);
    if (node.nodeType === 1) node.querySelectorAll('[alt],[title],[aria-label],[placeholder]').forEach(function (e) { ['alt', 'title', 'aria-label', 'placeholder'].forEach(function (a) { var v = e.getAttribute(a); if (v && /Avram|AVRAM|\{LEARNER/.test(v)) e.setAttribute(a, sub(v)); }); });
  }
  function watch() {
    subTree(document.body); unitizeTree(document.body); document.title = sub(document.title);
    document.querySelectorAll('.modal-back').forEach(upgradeModal);
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.type === 'childList') m.addedNodes.forEach(function (n) { subTree(n); unitizeTree(n); if (n.nodeType === 1) { if (n.classList.contains('modal-back')) upgradeModal(n); n.querySelectorAll && n.querySelectorAll('.modal-back').forEach(upgradeModal); } });
        else if (m.type === 'characterData') subTree(m.target);
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }


  /* ---------- tappable inline units & unit glossary ---------- */
  var UNITS = {
    'TW': { name: 'Terawatt', scale: '10¹² watts (1 trillion W)', desc: 'Power: one trillion joules of energy every second. Earth leaks about 47 TW of internal heat through its surface.' },
    'GW': { name: 'Gigawatt', scale: '10⁹ watts (1 billion W)', desc: 'Power: one billion joules per second — roughly the output of one large power station.' },
    'MW': { name: 'Megawatt', scale: '10⁶ watts (1 million W)', desc: 'Power: one million joules per second.' },
    'mW/m²': { name: 'Milliwatts per square metre', scale: '0.001 W/m²', desc: 'Surface heat flow through each square metre of ground. Earth averages about 92 mW/m².' },
    'W/m²': { name: 'Watts per square metre', scale: '1 J/(s·m²)', desc: 'Heat flux (q): energy passing through one square metre every second.' },
    'W/(m·K)': { name: 'Watts per metre-kelvin', scale: 'Thermal conductivity (k)', desc: 'How well solid rock conducts heat down a temperature slope. Typical rock is 2 to 4 W/(m·K).' },
    'Gyr': { name: 'Gigayear', scale: '10⁹ years (1 billion yr)', desc: 'Deep-time unit. Earth is about 4.54 Gyr old.' },
    'Myr': { name: 'Megayear', scale: '10⁶ years (1 million yr)', desc: 'Millions of years. Kelvin’s cooling ball gave tens of Myr.' },
    'kyr': { name: 'Kiloyear', scale: '10³ years (1 thousand yr)', desc: 'Thousands of years.' },
    '°C/km': { name: 'Degrees Celsius per kilometre', scale: 'Geothermal gradient', desc: 'How fast rock gets hotter as you go deeper. In Earth’s crust it averages 25 to 30 °C/km.' },
    'K/km': { name: 'Kelvins per kilometre', scale: 'Geothermal gradient', desc: 'Temperature rise per kilometre of depth. A step of 1 K equals 1 °C, so 30 K/km equals 30 °C/km.' },
    'm²/s': { name: 'Square metres per second', scale: 'Thermal diffusivity (κ)', desc: 'How fast a temperature change spreads through rock. Typical rock is about 10⁻⁶ m²/s.' },
    'J/(kg·K)': { name: 'Joules per kilogram-kelvin', scale: 'Specific heat capacity (c)', desc: 'Energy needed to warm 1 kg of rock by 1 K. Silicate rock is around 1,000 J/(kg·K).' },
    'kg/m³': { name: 'Kilograms per cubic metre', scale: 'Density (ρ)', desc: 'Mass packed into one cubic metre. Surface rock is about 2,700 to 3,300 kg/m³; Earth’s average is 5,515 kg/m³.' },
    'ppm': { name: 'Parts per million', scale: '10⁻⁶ (1 in 1,000,000)', desc: 'Trace concentration used for uranium, thorium, and potassium in rock.' },
    'ppb': { name: 'Parts per billion', scale: '10⁻⁹ (1 in 1,000,000,000)', desc: 'Ultra-trace concentration used for clean-lab lead blanks.' },
    '°C': { name: 'Degrees Celsius', scale: 'Temperature', desc: 'Water freezes at 0 °C and boils at 100 °C. Earth’s shallow mantle is around 1,350 °C.' },
    'km': { name: 'Kilometre', scale: '1,000 metres', desc: 'Distance. Earth’s radius is 6,371 km; its rigid surface lid is roughly 50 to 100 km thick.' }
  };
  var UNIT_ALIAS = { 'mW/m^2': 'mW/m²', 'W/m^2': 'W/m²', 'W/(m K)': 'W/(m·K)', 'm^2/s': 'm²/s', 'kg/m^3': 'kg/m³' };
  function normUnit(u) { return UNIT_ALIAS[u] || u; }
  function openUnit(raw) {
    var key = normUnit(raw), u = UNITS[key];
    if (!u) return null;
    var pills = Object.keys(UNITS).map(function (k) {
      return '<button type="button" class="btn unit-pill' + (k === key ? ' sel' : '') + '" data-unit-pick="' + esc(k) + '">' + esc(k) + '</button>';
    }).join('');
    var html = '<div class="unit-card" data-no-unit><div class="unit-scale">' + esc(u.scale) + '</div><p class="unit-desc">' + esc(u.desc) + '</p></div>' +
      '<div class="unit-all" data-no-unit><div class="kicker" style="margin:12px 0 6px">OTHER UNITS IN THIS CHAPTER</div><div class="unit-grid">' + pills + '</div></div>';
    var m = modal({ kicker: 'UNIT GLOSSARY · DEEP TIME CONTROL', title: key + ' — ' + u.name, html: html, focus: false, math: false });
    m.el.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-unit-pick]');
      if (!b) return;
      var nk = b.getAttribute('data-unit-pick');
      if (nk && nk !== key) { m.close(); openUnit(nk); }
    });
    return m;
  }
  var UNIT_RE = /(?:°C\/km|\b(?:mW\/m²|mW\/m\^2|W\/m²|W\/m\^2|W\/\(m·K\)|W\/\(m K\)|J\/\(kg·K\)|kg\/m³|kg\/m\^3|m²\/s|m\^2\/s|K\/km|TW|GW|MW|Gyr|Myr|kyr|ppm|ppb)\b)|(\d[\d.,–—-]*\s*)(°C|km)\b/g;
  function skipUnitNode(el) {
    if (!el || el.nodeType !== 1) return true;
    if (/^(SCRIPT|STYLE|TEXTAREA|INPUT|SELECT|OPTION|BUTTON|A|SVG|H1|H2|H3|CODE|PRE)$/.test(el.tagName)) return true;
    if (el.closest && el.closest('.katex,.katex-mathml,.unit-tap,.appbar,.board,.build-label,.rotate,.banner,.pill,.kicker,[data-no-unit]')) return true;
    return false;
  }
  var unitizing = false;
  function unitizeText(tn) {
    var v = tn.nodeValue; if (!v || !UNIT_RE.test(v)) return;
    UNIT_RE.lastIndex = 0;
    var p = tn.parentNode; if (!p || skipUnitNode(p)) return;
    var frag = document.createDocumentFragment(), last = 0, m;
    while ((m = UNIT_RE.exec(v))) {
      var full = m[0], idx = m[0] ? m.index : 0;
      if (m[2]) {
        if (idx > last) frag.appendChild(document.createTextNode(v.slice(last, idx)));
        frag.appendChild(document.createTextNode(m[1]));
        var sp = document.createElement('abbr'); sp.className = 'unit-tap'; sp.setAttribute('tabindex', '0');
        sp.setAttribute('data-unit', normUnit(m[2])); sp.setAttribute('title', 'Tap to inspect unit: ' + m[2]); sp.textContent = m[2];
        frag.appendChild(sp);
      } else {
        if (idx > last) frag.appendChild(document.createTextNode(v.slice(last, idx)));
        var sp2 = document.createElement('abbr'); sp2.className = 'unit-tap'; sp2.setAttribute('tabindex', '0');
        sp2.setAttribute('data-unit', normUnit(full)); sp2.setAttribute('title', 'Tap to inspect unit: ' + full); sp2.textContent = full;
        frag.appendChild(sp2);
      }
      last = idx + full.length;
    }
    if (last < v.length) frag.appendChild(document.createTextNode(v.slice(last)));
    p.replaceChild(frag, tn);
  }
  function unitizeTree(node) {
    if (!node || unitizing) return;
    unitizing = true;
    try {
      if (node.nodeType === 3) { unitizeText(node); return; }
      if (node.nodeType !== 1 && node.nodeType !== 11) return;
      if (node.nodeType === 1 && skipUnitNode(node)) return;
      var w = document.createTreeWalker(node, NodeFilter.SHOW_TEXT, null), list = [], n;
      while ((n = w.nextNode())) { if (n.nodeValue && UNIT_RE.test(n.nodeValue)) list.push(n); UNIT_RE.lastIndex = 0; }
      for (var i = 0; i < list.length; i++) unitizeText(list[i]);
    } finally { unitizing = false; }
  }
  document.addEventListener('click', function (e) {
    var u = e.target && e.target.closest && e.target.closest('.unit-tap[data-unit]');
    if (!u) return;
    e.preventDefault(); e.stopPropagation();
    openUnit(u.getAttribute('data-unit'));
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var u = e.target && e.target.closest && e.target.closest('.unit-tap[data-unit]');
    if (!u) return;
    e.preventDefault(); e.stopPropagation();
    openUnit(u.getAttribute('data-unit'));
  });

  /* ---------- portrait prompt ---------- */
  function rotatePrompt() {
    if (document.querySelector('.rotate')) return;
    var d = document.createElement('div'); d.className = 'rotate'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Rotate to landscape');
    d.innerHTML = '<div class="rot-card"><svg viewBox="0 0 120 90" aria-hidden="true"><rect x="34" y="6" width="52" height="78" rx="6" fill="none" stroke="#5FD0C0" stroke-width="2"/><rect x="10" y="24" width="100" height="52" rx="6" fill="none" stroke="#F2B84B" stroke-width="2.4"/><path d="M96 12a40 40 0 0 1 14 22" fill="none" stroke="#BCD0EE" stroke-width="2"/><path d="M110 26l2 9-9-2" fill="none" stroke="#BCD0EE" stroke-width="2"/></svg>' +
      '<div class="kicker stencil">DEEP TIME CONTROL</div><h2>ROTATE TO LANDSCAPE</h2><p>Turn your iPad sideways to run the planet.</p></div>';
    document.body.appendChild(d);
  }

  ensure();
  root.RTPChrome = { set: set, ensure: ensure, icon: I, board: setBoard, ensureBoard: ensureBoard, steps: setSteps, modal: modal, back: goBack, sub: sub, subTree: subTree, unitizeTree: unitizeTree, openUnit: openUnit, UNITS: UNITS, GO: GO };

  function defaultBoard() {
    var q = function (sel) { return document.querySelector(sel); }, msg = '', label = 'NEXT STEP', act = true;
    if (q('[data-lesson]')) return; // lesson.js / story.js drive the board
    if (q('[data-hub]')) return;    // hub.js drives the board
    if (q('[data-chapter]')) { var pc = root.RTPChapters ? root.RTPChapters.pageChapter() : 1; msg = 'CHAPTER ' + (root.RTPChapters ? root.RTPChapters.roman(pc) : 'I') + ' · PICK A FILE TO OPEN'; }
    else if (q('[data-toys]')) { msg = 'CONSOLES · PICK A TOY OR FIELD SURVEY'; label = 'CONSOLES'; }
    else if (q('[data-rides]')) msg = 'ROX ASKS · PICK A CHECKRIDE';
    else if (q('[data-ride]')) msg = 'ROX ASKS · PICK A TIER, THEN ANSWER EACH ITEM';
    else if (q('[data-deck]')) { msg = 'PLANET MANUAL · TAP A CARD TO READ IT'; act = false; label = 'MANUAL'; }
    else if (q('[data-archive]')) { msg = 'CORE SAMPLES · OPEN A CASE FILE'; act = false; label = 'CORE SAMPLES'; }
    else if (q('[data-record]')) { msg = 'CORE SAMPLES · CASE FILE'; act = false; label = 'CORE SAMPLES'; }
    else if (q('#console')) { msg = 'PROFESSOR CONSOLE'; act = false; label = 'CONSOLE'; }
    setBoard({ msg: msg, label: label, active: act });
    if (!q('[data-ride]')) {
      var L = board.querySelector('[data-board-l]');
      if (!L.children.length && root.RTPNotes) {
        var nb = document.createElement('button'); nb.type = 'button'; nb.className = 'btn bnotes'; nb.setAttribute('data-notes', ''); nb.textContent = sub('{LEARNER_POSS_UPPER} NOTES');
        nb.onclick = function () { root.RTPNotes.open(); }; L.appendChild(nb); setBoard({});
      }
    }
  }
  root.RTPChrome.defaultBoard = defaultBoard;
  function init() { recordTrail(); ensureBoard(); rotatePrompt(); watch(); setTimeout(defaultBoard, 0); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})(window);
