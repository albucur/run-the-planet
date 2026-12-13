/* Lesson page shell: header, 5 tabs (#story #toy #code #field #log), FIRMWARE NOTES, SYSTEM STABLE card, toasts. */
(function (root) {
  'use strict';
  var TABS = [['story', 'STORY'], ['toy', 'TOY'], ['code', 'PLANET MANUAL'], ['field', 'Field Survey'], ['log', 'FIRMWARE NOTES']];
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var L = root.RTP_LESSON || { ch: 1, sub: 1 }, ch = L.ch, sub = L.sub, S = root.RTPStore, D = root.RTP_CH1_DATA, BASE = root.RTP_BASE || '';
  var key = 'ch' + ch + 'f' + sub, panes = {}, mounted = {}, cur = '';
  function wrap() { return document.querySelector('[data-lesson]') || document.body; }
  function build() {
    var meta = D.lessons[sub], back = root.RTPAdmin.returnLink('ch1');
    if (back.key === key) back = { href: BASE + 'chapters/ch1/index.html', label: '← CHAPTER I' };
    var w = wrap();
    w.innerHTML = '<div class="topbar row" style="justify-content:space-between"><a class="btn ghost" href="' + back.href + '">' + esc(back.label) + '</a><a class="btn ghost" href="' + BASE + 'index.html">CONTROL</a></div>' +
      '<header style="margin:8px 0"><div class="kicker">CHAPTER I · FILE I.' + sub + '</div><h1 style="margin:2px 0 4px">' + esc(meta.title) + '</h1><p class="muted" style="margin:0 0 4px"><b>' + esc(meta.q) + '</b></p><div class="status-line small" data-status></div></header>' +
      '<nav class="tabs" role="tablist" aria-label="Lesson sections">' + TABS.map(function (t) { return '<button class="btn" role="tab" type="button" data-tab="' + t[0] + '" aria-selected="false">' + t[1] + '</button>'; }).join('') + '</nav>' +
      TABS.map(function (t) { return '<section class="pane" role="tabpanel" data-pane="' + t[0] + '" hidden></section>'; }).join('');
    TABS.forEach(function (t) { panes[t[0]] = w.querySelector('[data-pane="' + t[0] + '"]'); });
    w.querySelector('.tabs').addEventListener('click', function (e) { var b = e.target.closest('[data-tab]'); if (b) { if (location.hash !== '#' + b.dataset.tab) location.hash = b.dataset.tab; else show(b.dataset.tab); } });
    status();
  }
  function status() {
    var el = document.querySelector('[data-status]'); if (!el) return;
    if (S.realDone(ch, sub)) el.innerHTML = '<span class="pill" style="color:var(--ok)">FILE I.' + sub + ' COMPLETE</span>';
    else if (S.readOnly()) el.innerHTML = '<span class="pill">read-only · everything unlocked</span>';
    else el.innerHTML = 'To close this file: ' + esc(S.need(ch, sub).join(' · '));
  }
  function mount(t) {
    if (mounted[t]) return; mounted[t] = true; var p = panes[t];
    if (t === 'story') root.RTPStory.mount(p, ch, sub);
    if (t === 'toy') { p.innerHTML = '<div class="brief small">' + esc(D.lessons[sub].constraint).replace(/^./, function (c) { return 'The constraint: ' + c; }) + '</div><div data-toybox></div>'; root.RTPToys.mount(p.querySelector('[data-toybox]'), sub); }
    if (t === 'code') root.RTPDeckTab.mount(p, ch, sub, key);
    if (t === 'field') root.RTPField.mount(p, sub);
    if (t === 'log') drawLog();
    if (root.RTPMath) root.RTPMath.render(p);
    if (root.RTPProfAnswers) root.RTPProfAnswers.refresh();
  }
  function drawLog() {
    var p = panes.log, h = '';
    for (var k = 1; k <= 4; k++) {
      var v = 'v1.' + k, open = k <= sub || S.isDone(ch, k - 1) || S.readOnly();
      h += '<div class="card" style="margin:10px 0' + (k === sub ? ';border-color:var(--amber)' : '') + '"><div class="kicker">FIRMWARE NOTES · ' + v + (k === sub ? ' · THIS FILE' : '') + '</div>';
      if (!open) h += '<p class="muted small">Locked until file I.' + (k - 1) + ' closes.</p>';
      else h += '<dl style="margin:6px 0">' + D.firmware[v].map(function (e) { return '<dt class="small" style="color:var(--amber);font-weight:800;margin-top:6px">' + esc(e.k) + '</dt><dd style="margin:2px 0 0">' + esc(e.t) + '</dd>'; }).join('') + '</dl>';
      h += '</div>';
    }
    if (sub === 4) h += stableCard();
    p.innerHTML = h;
  }
  function stableCard() {
    var on = S.isDone(1, 4);
    return '<div class="card" data-stable style="margin:12px 0;border-color:' + (on ? 'var(--ok)' : 'var(--line)') + '"><div class="kicker" style="color:' + (on ? 'var(--ok)' : 'var(--muted)') + '">CLOCK &amp; INTERIOR HEAT · SYSTEM STABLE</div>' +
      (on ? D.stable.map(function (s) { return '<p style="margin:6px 0">' + esc(s) + '</p>'; }).join('') : '<p class="muted small">Shown when file I.4 closes.</p>') + '</div>';
  }
  function show(t) {
    if (!panes[t]) t = 'story'; cur = t;
    document.querySelectorAll('[data-tab]').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.tab === t ? 'true' : 'false'); });
    TABS.forEach(function (x) { panes[x[0]].hidden = x[0] !== t; });
    mount(t); root.RTPAdmin.saveReturn(key, { tab: t });
    if (location.hash !== '#' + t) try { history.replaceState(null, '', location.pathname + location.search + '#' + t); } catch (e) { }
  }
  function toast(msg, ms) {
    var d = document.createElement('div'); d.setAttribute('role', 'status'); d.style.cssText = 'position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:990;max-width:92vw;background:#0f1a44;border:1px solid var(--gold);border-radius:12px;padding:10px 14px;font-weight:700;box-shadow:0 8px 30px rgba(0,0,0,.5)';
    d.textContent = msg; document.body.appendChild(d); setTimeout(function () { d.remove(); }, ms || 3200);
  }
  function refresh(newly) {
    status();
    if (mounted.log) drawLog();
    if (newly) {
      toast('FILE I.' + sub + ' COMPLETE · PLANET MANUAL cards decrypted' + (sub === 4 ? ' · CLOCK & INTERIOR HEAT: SYSTEM STABLE' : ''), 4500);
      if (mounted.code) { mounted.code = false; panes.code.innerHTML = ''; if (cur === 'code') mount('code'); }
      if (sub === 4) { mounted.log = false; }
    }
  }
  function init() {
    build();
    var start = (location.hash || '').slice(1);
    if (!start && /[?&]ret=1/.test(location.search)) { var r = root.RTPAdmin.readReturn(key); if (r && r.tab) start = r.tab; }
    show(start || 'story');
    root.addEventListener('hashchange', function () { show((location.hash || '#story').slice(1)); });
    S.on(function () { status(); });
  }
  root.RTPLesson = { show: show, refresh: refresh, toast: toast, current: function () { return cur; } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})(window);
