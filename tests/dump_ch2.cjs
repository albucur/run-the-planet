// tests/dump_ch2.cjs: loads the SHIPPED Chapter II JS in node and dumps constants, checkride draws,
// survey generators, DYNAMO runs, manual cards, notes and archive records for tests/verify_answers.py.
const path = require('path'), fs = require('fs'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
const ctx = { console, Math, JSON, Object, Array, Number, String, isFinite, Infinity, NaN };
ctx.window = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
function load(rel) { vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel }); }
for (const f of ['assets/js/ch1lib.js', 'assets/js/ch2lib.js', 'chapters/ch2/ch2-data.js', 'chapters/ch2/ride-data.js', 'assets/js/deck-data.js', 'assets/js/deck-data-ch2.js', 'archive/records.js', 'assets/js/ch2-extras.js']) load(f);
const L = ctx.RTP_CH1, K = ctx.RTP_CH2, D = ctx.RTP_RIDE_CH2, N = parseInt(process.argv[2] || '200', 10);
const out = { C: K.C, DY: K.DY, items: [], surveys: { II1: [], II2: [], II3: [], II4: [] }, runs: {}, deck: [], notes: ctx.RTP_NOTES_EXTRA || [], records: [] };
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
for (let s = 1; s <= N; s++) for (const k of ['II1', 'II2', 'II3', 'II4']) out.surveys[k].push(K.SV[k](s));
const R = o => { const r = K.run(o); return { atm: r.atm, heldFrac: r.heldFrac, B0: r.B0 }; };
out.runs.earth = R({ seed: 1, spin: 1, heat: 1, cond: 1 });
out.runs.weak = R({ seed: 1, spin: 0.3, heat: 0.3, cond: 0.5 });
out.runs.frozen = R({ seed: 1, spin: 1, heat: 1, cond: 1, frozen: true });
out.runs.reversal = R({ seed: 1, spin: 1, heat: 1, cond: 1, reversal: { at: 0.45, len: 0.1, dip: 0.3 } });
out.runs.storm = R({ seed: 1, spin: 1.2, heat: 1.2, cond: 1.2, reversal: { at: 0.45, len: 0.1, dip: 0.3 }, stormBoost: 2.2 });
out.runs.stormBoost = R({ seed: 1, spin: 1.2, heat: 1.2, cond: 1.2, reversal: { at: 0.45, len: 0.1, dip: 0.3 }, stormBoost: 2.2, spinAt: t => 1.2 * (t >= 0.38 && t < 0.62 ? 1.6 : 1) });
out.runs.mars = R({ seed: 1, spin: 1.6, heat: 1.5, cond: 1.5, heatAt: t => 1.5 * Math.max(0, 1 - 1.1 * t) });
out.runs.demo12 = R({ seed: 1, spin: 1.2, heat: 1.2, cond: 1.2 });
out.U850 = 850 / (K.C.mu0 * K.C.sigma_core * K.C.L_core) * 1000;
out.RmEarth = K.P.Rm(K.C.sigma_core, K.C.U_core, K.C.L_core);
out.shadowCore = K.P.shadowDeg(K.C.R_core_km);
if (ctx.RTP_DECK) out.deck = ctx.RTP_DECK.cards.filter(c => c.ch === 2).map(c => ({ id: c.id, sub: c.sub, kind: c.kind, badge: c.badge || '', eq: c.eq || '', plain: c.plain || '' }));
const recs = (ctx.RTP_ARCHIVE && ctx.RTP_ARCHIVE.records) || [];
out.records = recs.filter(r => r.ch === 2).map(r => ({ id: r.id, unlock: r.unlock, panels: r.panels.length, imgs: r.panels.map(p => p.img) }));
out.recordsAll = recs.length;
process.stdout.write(JSON.stringify(out));
