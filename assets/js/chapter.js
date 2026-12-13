/* Chapter I picker. */
(function (root) {
  'use strict';
  var S = root.RTPStore, B = root.RTP_BASE || '', D = root.RTP_CH1_DATA;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function init() {
    var box = document.querySelector('[data-chapter]');
    var h = '<div class="topbar"><a class="btn ghost" href="' + B + 'index.html">← CONTROL</a></div><div class="kicker">CHAPTER I · Clock &amp; interior heat</div><h1>How Old, How Hot?</h1><p class="muted">Four files. Each one closes when the story is logged, toy missions M1 to M3 are passed and the Field Survey earns at least one star.</p><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(250px,1fr))">';
    [1, 2, 3, 4].forEach(function (n) {
      var done = S.realDone(1, n), need = S.need(1, n);
      h += '<a class="ctile ' + (done ? 'open' : '') + '" href="' + B + 'chapters/ch1/f' + n + '/index.html?from=ch1"><span class="cn">FILE I.' + n + (done ? ' · COMPLETE' : '') + '</span><span class="ct">' + esc(D.lessons[n].title) + '</span><span class="small muted">' + esc(D.lessons[n].q) + '</span><span class="small">' + (done ? '✔ closed' : 'to do: ' + esc(need.join(' · '))) + '</span></a>';
    });
    h += '<a class="ctile open" href="' + B + 'chapters/ch1/ride.html?from=ch1"><span class="cn">ROX ASKS</span><span class="ct">Chapter I checkride</span><span class="small muted">Four tiers. Units mandatory.' + (S.certified(1) ? ' · HABITABILITY CERTIFIED' : '') + '</span></a></div>';
    box.innerHTML = h;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})(window);
