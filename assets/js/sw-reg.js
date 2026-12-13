/* Offline: register the service worker (same origin only). */
(function (root) { if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) { root.addEventListener('load', function () { navigator.serviceWorker.register((root.RTP_BASE || '') + 'sw.js').catch(function () { }); }); } })(window);
