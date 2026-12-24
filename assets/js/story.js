/* STORY tab (v1.1): one comic panel per step. Art is sized from the visible viewport height (svh/vh) so the header, tabs, art, text and prev/next controls all fit without scrolling. */
(function (root) {
  'use strict';
  var SPK = { n: 'CONTROL', a: '{LEARNER_UPPER}', v: 'ROX', f: 'DUSTY', m: 'MARIE', s: 'SOREN' };
  function nm(x) { return root.RTPSub ? root.RTPSub(x) : String(x); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ic(n) { return root.RTPIcons ? root.RTPIcons.i(n) : ''; }
  var cur = null;
  function portrait() { try { return root.matchMedia('(orientation: portrait)').matches; } catch (e) { return root.innerHeight > root.innerWidth; } }
  function fit() {
    if (!cur) return; var st = cur.querySelector('.story'), dlg = cur.querySelector('.dlg'); if (!st || !dlg) return;
    if (!portrait()) { st.style.removeProperty('--dlg-h'); return; }
    dlg.style.maxHeight = 'none'; st.style.setProperty('--dlg-h', 'auto');
    var nat = dlg.scrollHeight, navH = parseFloat(getComputedStyle(st).getPropertyValue('--nav-h')) || 84, maxD = st.clientHeight - navH - 20 - 150;
    st.style.setProperty('--dlg-h', Math.max(80, Math.min(nat, maxD)) + 'px'); dlg.style.maxHeight = '';
  }
  function mount(box, ch, sub) {
    var D = (root.RTPChapters && root.RTPChapters.data(ch)) || root.RTP_CH1_DATA, RN = root.RTPChapters ? root.RTPChapters.roman(ch) : 'I', panels = D.story[sub], S = root.RTPStore, BASE = root.RTP_BASE || '';
    var saved = +(S.ui('story.' + ch + '.' + sub) || 0), i = Math.min(saved, panels.length - 1);
    cur = box;
    function draw() {
      var p = panels[i], last = i === panels.length - 1, tag = p.id.replace('-', ' · ') + ' · ' + p.type;
      var html = '<div class="story"><div class="acol"><div class="panel-art"><img class="art" alt="' + esc(nm(p.alt)) + '" src="' + BASE + 'assets/art/ch' + ch + '/' + p.img + '"><span class="arttag">' + esc(tag) + '</span>';
      if (p.exhibit) html += '<div class="exhibit art-exhibit" data-exhibit="' + esc(p.exhibit) + '"></div><div class="art-toggle" role="group" aria-label="Art or live chart"><button class="btn" type="button" data-view="art" aria-pressed="false">ART</button><button class="btn sel" type="button" data-view="chart" aria-pressed="true">LIVE CHART</button></div>';
      if (p.trilobite) { var t = p.trilobite; html += '<button class="trilobite-hit" type="button" aria-label="something small on the desk" style="left:' + t.x * 100 + '%;top:' + t.y * 100 + '%;width:' + t.w * 100 + '%;height:' + t.h * 100 + '%"></button>'; }
      html += '</div><div class="story-nav"><button class="btn prev" type="button" data-prev aria-label="Previous panel" ' + (i ? '' : 'disabled') + '>◂</button><div class="dots" aria-hidden="true">' + panels.map(function (_, k) { return '<i class="' + (k <= i ? 'on' : '') + (k === i ? ' cur' : '') + '"></i>'; }).join('') + '</div>' +
        (last ? '<button class="btn primary" type="button" data-done>LOG BRIEFING · CONSOLE ▸</button>' : '<button class="btn next" type="button" data-next aria-label="Next panel">▸</button>') +
        '<div class="cnt">' + (i + 1) + ' / ' + panels.length + '</div></div></div><div class="dlg"><div class="lines">';
      p.lines.forEach(function (l) { html += '<div class="line ' + l.s + '"><span class="spk ' + l.s + '">' + esc(nm(SPK[l.s])) + '</span><span class="txt">' + esc(nm(l.t)) + '</span></div>'; });
      html += '</div>';
      if (p.halfsmile) html += '<div class="hs"><img src="' + BASE + 'assets/art/cast/rox-halfsmile.jpg" alt="Rox, the faintest half-smile" onerror="this.remove()"><span class="small muted">Rox signs the file.</span></div>';
      html += '</div></div>';
      box.innerHTML = html;
      var img = box.querySelector('img.art'); img.onerror = function () { var d = document.createElement('div'); d.className = 'art missing'; d.textContent = p.alt; img.replaceWith(d); };
      var ex = box.querySelector('[data-exhibit]'); if (ex && (root.RTPCh10Charts || root.RTPCh9Charts)) { try { ((window.RTP_LESSON && window.RTP_LESSON.ch === 10 && root.RTPCh10Charts) ? root.RTPCh10Charts : (root.RTPCh9Charts || root.RTPCh10Charts)).mount(ex, ex.getAttribute('data-exhibit')); } catch (e) { ex.remove(); } }
      var tg = box.querySelector('.art-toggle'); if (tg && ex) { var pa = box.querySelector('.panel-art'); pa.classList.add('show-chart');
        tg.addEventListener('click', function (e) { var b = e.target.closest('[data-view]'); if (!b) return; var chart = b.getAttribute('data-view') === 'chart'; pa.classList.toggle('show-chart', chart);
          tg.querySelectorAll('[data-view]').forEach(function (x) { var on = (x.getAttribute('data-view') === 'chart') === chart; x.classList.toggle('sel', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); }); }); }
      var tb = box.querySelector('.trilobite-hit'); if (tb) tb.onclick = function () { var nw = S.trilobite(ch, p.id), n = S.trilobites(); if (root.RTPLesson) root.RTPLesson.toast('Trilobite ' + n + ' of 10' + (nw ? '' : ' (already logged)') + ' · ROX: “Found it. Moving on.”'); };
      var pv = box.querySelector('[data-prev]'), nx = box.querySelector('[data-next]'), dn = box.querySelector('[data-done]');
      if (pv) pv.onclick = function () { go(i - 1); }; if (nx) nx.onclick = function () { go(i + 1); };
      if (dn) dn.onclick = function () { S.markStory(ch, sub); if (root.RTPLesson) { root.RTPLesson.refresh(false); root.RTPLesson.show('toy'); } };
      if (last && !S.readOnly()) S.markStory(ch, sub);
      fit();
      board(i, panels.length, last);
    }
    function board(i, n, last) {
      var C = root.RTPChrome; if (!C) return;
      C.steps(i, n);
      var msg;
      if (last) msg = S.realDone(ch, sub) ? 'FILE ' + RN + '.' + sub + ' CLOSED · TAP CONSOLE OR CONTROL' : 'TAP LOG BRIEFING TO OPEN THE CONSOLE';
      else if (i === 0) msg = 'TAP NEXT TO CONTINUE THE BRIEFING';
      else msg = 'TAP NEXT · PANEL ' + (i + 2) + ' OF ' + n;
      var L = C.ensureBoard().querySelector('[data-board-l]'), R = C.ensureBoard().querySelector('[data-board-r]');
      C.board({ msg: msg, active: true, label: 'NEXT STEP' });
      L.innerHTML = ''; R.innerHTML = '';
      var pv = cur.querySelector('[data-prev]'), nx = cur.querySelector('[data-next]'), dn = cur.querySelector('[data-done]');
      var back = document.createElement('button'); back.type = 'button'; back.className = 'btn bback'; back.innerHTML = '<span class="tri" aria-hidden="true">◂</span> BACK'; back.disabled = !i;
      back.onclick = function () { if (pv) pv.click(); };
      L.appendChild(back);
      var nxb = document.createElement('button'); nxb.type = 'button';
      if (last) { nxb.className = 'btn primary bnext'; nxb.textContent = 'CONSOLE ▸'; nxb.onclick = function () { if (dn) dn.click(); }; }
      else { nxb.className = 'btn primary bnext'; nxb.innerHTML = 'NEXT <span class="tri" aria-hidden="true">▸</span>'; nxb.onclick = function () { if (nx) nx.click(); }; }
      R.appendChild(nxb);
      C.board({});
      var notes = document.createElement('button'); notes.type = 'button'; notes.className = 'btn bnotes'; notes.setAttribute('data-notes', ''); notes.textContent = nm('{LEARNER_POSS_UPPER} NOTES');
      notes.onclick = function () { if (root.RTPNotes) root.RTPNotes.open(); };
      L.appendChild(notes);
    }
    function go(k) { i = Math.max(0, Math.min(panels.length - 1, k)); S.ui('story.' + ch + '.' + sub, i); draw(); }
    draw();
    return { go: go, index: function () { return i; }, count: panels.length };
  }
  root.addEventListener('resize', fit); root.addEventListener('orientationchange', function () { setTimeout(fit, 120); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  root.RTPStory = { mount: mount, fit: fit };
})(window);
