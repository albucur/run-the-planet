/* PLANET MANUAL page: all cards, filter by file. */
(function (root) {
  'use strict';
  var D = root.RTPDeck, S = root.RTPStore;
  function init() {
    var box = document.querySelector('[data-deck]'), back = root.RTPAdmin.returnLink('hub'), f = 0;
    function draw() {
      var list = D.cards(1).filter(function (c) { return !f || c.lesson === f; }), filed = list.filter(function (c) { return S.filed(1, c.id); }).length;
      box.innerHTML = '<div class="topbar row" style="justify-content:space-between"><a class="btn ghost" href="' + back.href + '">' + back.label + '</a>' + D.toggleHTML() + '</div><div class="kicker">PLANET MANUAL</div><h1>Chapter I · How Old, How Hot?</h1><p class="small muted">' + D.cards(1).length + ' cards · ' + filed + ' filed in this view. Cards decrypt when their file closes. Tap a symbol for its meaning and unit; ƒ opens the math tools.</p>' +
        '<div class="row" role="group" aria-label="filter" style="margin:8px 0">' + [0, 1, 2, 3, 4].map(function (n) { return '<button class="btn' + (n === f ? ' sel' : '') + '" type="button" data-f="' + n + '">' + (n ? 'I.' + n : 'ALL') + '</button>'; }).join('') + '</div><div class="deck-grid" data-grid></div>';
      D.render(box.querySelector('[data-grid]'), list);
      box.querySelectorAll('[data-f]').forEach(function (b) { b.onclick = function () { f = +b.dataset.f; draw(); }; });
      if (root.RTPMath) root.RTPMath.render(box);
    }
    D.wire(box, draw); D.wireToggle(box, draw); draw(); D.fButton();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})(window);
