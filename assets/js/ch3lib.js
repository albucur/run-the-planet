/* Run the Planet · Chapter III shared library (pure: no DOM; loads in node for tests/verify_answers.py).
   Plate-motion physics for PLATE DRIVER, Pangaea / survey generators, spreading, echo sounding, isostasy. Seeded with RTP_CH1.rng. */
(function (root) {
  'use strict';
  var L1 = root.RTP_CH1;
  var C = {
    R_earth_km: 6371,
    sound_water_m_s: 1500,
    cm_per_yr_to_km_per_Myr: 10,
    max_plate_cm_yr: 20,          // fastest plates today move about 15 to 20 cm/yr
    spread_atlantic_cm_yr: 2.5,   // full spreading rate, Mid-Atlantic Ridge
    spread_pacific_cm_yr: 15,     // full spreading rate, East Pacific Rise
    brunhes_Myr: 0.78,
    rho_cont: 2.7, rho_ocean: 3.0, rho_mantle: 3.3, rho_water: 1.03,
    cont_crust_km: 35, ocean_crust_km: 7,
    trench_max_km: 10.9, ridge_depth_km: 2.5, abyssal_depth_km: 4.5,
    pangaea_Ma: 300, pangaea_breakup_Ma: 200
  };
  var D2R = Math.PI / 180;
  var P = {
    /* echo sounding: depth = v t / 2 (t = two-way travel time) */
    echoDepthM: function (t_s, v) { return (v || C.sound_water_m_s) * t_s / 2; },
    echoTimeS: function (depthM, v) { return 2 * depthM / (v || C.sound_water_m_s); },
    /* spreading: half-rate = distance from ridge / age; full rate = width of a symmetric stripe pair / duration */
    halfRateCmYr: function (distKm, ageMyr) { return distKm / ageMyr / C.cm_per_yr_to_km_per_Myr; },
    fullRateCmYr: function (distKm, ageMyr) { return 2 * distKm / ageMyr / C.cm_per_yr_to_km_per_Myr; },
    distKm: function (halfRateCmYr, ageMyr) { return halfRateCmYr * ageMyr * C.cm_per_yr_to_km_per_Myr; },
    /* magnetic inclination -> latitude: tan I = 2 tan lambda */
    inclFromLat: function (latDeg) { return Math.atan(2 * Math.tan(latDeg * D2R)) / D2R; },
    latFromIncl: function (inclDeg) { return Math.atan(Math.tan(inclDeg * D2R) / 2) / D2R; },
    /* Airy isostasy: root below sea level b = h * rho_c / (rho_m - rho_c); total crust = h + b */
    airyRootKm: function (hKm, rc, rm) { rc = rc || C.rho_cont; rm = rm || C.rho_mantle; return hKm * rc / (rm - rc); },
    /* slab dip from deep earthquakes: tan(dip) = depth / horizontal distance from trench */
    dipDeg: function (depthKm, distKm) { return Math.atan(depthKm / distKm) / D2R; },
    /* plate speed in cm/yr from ridge push and slab pull (each 0..10) and the plate's push/pull efficiency */
    speed: function (push, pull, kp, ks) { return kp * push + ks * pull; }
  };

  /* ---------------- PLATE DRIVER model ----------------
     Map: x to the right, y down, km. Three plates A (west), B (east), C (south). Each carries one continent block
     (w x h km, position = top-left corner). Ridge push pushes a plate away from its ridge; slab pull drags it toward its trench.
       A: ridge on its west  -> push drives A east (+x);  trench on its east  -> pull drives A east (+x)
       B: ridge on its east  -> push drives B west (-x);  trench on its west  -> pull drives B west (-x)
       C: ridge on its south -> push drives C north (-y); trench on its north -> pull drives C north (-y)
     Target: Pangaea assembled, B's west edge against A's east edge, C tucked under both. */
  var PD = {
    W: 12000, H: 8000, T_Myr: 100, DT: 0.5, VMAX: 20, GAP_OK: 250,
    blocks: { A: { w: 2000, h: 3000 }, B: { w: 2200, h: 3000 }, C: { w: 2600, h: 1800 } },
    eff: { A: { kp: 0.5, ks: 1.0 }, B: { kp: 0.8, ks: 0.3 }, C: { kp: 0.4, ks: 0.9 } },
    start: { A: { x: 400, y: 1500 }, B: { x: 9400, y: 1500 }, C: { x: 3900, y: 6000 } },
    target: { A: { x: 3900, y: 1500 }, B: { x: 5900, y: 1500 }, C: { x: 3900, y: 4500 } },
    dir: { A: { x: 1, y: 0 }, B: { x: -1, y: 0 }, C: { x: 0, y: -1 } }
  };
  var IDS = ['A', 'B', 'C'];
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function zeroForces() { return { A: { push: 0, pull: 0 }, B: { push: 0, pull: 0 }, C: { push: 0, pull: 0 } }; }
  function speeds(f, locked) {
    var s = {};
    IDS.forEach(function (k) { s[k] = locked ? 0 : P.speed(f[k].push, f[k].pull, PD.eff[k].kp, PD.eff[k].ks); });
    return s;
  }
  function overlap1(a0, a1, b0, b1) { return Math.min(a1, b1) - Math.max(a0, b0); }
  /* simulate a schedule: list of {t, f} force settings (t in Myr). Returns final positions, tracks, collisions, boundary activity. */
  function simulate(schedule, o) {
    o = o || {};
    var pos = clone(PD.start), t = 0, track = [{ t: 0, pos: clone(pos) }], hit = null, log = [];
    var sched = schedule.slice().sort(function (a, b) { return a.t - b.t; });
    function forcesAt(tt) { var f = sched[0].f; for (var i = 0; i < sched.length; i++) if (sched[i].t <= tt + 1e-9) f = sched[i].f; return f; }
    var steps = Math.round(PD.T_Myr / PD.DT);
    for (var i = 0; i < steps; i++) {
      var f = forcesAt(t), s = speeds(f, o.locked), prev = clone(pos);
      IDS.forEach(function (k) { var d = s[k] * C.cm_per_yr_to_km_per_Myr * PD.DT; pos[k].x += PD.dir[k].x * d; pos[k].y += PD.dir[k].y * d; });
      // continent collisions: blocks cannot overlap
      var A = pos.A, B = pos.B, Cc = pos.C, bA = PD.blocks.A, bB = PD.blocks.B, bC = PD.blocks.C;
      if (overlap1(A.x, A.x + bA.w, B.x, B.x + bB.w) > 1e-6 && overlap1(A.y, A.y + bA.h, B.y, B.y + bB.h) > 1e-6) {
        var ex = overlap1(A.x, A.x + bA.w, B.x, B.x + bB.w), tot = s.A + s.B || 1;
        A.x -= ex * s.A / tot; B.x += ex * s.B / tot; hit = hit || 'A-B';
      }
      [['A', A, bA], ['B', B, bB]].forEach(function (q) {
        var X = q[1], bX = q[2];
        if (overlap1(X.x, X.x + bX.w, Cc.x, Cc.x + bC.w) > 1e-6 && overlap1(X.y, X.y + bX.h, Cc.y, Cc.y + bC.h) > 1e-6) {
          var ey = overlap1(X.y, X.y + bX.h, Cc.y, Cc.y + bC.h); Cc.y += ey; hit = hit || q[0] + '-C';
        }
      });
      t += PD.DT; track.push({ t: t, pos: clone(pos) });
    }
    return { pos: pos, track: track, hit: hit };
  }
  /* fit: mean distance of continent centres (and edges) from the target, km */
  function misfit(pos) {
    var e = 0;
    IDS.forEach(function (k) { e += Math.hypot(pos[k].x - PD.target[k].x, pos[k].y - PD.target[k].y); });
    return e / 3;
  }
  function tooFast(schedule, locked) {
    var bad = [];
    schedule.forEach(function (st) { var s = speeds(st.f, locked); IDS.forEach(function (k) { if (s[k] > PD.VMAX + 1e-9) bad.push(k); }); });
    return bad;
  }
  /* boundary activity from the current forces: ridges active when any push > 0, subduction (trench) when any pull > 0 */
  function activity(f, locked) {
    if (locked) return { ridges: false, trenches: false, volcanoRidges: 0, volcanoArcs: 0, quakes: 0, carbon: 0 };
    var push = 0, pull = 0;
    IDS.forEach(function (k) { push += f[k].push; pull += f[k].pull; });
    return { ridges: push > 0, trenches: pull > 0, volcanoRidges: push > 0 ? 3 : 0, volcanoArcs: pull > 0 ? 4 : 0, quakes: (push > 0 ? 3 : 0) + (pull > 0 ? 6 : 0), carbon: (push + pull) > 0 ? 1 : 0 };
  }
  /* thermostat: locked plates -> carbon stops recycling; CO2 drifts. Returns CO2 (x today) after t Myr. */
  function thermostat(tMyr, locked) { return locked ? 1 + 0.9 * Math.min(1, tMyr / PD.T_Myr) * 1.0 : 1 + 0.02 * Math.sin(tMyr / 7); }
  /* solver: constant forces that bring every continent to its target in T_Myr (used by Demo / Professor and by tests) */
  function neededSpeeds() {
    var s = {};
    IDS.forEach(function (k) { var d = Math.hypot(PD.target[k].x - PD.start[k].x, PD.target[k].y - PD.start[k].y); s[k] = d / PD.T_Myr / C.cm_per_yr_to_km_per_Myr; });
    return s;
  }
  function solveForces() {
    var need = neededSpeeds(), f = zeroForces();
    // split each needed speed between slab pull and ridge push: pull first (the stronger driver), push makes up the rest
    IDS.forEach(function (k) {
      var e = PD.eff[k], v = need[k];
      var pull = Math.min(10, v / e.ks), rest = v - e.ks * pull, push = rest / e.kp;
      f[k] = { push: Math.round(push * 100) / 100, pull: Math.round(pull * 100) / 100 };
    });
    return f;
  }
  /* STORM MODE: supercontinent with three candidate weak lines; the right one follows the old suture (line 2). */
  var STORM = { lines: [{ id: 1, name: 'WEST SHEAR', weak: 0.35 }, { id: 2, name: 'OLD SUTURE', weak: 1.0 }, { id: 3, name: 'EAST RIDGE ROOT', weak: 0.55 }], right: 2, openKm: 1500, rate: 4 };

  /* ---------------- surveys ---------------- */
  var SV = {};
  /* III.1 Rebuild Pangaea (flagship): five continents, each with a target pose (x, y, rotation deg) and clue points.
     Clues: fossils (F), rock belts (R), glacial scratches (G, a direction), magnetic latitude (M). */
  var CONT = [
    { id: 'SA', name: 'South America', shape: [[12.5,0.0], [27.5,-2.5], [37.5,5.0], [42.5,17.5], [37.5,32.5], [32.5,50.0], [27.5,72.5], [22.5,100.0], [17.5,120.0], [11.2,105.0], [7.5,82.5], [2.5,62.5], [-5.0,45.0], [-10.0,27.5], [-5.0,10.0]] },
    { id: 'AF', name: 'Africa', shape: [[-37.5,-37.5], [-12.5,-42.5], [12.5,-40.0], [35.0,-35.0], [45.0,-20.0], [42.5,-2.5], [35.0,15.0], [27.5,32.5], [20.0,55.0], [12.5,75.0], [2.5,87.5], [-5.0,72.5], [-10.0,50.0], [-17.5,30.0], [-27.5,12.5], [-40.0,-2.5], [-45.0,-20.0]] },
    { id: 'IN', name: 'India', shape: [[-37.5,-37.5], [-10.0,-40.0], [20.0,-37.5], [40.0,-32.5], [32.5,-10.0], [22.5,10.0], [10.0,32.5], [-2.5,50.0], [-12.5,27.5], [-22.5,5.0], [-32.5,-15.0]] },
    { id: 'AN', name: 'Antarctica', shape: [[-75.0,-25.0], [-50.0,-40.0], [-12.5,-45.0], [25.0,-42.5], [57.5,-32.5], [75.0,-12.5], [70.0,10.0], [50.0,25.0], [37.5,17.5], [25.0,30.0], [0.0,25.0], [-25.0,32.5], [-50.0,22.5], [-70.0,5.0]] },
    { id: 'AU', name: 'Australia', shape: [[-56.2,-12.5], [-37.5,-30.0], [-10.0,-35.0], [17.5,-32.5], [40.0,-22.5], [55.0,-5.0], [57.5,15.0], [45.0,30.0], [20.0,35.0], [-5.0,32.5], [-30.0,27.5], [-50.0,12.5], [-57.5,-2.5]] }
  ];
  var PANGAEA = { SA: { x: 222, y: 222, r: 0 }, AF: { x: 292, y: 232, r: 0 }, IN: { x: 382, y: 332, r: 0 }, AN: { x: 335, y: 412, r: 0 }, AU: { x: 470, y: 425, r: 0 } };
  SV.III1 = function (seed) {
    var R = L1.rng(seed * 19 + 7), start = {};
    CONT.forEach(function (c, i) {
      var p = PANGAEA[c.id];
      start[c.id] = { x: 70 + (i % 3) * 200 + R() * 40, y: 120 + Math.floor(i / 3) * 340 + R() * 30, r: Math.round((R() - 0.5) * 120) };
      if (seed === 1) start[c.id].r = [-40, 35, 60, -25, 45][i];
    });
    return { conts: CONT, target: PANGAEA, start: start, tolPos: 26, tolRot: 10 };
  };
  /* III.2 echo-sounding profiles: depths along a track across the Mid-Atlantic Ridge; find the rift valley (deep notch on the crest) */
  SV.III2 = function (seed) {
    var R = L1.rng(seed * 23 + 3), n = 41, prof = [], riftAt = 16 + Math.floor(R() * 9), crest = 2400 + R() * 300;
    for (var i = 0; i < n; i++) {
      var dx = Math.abs(i - 20) / 20, depth = crest + dx * 2100 + Math.sin(i * 1.7 + seed) * 90;
      var t = 2 * depth / C.sound_water_m_s;
      prof.push({ i: i, depth: depth, t: t });
    }
    var riftDepth = prof[riftAt].depth + 1200 + R() * 300; prof[riftAt].depth = riftDepth; prof[riftAt].t = 2 * riftDepth / C.sound_water_m_s;
    var k = 3 + Math.floor(R() * (n - 6));
    return { prof: prof, riftAt: riftAt, probe: k, probeDepth: prof[k].depth, probeT: prof[k].t, v: C.sound_water_m_s };
  };
  /* III.3 magnetic stripes: width of a normal stripe on one side and the duration it records -> half-spreading rate */
  SV.III3 = function (seed) {
    var R = L1.rng(seed * 29 + 5), half = Math.round((8 + R() * 22)) / 10, dur = Math.round((10 + R() * 30)) / 10;
    var width = P.distKm(half, dur);
    return { half: half, dur: dur, width: width, full: 2 * half };
  };
  /* III.4 deep earthquakes: depths vs distance from the trench -> slab dip */
  SV.III4 = function (seed) {
    var R = L1.rng(seed * 31 + 9), dip = Math.round(25 + R() * 40), pts = [];
    for (var d = 50; d <= 400; d += 50) { var depth = d * Math.tan(dip * D2R); if (depth <= 700) pts.push({ dist: d, depth: Math.round(depth) }); }
    return { dip: dip, pts: pts };
  };

  root.RTP_CH3 = { C: C, P: P, PD: PD, IDS: IDS, zeroForces: zeroForces, speeds: speeds, simulate: simulate, misfit: misfit, tooFast: tooFast,
    activity: activity, thermostat: thermostat, neededSpeeds: neededSpeeds, solveForces: solveForces, STORM: STORM, SV: SV, clone: clone };
})(typeof window !== 'undefined' ? window : globalThis);
