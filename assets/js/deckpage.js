/* PLANET MANUAL page: all cards, filter by chapter and file (chapter-aware since v1.3). */
(function (root) {
  'use strict';
  var D = root.RTPDeck, S = root.RTPStore, CHM = root.RTPChapters;
  function init() {
    var box = document.querySelector('[data-deck]'), back = root.RTPAdmin.returnLink('hub'), f = 0;
    var chs = CHM ? CHM.built().filter(function (c) { return D.cards(c).length; }) : [1];
    if (!chs.length) chs = [1];
    var q = /[?&]ch=(\d+)/.exec(location.search), ch = q && chs.indexOf(+q[1]) >= 0 ? +q[1] : 1;
    function rn(c) { return CHM ? CHM.roman(c) : 'I'; }
    function draw() {
      var CM = CHM ? CHM.get(ch) : { title: 'How Old, How Hot?' };
      var list = D.cards(ch).filter(function (c) { return !f || c.lesson === f; }), filed = list.filter(function (c) { return S.filed(ch, c.id); }).length;
      if (root.RTPChrome) root.RTPChrome.set({ back: back, kicker: 'PLANET MANUAL', title: 'Chapter ' + rn(ch) + ' · ' + CM.title });
      box.innerHTML = (chs.length > 1 ? '<div class="row" role="group" aria-label="chapter" style="margin:8px 0">' + chs.map(function (c) { return '<button class="btn' + (c === ch ? ' sel' : '') + '" type="button" data-ch="' + c + '">CHAPTER ' + rn(c) + '</button>'; }).join('') + '</div>' : '') +
        '<div class="row" style="justify-content:space-between;margin-bottom:6px"><p class="small muted" style="margin:0;flex:1;min-width:260px">' + D.cards(ch).length + ' cards · ' + filed + ' filed in this view. Cards decrypt when their file closes. Tap a symbol for its meaning and unit; ƒ opens the math tools.</p>' + D.toggleHTML() + '</div>' +
        '<div class="row" role="group" aria-label="filter" style="margin:8px 0">' + [0, 1, 2, 3, 4].map(function (n) { return '<button class="btn' + (n === f ? ' sel' : '') + '" type="button" data-f="' + n + '">' + (n ? rn(ch) + '.' + n : 'ALL') + '</button>'; }).join('') + '</div><div class="deck-grid" data-grid></div>';
      D.render(box.querySelector('[data-grid]'), list);
      box.querySelectorAll('[data-f]').forEach(function (b) { b.onclick = function () { f = +b.dataset.f; draw(); }; });
      box.querySelectorAll('[data-ch]').forEach(function (b) { b.onclick = function () { ch = +b.dataset.ch; f = 0; draw(); }; });
      if (root.RTPMath) root.RTPMath.render(box);
    }
    D.wire(box, draw); D.wireToggle(box, draw); draw(); D.fButton();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})(window);
