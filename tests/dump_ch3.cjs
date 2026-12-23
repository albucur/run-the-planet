// tests/dump_ch3.cjs: loads the SHIPPED Chapter III JS in node and dumps constants, checkride draws,
// survey generators, PLATE DRIVER runs, manual cards, notes and archive records for tests/verify_answers.py.
const path = require('path'), fs = require('fs'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
const ctx = { console, Math, JSON, Object, Array, Number, String, isFinite, Infinity, NaN };
ctx.window = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
function load(rel) { vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel }); }
for (const f of ['assets/js/ch1lib.js', 'assets/js/ch2lib.js', 'assets/js/ch3lib.js', 'chapters/ch3/ch3-data.js', 'chapters/ch3/ride-data.js', 'assets/js/deck-data.js', 'assets/js/deck-data-ch2.js', 'assets/js/deck-data-ch3.js', 'archive/records.js', 'assets/js/ch2-extras.js', 'assets/js/ch3-extras.js']) load(f);
const L = ctx.RTP_CH1, K = ctx.RTP_CH3, D = ctx.RTP_RIDE_CH3, N = parseInt(process.argv[2] || '200', 10);
const out = { C: K.C, PD: K.PD, STORM: K.STORM, items: [], surveys: { III1: [], III2: [], III3: [], III4: [] }, toy: {}, deck: [], notes: [], records: [] };
for (const it of D.items) {
  const rec = { id: it.id, tier: it.tier, fmt: it.fmt, nc: it.nc, heavy: it.heavy, heavyNote: it.heavyNote, draws: [] };
  for (let s = 1; s <= N; s++) {
    const g = it.gen(L.rng(s));
    rec.draws.push({ seed: s, givens: g.givens, parts: (g.parts || []).map(p => ({ label: p.label, value: p.value, unit: p.unit, units: p.units, tol: p.tol })),
      tray: g.tray ? g.tray.map(t => ({ id: t.id, ok: t.ok })) : null,
      commit: g.commit ? g.commit.opts.map(o => ({ t: o.t, ok: !!o.ok })) : null,
      mc: g.mc ? g.mc.opts.map(o => ({ t: o.t, ok: !!o.ok, why: o.why || '' })) : null,
      steps: g.steps ? g.steps.map(o => ({ ok: !!o.ok, decoy: !!o.decoy })) : null,
      bug: g.bug ? { n: g.bug.lines.length, bad: g.bug.bad } : null,
      argue: g.argue ? { need: g.argue.need, ok: g.argue.claims.filter(c => c.ok).length, rebutOk: g.argue.rebut.filter(c => c.ok).length } : null,
      hint: !!g.hint, prompt: g.prompt });
  }
  out.items.push(rec);
}
for (let s = 1; s <= N; s++) for (const k of ['III1', 'III2', 'III3', 'III4']) out.surveys[k].push(K.SV[k](s));
const fin = r => ({ pos: r.pos, hit: r.hit, misfit: K.misfit(r.pos) });
const sol = K.solveForces();
out.toy.need = K.neededSpeeds();
out.toy.solve = sol;
out.toy.solveSpeeds = K.speeds(sol, false);
out.toy.solved = fin(K.simulate([{ t: 0, f: sol }]));
out.toy.idle = fin(K.simulate([{ t: 0, f: K.zeroForces() }]));
out.toy.locked = fin(K.simulate([{ t: 0, f: sol }], { locked: true }));
out.toy.fast = K.tooFast([{ t: 0, f: { A: { push: 10, pull: 10 }, B: { push: 10, pull: 10 }, C: { push: 10, pull: 10 } } }], false);
out.toy.actSolved = K.activity(sol, false);
out.toy.actLocked = K.activity(sol, true);
out.toy.co2Locked100 = K.thermostat(100, true);
out.toy.co2Free100 = K.thermostat(100, false);
// Demo / Professor solver values as rendered by platedriver.js answers()
const src = fs.readFileSync(path.join(ROOT, 'chapters/ch3/platedriver.js'), 'utf8');
const mStorm = /rift pull to <b>([\d.]+)<\/b>/.exec(src); out.toy.demoStormPull = mStorm ? +mStorm[1] : null;
const mOpen = /opens about ([\d,]+) km/.exec(src); out.toy.demoStormOpenText = mOpen ? +mOpen[1].replace(',', '') : null;
const mFn = /function stormOpen\(\) \{([\s\S]*?)\n/.exec(src); const mRate = mFn ? /return (L[^;]+);/.exec(mFn[1]) : null; out.toy.stormOpenExpr = mRate ? mRate[1].trim() : null;
out.toy.stormRuns = [];
for (const line of [0, 1, 2, 3]) for (const pull of [0, 2, 3, 3.75, 4, 6, 6.5, 10]) out.toy.stormRuns.push({ line, pull, lineWeak: (K.STORM.lines.find(l => l.id === line) || {}).weak || 0 });
if (ctx.RTP_DECK) out.deck = ctx.RTP_DECK.cards.filter(c => c.ch === 3).map(c => ({ id: c.id, sub: c.sub, kind: c.kind, badge: c.badge || '', eq: c.eq || '', plain: c.plain || '', lite: !!c.lite, deep: !!c.deep }));
out.notes = (ctx.RTP_NOTES_EXTRA || []).filter(n => n.ch === 3);
const recs = (ctx.RTP_ARCHIVE && ctx.RTP_ARCHIVE.records) || [];
out.records = recs.filter(r => r.ch === 3).map(r => ({ id: r.id, unlock: r.unlock, panels: r.panels.length, imgs: r.panels.map(p => p.img) }));
out.recordsAll = recs.length;
out.storyImgs = [].concat(...Object.values(ctx.RTP_CH3_DATA.story)).map(p => p.img);
process.stdout.write(JSON.stringify(out));
