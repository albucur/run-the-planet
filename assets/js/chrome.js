/* RTPChrome: the shared app bar (back link, kicker, title, CONTROL, build label). Same on every page. */
(function (root) {
  'use strict';
  var BASE = root.RTP_BASE || '', bar = null;
  function I(n) { return root.RTPIcons ? root.RTPIcons.i(n) : ''; }
  function ensure() {
    if (bar) return bar;
    bar = document.createElement('header'); bar.className = 'appbar'; bar.setAttribute('data-appbar', '');
    bar.innerHTML = '<a class="abtn back" data-back hidden></a><span class="logo" data-logo hidden>' + I('globe') + '</span><div class="ttl"><div class="kick" data-kick></div><div class="name" data-name></div></div>' +
      '<a class="abtn home" data-home href="' + BASE + 'index.html" aria-label="CONTROL" title="CONTROL">' + I('globe') + '</a>' +
      '<div class="build-label" aria-label="build ' + (root.RTP_BUILD || '') + '">build ' + (root.RTP_BUILD || '') + '</div>';
    var main = document.querySelector('main') || document.body.firstChild;
    main.parentNode.insertBefore(bar, main);
    return bar;
  }
  function set(o) {
    o = o || {}; var b = ensure(), back = b.querySelector('[data-back]'), logo = b.querySelector('[data-logo]'), home = b.querySelector('[data-home]');
    if (o.back) { back.hidden = false; back.href = o.back.href; back.innerHTML = I('back') + '<span class="lbl">' + String(o.back.label || '').replace(/^\s*←\s*/, '') + '</span>'; back.setAttribute('aria-label', String(o.back.label || '').replace(/^\s*←\s*/, '')); logo.hidden = true; }
    else { back.hidden = true; logo.hidden = false; }
    b.querySelector('[data-kick]').textContent = o.kicker || ''; b.querySelector('[data-name]').textContent = o.title || '';
    home.hidden = o.home === false;
  }
  ensure();
  root.RTPChrome = { set: set, ensure: ensure, icon: I };
})(window);
