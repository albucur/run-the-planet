// tests/dump_ch10.cjs: loads the SHIPPED Chapter X JS in node and dumps ROX ASKS draws,
// KILL ONE SYSTEM mission verdicts, manual cards, notes and archive records for tests/verify_answers.py.
const path = require('path'), fs = require('fs'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
const ctx = { console, Math, JSON, Object, Array, Number, String, isFinite, Infinity, NaN };
ctx.window = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
function load(rel) { vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel }); }
const extras = [2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => 'assets/js/ch' + n + '-extras.js');
const decks = [2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => 'assets/js/deck-data-ch' + n + '.js');
for (const f of ['assets/js/ch1lib.js', 'assets/js/ch10lib.js', 'chapters/ch10/ch10-data.js', 'chapters/ch10/ride-data.js', 'assets/js/deck-data.js', ...decks, 'archive/records.js', ...extras]) load(f);
const L = ctx.RTP_CH1, K = ctx.RTP_CH10, D = ctx.RTP_RIDE_CH10, N = parseInt(process.argv[2] || '200', 10);
const out = { items: [], toy: {}, deck: [], notes: [], records: [] };
for (const it of D.items) {
  const rec = { id: it.id, tier: it.tier, fmt: it.fmt, nc: it.nc, heavy: it.heavy, heavyNote: it.heavyNote, draws: [] };
  for (let s = 1; s <= N; s++) {
    const g = it.gen(L.rng(s));
    rec.draws.push({ seed: s, givens: g.givens, parts: (g.parts || []).map(p => ({ label: p.label, value: p.value, unit: p.unit, units: p.units, tol: p.tol })),
      tray: g.tray ? g.tray.map(t => ({ id: t.id, ok: !!t.ok })) : null,
      mc: g.mc ? g.mc.opts.map(o => ({ t: o.t, ok: !!o.ok })) : null,
      hint: !!g.hint, prompt: g.prompt });
  }
  out.items.push(rec);
}
for (const key of Object.keys(K.MISSIONS)) {
  const m = K.MISSIONS[key];
  const start = { off: [0, 0, 0, 0, 0, 0, 0, 0, 0], t: 0, seen: {} };
  out.toy[key] = { kind: m.kind, startOk: !!K.evaluate(key, start).ok, solvedOk: !!K.evaluate(key, K.solution(key)).ok };
}
if (ctx.RTP_DECK) out.deck = ctx.RTP_DECK.cards.filter(c => c.ch === 10).map(c => ({ id: c.id, sub: c.sub, kind: c.kind, badge: c.badge || '', lesson: c.lesson }));
out.notes = (ctx.RTP_NOTES_EXTRA || []).filter(n => n.ch === 10);
const recs = (ctx.RTP_ARCHIVE && ctx.RTP_ARCHIVE.records) || [];
out.records = recs.filter(r => r.ch === 10).map(r => ({ id: r.id, unlock: r.unlock, panels: r.panels.length, imgs: r.panels.map(p => p.img) }));
out.recordsAll = recs.length;
out.storyImgs = [].concat(...Object.values(ctx.RTP_CH10_DATA.story)).map(p => p.img);
out.exhibits = [].concat(...Object.values(ctx.RTP_CH10_DATA.story)).filter(p => p.exhibit).map(p => p.id + ':' + p.exhibit);
process.stdout.write(JSON.stringify(out));
