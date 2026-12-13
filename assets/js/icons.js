/* RTPIcons: ONE shared inline-SVG icon set (24px grid, 1.9 stroke, round caps). Same icon = same concept everywhere. No external requests. */
(function (root) {
  'use strict';
  var P = {
    story: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="M4 18l5-5 4 4 3-3 4 4"/>',
    toy: '<path d="M5 4v16M12 4v16M19 4v16"/><circle cx="5" cy="14" r="2.3"/><circle cx="12" cy="8" r="2.3"/><circle cx="19" cy="16" r="2.3"/>',
    manual: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 5.5v16M9 8h7M9 12h5"/>',
    field: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
    firmware: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    ride: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 13l2 2 4-4"/>',
    samples: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/>',
    save: '<path d="M5 3h11l4 4v14H5z"/><path d="M8 3v6h7V3M8 21v-7h8v7"/>',
    demo: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    admin: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    decode: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',
    back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    next: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    chapter: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
    check: '<path d="M4 12.5l5 5L20 6.5"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',
    restore: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
    fx: '<path d="M15 4c-3 0-3.5 2-4 5l-1.5 11c-.4 2.3-1.700 3-3.500 3"/><path d="M7 11h9"/>',
    exit: '<path d="M10 4H5v16h5M15 8l4 4-4 4M19 12H9"/>',
    answers: '<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.600 2.600 0 1 1 3.700 2.300c-.8.5-1.200 1-1.200 2M12 17h.01"/>'
  };
  function i(name, cls) { var p = P[name]; if (!p) return ''; return '<svg class="ic' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">' + p + '</svg>'; }
  var out = { i: i, names: Object.keys(P) };
  // legacy accessors (v1 code used RTPIcons.story, RTPIcons.code, ...)
  Object.keys(P).forEach(function (k) { out[k] = i(k); });
  out.code = out.manual; out.log = out.firmware;
  root.RTPIcons = out;
})(window);
