/* Chapter picker (v1.7: opening eye-candy hero, story title + thumbnail cards, closing eye-candy checkride card). */
(function (root) {
  'use strict';
  var S = root.RTPStore, B = root.RTP_BASE || '', CHM = root.RTPChapters;
  var ch = CHM ? CHM.pageChapter() : 1, CM = CHM ? CHM.get(ch) : { roman: 'I', title: 'How Old, How Hot?', system: 'Clock & interior heat' }, RN = CM.roman;
  var D = (CHM && CHM.data(ch)) || root.RTP_CH1_DATA;
  function ic(n) { return root.RTPIcons ? root.RTPIcons.i(n) : ''; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function thumbFor(n) {
    var list = D && D.story && D.story[n];
    if (list && list.length && list[0].img) return B + 'assets/art/ch' + ch + '/' + list[0].img;
    return B + 'assets/art/ch' + ch + '/open.jpg';
  }
  function altFor(n) {
    var list = D && D.story && D.story[n];
    return (list && list.length && list[0].alt) ? list[0].alt : (D.lessons[n].title || '');
  }
  function init() {
    var box = document.querySelector('[data-chapter]');
    if (root.RTPChrome) root.RTPChrome.set({ back: { href: B + 'index.html', label: '← CONTROL' }, kicker: 'CHAPTER ' + RN + ' · ' + CM.system.toUpperCase(), title: CM.title, home: false });
    var openImg = B + 'assets/art/ch' + ch + '/open.jpg';
    var closeImg = B + 'assets/art/ch' + ch + '/close.jpg';
    var h = '<section class="ch-hero" aria-label="Chapter ' + RN + ' opening vista">' +
      '<img src="' + openImg + '" alt="Chapter ' + RN + ' opening vista: ' + esc(CM.title) + '">' +
      '<div class="ch-hero-cap"><span class="ch-hero-k">CHAPTER ' + RN + ' · ' + esc(CM.system.toUpperCase()) + '</span>' +
      '<h2>' + esc(CM.title) + '</h2>' +
      '<p>Four files. Close each one by logging the briefing, clearing console missions M1 to M3, and earning a star on the Field Survey.</p></div></section>';
    h += '<div class="grid ch-stories">';
    [1, 2, 3, 4].forEach(function (n) {
      var done = S.realDone(ch, n), need = S.need(ch, n);
      h += '<a class="ctile story-card ' + (done ? 'open' : '') + '" href="' + B + 'chapters/ch' + ch + '/f' + n + '/index.html?from=ch' + ch + '">' +
        '<div class="cthumb"><img src="' + thumbFor(n) + '" alt="' + esc(altFor(n)) + '" loading="lazy"></div>' +
        '<div class="cbody"><span class="cn">' + ic(done ? 'check' : 'story') + 'FILE ' + RN + '.' + n + (done ? ' · COMPLETE' : '') + '</span>' +
        '<span class="ct">' + esc(D.lessons[n].title) + '</span>' +
        '<span class="small muted">' + esc(D.lessons[n].q) + '</span>' +
        '<span class="small cstat">' + (done ? '✔ closed' : 'to do: ' + esc(need.join(' · '))) + '</span></div></a>';
    });
    h += '</div>';
    h += '<a class="ctile open ride-card" href="' + B + 'chapters/ch' + ch + '/ride.html?from=ch' + ch + '">' +
      '<div class="cthumb ride-thumb"><img src="' + closeImg + '" alt="Chapter ' + RN + ' closing vista: ' + esc(CM.title) + '" loading="lazy"></div>' +
      '<div class="cbody"><span class="cn">' + ic('ride') + 'ROX ASKS · CHAPTER ' + RN + ' CHECKRIDE</span>' +
      '<span class="ct">Chapter ' + RN + ' checkride</span>' +
      '<span class="small muted">Four tiers. Units mandatory.' + (S.certified(ch) ? ' · HABITABILITY CERTIFIED' : '') + '</span></div></a>';
    box.innerHTML = h;
    if (root.RTPChrome && root.RTPChrome.board && ch !== 1) root.RTPChrome.board({ msg: 'CHAPTER ' + RN + ' · PICK A FILE TO OPEN' });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})(window);
