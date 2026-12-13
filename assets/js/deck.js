/* PLANET MANUAL engine: cards, ENCRYPTED -> live decrypt -> FILE IT, LITE / DEEP MANUAL, clickable symbols, math-tool pop-ups. */
(function (root) {
  'use strict';
  var S = root.RTPStore, T = function (s, d) { return root.RTPMath ? root.RTPMath.tex(s, d) : s; };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function cards(ch) { return (root.RTP_DECK ? root.RTP_DECK.cards : []).filter(function (c) { return !ch || c.ch === ch; }); }
  function byId(id) { return cards().filter(function (c) { return c.id === id; })[0]; }
  function unlocked(c) { return c.kind === 'tool' || S.isDone(c.ch, c.lesson); }
  var KIND = { law: 'LAW', method: 'METHOD', constant: 'CONSTANT', deep: 'DEEP MANUAL', deprecated: 'DEPRECATED', record: 'RECORD', tool: 'MATH TOOL' };
  function cardHTML(c, mode) {
    var enc = !unlocked(c), filed = S.filed(c.ch, c.id) || S.readOnly();
    var cls = 'mcard ' + (c.kind === 'deprecated' ? 'deprecated ' : '') + (c.kind === 'deep' ? 'deep ' : '') + (c.kind === 'tool' ? 'tool ' : '') + (enc ? 'enc' : '');
    var h = '<article class="' + cls + '" data-card="' + c.id + '"><div class="body">';
    h += '<div class="row" style="gap:6px"><span class="pill' + (c.kind === 'deprecated' ? ' terra' : c.kind === 'deep' ? '' : ' amber') + '">' + KIND[c.kind] + '</span><span class="pill">' + (c.sub === 'tool' ? 'ƒ' : c.sub) + '</span>' + (c.bonus ? '<span class="pill gold">BONUS:</span>' : '') + '</div>';
    h += '<div class="mt">' + esc(c.title) + '</div><p class="small">' + esc(c.plain) + '</p>';
    if (c.eq) h += '<div class="eq">' + T(c.eq, true) + '</div>';
    if (c.sym && c.sym.length) h += '<div class="syms">' + c.sym.map(function (s, i) { return '<button class="sym" data-sym="' + i + '" aria-label="meaning of symbol">' + T(s.s) + '</button>'; }).join('') + '</div>';
    if (c.kind === 'tool') h += '<button class="btn" data-tool="' + c.id.split('.')[1] + '" style="margin-top:6px">OPEN TOOL</button>';
    h += '<div class="meta"><b>Who:</b> ' + esc(c.who) + ' · <b>When:</b> ' + esc(c.when) + '</div>';
    if (c.limits) h += '<div class="meta"><b>Limits:</b> ' + esc(c.limits) + '</div>';
    if (c.stack) h += '<div class="meta" style="color:var(--teal)">' + esc(c.stack) + '</div>';
    if (mode === 'deep' && c.kind !== 'deep') h += '<div class="meta"><i>Same in LITE and DEEP MANUAL.</i></div>';
    if (!enc && !filed && c.kind !== 'tool') h += '<div class="row" style="margin-top:8px"><button class="btn gold" data-file="' + c.id + '">FILE IT</button></div>';
    if (!enc && filed && c.kind !== 'tool') h += '<div class="meta" style="color:var(--ok)">✔ Filed in the vault</div>';
    h += '</div>';
    if (enc) h += '<div class="encl">ENCRYPTED<span class="scr small">' + scramble(18) + '</span><span class="small muted">Finish file ' + c.sub + ' to decrypt</span></div>';
    return h + '</article>';
  }
  function scramble(n) { var a = '01#%&@*ABCDEFXYZ<>/\\', s = ''; for (var i = 0; i < n; i++) s += a[(i * 7 + n * 3 + Date.now() / 97 | 0) % a.length]; return s; }
  function visible(c, mode) { return mode === 'deep' || c.kind !== 'deep'; }
  function render(box, list, opts) {
    opts = opts || {}; var mode = S.scmode();
    var show = list.filter(function (c) { return visible(c, mode); });
    box.innerHTML = show.map(function (c) { return cardHTML(c, mode); }).join('') || '<p class="muted">No cards.</p>';
    if (root.RTPMath) root.RTPMath.render(box);
    // live decrypt for freshly unlocked, unfiled cards
    show.forEach(function (c) { if (unlocked(c) && c.kind !== 'tool' && !S.filed(c.ch, c.id) && !S.readOnly()) { var a = box.querySelector('[data-card="' + c.id + '"]'); if (a) a.classList.add('decrypting'); } });
  }
  function wire(box, rerender) {
    box.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('[data-sym],[data-file],[data-tool]') : null; if (!t) return;
      var art = t.closest('[data-card]'), c = art && byId(art.getAttribute('data-card'));
      if (t.hasAttribute('data-file')) { S.file(c.ch, c.id); rerender(); return; }
      if (t.hasAttribute('data-tool')) { openTool(t.getAttribute('data-tool')); return; }
      if (t.hasAttribute('data-sym')) { var s = c.sym[+t.getAttribute('data-sym')]; tip(t, T(s.s) + ' · ' + esc(s.m) + (s.u && s.u !== 'none' ? ' · <b>unit:</b> ' + esc(s.u) : ' · <b>no unit</b>')); }
    });
  }
  var tipEl;
  function tip(anchor, html) {
    if (tipEl) tipEl.remove(); tipEl = document.createElement('div'); tipEl.className = 'symtip'; tipEl.setAttribute('role', 'tooltip'); tipEl.innerHTML = html; document.body.appendChild(tipEl);
    var r = anchor.getBoundingClientRect(), w = tipEl.offsetWidth; tipEl.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left)) + 'px'; tipEl.style.top = (r.bottom + 6) + 'px';
    setTimeout(function () { document.addEventListener('click', function k(ev) { if (tipEl && !tipEl.contains(ev.target)) { tipEl.remove(); tipEl = null; document.removeEventListener('click', k); } }); }, 0);
  }
  function ic(n) { return root.RTPIcons ? root.RTPIcons.i(n) : ''; }
  function toggleHTML() { var m = S.scmode(); return '<div class="row" role="group" aria-label="Manual depth"><button class="btn' + (m === 'lite' ? ' sel' : '') + '" data-mode="lite" aria-pressed="' + (m === 'lite') + '">' + ic('manual') + 'LITE MANUAL</button><button class="btn' + (m === 'deep' ? ' sel' : '') + '" data-mode="deep" aria-pressed="' + (m === 'deep') + '">' + ic('chapter') + 'DEEP MANUAL</button></div>'; }
  function wireToggle(box, rerender) { box.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-mode]'); if (!b) return; S.scmode(b.getAttribute('data-mode')); rerender(); }); }
  /* ---------- math tools ---------- */
  var TOOL = {
    ln: { title: 'e and ln', min: -2, max: 3, v: 1, label: 'x', draw: function (g, W, H, x) { axes(g, W, H, -2, 3, 0, 20); curve(g, W, H, -2, 3, 0, 20, Math.exp, '#ffd36b'); dot(g, W, H, -2, 3, 0, 20, x, Math.exp(x)); return '\\(e^{' + x.toFixed(2) + '} = ' + Math.exp(x).toFixed(3) + '\\), and \\(\\ln(' + Math.exp(x).toFixed(3) + ') = ' + x.toFixed(2) + '\\). Half-life: \\(t_{1/2} = 0.693/\\lambda\\).'; } },
    log: { title: 'log: counting powers', min: 1, max: 1000, v: 8, label: 'y', log: true, draw: function (g, W, H, y) { axes(g, W, H, 0, 10, 0, 1000); curve(g, W, H, 0, 10, 0, 1000, function (x) { return Math.pow(2, x); }, '#5fd1c8'); dot(g, W, H, 0, 10, 0, 1000, Math.log2(y), y); return '\\(\\log_2 ' + y.toFixed(1) + ' = ' + Math.log2(y).toFixed(3) + '\\) doublings; \\(\\log_{10} ' + y.toFixed(1) + ' = ' + Math.log10(y).toFixed(3) + '\\) powers of ten.'; } },
    sqrt: { title: 'Square root', min: 0, max: 100, v: 25, label: 't', draw: function (g, W, H, t) { axes(g, W, H, 0, 100, 0, 10); curve(g, W, H, 0, 100, 0, 10, Math.sqrt, '#f2a93b'); dot(g, W, H, 0, 100, 0, 10, t, Math.sqrt(t)); if (4 * t <= 100) dot(g, W, H, 0, 100, 0, 10, 4 * t, Math.sqrt(4 * t)); return '\\(\\sqrt{' + t.toFixed(1) + '} = ' + Math.sqrt(t).toFixed(3) + '\\). Four times the time, \\(\\sqrt{' + (4 * t).toFixed(1) + '} = ' + (2 * Math.sqrt(t)).toFixed(3) + '\\): twice as deep.'; } }
  };
  function axes(g, W, H) { g.fillStyle = '#060b1f'; g.fillRect(0, 0, W, H); g.strokeStyle = '#2c3d78'; g.lineWidth = 1; g.strokeRect(30, 8, W - 38, H - 28); }
  function px(W, a, b, x) { return 30 + (x - a) / (b - a) * (W - 38); } function py(H, c, d, y) { return H - 20 - (y - c) / (d - c) * (H - 28); }
  function curve(g, W, H, a, b, c, d, f, col) { g.strokeStyle = col; g.lineWidth = 2.5; g.beginPath(); for (var i = 0; i <= 200; i++) { var x = a + (b - a) * i / 200, y = Math.min(d * 1.2, f(x)); i ? g.lineTo(px(W, a, b, x), py(H, c, d, y)) : g.moveTo(px(W, a, b, x), py(H, c, d, y)); } g.stroke(); }
  function dot(g, W, H, a, b, c, d, x, y) { g.fillStyle = '#ff7a6b'; g.beginPath(); g.arc(px(W, a, b, x), py(H, c, d, Math.min(y, d)), 8, 0, 7); g.fill(); }
  function openTool(id) {
    var tl = TOOL[id]; if (!tl) return; var old = document.querySelector('.mathtool'); if (old) old.remove();
    var w = document.createElement('div'); w.className = 'mathtool'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', tl.title);
    w.innerHTML = '<div class="row"><div class="grip" style="flex:1">⠿ ' + tl.title + ' <span class="small muted">(drag to move)</span></div><button class="btn ghost" data-x aria-label="close">✕</button></div><canvas width="600" height="260"></canvas><div class="ctrl"><label>' + tl.label + '</label><button class="btn step" data-d="-1">−</button><input type="range" min="0" max="1000" aria-label="' + tl.label + '"><button class="btn step" data-d="1">+</button></div><div class="out small"></div>';
    document.body.appendChild(w); w.style.left = Math.max(8, innerWidth - w.offsetWidth - 16) + 'px'; w.style.top = (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--banner-h')) || 0) + 70 + 'px';
    var cv = w.querySelector('canvas'), g = cv.getContext('2d'), rg = w.querySelector('input'), out = w.querySelector('.out');
    function toV(p) { return tl.log ? Math.pow(10, Math.log10(tl.min) + p / 1000 * (Math.log10(tl.max) - Math.log10(tl.min))) : tl.min + p / 1000 * (tl.max - tl.min); }
    function toP(v) { return tl.log ? (Math.log10(v) - Math.log10(tl.min)) / (Math.log10(tl.max) - Math.log10(tl.min)) * 1000 : (v - tl.min) / (tl.max - tl.min) * 1000; }
    rg.value = toP(tl.v);
    function draw() { var v = toV(+rg.value); out.innerHTML = tl.draw(g, cv.width, cv.height, v); if (root.RTPMath) root.RTPMath.render(out); }
    rg.oninput = draw; w.querySelectorAll('[data-d]').forEach(function (b) { b.onclick = function () { rg.value = Math.max(0, Math.min(1000, +rg.value + 5 * +b.getAttribute('data-d'))); draw(); }; });
    // drag on the canvas moves the point directly
    function cvDrag(e) { var r = cv.getBoundingClientRect(), f = (e.clientX - r.left - 30 * r.width / cv.width) / (r.width * (cv.width - 38) / cv.width); rg.value = Math.max(0, Math.min(1000, f * 1000)); draw(); }
    cv.addEventListener('pointerdown', function (e) { cv.setPointerCapture(e.pointerId); cvDrag(e); cv.onpointermove = cvDrag; });
    cv.addEventListener('pointerup', function () { cv.onpointermove = null; });
    var grip = w.querySelector('.grip'), dx = 0, dy = 0;
    grip.addEventListener('pointerdown', function (e) { grip.setPointerCapture(e.pointerId); dx = e.clientX - w.offsetLeft; dy = e.clientY - w.offsetTop; grip.onpointermove = function (ev) { w.style.left = Math.max(0, Math.min(innerWidth - 60, ev.clientX - dx)) + 'px'; w.style.top = Math.max(0, Math.min(innerHeight - 60, ev.clientY - dy)) + 'px'; }; });
    grip.addEventListener('pointerup', function () { grip.onpointermove = null; });
    w.querySelector('[data-x]').onclick = function () { w.remove(); };
    draw();
  }
  function fButton() {
    if (document.querySelector('.fbtn')) return; var b = document.createElement('button'); b.className = 'btn fbtn'; b.setAttribute('aria-label', 'Math tools'); b.innerHTML = ic('fx'); document.body.appendChild(b);
    b.onclick = function () { var m = document.querySelector('.fmenu'); if (m) { m.remove(); return; } m = document.createElement('div'); m.className = 'card fmenu'; m.style.cssText = 'position:fixed;left:10px;bottom:64px;z-index:801;display:flex;flex-direction:column;gap:6px'; m.innerHTML = '<button class="btn" data-t="ln">e and ln</button><button class="btn" data-t="log">log</button><button class="btn" data-t="sqrt">√ square root</button>'; document.body.appendChild(m); m.onclick = function (e) { var t = e.target.getAttribute('data-t'); if (t) { openTool(t); m.remove(); } }; };
  }
  root.RTPDeck = { cards: cards, byId: byId, unlocked: unlocked, cardHTML: cardHTML, render: render, wire: wire, toggleHTML: toggleHTML, wireToggle: wireToggle, openTool: openTool, fButton: fButton, tip: tip };
})(window);
