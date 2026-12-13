/* KaTeX render helper. Delimiters \( \) and \[ \] only (never $). throwOnError:false so a bad formula shows a visible .katex-error for QA. */
(function (root) {
  'use strict';
  var OPTS = { delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }], throwOnError: false, ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'option'] };
  function render(el) { if (!root.renderMathInElement) return; try { root.renderMathInElement(el || document.body, OPTS); } catch (e) { } }
  function tex(s, display) { if (!root.katex) return s; return root.katex.renderToString(s, { throwOnError: false, displayMode: !!display }); }
  root.RTPMath = { render: render, tex: tex, opts: OPTS };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { render(document.body); }); else render(document.body);
})(window);
