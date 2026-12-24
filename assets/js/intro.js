/* Run the Planet · v1.11: 6-beat Hub intro splash (Deep Time Control).
   First visit to index.html opens it automatically (unless ?nointro=1); SKIP / Escape leaves for the Hub;
   REPLAY INTRO in the Hub board opens it again from Beat 1. Beat 6 is the Operator Callsign check-in, which
   writes the global learner name through RTPStore.setLearner(). The "seen" flag lives in the rtp.v1 save (introSeen). */
(function (root) {
  'use strict';
  var S = root.RTPStore, BASE = root.RTP_BASE || '';
  var BEATS = [
    { img: 'b1', kicker: 'BEAT 1 OF 6 · COLD OPEN', title: 'ZERO MANUALS FOUND',
      pill: 'EARTH · AGE 4.54 Ga · WARRANTY EXPIRED · OPERATING MANUAL: MISSING',
      lines: [['ROX', 'Good news: you\u2019ve been handed a working planet. Bad news: nobody left the instructions, and Dusty just touched the thermostat.']] },
    { img: 'b2', kicker: 'BEAT 2 OF 6 · THE BRIDGE', title: 'DECK 4\u2019S MEMO',
      lines: [['DUSTY', 'Relax! The experts on Deck 4 sent down a 900-page memo explaining the whole planet. We don\u2019t even need to test anything.'],
              ['ROX', 'Deck 4\u2019s memo says continents can\u2019t move and ice ages are a rumor. Down here we measure the rocks, check the math, and poke the planet until it confesses.'],
              ['{LEARNER_UPPER}', 'Also, Dusty, your clipboard\u2019s on fire.']] },
    { img: 'b3', kicker: 'BEAT 3 OF 6 · THE EVIDENCE BAY', title: 'FIRST PRINCIPLES ONLY',
      pill: 'LAB RULE 01 · MEASURE EVERYTHING · TRUST NO MEMO',
      lines: [['', 'No memorizing slogans. No taking experts on faith. Every mystery on this planet leaves fingerprints in rock, ice, air, and light\u2014and every claim gets tested against the numbers.']] },
    { img: 'b4', kicker: 'BEAT 4 OF 6 · SENSOR DESK', title: 'INCOMING ANOMALIES', anomalies: true,
      cards: [['01 · Out-of-Place Boulders', 'House-sized granite blocks sitting on the wrong bedrock, hundreds of miles from any mountain.'],
              ['02 · The Frozen Equator', 'Glacial dropstones in tropical rock\u2014how do you freeze an entire planet and thaw it back out?'],
              ['03 · The Missing Heat', 'A spinning ball of rock in freezing space with liquid oceans\u2014what\u2019s keeping the lid on?']] },
    { img: 'b5', kicker: 'BEAT 5 OF 6 · LIVE CONTROLS', title: 'BREAK ONE RULE',
      pill: 'OVERRIDE SWITCH · ARMED',
      lines: [['', 'Ten master gauges. Every dial is live\u2014spin the planet faster, shut off the blanket, stall the ocean conveyor, or break one rule of physics just to see what snaps.']] },
    { img: 'b6', kicker: 'BEAT 6 OF 6 · CONSOLE CHECK-IN', title: 'WHO\u2019S ON DUTY?', checkin: true }
  ];
  var el = null, idx = 0, anom = 0, lastFocus = null, replay = false;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function sub(s) { return S.sub ? S.sub(s) : s; }
  function param(n) { return new RegExp('[?&]' + n + '=1(&|$)').test(location.search); }
  function isOpen() { return !!el; }

  function beatHTML(b, i) {
    var h = '<div class="ib-hd"><span class="ib-kick">' + esc(b.kicker) + '</span><h2 class="ib-title">' + esc(b.title) + '</h2></div>';
    if (b.pill) h += '<div class="ib-pill">' + esc(b.pill) + '</div>';
    if (b.lines) h += '<div class="ib-lines">' + b.lines.map(function (l) {
      return '<p class="ib-line' + (l[0] ? '' : ' narr') + '">' + (l[0] ? '<span class="ib-who' + (l[0] === 'ROX' ? ' rox' : l[0] === 'DUSTY' ? ' dusty' : ' avi') + '">' + esc(sub(l[0])) + '</span>' : '') + '<span class="ib-txt">' + (l[0] ? '\u201c' : '') + esc(sub(l[1])) + (l[0] ? '\u201d' : '') + '</span></p>';
    }).join('') + '</div>';
    if (b.anomalies) {
      h += '<div class="ib-anoms" role="group" aria-label="Incoming anomalies">' + b.cards.map(function (c, k) {
        return '<button type="button" class="ib-anom' + (k === anom ? ' on' : '') + '" data-anom="' + k + '" aria-pressed="' + (k === anom) + '">' + esc(c[0]) + '</button>';
      }).join('') + '</div><p class="ib-hook" data-hook aria-live="polite">' + esc(b.cards[anom][1]) + '</p>';
    }
    if (b.checkin) {
      h += '<form class="ib-checkin" data-checkin autocomplete="off"><label class="ib-lbl" for="ib-callsign">OPERATOR CALLSIGN</label>' +
        '<input class="ib-input" id="ib-callsign" data-callsign type="text" maxlength="18" spellcheck="false" value="' + esc(S.learner()) + '" aria-label="Operator callsign">' +
        '<p class="ib-sub">First shift starts at Gauge I: Earth\u2019s internal engine.</p>' +
        '<button type="submit" class="btn primary ib-take" data-take>TAKE THE CONSOLE \u25b8</button></form>';
    }
    return h;
  }
  function dotsHTML() {
    return BEATS.map(function (b, k) { return '<button type="button" class="ib-dot' + (k === idx ? ' on' : k < idx ? ' past' : '') + '" data-dot="' + k + '" aria-label="Go to beat ' + (k + 1) + ': ' + esc(b.title) + '"' + (k === idx ? ' aria-current="step"' : '') + '><i></i></button>'; }).join('');
  }
  function paint(first) {
    var b = BEATS[idx];
    var imgs = el.querySelectorAll('.intro-art img');
    var show = first ? imgs[0] : (imgs[0].classList.contains('on') ? imgs[1] : imgs[0]), hide = show === imgs[0] ? imgs[1] : imgs[0];
    show.src = BASE + 'assets/art/intro/' + b.img + '.jpg';
    show.classList.add('on'); hide.classList.remove('on');
    el.querySelector('[data-deck]').innerHTML = beatHTML(b, idx);
    el.querySelector('[data-dots]').innerHTML = dotsHTML();
    el.querySelector('[data-count]').textContent = (idx + 1) + ' / ' + BEATS.length;
    var prev = el.querySelector('[data-iprev]'); prev.disabled = idx === 0;
    var next = el.querySelector('[data-inext]'); next.hidden = !!b.checkin;
    el.setAttribute('data-beat', String(idx + 1));
    bindDeck();
  }
  function bindDeck() {
    el.querySelectorAll('[data-anom]').forEach(function (btn) {
      btn.onclick = function () {
        anom = +btn.dataset.anom;
        el.querySelectorAll('[data-anom]').forEach(function (x) { var on = +x.dataset.anom === anom; x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); });
        el.querySelector('[data-hook]').textContent = BEATS[3].cards[anom][1];
      };
    });
    var f = el.querySelector('[data-checkin]');
    if (f) f.onsubmit = function (e) { e.preventDefault(); takeConsole(); };
  }
  function go(n) {
    if (!el) return;
    n = Math.max(0, Math.min(BEATS.length - 1, n));
    if (n === idx) return;
    idx = n; paint(false);
  }
  function next() { if (idx < BEATS.length - 1) go(idx + 1); }
  function prev() { if (idx > 0) go(idx - 1); }
  function cleanName(v) { return String(v || '').replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 18); }
  function takeConsole() {
    var inp = el && el.querySelector('[data-callsign]');
    var n = inp ? cleanName(inp.value) : '';
    if (S.setLearner) S.setLearner(n || 'Avi');
    close(true);
  }
  function ensureCSS() {
    if (document.getElementById('rtp-intro-css')) return;
    var st = document.createElement('style'); st.id = 'rtp-intro-css';
    st.textContent = ".intro{position:fixed;inset:0;z-index:1500;background:#060c18;overflow:hidden;opacity:0;transition:opacity .32s ease;display:grid;grid-template-rows:auto minmax(0,1fr) auto} .intro.shown{opacity:1} .intro.leaving{opacity:0;pointer-events:none} .intro-top{position:relative;display:flex;align-items:center;gap:14px;padding:8px 16px;z-index:2;background:rgba(6,10,20,.92);border-bottom:1px solid rgba(95,208,192,.18)} .intro-art{position:relative;min-height:0;overflow:hidden;background:#060c18} .intro-art img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;object-position:center;opacity:0;transition:opacity .45s ease} .intro-art img.on{opacity:1} .intro-shade{position:absolute;inset:0;background:radial-gradient(ellipse at center,rgba(6,10,20,0) 68%,rgba(6,10,20,.42) 100%);pointer-events:none} .intro-brand{font:500 16px/1 var(--mono);letter-spacing:.16em;color:var(--steel);flex:none} .intro-count{font:500 16px/1 var(--mono);letter-spacing:.12em;color:var(--muted);flex:none;margin-left:auto} .ib-dots{display:flex;gap:2px;margin-left:auto} .ib-dots+.intro-count{margin-left:0} .ib-dot{width:44px;height:44px;min-width:44px;min-height:44px;padding:0;border:0;background:transparent;display:flex;align-items:center;justify-content:center;cursor:pointer;border-radius:4px} .ib-dot i{display:block;width:16px;height:16px;border-radius:50%;border:2px solid var(--steel);background:rgba(6,10,20,.55);transition:background .2s,transform .2s} .ib-dot.past i{background:var(--steel)} .ib-dot.on i{background:var(--gold);border-color:var(--gold);transform:scale(1.25);box-shadow:0 0 12px rgba(242,184,75,.7)} .ib-dot:focus-visible,.intro .btn:focus-visible,.ib-input:focus-visible{outline:3px solid var(--gold);outline-offset:2px} .intro .btn{border-radius:4px;font:600 17px/1 var(--sans);letter-spacing:.1em;min-height:46px;min-width:46px} .intro-skip{background:rgba(11,20,38,.82);border-color:var(--line);color:var(--ink);flex:none} .intro-deck{position:relative;margin:8px 16px 12px;z-index:2;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:14px;align-items:end;padding:12px 18px;border:1px solid rgba(95,208,192,.35);border-radius:6px;background:linear-gradient(180deg,rgba(11,20,38,.94),rgba(6,10,20,.98));box-shadow:0 18px 50px -20px #000} .ib-body{min-width:0;display:flex;flex-direction:column;gap:7px} .ib-hd{display:flex;align-items:baseline;gap:14px;flex-wrap:wrap} .ib-kick{font:500 16px/1 var(--mono);letter-spacing:.16em;color:var(--teal)} .ib-title{margin:0;font:400 28px/1 var(--stencil);letter-spacing:.08em;color:var(--gold)} .ib-pill{align-self:flex-start;font:500 16px/1.2 var(--mono);letter-spacing:.1em;color:var(--amber);border:1px solid rgba(242,184,75,.55);border-radius:3px;padding:5px 10px;background:rgba(242,184,75,.08)} .ib-lines{display:flex;flex-direction:column;gap:5px} .ib-line{margin:0;display:flex;gap:10px;align-items:baseline;font-size:19px;line-height:1.3;color:var(--ink)} .ib-who{flex:none;min-width:64px;font:500 16px/1.3 var(--mono);letter-spacing:.12em;padding-top:2px} .ib-who.rox{color:var(--teal)} .ib-who.dusty{color:var(--amber)} .ib-who.avi{color:var(--blue)} .ib-line.narr{font-size:20px} .ib-anoms{display:flex;gap:10px;flex-wrap:wrap} .ib-anom{min-height:46px;padding:0 14px;border-radius:4px;border:1px solid var(--line);background:rgba(18,29,51,.9);color:var(--steel);font:600 17px/1 var(--sans);letter-spacing:.06em;cursor:pointer} .ib-anom.on{border-color:var(--gold);color:var(--gold);background:rgba(242,184,75,.12);box-shadow:inset 0 0 0 1px rgba(242,184,75,.5)} .ib-hook{margin:0;min-height:48px;font-size:19px;line-height:1.3;color:var(--ink)} .ib-checkin{display:grid;grid-template-columns:auto minmax(0,340px) auto;grid-template-areas:\"lbl input take\" \"sub sub take\";gap:8px 14px;align-items:center} .ib-lbl{grid-area:lbl;font:500 17px/1 var(--mono);letter-spacing:.14em;color:var(--teal)} .ib-input{grid-area:input;min-height:48px;padding:0 14px;border-radius:4px;border:1px solid var(--line2);background:var(--void);color:var(--gold);font:600 23px/1 var(--sans);letter-spacing:.06em;width:100%} .ib-sub{grid-area:sub;margin:0;font-size:17px;color:var(--steel)} .ib-take{grid-area:take;min-height:52px;padding:0 22px;font-size:19px!important;justify-self:end} .ib-nav{display:flex;gap:10px;align-items:center} .ib-prev[disabled]{opacity:.35;cursor:default} .ib-next[hidden]{display:none} .replay-intro{font:500 16px/1 var(--mono)!important;letter-spacing:.1em;border-radius:3px;background:transparent;border-color:var(--hair);color:var(--steel);padding:0 12px} @media (max-width:780px){ .intro-brand{display:none}} @media (max-width:1100px){ .ib-title{font-size:25px} .ib-line{font-size:18px} .intro-deck{gap:10px;padding:10px 14px} } @media (max-height:720px) and (orientation:landscape){ .ib-title{font-size:24px} .ib-line,.ib-line.narr{font-size:17px} .ib-body{gap:5px} } @media (prefers-reduced-motion:reduce){.intro,.intro-art img{transition:none}}";
    document.head.appendChild(st);
  }
  function open(opts) {
    ensureCSS();
    opts = opts || {};
    if (el) { idx = 0; paint(false); return; }
    replay = !!opts.replay;
    lastFocus = document.activeElement;
    idx = 0; anom = 0;
    el = document.createElement('div');
    el.className = 'intro'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Run the Planet intro');
    el.innerHTML = '<div class="intro-top"><span class="intro-brand">DEEP TIME CONTROL · INTRO</span><div class="ib-dots" data-dots></div><span class="intro-count" data-count></span>' +
      '<button type="button" class="btn intro-skip" data-iskip>SKIP \u25b8</button></div>' +
      '<div class="intro-art" aria-hidden="true"><img alt="" decoding="async"><img alt="" decoding="async"><div class="intro-shade" aria-hidden="true"></div></div>' +
      '<div class="intro-deck"><div class="ib-body" data-deck></div>' +
      '<div class="ib-nav"><button type="button" class="btn ib-prev" data-iprev>\u25c2 PREV</button><button type="button" class="btn ib-next" data-inext>NEXT \u25b8</button></div></div>';
    document.body.appendChild(el);
    document.body.classList.add('intro-open');
    BEATS.forEach(function (b) { var im = new Image(); im.src = BASE + 'assets/art/intro/' + b.img + '.jpg'; });
    el.querySelector('[data-iskip]').onclick = function () { close(true); };
    el.querySelector('[data-inext]').onclick = next;
    el.querySelector('[data-iprev]').onclick = prev;
    el.querySelector('[data-dots]').onclick = function (e) { var d = e.target.closest('[data-dot]'); if (d) go(+d.dataset.dot); };
    paint(true);
    requestAnimationFrame(function () { if (el) el.classList.add('shown'); });
    var sk = el.querySelector('[data-iskip]'); if (sk) sk.focus({ preventScroll: true });
  }
  function close(markSeen) {
    if (!el) return;
    var node = el; el = null;
    if (markSeen && S.setIntroSeen) S.setIntroSeen(true);
    node.classList.remove('shown'); node.classList.add('leaving');
    document.body.classList.remove('intro-open');
    setTimeout(function () { if (node.parentNode) node.parentNode.removeChild(node); }, 320);
    if (root.RTPHub) root.RTPHub.render();
    var rb = document.querySelector('[data-replay-intro]');
    try { if (replay && rb) rb.focus({ preventScroll: true }); else if (lastFocus && lastFocus.focus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true }); } catch (e) { }
  }
  function onKey(e) {
    if (!el) return;
    var inInput = e.target && e.target.tagName === 'INPUT';
    if (e.key === 'Escape') { e.preventDefault(); close(true); return; }
    if (e.key === 'ArrowRight') { e.preventDefault(); next(); return; }
    if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); return; }
    if ((e.key === ' ' || e.key === 'Spacebar') && !inInput && !(e.target && e.target.tagName === 'BUTTON')) { e.preventDefault(); next(); return; }
    if (e.key === 'Enter' && !inInput && !(e.target && (e.target.tagName === 'BUTTON' || e.target.tagName === 'A'))) { e.preventDefault(); if (idx === BEATS.length - 1) takeConsole(); else next(); }
  }
  document.addEventListener('keydown', onKey);

  /* Hub board: discrete REPLAY INTRO control (left slot of the bottom board). */
  function mountReplay() {
    var slot = document.querySelector('[data-board-l]'); if (!slot || slot.querySelector('[data-replay-intro]')) return;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'btn replay-intro'; b.setAttribute('data-replay-intro', '');
    b.textContent = 'REPLAY INTRO';
    b.onclick = function () { open({ replay: true }); };
    slot.appendChild(b);
    slot.parentNode.classList.add('has-l');
  }
  function init() {
    if (!document.querySelector('[data-hub]')) return;
    mountReplay();
    var seen = S.introSeen ? S.introSeen() : false;
    if (param('intro') || (!seen && !param('nointro'))) open({ replay: false });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  root.RTPIntro = { open: open, close: close, next: next, prev: prev, go: go, isOpen: isOpen, beat: function () { return idx + 1; }, BEATS: BEATS };
})(window);
