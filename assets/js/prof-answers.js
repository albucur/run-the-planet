/* SHOW ANSWER / PLUG IN (Professor / Demo Mode only). Reads straight from window.RTP_QZ registrations. */
(function (root) {
  'use strict';
  function el(h) { var d = document.createElement('div'); d.innerHTML = h.trim(); return d.firstChild; }
  function items() { return root.RTP_QZ ? root.RTP_QZ.list().filter(function (q) { return (q.kind === 'toy' || q.kind === 'survey' || q.kind === 'ride') && typeof q.answers === 'function' && (!q.active || q.active()); }) : []; }
  function open() {
    if (!(root.RTPAdmin && root.RTPAdmin.active())) return;
    var list = items(); if (!list.length) return;
    var html = '<div class="modal-back" role="dialog" aria-modal="true"><div class="modal"><div class="kicker">SHOW ANSWER / PLUG IN</div>';
    list.forEach(function (q, i) { var k = q.kind === 'toy' ? 'CONSOLE' : q.kind === 'ride' ? 'CHECKRIDE' : 'FIELD SURVEY'; html += '<div class="card" style="margin:10px 0"><h3>' + k + ' · ' + q.sub + '</h3><div class="ans">' + q.answers() + '</div><button class="btn gold" data-plug="' + i + '">' + (q.kind === 'ride' ? 'PLUG IT IN' : 'PLUG THEM IN') + '</button></div>'; });
    html += '<button class="btn ghost" data-x>CLOSE</button></div></div>';
    var back = el(html); document.body.appendChild(back);
    if (root.RTPMath) root.RTPMath.render(back);
    back.addEventListener('click', function (e) {
      var p = e.target.getAttribute && e.target.getAttribute('data-plug');
      if (p !== null && p !== undefined) { var q = list[+p]; if (q.tab && root.RTPLesson) root.RTPLesson.show(q.tab); q.solve(); back.remove(); return; }
      if (e.target === back || e.target.hasAttribute('data-x')) back.remove();
    });
  }
  function refresh() { if (root.RTPAdmin) root.RTPAdmin.showAnswersButton(items().length > 0 && root.RTPAdmin.active()); }
  root.RTPProfAnswers = { open: open, refresh: refresh };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(refresh, 0); }); else setTimeout(refresh, 0);
})(window);
