/* Chapter picker (chapter-aware since v1.3: reads the chapter from the page path and the registry). */
(function (root) {
  'use strict';
  var S = root.RTPStore, B = root.RTP_BASE || '', CHM = root.RTPChapters;
  var ch = CHM ? CHM.pageChapter() : 1, CM = CHM ? CHM.get(ch) : { roman: 'I', title: 'How Old, How Hot?', system: 'Clock & interior heat' }, RN = CM.roman;
  var D = (CHM && CHM.data(ch)) || root.RTP_CH1_DATA;
  function ic(n) { return root.RTPIcons ? root.RTPIcons.i(n) : ''; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function init() {
    var box = document.querySelector('[data-chapter]');
    if (root.RTPChrome) root.RTPChrome.set({ back: { href: B + 'index.html', label: '← CONTROL' }, kicker: 'CHAPTER ' + RN + ' · ' + CM.system.toUpperCase(), title: CM.title, home: false });
    var h = '<p class="muted">Four files. Each one closes when the briefing is logged, console missions M1 to M3 are passed and the Field Survey earns at least one star.</p><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(250px,1fr))">';
    [1, 2, 3, 4].forEach(function (n) {
      var done = S.realDone(ch, n), need = S.need(ch, n);
      h += '<a class="ctile ' + (done ? 'open' : '') + '" href="' + B + 'chapters/ch' + ch + '/f' + n + '/index.html?from=ch' + ch + '"><span class="cn">' + ic(done ? 'check' : 'story') + 'FILE ' + RN + '.' + n + (done ? ' · COMPLETE' : '') + '</span><span class="ct">' + esc(D.lessons[n].title) + '</span><span class="small muted">' + esc(D.lessons[n].q) + '</span><span class="small">' + (done ? '✔ closed' : 'to do: ' + esc(need.join(' · '))) + '</span></a>';
    });
    h += '<a class="ctile open" href="' + B + 'chapters/ch' + ch + '/ride.html?from=ch' + ch + '"><span class="cn">' + ic('ride') + 'ROX ASKS</span><span class="ct">Chapter ' + RN + ' checkride</span><span class="small muted">Four tiers. Units mandatory.' + (S.certified(ch) ? ' · HABITABILITY CERTIFIED' : '') + '</span></a></div>';
    box.innerHTML = h;
    if (root.RTPChrome && root.RTPChrome.board && ch !== 1) root.RTPChrome.board({ msg: 'CHAPTER ' + RN + ' · PICK A FILE TO OPEN' });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})(window);
