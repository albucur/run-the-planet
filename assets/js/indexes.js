/* ALL TOYS & FIELD SURVEYS and ALL CHECKRIDES index pages. */
(function (root) {
  'use strict';
  var S = root.RTPStore, B = root.RTP_BASE || '', D = root.RTP_CH1_DATA;
  function ic(n) { return root.RTPIcons ? root.RTPIcons.i(n) : ''; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var TOY = { 1: 'COOLING BALL · Kelvin mode', 2: 'COOLING BALL · Furnace mode', 3: 'HALF-LIFE CLOCK · Zircon mode', 4: 'HALF-LIFE CLOCK · Clean-room mode' };
  var FS = { 1: 'Lava Lake Drill', 2: 'Granite Heat Hunt', 3: 'Date the Zircon', 4: 'Blue-Ice Meteorites' };
  function toys(box) {
 if (root.RTPChrome) root.RTPChrome.set({ back: { href: B + 'index.html', label: '← CONTROL' }, kicker: 'ALL TOYS & FIELD SURVEYS', title: 'Chapter I · How Old, How Hot?', home: false });
    var h = '<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(260px,1fr))">';
    [1, 2, 3, 4].forEach(function (n) {
      var st = ['M1', 'M2', 'M3', 'M4'].map(function (m) { return m + ' ' + '★★★'.slice(0, S.toyStars(1, n, m)) + '☆☆☆'.slice(0, 3 - S.toyStars(1, n, m)); }).join(' · ');
      h += '<div class="card"><div class="kicker">FILE I.' + n + ' · ' + esc(D.lessons[n].title) + '</div><a class="btn" style="width:100%;margin:6px 0" href="' + B + 'chapters/ch1/f' + n + '/index.html?from=toys#toy">' + ic('toy') + 'TOY · ' + TOY[n] + '</a><div class="small muted">' + st + '</div><a class="btn" style="width:100%;margin:6px 0" href="' + B + 'chapters/ch1/f' + n + '/index.html?from=toys#field">' + ic('field') + 'Field Survey · ' + FS[n] + '</a><div class="small muted">best ' + '★★★'.slice(0, S.fieldStars(1, n)) + '☆☆☆'.slice(0, 3 - S.fieldStars(1, n)) + '</div></div>';
    });
    box.innerHTML = h + '</div>';
  }
  function rides(box) {
    if (root.RTPChrome) root.RTPChrome.set({ back: { href: B + 'index.html', label: '← CONTROL' }, kicker: 'ALL CHECKRIDES', title: 'ROX ASKS', home: false });
    var h = '<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(240px,1fr))">';
    var t = [1, 2, 3, 4].map(function (k) { var r = S.ride(1, k); return 'T' + k + (r.pass ? ' ✔' : ' –'); }).join(' · ');
    h += '<a class="ctile open" href="' + B + 'chapters/ch1/ride.html?from=checkrides"><span class="cn">' + ic('ride') + 'CHAPTER I</span><span class="ct">How Old, How Hot?</span><span class="small muted">' + t + (S.certified(1) ? ' · HABITABILITY CERTIFIED' : '') + '</span></a>';
    ['II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'].forEach(function (c) { h += '<div class="ctile locked" aria-disabled="true"><span class="cn">' + ic('lock') + 'CHAPTER ' + c + '</span><span class="ct">ROX ASKS</span><span class="small muted">LOCKED</span></div>'; });
    box.innerHTML = h + '</div>';
  }
  function init() { var a = document.querySelector('[data-toys]'), b = document.querySelector('[data-rides]'); if (a) toys(a); if (b) rides(b); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})(window);
