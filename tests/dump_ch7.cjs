// tests/dump_ch7.cjs: loads the SHIPPED Chapter VII JS in node and dumps constants, checkride draws,
// survey generators, THERMOSTAT runs, manual cards, notes and archive records for tests/verify_answers.py.
const path = require('path'), fs = require('fs'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
const ctx = { console, Math, JSON, Object, Array, Number, String, isFinite, Infinity, NaN };
ctx.window = ctx; ctx.globalThis = ctx; vm.createContext(ctx);
function load(rel) { vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel }); }
for (const f of ['assets/js/ch1lib.js', 'assets/js/ch5lib.js', 'assets/js/ch7lib.js', 'chapters/ch7/ch7-data.js', 'chapters/ch7/ride-data.js', 'assets/js/deck-data.js', 'assets/js/deck-data-ch2.js', 'assets/js/deck-data-ch3.js', 'assets/js/deck-data-ch4.js', 'assets/js/deck-data-ch5.js', 'assets/js/deck-data-ch6.js', 'assets/js/deck-data-ch7.js', 'archive/records.js', 'assets/js/ch2-extras.js', 'assets/js/ch3-extras.js', 'assets/js/ch4-extras.js', 'assets/js/ch5-extras.js', 'assets/js/ch6-extras.js', 'assets/js/ch7-extras.js']) load(f);
const L = ctx.RTP_CH1, K = ctx.RTP_CH7, D = ctx.RTP_RIDE_CH7, N = parseInt(process.argv[2] || '200', 10);
const out = { C: K.C, POS: K.POS, items: [], surveys: { VII1: [], VII2: [], VII3: [], VII4: [] }, toy: {}, deck: [], notes: [], records: [] };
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
for (let s = 1; s <= N; s++) for (const k of ['VII1', 'VII2', 'VII3', 'VII4']) { const d = K.SV[k](s); if (d.points) d.points = d.points.filter((_, i) => i % 5 === 0); out.surveys[k].push(d); }

out.toy.missions = {};
for (const key of Object.keys(K.MISSIONS)) {
  const m = K.MISSIONS[key], a = K.runMission(key, m.start), b = K.runMission(key, K.SOLVE[key]);
  out.toy.missions[key] = { kind: m.kind, startVerdict: K.verdict(key, a), solvedVerdict: K.verdict(key, b),
    start: a.climate, solved: b.climate, target: m.targetDesert === undefined ? null : m.targetDesert, targetCells: m.targetCells === undefined ? null : m.targetCells };
}
if (ctx.RTP_DECK) out.deck = ctx.RTP_DECK.cards.filter(c => c.ch === 7).map(c => ({ id: c.id, sub: c.sub, kind: c.kind, badge: c.badge || '', eq: c.eq || '', plain: c.plain || '' }));
out.notes = (ctx.RTP_NOTES_EXTRA || []).filter(n => n.ch === 7);
const recs = (ctx.RTP_ARCHIVE && ctx.RTP_ARCHIVE.records) || [];
out.records = recs.filter(r => r.ch === 7).map(r => ({ id: r.id, unlock: r.unlock, panels: r.panels.length, imgs: r.panels.map(p => p.img) }));
out.recordsAll = recs.length;
out.storyImgs = [].concat(...Object.values(ctx.RTP_CH7_DATA.story)).map(p => p.img);
process.stdout.write(JSON.stringify(out));
