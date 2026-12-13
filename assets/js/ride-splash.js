/* Animated tier splash: ~2.5 s canvas deep-time spiral. window.RTP_SPLASH = { play(tier), skip(), state() } */
(function (root) {
  'use strict';
  var CFG = root.RTP_RIDE_CONFIG, st = { tier: 0, playing: false, frames: 0, skipped: false, done: true }, el = null, raf = 0, resolveFn = null, keyH = null;
  var NAMES = { 1: ['LOCAL WEATHER', 'about 10 days'], 2: ['ICE AGE', '100,000 years'], 3: ['SUPERCONTINENT', '300 million years'], 4: ['SNOWBALL EARTH', '700 million years ago'] };
  function reduced() { try { return root.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } }
  function draw(cv, tier, p) {
    var W = cv.width = cv.clientWidth * (root.devicePixelRatio || 1), H = cv.height = cv.clientHeight * (root.devicePixelRatio || 1), g = cv.getContext('2d'), cx = W / 2, cy = H / 2, R0 = Math.min(W, H);
    g.fillStyle = '#030616'; g.fillRect(0, 0, W, H);
    var decades = Math.log10(CFG.tierYears[tier] * 365.25), turns = decades * p, k = 0.06 * R0;
    // spiral arm: one turn per factor of ten
    g.lineWidth = Math.max(2, R0 / 300); g.strokeStyle = 'rgba(255,211,107,.75)'; g.beginPath();
    for (var a = 0; a <= turns * Math.PI * 2; a += 0.04) { var r = k * Math.pow(1.18, a), x = cx + r * Math.cos(a), y = cy + r * Math.sin(a); a ? g.lineTo(x, y) : g.moveTo(x, y); }
    g.stroke();
    for (var i = 1; i <= Math.floor(turns); i++) { var aa = i * Math.PI * 2, rr = k * Math.pow(1.18, aa); g.fillStyle = 'rgba(200,240,255,.85)'; g.beginPath(); g.arc(cx + rr, cy, Math.max(2, R0 / 220), 0, 7); g.fill(); } // zircon glints, one per decade
    // globe cools from magma to crust
    var gr = R0 * 0.13, hot = Math.max(0, 1 - p * 1.4), cool = 1 - hot;
    var gg = g.createRadialGradient(cx - gr * 0.3, cy - gr * 0.3, gr * 0.1, cx, cy, gr);
    var c1 = tier === 4 && p > 0.7 ? '#f4f8ff' : 'rgb(' + Math.round(255 * hot + 60 * cool) + ',' + Math.round(120 * hot + 70 * cool) + ',' + Math.round(40 * hot + 80 * cool) + ')';
    gg.addColorStop(0, c1); gg.addColorStop(1, tier === 4 && p > 0.7 ? '#9fc3e8' : '#1a1410'); g.fillStyle = gg; g.beginPath(); g.arc(cx, cy, gr, 0, 7); g.fill();
    g.save(); g.beginPath(); g.arc(cx, cy, gr, 0, 7); g.clip();
    if (tier === 1) { g.fillStyle = 'rgba(255,255,255,.35)'; for (var c = 0; c < 5; c++) { var ox = ((p * 3 + c * 0.37) % 1) * gr * 2.4 - gr * 1.2; g.beginPath(); g.ellipse(cx + ox, cy - gr * 0.5 + c * gr * 0.25, gr * 0.3, gr * 0.08, 0, 0, 7); g.fill(); } }
    if (tier === 2) { var ice = gr * (0.25 + 0.15 * Math.sin(p * 12)); g.fillStyle = 'rgba(235,248,255,.9)'; g.fillRect(cx - gr, cy - gr, gr * 2, ice); g.fillRect(cx - gr, cy + gr - ice, gr * 2, ice); }
    if (tier === 3) { g.fillStyle = 'rgba(123,190,110,.85)'; var s = 1 - p; [[-0.5, -0.1], [0.45, 0.15], [0, 0.5]].forEach(function (q) { g.beginPath(); g.ellipse(cx + q[0] * gr * s, cy + q[1] * gr * s, gr * 0.35, gr * 0.25, q[0], 0, 7); g.fill(); }); }
    g.restore();
    if (tier === 4 && p > 0.75) { g.fillStyle = 'rgba(10,15,40,.85)'; g.beginPath(); g.arc(cx + gr * 1.8, cy - gr * 0.4, gr * 0.35, 0, 7); g.fill(); g.beginPath(); g.ellipse(cx + gr * 1.8, cy + gr * 0.5, gr * 0.5, gr * 0.6, 0, Math.PI, 0); g.fill(); } // Examiner silhouette
  }
  function cleanup() { if (raf) cancelAnimationFrame(raf); raf = 0; if (keyH) document.removeEventListener('keydown', keyH); keyH = null; if (el) el.remove(); el = null; st.playing = false; st.done = true; var f = resolveFn; resolveFn = null; if (f) f(st.skipped ? 'skipped' : 'done'); }
  function skip() { if (!st.playing) return false; st.skipped = true; cleanup(); return true; }
  function play(tier) {
    if (st.playing) cleanup();
    st = { tier: tier, playing: true, frames: 0, skipped: false, done: false, reduced: reduced() };
    el = document.createElement('div'); el.className = 'splash'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Tier ' + tier + ' splash');
    el.innerHTML = '<canvas aria-hidden="true"></canvas><div class="tname"><div>TIER ' + tier + '</div><div>' + NAMES[tier][0] + '</div><div style="font-size:1rem;letter-spacing:.08em;color:#a8b3d8">' + NAMES[tier][1] + '</div></div><button class="btn skip" type="button">SKIP →</button>';
    document.body.appendChild(el);
    var cv = el.querySelector('canvas'), nm = el.querySelector('.tname');
    el.querySelector('.skip').onclick = function (e) { e.stopPropagation(); skip(); };
    el.addEventListener('pointerdown', function (e) { if (!e.target.closest('.skip')) skip(); });
    keyH = function (e) { if (e.key === ' ' || e.key === 'Enter' || e.key === 'Escape' || e.key === 'Esc') { e.preventDefault(); skip(); } }; document.addEventListener('keydown', keyH);
    var pr = new Promise(function (res) { resolveFn = res; });
    if (st.reduced) { draw(cv, tier, 1); st.frames = 1; nm.classList.add('on'); setTimeout(function () { if (st.playing && st.tier === tier) cleanup(); }, 1200); return pr; }
    var t0 = performance.now(), S = CFG.splash;
    function frame(now) {
      if (!st.playing) return; var t = now - t0; st.frames++;
      var z = t < S.fadeIn ? 0 : Math.min(1, (t - S.fadeIn) / (S.zoomEnd - S.fadeIn)), e = z < 0.5 ? 2 * z * z : 1 - Math.pow(-2 * z + 2, 2) / 2;
      cv.style.opacity = Math.min(1, t / S.fadeIn); draw(cv, tier, e);
      if (t >= S.zoomEnd) nm.classList.add('on');
      if (t >= S.ms) { cleanup(); return; }
      raf = requestAnimationFrame(frame);
    }
    draw(cv, tier, 0); st.frames = 1; raf = requestAnimationFrame(frame);
    return pr;
  }
  root.RTP_SPLASH = { play: play, skip: skip, state: function () { return { tier: st.tier, playing: st.playing, frames: st.frames, skipped: st.skipped, done: st.done, reduced: !!st.reduced }; } };
})(window);
