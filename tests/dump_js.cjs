// tests/dump_js.cjs: loads the SHIPPED JS (ch1lib.js, ride-data.js, deck-data.js, records.js) in node and dumps
// constants, references, 200-seed draws and survey generators as JSON for tests/verify_answers.py.
const path = require('path'), fs = require('fs'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
const ctx = { console, Math, JSON, Object, Array, Number, String, isFinite, Infinity, NaN };
ctx.window = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
function load(rel) { const f = path.join(ROOT, rel); if (!fs.existsSync(f)) return false; vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: rel }); return true; }
load('assets/js/ch1lib.js'); load('chapters/ch1/ride-data.js');
const hasDeck = load('assets/js/deck-data.js'), hasArch = load('archive/records.js');
const L = ctx.RTP_CH1, D = ctx.RTP_RIDE_CH1, N = parseInt(process.argv[2] || '200', 10);
const out = { C: L.C, K: L.K, FURNACE_REF: L.FURNACE_REF, TARGETS: L.TARGETS,
  extra: { slope455: L.P.slope(4.55e9), slope454: L.P.slope(4.54e9), lumped2: L.lumpedAge(2e9) / 1e9, Gmeas: L.K.G * 1e3 },
  items: [], surveys: { I1: [], I2: [], I3: [], I4: [] }, zircon: [], clean: [], furnaceWin: null, deck: null, archive: null };
const fw = L.furnaceRun(L.FURNACE_REF.winSolution); delete fw.curve; out.furnaceWin = fw;
const fk = L.furnaceRun({ flow: true, radio: 'mantle', lidKm: 40, retainFrac: 0.05, noRad: true }); delete fk.curve; out.furnaceNoRad = fk;
for (const it of D.items) {
  const rec = { id: it.id, tier: it.tier, fmt: it.fmt, nc: it.nc, heavy: it.heavy, heavyNote: it.heavyNote, draws: [] };
  for (let s = 1; s <= N; s++) {
    const g = it.gen(L.rng(s));
    rec.draws.push({ seed: s, givens: g.givens, parts: (g.parts || []).map(p => ({ label: p.label, value: p.value, unit: p.unit, units: p.units, tol: p.tol })),
      tray: g.tray ? g.tray.map(t => ({ id: t.id, ok: t.ok })) : null,
      commit: g.commit ? g.commit.opts.map(o => ({ t: o.t, ok: !!o.ok })) : null,
      commit2: g.commit2 ? g.commit2.opts.map(o => ({ t: o.t, ok: !!o.ok })) : null,
      mc: g.mc ? g.mc.opts.map(o => ({ t: o.t, ok: !!o.ok, why: o.why || '' })) : null,
      steps: g.steps ? g.steps.map(o => ({ ok: !!o.ok, decoy: !!o.decoy })) : null,
      bug: g.bug ? { n: g.bug.lines.length, bad: g.bug.bad } : null,
      argue: g.argue ? { need: g.argue.need, ok: g.argue.claims.filter(c => c.ok).length, n: g.argue.claims.length, rebutOk: g.argue.rebut.filter(c => c.ok).length } : null,
      hint: !!g.hint, prompt: g.prompt });
  }
  out.items.push(rec);
}
out.tiers = D.tiers;
for (let s = 1; s <= N; s++) {
  out.surveys.I1.push(L.SURVEY.I1(s)); out.surveys.I2.push(L.SURVEY.I2(s)); out.surveys.I3.push(L.SURVEY.I3(s)); out.surveys.I4.push(L.SURVEY.I4(s));
  out.zircon.push(L.zirconGrains(s));
  const all = ['air', 'acid', 'wash', 'suit', 'leach'], m = L.cleanMeasure(s, all, false, false), cor = L.cleanCorrect(m, L.runBlankMeasure(s, all, false, false, 1));
  const fit = L.lsq(cor.slice(0, 4)), md = L.cleanMeasure(s, [], false, true, 1), fd = L.lsq(md.slice(0, 4));
  out.clean.push({ seed: s, age: L.P.slopeToAge(fit.slope), sed: cor[4], fitSlope: fit.slope, fitIcpt: fit.icpt, doorAge: L.P.slopeToAge(fd.slope), cd: cor[0] });
}
if (hasDeck && ctx.RTP_DECK) out.deck = ctx.RTP_DECK.cards.map(c => ({ id: c.id, ch: c.ch, sub: c.sub, kind: c.kind, badge: c.badge || '', lite: c.lite, deep: c.deep, bonus: c.bonus, eq: c.eq, eqLite: c.eqLite || '', stack: c.stack || '' }));
if (hasArch && ctx.RTP_ARCHIVE) out.archive = ctx.RTP_ARCHIVE.records.map(r => ({ id: r.id, unlock: r.unlock, panels: r.panels.length }));
process.stdout.write(JSON.stringify(out));
