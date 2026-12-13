/* Tiny inline SVG icons (no external files). */
(function (root) {
  var s = function (p) { return '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + p + '</svg>'; };
  root.RTPIcons = {
    story: s('<path d="M4 5h16v12H8l-4 3z"/>'), toy: s('<circle cx="12" cy="12" r="8"/><path d="M12 4v16M4 12h16"/>'),
    code: s('<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>'), field: s('<path d="M3 20l6-12 4 7 3-4 5 9z"/>'),
    log: s('<path d="M5 4h14v16H5z"/><path d="M8 8h8M8 12h6"/>'), lock: s('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
    star: s('<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>'), f: '<span aria-hidden="true" style="font-style:italic;font-weight:800">ƒ</span>'
  };
})(window);
