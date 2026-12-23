/* PLANET MANUAL tab inside a lesson (cards for this file) */
(function (root) {
  'use strict';
  function mount(box, ch, lesson, fromKey) {
    var D = root.RTPDeck, S = root.RTPStore;
    function draw() {
      var list = D.cards(ch).filter(function (c) { return c.lesson === lesson; });
      var done = S.isDone(ch, lesson);
      box.innerHTML = '<div class="row" style="justify-content:space-between;margin-bottom:10px"><div><div class="kicker">PLANET MANUAL · ' + ((root.RTPChapters && root.RTPChapters.roman(ch)) || 'I') + '.' + lesson + '</div><div class="small muted">' + (done ? 'Decrypted. File each card into your vault.' : 'ENCRYPTED until you finish this file: ' + S.need(ch, lesson).join(', ') + '.') + '</div></div>' + D.toggleHTML() + '</div><div class="deck-grid" data-grid></div><p class="small"><a href="' + root.RTP_BASE + 'deck/index.html?from=' + fromKey + '">Open the whole PLANET MANUAL →</a></p>';
      D.render(box.querySelector('[data-grid]'), list);
    }
    D.wire(box, draw); D.wireToggle(box, draw); draw();
    return { redraw: draw };
  }
  root.RTPDeckTab = { mount: mount };
})(window);
