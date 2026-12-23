/* Professor console: decode save codes, view progress tables, heavy-math quick index (Alex only). */
(function (root) {
  'use strict';
  function ic(n) { return root.RTPIcons ? root.RTPIcons.i(n) : ''; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function table(save) {
    var h = '';
    Object.keys(save.ch || {}).forEach(function (n) {
      var c = save.ch[n]; h += '<h3>Chapter ' + n + '</h3><table class="small" style="width:100%;border-collapse:collapse">';
      [1, 2, 3, 4].forEach(function (s) { var k = ((root.RTPStore.fkey && root.RTPStore.fkey(+n, s)) || 'I.' + s), t = (c.toy || {})[k] || {}; h += '<tr><td>' + k + '</td><td>' + ((c.subs || {})[s] ? '✔ complete' : '…') + '</td><td>story ' + ((c.story || {})[s] ? '✔' : '–') + '</td><td>toy ' + ['M1', 'M2', 'M3', 'M4'].map(function (m) { return m + ':' + (t[m] || 0) + '★'; }).join(' ') + '</td><td>survey ' + ((c.ft || {})[k] || 0) + '★</td></tr>'; });
      h += '</table><p class="small">ROX ASKS: ' + [1, 2, 3, 4].map(function (t) { var r = (c.ride || {})['t' + t] || {}; return 'T' + t + ' ' + (r.pass ? 'PASS' : '–') + (r.perfect ? ' (perfect)' : '') + ' best ' + (r.best || 0); }).join(' · ') + '</p><p class="small">Manual filed: ' + ((c.deck || {}).filed || []).length + ' · Trilobites: ' + (c.tri || []).length + '</p>';
    });
    return h || '<p class="muted">Empty save.</p>';
  }
  function init() {
    var box = document.getElementById('console'); if (!box) return;
    if (root.RTPChrome) root.RTPChrome.set({ back: { href: (root.RTP_BASE || '') + 'index.html', label: '← CONTROL' }, kicker: 'PROFESSOR MODE', title: 'Console', home: false });
    if (!(root.RTPAdmin && root.RTPAdmin.isProf())) { box.innerHTML = '<div class="card"><h2>Professor console</h2><p>Long-press the <b>build ' + (root.RTP_BUILD || '') + '</b> label for 3 seconds and enter the Professor passcode to open the console.</p></div>'; return; }
    box.innerHTML = '<div class="card"><h2>' + ic('decode') + ' Decode a save code</h2><textarea id="code" class="num" style="min-height:90px" placeholder="RTP1.…"></textarea><div class="row" style="margin:8px 0"><button class="btn primary" id="dec">' + ic('decode') + 'DECODE</button><button class="btn" id="mine">' + ic('save') + 'THIS DEVICE</button></div><div id="out"></div></div>' +
      '<div class="card" style="margin-top:14px"><h2>Heavy-Math Quick Index (Alex only)</h2><div id="heavy"></div></div>';
    var out = document.getElementById('out');
    document.getElementById('dec').onclick = function () { var r = root.RTPSave.decode(document.getElementById('code').value); out.innerHTML = r.ok ? '<p class="small muted">Saved ' + new Date(r.t * 1000).toLocaleString() + '</p>' + table(r.save) : '<div class="feedback bad">' + esc(r.err) + '</div>'; };
    document.getElementById('mine').onclick = function () { out.innerHTML = table(root.RTPStore.get()); };
    var D = root.RTP_RIDE_CH1, D2 = root.RTP_RIDE_CH2, D3 = root.RTP_RIDE_CH3, D4 = root.RTP_RIDE_CH4, D5 = root.RTP_RIDE_CH5, D6 = root.RTP_RIDE_CH6, D7 = root.RTP_RIDE_CH7, D8 = root.RTP_RIDE_CH8, hv = document.getElementById('heavy');
    if (D && hv) var rows = function (DD, tag) { return DD ? DD.items.filter(function (i) { return i.heavy; }).map(function (i) { return '<tr><td class="mono">' + tag + ' ' + i.id + '</td><td>' + esc(i.heavyNote) + '</td></tr>'; }).join('') : ''; };
      var cnt = function (DD) { return DD ? DD.items.filter(function (i) { return i.heavy; }).length : 0; };
      hv.innerHTML = '<table class="small">' + rows(D, 'I') + rows(D2, 'II') + rows(D3, 'III') + rows(D4, 'IV') + rows(D5, 'V') + rows(D6, 'VI') + rows(D7, 'VII') + '</table><p class="small muted">Chapter I: ' + cnt(D) + ' of 30 items flagged.' + (D2 ? ' Chapter II: ' + cnt(D2) + ' of 30 items flagged.' : '') + (D3 ? ' Chapter III: ' + cnt(D3) + ' of 30 items flagged.' : '') + (D4 ? ' Chapter IV: ' + cnt(D4) + ' of 30 items flagged.' : '') + (D5 ? ' Chapter V: ' + cnt(D5) + ' of 30 items flagged.' : '') + (D6 ? ' Chapter VI: ' + cnt(D6) + ' of 30 items flagged.' : '') + (D7 ? ' Chapter VII: ' + cnt(D7) + ' of 30 items flagged.' : '') + (D8 ? ' Chapter VIII: ' + cnt(D8) + ' of 30 items flagged.' : '') + (D5 ? ' Chapter V: ' + cnt(D5) + ' of 30 items flagged.' : '') + '</p>';
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})(window);
