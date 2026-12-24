/* ALL TOYS & FIELD SURVEYS and ALL CHECKRIDES index pages (chapter-aware since v1.3). */
(function (root) {
  'use strict';
  var S = root.RTPStore, B = root.RTP_BASE || '', CHM = root.RTPChapters;
  function ic(n) { return root.RTPIcons ? root.RTPIcons.i(n) : ''; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var TOY = { 1: { 1: 'COOLING BALL · Kelvin mode', 2: 'COOLING BALL · Furnace mode', 3: 'HALF-LIFE CLOCK · Zircon mode', 4: 'HALF-LIFE CLOCK · Clean-room mode' },
              2: { 1: 'DYNAMO · Listening mode', 2: 'DYNAMO · Self-winding mode', 3: 'DYNAMO · Reversal mode', 4: 'DYNAMO · Mars mode' },
              3: { 1: 'PLATE DRIVER · Drift mode', 2: 'PLATE DRIVER · Rift mode', 3: 'PLATE DRIVER · Stripes mode', 4: 'PLATE DRIVER · Subduction mode' },
              4: { 1: 'ENERGY BALANCE · Balance mode', 2: 'ENERGY BALANCE · Jars mode', 3: 'ENERGY BALANCE · Tube mode', 4: 'ENERGY BALANCE · Three Worlds mode' },
              5: { 1: 'THERMOSTAT · Faint Sun mode', 2: 'THERMOSTAT · Weathering mode', 3: 'THERMOSTAT · Slow Loop mode', 4: 'THERMOSTAT · Feedback mode' },
              6: { 1: 'OXYGEN LEDGER · Iron Bands mode', 2: 'OXYGEN LEDGER · Sources & Sinks mode', 3: 'OXYGEN LEDGER · Methane mode', 4: 'OXYGEN LEDGER · Ozone mode' },
              7: { 1: 'SPIN TABLE · Coriolis mode', 2: 'SPIN TABLE · Hadley Cells mode', 3: 'SPIN TABLE · Conveyor mode', 4: 'SPIN TABLE · Pacific Slosh mode' },
              8: { 1: 'ORBIT DIALS · Erratics mode', 2: 'ORBIT DIALS · Orbital Rhythms mode', 3: 'ORBIT DIALS · Ice Cores mode', 4: 'ORBIT DIALS · Snowball mode' },
              9: { 1: 'ENSEMBLE LAB · Footprint mode', 2: 'ENSEMBLE LAB · Natural Swings mode', 3: 'ENSEMBLE LAB · Coupled Earth mode', 4: 'ENSEMBLE LAB · Forecast Fan mode' },
              10: { 1: 'KILL ONE SYSTEM · Coupled Engine mode', 2: 'KILL ONE SYSTEM · Pillars mode', 3: 'KILL ONE SYSTEM · Clocks mode', 4: 'KILL ONE SYSTEM · Still Open mode' } };
  var FS = { 1: { 1: 'Lava Lake Drill', 2: 'Granite Heat Hunt', 3: 'Date the Zircon', 4: 'Blue-Ice Meteorites' },
             2: { 1: 'Find the Core', 2: 'Wind the Dynamo', 3: 'Read the Lava Stack', 4: 'Mars or Earth?' },
             3: { 1: 'Rebuild Pangaea', 2: 'Read the Echo', 3: 'Measure the Stripes', 4: 'Trace the Slab' },
             4: { 1: 'Balance the Budget', 2: "Read Foote's Jars", 3: "Read Tyndall's Tube", 4: 'Mystery Planet' },
             5: { 1: 'The Dim Sun Test', 2: 'Weathering Budget', 3: 'One Lap of the Loop', 4: 'Diagnose a Hothouse' },
             6: { 1: 'Bands in the Core', 2: 'Oxygen Budget', 3: 'Methane Thermometer', 4: 'Read the Rock Core' },
             7: { 1: 'Bend the Wind', 2: 'Find the Desert Belt', 3: 'Weigh the Seawater', 4: 'Forecast an El Niño Year' },
             8: { 1: 'Erratic Detective', 2: 'Three-Track Rhythm', 3: 'Bubble & Isotope Log', 4: 'Build the Record' },
             9: { 1: 'Who Changed the Land', 2: 'Read the Old Winters', 3: 'Lead, Bubbles and Lags', 4: 'Size the Error Bar' },
             10: { 1: 'Match the Links', 2: 'Trace the Cascade', 3: 'Order the Clocks', 4: 'Settled or Still Open' } };
  function chapters() { return (CHM ? CHM.built() : [1]).filter(function (c) { return CHM ? !!CHM.data(c) || c === 1 : true; }); }
  function toys(box) {
    var chs = chapters(), last = chs[chs.length - 1], CM = CHM ? CHM.get(last) : { roman: 'I', title: '' };
    if (root.RTPChrome) root.RTPChrome.set({ back: { href: B + 'index.html', label: '← CONTROL' }, kicker: 'ALL TOYS & FIELD SURVEYS', title: chs.length > 1 ? 'Chapters I to ' + CM.roman : 'Chapter I · How Old, How Hot?', home: false });
    var h = '';
    chs.forEach(function (c) {
      var D = (CHM && CHM.data(c)) || root.RTP_CH1_DATA, R = CHM ? CHM.roman(c) : 'I', M = CHM ? CHM.get(c) : { title: '' };
      if (chs.length > 1) h += '<div class="kicker" style="margin:12px 0 6px">CHAPTER ' + R + ' · ' + esc(M.title.toUpperCase()) + '</div>';
      h += '<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(260px,1fr))">';
      [1, 2, 3, 4].forEach(function (n) {
        var st = ['M1', 'M2', 'M3', 'M4'].map(function (m) { return m + ' ' + '★★★'.slice(0, S.toyStars(c, n, m)) + '☆☆☆'.slice(0, 3 - S.toyStars(c, n, m)); }).join(' · ');
        h += '<div class="card"><div class="kicker">FILE ' + R + '.' + n + ' · ' + esc(D.lessons[n].title) + '</div><a class="btn" style="width:100%;margin:6px 0" href="' + B + 'chapters/ch' + c + '/f' + n + '/index.html?from=toys#toy">' + ic('toy') + 'TOY · ' + TOY[c][n] + '</a><div class="small muted">' + st + '</div><a class="btn" style="width:100%;margin:6px 0" href="' + B + 'chapters/ch' + c + '/f' + n + '/index.html?from=toys#field">' + ic('field') + 'Field Survey · ' + FS[c][n] + '</a><div class="small muted">best ' + '★★★'.slice(0, S.fieldStars(c, n)) + '☆☆☆'.slice(0, 3 - S.fieldStars(c, n)) + '</div></div>';
      });
      h += '</div>';
    });
    box.innerHTML = h;
  }
  function rides(box) {
    if (root.RTPChrome) root.RTPChrome.set({ back: { href: B + 'index.html', label: '← CONTROL' }, kicker: 'ALL CHECKRIDES', title: 'ROX ASKS', home: false });
    var h = '<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(240px,1fr))">', chs = chapters();
    chs.forEach(function (c) {
      var R = CHM ? CHM.roman(c) : 'I', M = CHM ? CHM.get(c) : { title: 'How Old, How Hot?' };
      var t = [1, 2, 3, 4].map(function (k) { var r = S.ride(c, k); return 'T' + k + (r.pass ? ' ✔' : ' –'); }).join(' · ');
      h += '<a class="ctile open" href="' + B + 'chapters/ch' + c + '/ride.html?from=checkrides"><span class="cn">' + ic('ride') + 'CHAPTER ' + R + '</span><span class="ct">' + esc(M.title) + '</span><span class="small muted">' + t + (S.certified(c) ? ' · HABITABILITY CERTIFIED' : '') + '</span></a>';
    });
    ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'].slice(chs.length).forEach(function (c) { h += '<div class="ctile locked" aria-disabled="true"><span class="cn">' + ic('lock') + 'CHAPTER ' + c + '</span><span class="ct">ROX ASKS</span><span class="small muted">LOCKED</span></div>'; });
    box.innerHTML = h + '</div>';
  }
  function init() { var a = document.querySelector('[data-toys]'), b = document.querySelector('[data-rides]'); if (a) toys(a); if (b) rides(b); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})(window);
