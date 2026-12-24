/* Run the Planet · progress store (localStorage rtp.v1, rtp.ui.v1, rtp.scmode) */
(function (root) {
  'use strict';
  var KEY = 'rtp.v1', UI = 'rtp.ui.v1', SC = 'rtp.scmode';
  var REQ = { 1: [1, 2, 3, 4], 2: [1, 2, 3, 4], 3: [1, 2, 3, 4], 4: [1, 2, 3, 4], 5: [1, 2, 3, 4], 6: [1, 2, 3, 4], 7: [1, 2, 3, 4], 8: [1, 2, 3, 4], 9: [1, 2, 3, 4], 10: [1, 2, 3, 4] };
  var ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
  function fkey(n, sub) { return (ROMAN[n] || String(n)) + '.' + sub; }
  var EXPERT = 'STORM MODE';
  var RTP_BUILD = 'v1.13';
  root.RTP_BUILD = RTP_BUILD;
  function ls() { try { return root.localStorage; } catch (e) { return null; } }
  function blank() { return { v: 1, ch: {} }; }
  function load() { var s = ls(); if (!s) return blank(); try { var o = JSON.parse(s.getItem(KEY) || 'null'); return (o && o.v === 1 && o.ch) ? o : blank(); } catch (e) { return blank(); } }
  var data = load();
  function ro() { return !!(root.RTPAdmin && root.RTPAdmin.active()); }
  function persist() { if (ro()) return false; var s = ls(); if (s) try { s.setItem(KEY, JSON.stringify(data)); } catch (e) { } emit(); return true; }
  var subs = [];
  function emit() { subs.forEach(function (f) { try { f(data); } catch (e) { } }); }
  function ch(n) { var c = data.ch[n]; if (!c) { c = data.ch[n] = {}; } ['subs', 'toy', 'ft', 'ex', 'ride', 'story', 'deck'].forEach(function (k) { if (!c[k]) c[k] = {}; }); if (!c.tri) c.tri = []; if (!c.deck.filed) c.deck.filed = []; return c; }
  var S = {
    KEY: KEY, UI: UI, SC: SC, REQ: REQ, EXPERT: EXPERT, BUILD: RTP_BUILD, ROMAN: ROMAN, fkey: fkey,
    get: function () { return data; }, ch: ch, readOnly: ro,
    on: function (f) { subs.push(f); },
    replace: function (d, force) { if (ro() && !force) return false; data = (d && d.v === 1 && d.ch) ? d : blank(); var s = ls(); if (s) try { s.setItem(KEY, JSON.stringify(data)); } catch (e) { } emit(); return true; },
    markStory: function (n, sub) { var c = ch(n); if (c.story[sub]) return; c.story[sub] = 1; persist(); S.check(n, sub); },
    setToy: function (n, sub, mission, stars) { var c = ch(n); var key = fkey(n, sub); c.toy[key] = c.toy[key] || {}; if ((c.toy[key][mission] || 0) < stars) { c.toy[key][mission] = stars; } if (mission === 'M4') { c.ex[key] = Math.max(c.ex[key] || 0, stars); } persist(); return S.check(n, sub); },
    setField: function (n, sub, stars) { var c = ch(n), key = fkey(n, sub); if ((c.ft[key] || 0) < stars) c.ft[key] = stars; persist(); return S.check(n, sub); },
    toyStars: function (n, sub, m) { var t = ch(n).toy[fkey(n, sub)]; return (t && t[m]) || 0; },
    fieldStars: function (n, sub) { return ch(n).ft[fkey(n, sub)] || 0; },
    need: function (n, sub) { var c = ch(n), k = fkey(n, sub), t = c.toy[k] || {}, out = []; if (!c.story[sub]) out.push('log the BRIEFING'); ['M1', 'M2', 'M3'].forEach(function (m) { if (!t[m]) out.push('pass CONSOLE ' + m); }); if (!c.ft[k]) out.push('earn a star on the Field Survey'); return out; },
    check: function (n, sub) { var c = ch(n); if (c.subs[sub]) return false; if (S.need(n, sub).length === 0) { c.subs[sub] = Date.now(); persist(); return true; } return false; },
    isDone: function (n, sub) { if (ro()) return true; return !!ch(n).subs[sub]; },
    realDone: function (n, sub) { return !!ch(n).subs[sub]; },
    chapterDone: function (n) { return (REQ[n] || []).every(function (s) { return S.isDone(n, s); }); },
    chapterRealDone: function (n) { return (REQ[n] || []).every(function (s) { return S.realDone(n, s); }); },
    setRide: function (n, tier, res) { var c = ch(n), k = 't' + tier, o = c.ride[k] || { best: 0, pass: false, perfect: false, tries: 0 }; o.tries++; o.best = Math.max(o.best, res.score); o.pass = o.pass || !!res.pass; o.perfect = o.perfect || !!res.perfect; c.ride[k] = o; persist(); },
    ride: function (n, tier) { return ch(n).ride['t' + tier] || { best: 0, pass: false, perfect: false, tries: 0 }; },
    rideUnlocked: function (n, tier) { if (ro()) return true; if (tier === 1) return true; if (tier === 4) return !!S.ride(n, 3).perfect; return !!S.ride(n, tier - 1).pass; },
    certified: function (n) { return !!S.ride(n, 3).pass; },
    filed: function (n, id) { return ch(n).deck.filed.indexOf(id) >= 0; },
    file: function (n, id) { var c = ch(n); if (c.deck.filed.indexOf(id) < 0) { c.deck.filed.push(id); persist(); } },
    trilobite: function (n, id) { var c = ch(n); if (c.tri.indexOf(id) < 0) { c.tri.push(id); persist(); return true; } return false; },
    trilobites: function () { var t = 0; for (var k in data.ch) t += (data.ch[k].tri || []).length; return t; },
    scmode: function (v) { var s = ls(); if (v) { if (s) try { s.setItem(SC, v); } catch (e) { } return v; } var m = s && s.getItem(SC); return m === 'deep' ? 'deep' : 'lite'; },
    /* v1.11 Hub intro splash: remembered inside the rtp.v1 save (never renames the key). */
    introSeen: function () { return !!data.introSeen; },
    setIntroSeen: function (v) { v = !!v; if (!!data.introSeen === v) return v; if (v) data.introSeen = true; else delete data.introSeen; persist(); return v; },
    ui: function (k, v) { var s = ls(), o = {}; try { o = JSON.parse((s && s.getItem(UI)) || '{}') || {}; } catch (e) { } if (v === undefined) return o[k]; o[k] = v; if (s) try { s.setItem(UI, JSON.stringify(o)); } catch (e) { } return v; }
  };

  /* Global redefinable learner name (v1.2). Default "Avi". A later "who are you" step can call
     RTPStore.setLearner(name) (stored in localStorage 'rtp.learner', outside the rtp.v1 save) or set window.RTP_LEARNER. */
  var LK = 'rtp.learner', LDEF = 'Avi';
  function learner() {
    if (typeof root.RTP_LEARNER === 'string' && root.RTP_LEARNER.trim()) return root.RTP_LEARNER.trim();
    var s = ls(); try { var v = s && s.getItem(LK); if (v && v.trim()) return v.trim(); } catch (e) { }
    return LDEF;
  }
  function setLearner(n) { n = String(n || '').trim(); var s = ls(); if (s) try { if (n) s.setItem(LK, n); else s.removeItem(LK); } catch (e) { } root.RTP_LEARNER = n || undefined; emit(); return learner(); }
  function poss(n) { return n + (/s$/i.test(n) ? '\u2019' : '\u2019s'); }
  function sub(str) {
    var n = learner();
    return String(str == null ? '' : str)
      .replace(/\{LEARNER\}/g, n).replace(/\{LEARNER_UPPER\}/g, n.toUpperCase())
      .replace(/\{LEARNER_POSS\}/g, poss(n)).replace(/\{LEARNER_POSS_UPPER\}/g, poss(n).toUpperCase())
      .replace(/\bAvram\b/g, n).replace(/\bAVRAM\b/g, n.toUpperCase());
  }
  S.learner = learner; S.setLearner = setLearner; S.sub = sub;
  root.RTPStore = S;
  root.RTPLearner = learner; root.RTPSub = sub;
})(window);

/* Chapter registry (v1.3): one entry per built chapter. Adding Chapter III = add an entry here,
   ship chapters/ch3/ (data, pages, ride) and its art; the shared shells read this table.
   roman: used for file keys in the save (Chapter I keeps 'I.1'…'I.4' so rtp.v1 saves stay valid). */
(function (root) {
  'use strict';
  var ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
  var LIST = {
    1: { n: 1, roman: 'I', title: 'How Old, How Hot?', system: 'Clock & interior heat', gauge: 1, files: 4,
         stableName: 'CLOCK &amp; INTERIOR HEAT', next: 'Chapter II, The Engine Room.' },
    2: { n: 2, roman: 'II', title: 'The Engine Room', system: 'Core & dynamo', gauge: 2, files: 4,
         stableName: 'CORE &amp; DYNAMO', next: 'Chapter III, Moving Plates.' },
    3: { n: 3, roman: 'III', title: 'Moving Plates', system: 'Plate tectonics', gauge: 3, files: 4,
         stableName: 'PLATE TECTONICS', next: 'Chapter IV, The Blanket.' },
    4: { n: 4, roman: 'IV', title: 'The Blanket', system: 'Atmosphere & radiation', gauge: 4, files: 4,
         stableName: 'ATMOSPHERE &amp; RADIATION', next: 'Chapter V, The Thermostat.' },
    5: { n: 5, roman: 'V', title: 'The Thermostat', system: 'Carbon-silicate cycle', gauge: 5, files: 4,
         stableName: 'CARBON-SILICATE CYCLE', next: 'Chapter VI, The Oxygen Revolution.' },
    6: { n: 6, roman: 'VI', title: 'The Oxygen Revolution', system: 'Oxygen & ozone', gauge: 6, files: 4,
         stableName: 'OXYGEN &amp; OZONE', next: 'Chapter VII, Spinning Fluids.' },
    7: { n: 7, roman: 'VII', title: 'Spinning Fluids', system: 'Ocean & air circulation', gauge: 7, files: 4,
         stableName: 'OCEAN &amp; AIR CIRCULATION', next: 'Chapter VIII, Wobbles and Ice.' },
    8: { n: 8, roman: 'VIII', title: 'Wobbles and Ice', system: 'Ice & orbital cycles', gauge: 8, files: 4,
         stableName: 'ICE &amp; ORBITAL CYCLES', next: 'Chapter IX, Open Planet.' },
    9: { n: 9, roman: 'IX', title: 'Open Planet', system: 'Open-system feedbacks', gauge: 9, files: 4,
         stableName: 'OPEN-SYSTEM FEEDBACKS', next: 'Chapter X, Finale.' },
    10: { n: 10, roman: 'X', title: 'Finale', system: 'All nine systems', gauge: 9, files: 4,
         stableName: 'ALL NINE SYSTEMS', next: 'The blueprint stays open.' }
  };
  function get(n) { return LIST[n] || LIST[1]; }
  function data(n) { return root['RTP_CH' + n + '_DATA'] || null; }
  function built() { return Object.keys(LIST).map(Number).sort(function (a, b) { return a - b; }); }
  function pageChapter() {
    var L = root.RTP_LESSON; if (L && L.ch) return L.ch;
    var m = /chapters\/ch(\d+)\//.exec(location.pathname); if (m) return +m[1];
    var q = /[?&]ch=(\d+)/.exec(location.search); return q ? +q[1] : 1;
  }
  root.RTPChapters = { ROMAN: ROMAN, LIST: LIST, get: get, data: data, built: built, pageChapter: pageChapter,
    roman: function (n) { return ROMAN[n] || String(n); },
    key: function (n, sub) { return (ROMAN[n] || String(n)) + '.' + sub; },
    dir: function (n) { return 'chapters/ch' + n + '/'; } };
})(typeof window !== 'undefined' ? window : globalThis);
