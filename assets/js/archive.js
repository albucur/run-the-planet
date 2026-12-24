/* CORE SAMPLES archive index and record view. */
(function (root) {
  'use strict';
  var S = root.RTPStore, B = root.RTP_BASE || '', A = root.RTP_ARCHIVE, SPK = { n: 'CONTROL', a: '{LEARNER_UPPER}', v: 'ROX', f: 'DUSTY', m: 'MARIE' };
  function ic(n) { return root.RTPIcons ? root.RTPIcons.i(n) : ''; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function open(r) { return S.isDone(r.ch || 1, r.unlock); }
  function rn(r) { return (root.RTPChapters && root.RTPChapters.roman(r.ch || 1)) || 'I'; }
  function index(box) {
    var back = root.RTPAdmin.returnLink('hub'), from = new URLSearchParams(location.search).get('from') || 'hub';
    if (root.RTPChrome) root.RTPChrome.set({ back: back, kicker: 'CORE SAMPLES', title: A.records.some(function (r) { return r.ch === 10; }) ? 'Case files · Chapters I–X' : A.records.some(function (r) { return r.ch === 9; }) ? 'Case files · Chapters I–IX' : A.records.some(function (r) { return r.ch === 8; }) ? 'Case files · Chapters I–VIII' : A.records.some(function (r) { return r.ch === 7; }) ? 'Case files · Chapters I–VII' : A.records.some(function (r) { return r.ch === 6; }) ? 'Case files · Chapters I–VI' : A.records.some(function (r) { return r.ch === 5; }) ? 'Case files · Chapters I–V' : A.records.some(function (r) { return r.ch === 4; }) ? 'Case files · Chapters I–IV' : A.records.some(function (r) { return r.ch === 3; }) ? 'Case files · Chapters I–III' : A.records.some(function (r) { return r.ch === 2; }) ? 'Case files · Chapters I–II' : 'Case files · Chapter I' });
    var h = '<div class="arch-grid">';
    A.records.forEach(function (r) {
      var o = open(r), img = '<img class="art" alt="' + esc(r.panels[0].alt) + '" src="' + B + 'assets/art/ch' + (r.ch || 1) + '/' + r.panels[0].img + '" onerror="this.outerHTML=\'<div class=&quot;art missing&quot;>' + esc(r.title).replace(/'/g, '') + '</div>\'">';
      h += o ? '<a class="acard" href="' + B + 'archive/record.html?id=' + r.id + '&from=' + encodeURIComponent(from) + '">' + img + '<span class="kicker">' + ic('samples') + esc(r.type) + ' · ' + r.id + '</span><b>' + esc(r.title) + '</b></a>'
        : '<div class="acard sealed" aria-disabled="true"><div class="art missing">SEALED</div><span class="kicker">' + ic('lock') + esc(r.type) + ' · ' + r.id + '</span><b>SEALED · finish file ' + rn(r) + '.' + r.unlock + '</b></div>';
    });
    box.innerHTML = h + '</div>';
  }
  function record(box) {
    var q = new URLSearchParams(location.search), id = q.get('id'), r = A.records.filter(function (x) { return x.id === id; })[0], from = q.get('from') || 'hub';
    var backHref = B + 'archive/index.html?from=' + encodeURIComponent(from);
    var BK = { href: backHref, label: '← CORE SAMPLES' };
    if (!r) { if (root.RTPChrome) root.RTPChrome.set({ back: BK, kicker: 'CORE SAMPLES', title: 'Unknown record' }); box.innerHTML = '<p>Unknown record.</p>'; return; }
    if (root.RTPChrome) root.RTPChrome.set({ back: BK, kicker: r.type + ' · ' + r.id, title: r.title });
    if (!open(r)) { box.innerHTML = '<div class="card" style="margin-top:10px"><h2>' + ic('lock') + ' SEALED · finish file ' + rn(r) + '.' + r.unlock + '</h2></div>'; return; }
    var h = '';
    r.panels.forEach(function (p) { h += '<div class="rec-panel card"><div class="panel-art"><img class="art" alt="' + esc(p.alt) + '" src="' + B + 'assets/art/ch' + (r.ch || 1) + '/' + p.img + '"></div><div class="lines">' + p.lines.map(function (l) { return '<div class="line ' + l.s + '"><span class="spk ' + l.s + '">' + esc(root.RTPSub ? root.RTPSub(SPK[l.s]) : SPK[l.s]) + '</span><span class="txt">' + esc(l.t) + '</span></div>'; }).join('') + '</div></div>'; });
    h += '<p class="small muted">' + esc(r.cross || '') + '</p>';
    box.innerHTML = h;
  }
  function init() { var a = document.querySelector('[data-archive]'), b = document.querySelector('[data-record]'); if (a) index(a); if (b) record(b); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})(window);
