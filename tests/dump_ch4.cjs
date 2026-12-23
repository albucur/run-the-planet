// tests/dump_ch4.cjs: loads the SHIPPED Chapter IV JS in node and dumps constants, checkride draws,
// survey generators, ENERGY BALANCE states, manual cards, notes and archive records for tests/verify_answers.py.
const path = require('path'), fs = require('fs'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
const ctx = { console, Math, JSON, Object, Array, Number, String, isFinite, Infinity, NaN };
ctx.window = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
function load(rel) { vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel }); }
for (const f of ['assets/js/ch1lib.js', 'assets/js/ch2lib.js', 'assets/js/ch3lib.js', 'assets/js/ch4lib.js', 'chapters/ch4/ch4-data.js', 'chapters/ch4/ride-data.js', 'assets/js/deck-data.js', 'assets/js/deck-data-ch2.js', 'assets/js/deck-data-ch3.js', 'assets/js/deck-data-ch4.js', 'archive/records.js', 'assets/js/ch2-extras.js', 'assets/js/ch3-extras.js', 'assets/js/ch4-extras.js']) load(f);
const L = ctx.RTP_CH1, K = ctx.RTP_CH4, D = ctx.RTP_RIDE_CH4, N = parseInt(process.argv[2] || '200', 10);
const out = { C: K.C, EB: K.EB, PLANETS: K.PLANETS, oneLayerFactor: K.P.oneLayerFactor, items: [], surveys: { IV1: [], IV2: [], IV3: [], IV4: [] }, toy: {}, deck: [], notes: [], records: [] };
for (const it of D.items) {
  const rec = { id: it.id, tier: it.tier, fmt: it.fmt, nc: it.nc, heavy: it.heavy, heavyNote: it.heavyNote, draws: [] };
  for (let s = 1; s <= N; s++) {
    const g = it.gen(L.rng(s));
    rec.draws.push({ seed: s, givens: g.givens, parts: (g.parts || []).map(p => ({ label: p.label, value: p.value, unit: p.unit, units: p.units, tol: p.tol })),
      tray: g.tray ? g.tray.map(t => ({ id: t.id, ok: !!t.ok })) : null,
      commit: g.commit ? g.commit.opts.map(o => ({ t: o.t, ok: !!o.ok })) : null,
      mc: g.mc ? g.mc.opts.map(o => ({ t: o.t, ok: !!o.ok, why: o.why || '' })) : null,
      steps: g.steps ? g.steps.map(o => ({ ok: !!o.ok, decoy: !!o.decoy })) : null,
      bug: g.bug ? { n: g.bug.lines.length, bad: g.bug.bad } : null,
      argue: g.argue ? { need: g.argue.need, ok: g.argue.claims.filter(c => c.ok).length, rebutOk: g.argue.rebut.filter(c => c.ok).length } : null,
      hint: !!g.hint, prompt: g.prompt });
  }
  out.items.push(rec);
}
for (let s = 1; s <= N; s++) for (const k of ['IV1', 'IV2', 'IV3', 'IV4']) out.surveys[k].push(K.SV[k](s));
const sol = K.EB.solution();
out.toy.solution = sol;
out.toy.solved = {}; out.toy.start = {}; out.toy.transparent = {};
for (const id of K.IDS) {
  out.toy.solved[id] = K.EB.state(id, sol[id], false);
  out.toy.start[id] = K.EB.state(id, K.EB.start[id], false);
  out.toy.transparent[id] = K.EB.state(id, sol[id], true);
  out.toy['teff_' + id] = K.planetTeff(id);
}
out.toy.cloudyEarth = { A: 0.40, G: K.EB.Gfor('E', 0.40), tsC: K.EB.state('E', { A: 0.40, G: K.EB.Gfor('E', 0.40) }, false).tsC };
out.toy.storm = { A: 0.45, G: 60, absorbed: K.P.absorbed(K.P.insolation(K.PLANETS.V.d), 0.45), runaway: K.runaway('V', 0.45, K.EB.layers('V', 60)), runawayToday: K.runaway('V', 0.75, 100), runawayThin: K.runaway('V', 0.45, 0.5), marsRunaway: K.runaway('M', 0.1, 50) };
out.toy.warm = K.PLANETS.E.targetC + 273.15 - K.planetTeff('E');
if (ctx.RTP_DECK) out.deck = ctx.RTP_DECK.cards.filter(c => c.ch === 4).map(c => ({ id: c.id, sub: c.sub, kind: c.kind, badge: c.badge || '', eq: c.eq || '', plain: c.plain || '', lite: !!c.lite, deep: !!c.deep }));
out.notes = (ctx.RTP_NOTES_EXTRA || []).filter(n => n.ch === 4);
const recs = (ctx.RTP_ARCHIVE && ctx.RTP_ARCHIVE.records) || [];
out.records = recs.filter(r => r.ch === 4).map(r => ({ id: r.id, unlock: r.unlock, panels: r.panels.length, imgs: r.panels.map(p => p.img) }));
out.recordsAll = recs.length;
out.storyImgs = [].concat(...Object.values(ctx.RTP_CH4_DATA.story)).map(p => p.img);
process.stdout.write(JSON.stringify(out));
