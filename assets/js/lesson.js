/* Lesson page shell (v1.1): app bar, icon tab row (as in Oil and Water), 5 tabs (#story #toy #code #field #log), FIRMWARE NOTES, SYSTEM STABLE card, toasts. */
(function (root) {
  'use strict';
  var TABS = [['story', 'BRIEFING', 'story'], ['toy', 'CONSOLE', 'toy'], ['code', 'MANUAL', 'manual'], ['field', 'SURVEY', 'field'], ['log', 'FIRMWARE', 'firmware']];
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ic(n) { return root.RTPIcons ? root.RTPIcons.i(n) : ''; }
  var L = root.RTP_LESSON || { ch: 1, sub: 1 }, ch = L.ch, sub = L.sub, S = root.RTPStore, CHM = root.RTPChapters, CM = CHM.get(ch), RN = CM.roman, BASE = root.RTP_BASE || ''; var D = CHM.data(ch) || root.RTP_CH1_DATA;
  var key = 'ch' + ch + 'f' + sub, panes = {}, mounted = {}, cur = '', tabsEl = null;
  function wrap() { return document.querySelector('[data-lesson]') || document.body; }
  function build() {
    var meta = D.lessons[sub], back = root.RTPAdmin.returnLink('ch' + ch);
    if (back.key === key) back = { href: BASE + 'chapters/ch' + ch + '/index.html', label: '← CHAPTER ' + RN };
    root.RTPChrome.set({ back: back, kicker: 'CHAPTER ' + RN + ' · FILE ' + RN + '.' + sub, title: meta.title });
    var w = wrap(); w.className = 'lessonwrap';
    tabsEl = document.createElement('nav'); tabsEl.className = 'ltabs'; tabsEl.setAttribute('role', 'tablist'); tabsEl.setAttribute('aria-label', 'File sections');
    tabsEl.innerHTML = TABS.map(function (t) { return '<button role="tab" type="button" data-tab="' + t[0] + '" aria-selected="false">' + ic(t[2]) + '<span>' + t[1] + '</span></button>'; }).join('');
    w.parentNode.insertBefore(tabsEl, w);
    w.innerHTML = '<div class="lintro" data-intro hidden><p><b>' + esc(meta.q) + '</b></p><div class="status-line small" data-status></div></div>' +
      TABS.map(function (t) { return '<section class="pane" role="tabpanel" data-pane="' + t[0] + '" hidden></section>'; }).join('');
    TABS.forEach(function (t) { panes[t[0]] = w.querySelector('[data-pane="' + t[0] + '"]'); });
    tabsEl.addEventListener('click', function (e) { var b = e.target.closest('[data-tab]'); if (b) { if (location.hash !== '#' + b.dataset.tab) location.hash = b.dataset.tab; else show(b.dataset.tab); } });
    status();
  }
  function status() {
    var el = document.querySelector('[data-status]'); if (!el) return;
    if (S.realDone(ch, sub)) el.innerHTML = '<span class="pill" style="color:var(--ok)">' + ic('check') + ' FILE ' + RN + '.' + sub + ' COMPLETE</span>';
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
      var v = 'v' + ch + '.' + k, open = k <= sub || S.isDone(ch, k - 1) || S.readOnly();
      h += '<div class="card" style="margin:10px 0' + (k === sub ? ';border-color:var(--amber)' : '') + '"><div class="kicker">' + ic(open ? 'firmware' : 'lock') + ' FIRMWARE NOTES · ' + v + (k === sub ? ' · THIS FILE' : '') + '</div>';
      if (!open) h += '<p class="muted small">Locked until file ' + RN + '.' + (k - 1) + ' closes.</p>';
      else h += '<dl style="margin:6px 0">' + D.firmware[v].map(function (e) { return '<dt class="small" style="color:var(--amber);font-weight:800;margin-top:6px">' + esc(e.k) + '</dt><dd style="margin:2px 0 0">' + esc(e.t) + '</dd>'; }).join('') + '</dl>';
      h += '</div>';
    }
    if (sub === 4) h += stableCard();
    p.innerHTML = h;
  }
  function stableCard() {
    var on = S.isDone(ch, 4);
    return '<div class="card" data-stable style="margin:12px 0;border-color:' + (on ? 'var(--ok)' : 'var(--line)') + '"><div class="kicker" style="color:' + (on ? 'var(--ok)' : 'var(--muted)') + '">' + CM.stableName + ' · SYSTEM STABLE</div>' +
      (on ? '<div class="close-vista"><img src="' + BASE + 'assets/art/ch' + ch + '/close.jpg" alt="Chapter ' + RN + ' closing vista"></div>' + D.stable.map(function (s) { return '<p style="margin:6px 0">' + esc(s) + '</p>'; }).join('') : '<p class="muted small">Shown when file ' + RN + '.4 closes.</p>') + '</div>';
  }
  function show(t) {
    if (!panes[t]) t = 'story'; cur = t;
    tabsEl.querySelectorAll('[data-tab]').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.tab === t ? 'true' : 'false'); });
    TABS.forEach(function (x) { panes[x[0]].hidden = x[0] !== t; });
    var w = wrap(); w.classList.toggle('is-story', t === 'story'); var intro = w.querySelector('[data-intro]'); if (intro) intro.hidden = t === 'story';
    mount(t); if (t === 'story' && root.RTPStory && root.RTPStory.fit) root.RTPStory.fit();
    root.RTPAdmin.saveReturn(key, { tab: t });
    if (t !== 'story') tabBoard(t);
    if (location.hash !== '#' + t) try { history.replaceState(null, '', location.pathname + location.search + '#' + t); } catch (e) { }
    if (t !== 'story') try { root.scrollTo(0, 0); } catch (e) { }
  }
  function toast(msg, ms) {
    var d = document.createElement('div'); d.setAttribute('role', 'status'); d.style.cssText = 'position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:990;max-width:92vw;background:var(--card2);border:1px solid var(--gold);border-radius:12px;padding:10px 14px;font-weight:700;box-shadow:0 8px 30px rgba(0,0,0,.5)';
    d.textContent = msg; document.body.appendChild(d); setTimeout(function () { d.remove(); }, ms || 3200);
  }

  function tabBoard(t) {
    var C = root.RTPChrome; if (!C) return;
    C.steps(0, 0);
    var need = S.need(ch, sub), done = S.realDone(ch, sub), msg, act = true;
    if (done) { msg = 'FILE ' + RN + '.' + sub + ' CLOSED' + (sub < 4 ? ' · NEXT: FILE ' + RN + '.' + (sub + 1) : ' · ' + CM.stableName.replace('&amp;', '&') + ': SYSTEM STABLE'); act = sub < 4; }
    else if (t === 'toy') msg = need.length ? 'CONSOLE · ' + need.join(' · ').toUpperCase() : 'CONSOLE · ALL TARGETS PASSED';
    else if (t === 'field') msg = S.fieldStars(ch, sub) ? 'SURVEY LOGGED · ' + (need.length ? need.join(' · ').toUpperCase() : 'FILE READY') : 'FIELD SURVEY · TAKE THE READINGS, THEN SUBMIT';
    else if (t === 'code') msg = 'PLANET MANUAL · TAP A CARD TO READ IT, FILE IT WHEN DECRYPTED';
    else msg = 'FIRMWARE NOTES · WHAT THIS FILE CHANGED';
    var L = C.ensureBoard().querySelector('[data-board-l]');
    C.board({ msg: msg, active: act, label: done ? 'STATUS' : 'NEXT STEP', right: '' });
    L.innerHTML = '';
    var notes = document.createElement('button'); notes.type = 'button'; notes.className = 'btn bnotes'; notes.setAttribute('data-notes', ''); notes.textContent = S.sub('{LEARNER_POSS_UPPER} NOTES');
    notes.onclick = function () { if (root.RTPNotes) root.RTPNotes.open(); };
    L.appendChild(notes);
    if (root.RTPAdmin && root.RTPAdmin.active() && (t === 'toy' || t === 'field')) {
      var R = C.ensureBoard().querySelector('[data-board-r]');
      var b = document.createElement('button'); b.type = 'button'; b.className = 'btn bgold'; b.setAttribute('data-demo-solve', ''); b.textContent = 'SHOW ANSWER / PLUG IN';
      b.onclick = function () { if (root.RTPProfAnswers) root.RTPProfAnswers.open(); };
      R.appendChild(b);
    } else C.board({ right: '' });
    C.board({});
  }
  function refresh(newly) {
    status(); if (cur && cur !== 'story') tabBoard(cur);
    if (mounted.log) drawLog();
    if (newly) {
      toast('FILE ' + RN + '.' + sub + ' COMPLETE · PLANET MANUAL cards decrypted' + (sub === 4 ? ' · ' + CM.stableName.replace('&amp;', '&') + ': SYSTEM STABLE' : ''), 4500);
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
