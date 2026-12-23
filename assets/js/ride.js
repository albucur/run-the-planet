/* ROX ASKS checkride engine. Formats: tools, commit, bug, plan, mc, argue. Heavy-math flags are data only and never rendered. */
(function (root) {
  'use strict';
  var CFG = root.RTP_RIDE_CONFIG, L = root.RTP_CH1, S = root.RTPStore, BASE = root.RTP_BASE || '';
  var TIMEF = { yr: 1, kyr: 1e3, Myr: 1e6, Gyr: 1e9 };
  function ic(n) { return root.RTPIcons ? root.RTPIcons.i(n) : ''; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function el(h) { var d = document.createElement('div'); d.innerHTML = h.trim(); return d.firstChild; }
  function num(s) { s = String(s || '').trim().replace(/,/g, '').replace(/\s+/g, '').replace(/[×x\*]10\^?/i, 'e').replace(/−/g, '-'); var v = parseFloat(s); return isFinite(v) ? v : NaN; }
  function fmtNum(v) { var a = Math.abs(v); if (a !== 0 && (a >= 1e6 || a < 1e-3)) return v.toExponential(3); return String(+v.toPrecision(4)); }
  function mathR(n) { if (root.RTPMath) root.RTPMath.render(n); }

  function drawItems(data, tier, seed) {
    var T = data.tiers[tier - 1], pool = data.items.filter(function (it) { return it.tier === tier; }), R = L.rng(seed * 7919 + tier), pick = [];
    for (var tries = 0; tries < 200; tries++) {
      pick = L.shuffle(R, pool.slice()).slice(0, T.draw);
      var nN = pick.filter(function (i) { return i.nc === 'N'; }).length, nC = pick.length - nN, nA = pick.filter(function (i) { return i.fmt === 'argue'; }).length;
      if (tier < 4 ? (nN >= CFG.guard.minN && nC >= CFG.guard.minC) : nA >= CFG.guard.minArgueT4) break;
    }
    return pick.map(function (it, k) { var g = it.gen(L.rng(seed * 101 + k * 13 + tier)); return { item: it, g: g, R: L.rng(seed * 31 + k + 1) }; });
  }

  var view, data, run = null, RCH = 1, RRN = 'I';
  function rideChapter() { var m = /chapters\/ch(\d+)\//.exec(location.pathname); return m ? +m[1] : 1; }

  function rideBoard(activeItem) {
    var C = root.RTPChrome; if (!C) return;
    if (activeItem) {
      C.board({ msg: 'ROX ASKS · ANSWER THE ITEM, THEN LOCK IT IN', label: 'CHECKRIDE', active: true, right: '' });
      if (root.RTPAdmin && root.RTPAdmin.active()) {
        var R = C.ensureBoard().querySelector('[data-board-r]');
        var b = document.createElement('button'); b.type = 'button'; b.className = 'btn bgold'; b.setAttribute('data-demo-solve', ''); b.textContent = 'SHOW ANSWER / PLUG IN';
        b.onclick = function () { if (root.RTPProfAnswers) root.RTPProfAnswers.open(); };
        R.appendChild(b);
      }
      C.board({});
    } else {
      C.board({ msg: 'ROX ASKS · PICK A TIER, THEN ANSWER EACH ITEM', label: 'CHECKRIDE', active: true, right: '' });
    }
    if (root.RTPProfAnswers) root.RTPProfAnswers.refresh();
  }

  function home() {
    run = null; var back = root.RTPAdmin.returnLink('ch' + RCH);
    if (root.RTPChrome) root.RTPChrome.set({ back: back, kicker: 'ROX ASKS · CHAPTER ' + RRN + ' CHECKRIDE', title: (root.RTPChapters ? root.RTPChapters.get(RCH).title : 'How Old, How Hot?') });
    var h = '<div class="ride-head" style="margin:4px 0 10px"><img class="rox-portrait" src="' + BASE + 'assets/art/cast/rox-examiner.jpg" alt="Rox, examiner" onerror="this.style.visibility=\'hidden\'"><div><div class="kicker">' + ic('ride') + ' ROX ASKS</div><p class="muted" style="margin:2px 0 0">Formulas are never handed over. Every number needs its unit. Hints cost fuel.</p></div></div>';
    h += (S.certified(RCH) ? '<p><span class="stamp-big" style="color:var(--gold);border-color:var(--gold)">HABITABILITY CERTIFIED</span></p>' : '');
    h += '<div class="tier-tiles">';
    data.tiers.forEach(function (T) {
      var open = S.rideUnlocked(RCH, T.n), r = S.ride(RCH, T.n), cloak = T.cloaked && !open;
      h += '<button class="btn ttile' + (cloak ? ' cloaked' : '') + '" type="button" data-tier="' + T.n + '" ' + (open ? '' : 'disabled') + '><b>TIER ' + T.n + ' · ' + (cloak ? '• • • • • •' : esc(T.name)) + '</b><span class="small">' + (cloak ? 'CLOAKED · perfect Tier 3 reveals it' : esc(T.scale) + ' · ' + T.draw + ' items · pass ' + T.pass) + '</span><span class="small">' + (r.tries ? 'best ' + r.best.toFixed(2) + (r.perfect ? ' · PERFECT' : r.pass ? ' · PASSED' : '') : open ? 'not flown yet' : 'locked') + '</span></button>';
    });
    h += '</div><p class="small muted" style="margin-top:12px">Tier 1 unlocks Tier 2; Tier 2 unlocks Tier 3. A Tier 3 pass stamps HABITABILITY CERTIFIED on ' + (root.RTPChapters ? root.RTPChapters.get(RCH).system.replace('&', '&amp;') : 'Clock &amp; interior heat') + '.</p>';
    view.innerHTML = h;
    view.querySelectorAll('[data-tier]').forEach(function (b) { b.onclick = function () { start(+b.dataset.tier); }; });
    rideBoard(false);
  }

  function start(tier, seed, opt) {
    opt = opt || {}; if (!S.rideUnlocked(RCH, tier)) return null;
    var qs = new URLSearchParams(location.search).get('seed');
    seed = seed || (qs ? +qs : (Date.now() % 1000000007));
    run = { tier: tier, seed: seed, list: drawItems(data, tier, seed), i: 0, fuel: CFG.fuel, credits: [], hints: [] };
    var go = function () { item(); };
    if (opt.noSplash || !root.RTP_SPLASH) go(); else root.RTP_SPLASH.play(tier).then(go);
    return run;
  }

  function item() {
    var e = run.list[run.i], it = e.item, g = e.g, T = data.tiers[run.tier - 1], prof = root.RTPAdmin.active();
    e.state = { tray: null, commit: null, commit2: null, bug: null, mc: null, stance: null, claims: [], rebut: null, phase: 0, order: null, out: {} };
    var h = '<div class="row" style="justify-content:space-between;align-items:center"><div class="kicker">TIER ' + run.tier + ' · ' + esc(T.name) + ' · ITEM ' + (run.i + 1) + ' OF ' + run.list.length + '</div><button class="btn ghost" type="button" data-quit>END RIDE</button></div>' +
      '<div class="row" style="align-items:center"><span class="small">FUEL</span><div class="fuel" aria-label="fuel"><i style="width:' + run.fuel + '%"></i></div><span class="small">' + run.fuel + '</span></div>' +
      '<div class="card" style="margin-top:10px"><h2 style="margin:0 0 6px">' + esc(it.title) + '</h2><p>' + g.prompt + '</p><div data-body></div><div data-parts></div>' +
      '<div class="row" style="margin-top:8px"><button class="btn primary" type="button" data-lock>LOCK IT IN</button><button class="btn" type="button" data-hint ' + (run.fuel < CFG.hintCost ? 'disabled' : '') + '>HINT (−' + CFG.hintCost + ' fuel)</button></div><div class="feedback info" data-fb aria-live="polite">' + (it.fmt === 'argue' ? 'Pick your stance and build the chain.' : 'Work it, then lock it in.') + '</div>' + (prof ? '<div class="small muted" data-key></div>' : '') + '</div>';
    view.innerHTML = h;
    var body = view.querySelector('[data-body]');
    if (g.tray) body.appendChild(choiceGroup('PICK YOUR TOOL', g.tray.map(function (t) { return '\\(' + t.tex + '\\)'; }), function (k) { e.state.tray = k; }));
    if (g.slopeTool) body.appendChild(slopeTool());
    if (g.commit) body.appendChild(choiceGroup('COMMIT · ' + g.commit.q, sh(e, g.commit.opts, 'c1').map(function (o) { return o.t; }), function (k) { e.state.commit = k; }));
    if (g.commit2) body.appendChild(choiceGroup(g.commit2.q, sh(e, g.commit2.opts, 'c2').map(function (o) { return o.t; }), function (k) { e.state.commit2 = k; }));
    if (g.bug) { var bl = el('<div><div class="kicker" style="margin-top:8px">FIND THE BUG · tap the bad line</div><div class="buglines"></div></div>'); g.bug.lines.forEach(function (t, k) { var b = el('<button class="btn" type="button" aria-pressed="false">' + (k + 1) + '. ' + t + '</button>'); b.onclick = function () { e.state.bug = k; bl.querySelectorAll('button').forEach(function (x, j) { x.classList.toggle('sel', j === k); x.setAttribute('aria-pressed', j === k); }); }; bl.querySelector('.buglines').appendChild(b); }); body.appendChild(bl); }
    if (g.mc) body.appendChild(choiceGroup('CHOOSE ONE', sh(e, g.mc.opts, 'mc').map(function (o) { return o.t; }), function (k) { e.state.mc = k; }));
    if (g.steps) body.appendChild(planList(e));
    if (g.argue) body.appendChild(argueBox(e));
    var pb = view.querySelector('[data-parts]'); e.inputs = (g.parts || []).map(function (p, k) {
      var row = el('<div class="commit"><label>' + esc(p.label) + '</label><input class="num" inputmode="decimal" autocomplete="off" aria-label="' + esc(p.label) + '"><select class="unit" aria-label="unit for ' + esc(p.label) + '"><option value="">unit…</option>' + L.shuffle(e.R, p.units.slice()).map(function (u) { return '<option value="' + esc(u) + '">' + esc(u) + '</option>'; }).join('') + '</select></div>'); pb.appendChild(row); return row; });
    if (prof) view.querySelector('[data-key]').innerHTML = 'KEY · ' + keyText(e);
    rideBoard(true);
    view.querySelector('[data-quit]').onclick = function () { if (confirm('End this ride? It will not count.')) home(); };
    view.querySelector('[data-hint]').onclick = function () { if (run.fuel < CFG.hintCost || run.hints[run.i]) return; run.fuel -= CFG.hintCost; run.hints[run.i] = true; this.disabled = true; view.querySelector('.fuel i').style.width = run.fuel + '%'; fb('info', 'ROX: ' + esc(g.hint) + ' <span class="small muted">(credit on this item now capped at ' + CFG.hintCap + ')</span>'); };
    view.querySelector('[data-lock]').onclick = function () { lock(); };
    mathR(view);
  }
  function sh(e, opts, key) { e.sh = e.sh || {}; if (!e.sh[key]) e.sh[key] = L.shuffle(e.R, opts.slice()); return e.sh[key]; }
  function fb(k, m) { var f = view.querySelector('[data-fb]'); f.className = 'feedback ' + k; f.innerHTML = m; mathR(f); }
  function choiceGroup(title, opts, on) {
    var g = el('<div style="margin-top:8px"><div class="kicker">' + esc(title) + '</div><div class="row" role="radiogroup"></div></div>'), row = g.querySelector('.row');
    opts.forEach(function (t, k) { var b = el('<button class="btn" type="button" role="radio" aria-checked="false" style="white-space:normal;text-align:left">' + t + '</button>'); b.onclick = function () { row.querySelectorAll('button').forEach(function (x, j) { x.classList.toggle('sel', j === k); x.setAttribute('aria-checked', j === k); }); on(k); }; row.appendChild(b); });
    return g;
  }
  function slopeTool() {
    var b = el('<div class="card small" style="margin-top:8px"><div class="kicker">ITERATION TOOL · try an age, read the slope</div><div class="commit"><label>try age (Gyr)</label><input class="num" inputmode="decimal" aria-label="try age in Gyr"><button class="btn" type="button">S(t) =</button></div><div data-out class="mono">—</div></div>');
    b.querySelector('button').onclick = function () { var t = num(b.querySelector('input').value); b.querySelector('[data-out]').textContent = isFinite(t) ? 'S(' + t + ' Gyr) = ' + L.P.slope(t * 1e9).toFixed(5) : 'enter an age'; };
    return b;
  }
  function planList(e) {
    var st = e.state, steps = sh(e, e.g.steps, 'pl'); st.order = steps.map(function (_, k) { return k; });
    var box = el('<div style="margin-top:8px"><div class="kicker">PLAN THE SURVEY · drag ≡ to reorder, tap LEAVE OUT for steps that don\'t belong</div><ol class="steps"></ol></div>'), ol = box.querySelector('ol');
    function draw() { ol.innerHTML = ''; st.order.forEach(function (k, pos) { var s = steps[k], li = el('<li data-pos="' + pos + '"' + (st.out[k] ? ' class="out"' : '') + '><span class="grip" aria-label="drag to reorder">≡</span><span style="flex:1">' + esc(s.t) + '</span><button class="btn ghost" type="button" data-out>' + (st.out[k] ? 'PUT BACK' : 'LEAVE OUT') + '</button></li>'); li.querySelector('[data-out]').onclick = function () { st.out[k] = !st.out[k]; draw(); }; grip(li.querySelector('.grip'), pos); ol.appendChild(li); }); }
    function grip(g, from) {
      g.addEventListener('pointerdown', function (ev) { ev.preventDefault(); g.setPointerCapture(ev.pointerId); var li = g.parentNode; li.classList.add('dragging');
        function up(e2) { g.removeEventListener('pointerup', up); g.removeEventListener('pointercancel', up); li.classList.remove('dragging'); var lis = Array.prototype.slice.call(ol.children), to = lis.length;
          for (var j = 0; j < lis.length; j++) { var r = lis[j].getBoundingClientRect(); if (e2.clientY < r.top + r.height / 2) { to = j; break; } }
          move(from, to); }
        g.addEventListener('pointerup', up); g.addEventListener('pointercancel', up); });
    }
    function move(from, to) { if (to > from) to--; if (to === from) return; var k = st.order.splice(from, 1)[0]; st.order.splice(to, 0, k); draw(); }
    e.planMove = move; e.planOut = function (k, v) { st.out[k] = v; draw(); }; e.planSteps = steps;
    draw(); return box;
  }
  function argueBox(e) {
    var A = e.g.argue, st = e.state, box = el('<div style="margin-top:8px"></div>');
    box.appendChild(choiceGroup('YOUR STANCE', sh(e, A.stance, 'as').map(function (o) { return o.t; }), function (k) { st.stance = k; }));
    var cl = el('<div style="margin-top:8px"><div class="kicker">BUILD THE CHAIN · pick ' + A.need + '</div><div class="row"></div></div>'), row = cl.querySelector('.row');
    sh(e, A.claims, 'ac').forEach(function (o, k) { var b = el('<button class="btn" type="button" aria-pressed="false" style="white-space:normal;text-align:left">' + esc(o.t) + '</button>'); b.onclick = function () { var i = st.claims.indexOf(k); if (i >= 0) st.claims.splice(i, 1); else st.claims.push(k); b.classList.toggle('sel', i < 0); b.setAttribute('aria-pressed', i < 0); }; row.appendChild(b); });
    box.appendChild(cl); return box;
  }
  function partScore(p, row) {
    var v = num(row.querySelector('input').value), u = row.querySelector('select').value;
    if (!isFinite(v)) return { ok: false, why: 'no number' };
    if (!u) return { ok: false, why: CFG.unitsLine };
    var val = v; if (u !== p.unit) { if (TIMEF[u] && TIMEF[p.unit]) val = v * TIMEF[u] / TIMEF[p.unit]; else return { ok: false, why: CFG.unitsLine }; }
    var err = p.value === 0 ? Math.abs(val) : Math.abs(val - p.value) / Math.abs(p.value);
    return { ok: err <= p.tol, why: err <= p.tol ? '' : 'off by ' + (err * 100).toFixed(1) + '%' };
  }
  function gateOf(e) {
    var g = e.g, st = e.state, oks = [];
    if (g.tray) oks.push(st.tray !== null && g.tray[st.tray].ok);
    if (g.commit) oks.push(st.commit !== null && !!e.sh.c1[st.commit].ok);
    if (g.commit2) oks.push(st.commit2 !== null && !!e.sh.c2[st.commit2].ok);
    if (g.bug) oks.push(st.bug === g.bug.bad);
    if (g.mc) oks.push(st.mc !== null && !!e.sh.mc[st.mc].ok);
    if (g.steps) { var inc = st.order.filter(function (k) { return !st.out[k]; }).map(function (k) { return e.planSteps[k]; }); var want = g.steps.filter(function (s) { return s.ok; }); oks.push(inc.length === want.length && inc.every(function (s, j) { return s === want[j]; })); }
    return oks.length ? oks.filter(Boolean).length / oks.length : 1;
  }
  function lock() {
    var e = run.list[run.i], g = e.g, st = e.state;
    if (g.argue) return argueLock(e);
    var gate = gateOf(e), res = (g.parts || []).map(function (p, k) { return partScore(p, e.inputs[k]); }), pf = res.length ? res.filter(function (r) { return r.ok; }).length / res.length : 0;
    var credit = res.length ? (g.tray || g.commit || g.bug || g.steps ? CFG.weights.gate * gate + CFG.weights.parts * pf : pf) : gate;
    if (g.mc && gate < 1) { var w = e.sh.mc[st.mc]; var why = w && w.why ? w.why : ''; }
    finishItem(credit, res, gate, why);
  }
  function argueLock(e) {
    var A = e.g.argue, st = e.state;
    if (st.phase === 0) {
      var stanceOK = st.stance !== null && !!e.sh.as[st.stance].ok, okSet = e.sh.ac.map(function (o, k) { return o.ok ? k : -1; }).filter(function (k) { return k >= 0; });
      var chainOK = st.claims.length === A.need && st.claims.every(function (k) { return okSet.indexOf(k) >= 0; });
      st.parts = [stanceOK, chainOK]; st.phase = 1;
      var box = el('<div style="margin-top:10px"></div>'); box.appendChild(el('<div class="feedback info"><b>ROX:</b> ' + esc(A.push) + '</div>'));
      box.appendChild(choiceGroup('YOUR ANSWER TO ROX', sh(e, A.rebut, 'ar').map(function (o) { return o.t; }), function (k) { st.rebut = k; }));
      view.querySelector('[data-body]').appendChild(box); fb('info', 'Rox pushes back once. Answer her, then lock it in.'); return;
    }
    var rb = st.rebut !== null ? e.sh.ar[st.rebut] : null, rOK = !!(rb && rb.ok);
    finishItem((st.parts[0] + st.parts[1] + rOK) / 3, [], (st.parts[0] + st.parts[1] + rOK) / 3, rb && rb.why ? rb.why : '');
  }
  function finishItem(credit, res, gate, why) {
    var e = run.list[run.i], g = e.g; if (run.hints[run.i]) credit = Math.min(credit, CFG.hintCap);
    run.credits[run.i] = credit;
    var unitsMiss = res.some(function (r) { return r.why === CFG.unitsLine; });
    var msg = '<b>' + (credit >= 0.999 ? 'Clean.' : credit > 0 ? 'Partial credit: ' + credit.toFixed(2) + '.' : 'No credit.') + '</b> ' + (unitsMiss ? 'ROX: “' + CFG.unitsLine + '” ' : '') + (why ? esc(why) + ' ' : '') + res.map(function (r, k) { return esc(g.parts[k].label) + ': ' + (r.ok ? '✔' : '✘ ' + esc(r.why)); }).join(' · ') + (g.explain ? '<div class="small" style="margin-top:4px">' + g.explain + '</div>' : '');
    fb(credit >= 0.999 ? 'ok' : credit > 0 ? 'info' : 'bad', msg);
    var lk = view.querySelector('[data-lock]'); lk.textContent = run.i + 1 < run.list.length ? 'NEXT ITEM →' : 'SEE RESULT →'; lk.onclick = function () { run.i++; if (run.i < run.list.length) item(); else result(); };
    view.querySelector('[data-hint]').disabled = true;
  }
  function result() {
    var T = data.tiers[run.tier - 1], sum = run.credits.reduce(function (a, b) { return a + b; }, 0), pass = sum >= T.pass - 1e-9, perfect = run.credits.every(function (c) { return c >= 0.999; });
    var wasCert = S.certified(RCH);
    S.setRide(RCH, run.tier, { score: sum, pass: pass, perfect: perfect });
    var h = '<div class="card" style="margin-top:10px;text-align:center"><div class="kicker">TIER ' + run.tier + ' · ' + esc(T.name) + ' · RESULT</div><h2>' + sum.toFixed(2) + ' of ' + T.draw + ' · need ' + T.pass + '</h2>' +
      '<p>' + (pass ? (perfect ? 'ROX: “Perfect. Don\'t let it go to your head.”' : 'ROX: “Pass. Signed.”') : 'ROX: “Not yet. Fly it again.”') + '</p>';
    if (pass && run.tier >= 3) h += '<div class="close-vista"><img src="' + BASE + 'assets/art/ch' + RCH + '/close.jpg" alt="Chapter ' + RRN + ' closing vista"></div>';
    if (pass && run.tier === 3) h += '<p><span class="stamp-big" style="color:var(--gold);border-color:var(--gold)">HABITABILITY CERTIFIED</span></p>' + (!wasCert ? '<p class="small">Stamped on ' + (root.RTPChapters ? root.RTPChapters.get(RCH).system.replace('&', '&amp;') : 'Clock &amp; interior heat') + ' at CONTROL.</p>' : '');
    if (perfect && run.tier === 3) h += '<p class="small">Something on the board just uncloaked.</p>';
    h += '<div class="row" style="justify-content:center"><button class="btn primary" type="button" data-home>BACK TO TIERS</button><a class="btn" href="' + BASE + 'index.html">CONTROL</a></div></div>';
    view.innerHTML = h; view.querySelector('[data-home]').onclick = home;
    run.result = { sum: sum, pass: pass, perfect: perfect };
    rideBoard(false);
  }
  function keyText(e) {
    var g = e.g, out = [];
    if (g.tray) out.push('tool: \\(' + g.tray.filter(function (t) { return t.ok; })[0].tex + '\\)');
    if (g.commit) out.push('commit: ' + g.commit.opts.filter(function (o) { return o.ok; })[0].t);
    if (g.commit2) out.push('then: ' + g.commit2.opts.filter(function (o) { return o.ok; })[0].t);
    if (g.bug) out.push('bad line ' + (g.bug.bad + 1));
    if (g.mc) out.push(g.mc.opts.filter(function (o) { return o.ok; })[0].t);
    if (g.steps) out.push('order: ' + g.steps.filter(function (s) { return s.ok; }).map(function (s) { return esc(s.t); }).join(' → '));
    if (g.argue) out.push('stance: ' + esc(g.argue.stance.filter(function (o) { return o.ok; })[0].t) + '; chain: ' + g.argue.claims.filter(function (o) { return o.ok; }).map(function (o) { return esc(o.t); }).join(' | ') + '; rebut: ' + esc(g.argue.rebut.filter(function (o) { return o.ok; })[0].t));
    (g.parts || []).forEach(function (p) { out.push(esc(p.label) + ' = ' + fmtNum(p.value) + ' ' + esc(p.unit)); });
    return out.join(' · ');
  }
  /* QA / Professor: answer the current item perfectly */
  function solveCurrent() {
    if (!run || run.i >= run.list.length) return false; var e = run.list[run.i], g = e.g, st = e.state;
    function clickIdx(sel, k) { var b = view.querySelectorAll(sel)[k]; if (b) b.click(); }
    if (g.argue) { st.stance = e.sh.as.findIndex(function (o) { return o.ok; }); st.claims = e.sh.ac.map(function (o, k) { return o.ok ? k : -1; }).filter(function (k) { return k >= 0; }); lock(); st.rebut = e.sh.ar.findIndex(function (o) { return o.ok; }); lock(); return true; }
    if (g.tray) st.tray = g.tray.findIndex(function (t) { return t.ok; });
    if (g.commit) st.commit = e.sh.c1.findIndex(function (o) { return o.ok; });
    if (g.commit2) st.commit2 = e.sh.c2.findIndex(function (o) { return o.ok; });
    if (g.bug) st.bug = g.bug.bad;
    if (g.mc) st.mc = e.sh.mc.findIndex(function (o) { return o.ok; });
    if (g.steps) { var want = g.steps.filter(function (s) { return s.ok; }); st.order = want.map(function (s) { return e.planSteps.indexOf(s); }).concat(e.planSteps.map(function (s, k) { return s.ok ? -1 : k; }).filter(function (k) { return k >= 0; })); st.out = {}; e.planSteps.forEach(function (s, k) { if (!s.ok) st.out[k] = true; }); }
    (g.parts || []).forEach(function (p, k) { e.inputs[k].querySelector('input').value = String(p.value); e.inputs[k].querySelector('select').value = p.unit; });
    lock(); return true;
  }
  function init() {
    RCH = rideChapter(); data = root['RTP_RIDE_CH' + RCH] || root.RTP_RIDE_CH1; RRN = (root.RTPChapters && root.RTPChapters.roman(RCH)) || 'I'; view = document.querySelector('[data-ride]');
    if (root.RTP_QZ) root.RTP_QZ.register({ id: 'ch' + RCH + '-ride', ch: RCH, sub: 'CHECKRIDE', kind: 'ride', active: function () { return !!(run && run.i < run.list.length && !run.result); }, answers: function () { if (!run || run.i >= run.list.length) return ''; var e = run.list[run.i]; return '<b>' + esc(e.item.title) + '</b><br>' + keyText(e); }, solve: function () { return solveCurrent(); } });
    home();
    root.RTP_RIDE = { draw: function (tier, seed) { return drawItems(data, tier, seed).map(function (e) { return { id: e.item.id, fmt: e.item.fmt, nc: e.item.nc }; }); }, start: start, home: home, solveCurrent: solveCurrent, next: function () { var b = view.querySelector('[data-lock]'); if (b) b.click(); }, state: function () { return run ? { tier: run.tier, i: run.i, n: run.list.length, fuel: run.fuel, credits: run.credits.slice(), result: run.result || null, ids: run.list.map(function (e) { return e.item.id; }) } : null; }, move: function (from, to) { var e = run.list[run.i]; if (e.planMove) e.planMove(from, to); return e.state.order.slice(); } };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})(window);
