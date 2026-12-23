/* Professor Mode / Demo Mode, banner offset, return navigation.
   Passcodes are stored ONLY as SHA-256 hashes (checked with crypto.subtle). DEMO_HASH is the real Demo passcode hash (v1.1.1);
   PROF_HASH is still a placeholder (deferred by Alex). Input is hashed exactly as typed (no trim, no case folding). */
(function (root) {
  'use strict';
  var PROF_HASH = 'c0dd86967412fa67cddaf14e685adf1b0bc5e66ec2df4d1cd5ba33799ac89c89';
  var DEMO_HASH = '04efaf080f5a3e74e1c29d1ca6a48569382cbbcd324e8d59d2b83ef21c039f00';
  var BASE = root.RTP_BASE || '';
  function ss() { try { return root.sessionStorage; } catch (e) { return null; } }
  function mode() { var s = ss(); var m = s && s.getItem('rtp.mode'); return m === 'prof' || m === 'demo' ? m : ''; }
  function setMode(m) { var s = ss(); if (!s) return; if (m) s.setItem('rtp.mode', m); else s.removeItem('rtp.mode'); }
  function sha256(str) {
    if (!(root.crypto && root.crypto.subtle)) return Promise.reject(new Error('Secure context needed (https) to check passcodes.'));
    return root.crypto.subtle.digest('SHA-256', new TextEncoder().encode(str)).then(function (b) { return Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); });
  }
  function lock() { try { return JSON.parse(root.localStorage.getItem('rtp.lock') || '{"f":0,"until":0}'); } catch (e) { return { f: 0, until: 0 }; } }
  function setLock(o) { try { root.localStorage.setItem('rtp.lock', JSON.stringify(o)); } catch (e) { } }
  function tryPass(kind, pass) {
    var L = lock(), now = Date.now();
    if (L.until > now) return Promise.resolve({ ok: false, wait: Math.ceil((L.until - now) / 1000) });
    return sha256(pass).then(function (h) {
      var want = kind === 'prof' ? PROF_HASH : DEMO_HASH;
      if (h === want) { setLock({ f: 0, until: 0 }); setMode(kind); return { ok: true }; }
      L.f = (L.f || 0) + 1; var w = Math.min(30, Math.pow(2, L.f)); L.until = Date.now() + w * 1000; setLock(L);
      return { ok: false, wait: w };
    });
  }
  function el(h) { var d = document.createElement('div'); d.innerHTML = h.trim(); return d.firstChild; }
  function askPass(kind) {
    var name = kind === 'prof' ? 'Professor Mode' : 'DEMO MODE';
    var back = el('<div class="modal-back" role="dialog" aria-modal="true"><div class="modal"><div class="kicker">' + name + '</div><h2>Passcode</h2><p class="muted small">Read-only: unlocks everything for review, saves nothing.</p><form><input type="password" autocomplete="off" aria-label="Passcode"><div class="row" style="margin-top:10px"><button class="btn primary" type="submit">UNLOCK</button><button class="btn ghost" type="button" data-x>CANCEL</button></div><div class="feedback info" aria-live="polite"></div></form></div></div>');
    document.body.appendChild(back);
    var inp = back.querySelector('input'), fb = back.querySelector('.feedback'); inp.focus();
    back.querySelector('[data-x]').onclick = function () { back.remove(); };
    back.querySelector('form').onsubmit = function (e) {
      e.preventDefault();
      tryPass(kind, inp.value).then(function (r) { inp.value = ''; if (r.ok) { fb.textContent = 'Unlocked.'; setTimeout(function () { location.reload(); }, 300); } else fb.textContent = 'Not accepted. Try again in ' + r.wait + ' s.'; }, function (err) { fb.textContent = err.message; });
    };
  }
  function magic() {
    var u = new URL(location.href), v = u.searchParams.get('demo');
    if (v === null) return;
    u.searchParams.delete('demo'); history.replaceState(null, '', u.pathname + (u.search ? u.search : '') + u.hash);
    tryPass('demo', v).then(function (r) { if (r.ok) location.reload(); });
  }
  var banner;
  function ic(n) { return root.RTPIcons ? root.RTPIcons.i(n) : ''; }
  function setBannerH() { var h = banner && !banner.hidden ? banner.getBoundingClientRect().height : 0; document.documentElement.style.setProperty('--banner-h', Math.round(h) + 'px'); }
  function buildBanner() {
    banner = el('<div class="banner" role="status" hidden></div>');
    document.body.insertBefore(banner, document.body.firstChild);
    var m = mode();
    if (m) {
      banner.innerHTML = '<span>' + (m === 'prof' ? 'PROFESSOR MODE' : 'DEMO MODE') + ' · read-only · everything unlocked</span><span style="flex:1"></span>' +
        '<button class="btn" data-ans hidden>' + ic('answers') + 'SHOW ANSWERS</button>' + (m === 'prof' ? '<a class="btn" href="' + BASE + 'admin/index.html">' + ic('admin') + 'CONSOLE</a>' : '') + '<button class="btn" data-exit>' + ic('exit') + 'EXIT</button>';
      banner.hidden = false;
      banner.querySelector('[data-exit]').onclick = function () { setMode(''); location.reload(); };
      banner.querySelector('[data-ans]').onclick = function () { if (root.RTPProfAnswers) root.RTPProfAnswers.open(); };
    }
    if ('ResizeObserver' in root) new ResizeObserver(setBannerH).observe(banner);
    root.addEventListener('resize', setBannerH); setBannerH();
  }
  function showAnswersButton(on) { if (!banner) return; var b = banner.querySelector('[data-ans]'); if (b) b.hidden = !on; setBannerH(); }
  function buildLabel() {
    var b = document.querySelector('.build-label');
    if (!b) { b = el('<div class="build-label fixed" aria-label="build ' + (root.RTP_BUILD || '') + '">build ' + (root.RTP_BUILD || '') + '</div>'); document.body.appendChild(b); }
    var t = null, x0 = 0, y0 = 0;
    function cancel() { if (t) clearTimeout(t); t = null; b.classList.remove('holding'); }
    b.addEventListener('pointerdown', function (e) { x0 = e.clientX; y0 = e.clientY; b.classList.add('holding'); t = setTimeout(function () { cancel(); if (mode() === 'prof') location.href = BASE + 'admin/index.html'; else askPass('prof'); }, 3000); });
    b.addEventListener('pointermove', function (e) { if (t && Math.hypot(e.clientX - x0, e.clientY - y0) > 12) cancel(); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) { b.addEventListener(ev, cancel); });
    b.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  }
  var FROM = {
    toys: { href: 'toys.html', label: '← ALL TOYS & FIELD SURVEYS' },
    checkrides: { href: 'checkrides.html', label: '← ALL CHECKRIDES' },
    hub: { href: 'index.html', label: '← CONTROL' },
    deck: { href: 'deck/index.html', label: '← PLANET MANUAL' },
    archive: { href: 'archive/index.html', label: '← CORE SAMPLES' },
    ch1: { href: 'chapters/ch1/index.html', label: '← CHAPTER I' },
    ch2: { href: 'chapters/ch2/index.html', label: '← CHAPTER II' }, ch3: { href: 'chapters/ch3/index.html', label: '← CHAPTER III' }, ch4: { href: 'chapters/ch4/index.html', label: '← CHAPTER IV' }, ch5: { href: 'chapters/ch5/index.html', label: '← CHAPTER V' }
  };
  function returnLink(fallback) {
    var f = new URLSearchParams(location.search).get('from') || fallback || 'hub';
    var m = /^ch(\d+)f(\d+)$/.exec(f);
    if (m) {
      var st = null; try { st = JSON.parse(ss().getItem('rtp.ret.' + f) || 'null'); } catch (e) { }
      var tab = (st && st.tab) || 'story';
      return { href: BASE + 'chapters/ch' + m[1] + '/f' + m[2] + '/index.html?ret=1#' + tab, label: '← BACK TO ' + (['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'][+m[1]] || m[1]) + '.' + m[2], key: f };
    }
    var r = FROM[f] || FROM.hub; return { href: BASE + r.href, label: r.label, key: f };
  }
  function saveReturn(key, state) { try { ss().setItem('rtp.ret.' + key, JSON.stringify(state)); } catch (e) { } }
  function readReturn(key) { try { return JSON.parse(ss().getItem('rtp.ret.' + key) || 'null'); } catch (e) { return null; } }
  root.RTPAdmin = {
    active: function () { return !!mode(); }, mode: mode, isProf: function () { return mode() === 'prof'; }, isDemo: function () { return mode() === 'demo'; },
    askPass: askPass, sha256: sha256, exit: function () { setMode(''); }, returnLink: returnLink, saveReturn: saveReturn, readReturn: readReturn,
    showAnswersButton: showAnswersButton, setBannerH: setBannerH, _hashes: { prof: PROF_HASH, demo: DEMO_HASH }
  };
  function init() { buildBanner(); buildLabel(); magic(); document.querySelectorAll('[data-demo-btn]').forEach(function (b) { b.addEventListener('click', function () { askPass('demo'); }); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})(window);
