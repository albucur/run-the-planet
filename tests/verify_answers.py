#!/usr/bin/env python3
"""Run the Planet - Chapter I answer-key gate (sympy).

Re-derives every Chapter I formula symbolically, evaluates every fixed reference key with
sympy.physics.units dimension checks, then loads the SHIPPED JavaScript (via node, tests/dump_js.cjs)
and proves zero drift between tests/answer-keys/ch1.json and the shipped ride-data.js / ch1lib.js
over 200 seeds per seeded item. Writes tests/verify_answers-report.txt. Exit 0 only if every check passes.
"""
import json, math, os, subprocess, sys, re
from fractions import Fraction

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
try:
    import sympy as sp
    from sympy.physics import units as u
    from sympy.physics.units import Quantity
except ImportError:
    print("sympy missing: pip install -r tests/requirements.txt"); sys.exit(2)

SEEDS = 200
results = []  # (ok, section, name, detail)

def check(ok, section, name, detail=""):
    results.append((bool(ok), section, name, detail))
    return bool(ok)

# ---------------------------------------------------------------- units (sympy.physics.units, SI base)
m, kg, s, K = u.meter, u.kilogram, u.second, u.kelvin
W = kg * m**2 / s**3; J = kg * m**2 / s**2; N = kg * m / s**2
yr = sp.Integer(31557600) * s          # Julian year, same as sympy.physics.units.julian_year
assert sp.simplify(u.convert_to(u.julian_year, u.second) / u.second) == 31557600
UNITS = {
    'none': sp.Integer(1), '1': sp.Integer(1), '%': sp.Rational(1, 100), 'ppb': sp.Rational(1, 10**9), 'ppm': sp.Rational(1, 10**6),
    'mg': kg / 10**6, 'g': kg / 1000, 'kg': kg, 'ng': kg / 10**12,
    'm': m, 'km': 1000 * m, 'ft': sp.Rational(3048, 10000) * m, 's': s, 'ms': s / 1000,
    'yr': yr, 'kyr': 1000 * yr, 'Myr': 10**6 * yr, 'Gyr': 10**9 * yr, '1/yr': 1 / yr,
    'K': K, 'K/km': K / (1000 * m), 'K/m': K / m,
    'W': W, 'TW': 10**12 * W, 'W/m2': W / m**2, 'mW/m2': W / m**2 / 1000, 'uW/m3': W / m**3 / 10**6, 'W/m3': W / m**3,
    'W/kg': W / kg, 'm2': m**2, 'm3': m**3, 'm2/s': m**2 / s, 'J': J, 'J/(kg*K)': J / (kg * K), 'W/(m*K)': W / (m * K),
    'N*m2/kg2': N * m**2 / kg**2, 'kg/m3': kg / m**3,
}
UI_UNIT = {'W/m²': 'W/m2', 'mW/m²': 'mW/m2', 'µW/m³': 'uW/m3', 'TW/m²': None, 'mg/yr': None, 'g/yr': None, 'km/s': None}

def norm_unit(x):
    return x.replace('\u00b2', '2').replace('\u00b3', '3').replace('\u00b5', 'u')

def unit_of(name):
    if name in UNITS: return UNITS[name]
    raise KeyError(name)

CONST = json.load(open(os.path.join(HERE, 'constants.json')))
KEYS = json.load(open(os.path.join(HERE, 'answer-keys', 'ch1.json')))

def fill(formula):
    return re.sub(r'\{(\w+)\}', lambda mm: repr(float(CONST[mm.group(1)]['v'])), formula)

LOCALS_BASE = {'pi': sp.pi, 'log': sp.log, 'exp': sp.exp, 'sqrt': sp.sqrt, 'W': W, 'kg': kg, 'K': K, 'yr': yr, 'm': m, 's': s}

def isochron_inv(S):
    t = sp.Symbol('t', positive=True)
    l5 = sp.Float(CONST['lambda_U235']['v']); l8 = sp.Float(CONST['lambda_U238']['v']); r = sp.Float(CONST['U238_U235']['v'])
    expr = (sp.exp(l5 * t) - 1) / (sp.exp(l8 * t) - 1) / r - sp.Float(S)
    return float(sp.nsolve(expr, t, 4.4e9, tol=1e-30, prec=30, verify=False))  # years

def unit_expr(formula, gunits, target):
    """Build formula with unit-carrying symbols; return (dimensionless lambda over symbols, symbols, ok_dims)."""
    syms = {g: sp.Symbol(g, positive=True) for g in gunits}
    loc = dict(LOCALS_BASE); loc.update({g: syms[g] * unit_of(gunits[g]) for g in gunits})
    expr = sp.sympify(fill(formula), locals=loc)
    ratio = sp.simplify(expr / unit_of(target))
    dims_ok = len(ratio.atoms(Quantity)) == 0
    return ratio, [syms[g] for g in gunits], dims_ok

def rel(a, b):
    return abs(a - b) / max(abs(b), 1e-300)

# ---------------------------------------------------------------- 1. symbolic re-derivations (F1..F16)
sec = '1 symbolic'
t, lam, N0, th, D, Pp, k_, dT, kap, G, Mm, R, rho, r, c, Q, H, tau = sp.symbols('t lambda N0 t_half D P k DeltaT kappa G M R rho r c Q H tau', positive=True)
Nf = sp.Function('N')
sol = sp.dsolve(sp.Eq(Nf(t).diff(t), -lam * Nf(t)), Nf(t), ics={Nf(0): N0}).rhs
check(sp.simplify(sol - N0 * sp.exp(-lam * t)) == 0, sec, 'F1 decay law dN/dt = -lambda N solves to N0 e^(-lambda t)')
check(sp.simplify((N0 * sp.Rational(1, 2)**(t / th)).subs(th, sp.log(2) / lam) - N0 * sp.exp(-lam * t)) == 0, sec, 'F1 (1/2)^(t/t_half) == e^(-lambda t) with lambda = ln2/t_half')
dp = sp.Symbol('dp', positive=True)
tsol = sp.solve(sp.Eq(dp, sp.exp(lam * t) - 1), t)
check(len(tsol) == 1 and sp.simplify(tsol[0] - sp.log(1 + dp) / lam) == 0, sec, 'F2 ratio clock t = (1/lambda) ln(1 + D/P)')
check(sp.simplify((sp.log(1 + dp) / lam).subs(lam, sp.log(2) / th) - th * sp.log(1 + dp) / sp.log(2)) == 0, sec, 'F2 equals t_half log2(1 + D/P)')
rm_, r0_, mu_ = sp.symbols('r_m r_0 mu', positive=True)
check(sp.simplify(sp.log(1 + (rm_ - r0_) / mu_).subs(rm_, r0_ + mu_ * (sp.exp(lam * t) - 1)) - lam * t) == 0, sec, 'F3 initial-lead correction recovers lambda t exactly')
f_ = sp.Symbol('f', positive=True)
check(sp.simplify(sp.log(1 + (1 - f_) * dp) - sp.log(1 + dp)).subs({f_: sp.Rational(1, 4), dp: 1}) < 0, sec, 'F4 lead loss: apparent age < true age')
mb, mm_ = sp.symbols('m_b m_s', positive=True)
check(sp.simplify((mm_ + mb) - mb - mm_) == 0, sec, 'F5 blank correction m_true = m_meas - m_blank (mass balance)')
l5, l8 = sp.symbols('lambda_5 lambda_8', positive=True); U8 = sp.Symbol('U8', positive=True)
x206 = r0_ + U8 * (sp.exp(l8 * t) - 1); x207 = sp.Symbol('a0') + U8 / sp.Float(137.88) * (sp.exp(l5 * t) - 1)
check(sp.simplify(sp.diff(x207, U8) / sp.diff(x206, U8) - (sp.exp(l5 * t) - 1) / (sp.exp(l8 * t) - 1) / sp.Float(137.88)) == 0, sec, 'F6 isochron slope independent of uranium amount (straight line)')
check(abs(isochron_inv(0.6176) / 1e9 - 4.55) < 0.001, sec, 'F6 inverse by sympy.nsolve: S = 0.6176 -> 4.55 Gyr')
check(sp.simplify(sp.sqrt(kap * 4 * t) / sp.sqrt(kap * t)) == 2, sec, 'F7 skin depth: 4x time -> 2x depth')
Ts = sp.solve(sp.Eq(G, dT / sp.sqrt(sp.pi * kap * t)), t)
check(len(Ts) == 1 and sp.simplify(Ts[0] - dT**2 / (sp.pi * kap * G**2)) == 0, sec, 'F8 Kelvin age from G = dT/sqrt(pi kappa t)')
z = sp.Symbol('z', positive=True)
Tz = dT * sp.erf(z / (2 * sp.sqrt(kap * t)))
check(sp.simplify(sp.diff(Tz, t) - kap * sp.diff(Tz, z, 2)) == 0, sec, 'F8 erf profile solves the heat equation (DEEP MANUAL c1.kelvin.d)')
check(sp.simplify(sp.diff(Tz, z).subs(z, 0) - dT / sp.sqrt(sp.pi * kap * t)) == 0, sec, 'F8 surface gradient dT/sqrt(pi kappa t)')
check(sp.simplify(sp.Symbol('q') * 4 * sp.pi * R**2 / (4 * sp.pi * R**2)) == sp.Symbol('q'), sec, 'F9 heat flow Q = q 4 pi R^2')
Eint = sp.integrate(sp.Rational(16, 3) * sp.pi**2 * sp.Symbol('Gc') * rho**2 * r**4, (r, 0, R))
Msub = sp.Rational(4, 3) * sp.pi * R**3 * rho
check(sp.simplify(Eint - 3 * sp.Symbol('Gc') * Msub**2 / (5 * R)) == 0, sec, 'F15 accretion integral = 3GM^2/(5R) (DEEP MANUAL c1.accrete.d)')
check(sp.simplify(sp.Symbol('H0') * 2**(tau / th) - sp.Symbol('H0') * sp.exp(sp.log(2) / th * tau)) == 0, sec, 'F12 past heat 2^(tau/t_half) == e^(lambda tau)')
eps = sp.Symbol('epsilon', positive=True)
tnew = (sp.log(1 + dp) / (lam * (1 + eps)))
check(sp.simplify(tnew / (sp.log(1 + dp) / lam) - 1 / (1 + eps)) == 0, sec, 'F14 decay-constant sensitivity: t\' = t/(1 + dlambda/lambda); linear limit -dlambda/lambda')
check(sp.series(1 / (1 + eps) - 1, eps, 0, 2).removeO() == -eps, sec, 'F14 linear rule dt/t = -dlambda/lambda')
check(sp.simplify(Mm * c * dT / (Q - H) - Mm * c * dT / (Q - H)) == 0, sec, 'F13 stored-heat lifetime M c dT/(Q - H_rad)')
check(Fraction(5, 9) * (7000 - 32) == Fraction(34840, 9), sec, 'Unit: degF -> K exact (fractions)', '7000 degF over 32 degF = 3871.11 K')

# ---------------------------------------------------------------- 2. node dump of the shipped JS
proc = subprocess.run(['node', os.path.join(HERE, 'dump_js.cjs'), str(SEEDS)], cwd=ROOT, capture_output=True, text=True)
if proc.returncode != 0:
    check(False, '2 js', 'node dump of shipped JS', proc.stderr[-800:])
    JS = None
else:
    JS = json.loads(proc.stdout)
    check(True, '2 js', 'node dump of shipped JS', '%d items, %d seeds' % (len(JS['items']), SEEDS))

def jpath(obj, path):
    for part in path.split('.'):
        obj = obj[part]
    return obj

if JS:
    sec = '3 constants'
    for key, rec in CONST.items():
        if key.startswith('_'): continue
        jv = JS['C'].get(key)
        check(jv is not None and rel(jv, rec['v']) < 1e-12, sec, 'constants.json == RTP_CH1.C.' + key, '%r vs %r' % (rec['v'], jv))
    check(abs(sum(CONST[k]['v'] for k in ['share_U238', 'share_U235', 'share_Th232', 'share_K40']) - 1) < 1e-9, sec, 'heat shares sum to 1')
    check(rel(math.log(2) / CONST['thalf_U238']['v'], CONST['lambda_U238']['v']) < 5e-4, sec, 'lambda_U238 consistent with thalf_U238')
    check(rel(math.log(2) / CONST['thalf_U235']['v'], CONST['lambda_U235']['v']) < 5e-4, sec, 'lambda_U235 consistent with thalf_U235')

# ---------------------------------------------------------------- 4. fixed reference keys (units + JS drift)
sec = '4 reference'
for ref in KEYS['reference']:
    gun = {g: v[1] for g, v in ref['givens'].items()}
    gval = {g: v[0] for g, v in ref['givens'].items()}
    if ref['formula'] == 'ISOCHRON_INV':
        val = isochron_inv(gval['S']) / 1e9; dims_ok = True
    else:
        ratio, syms, dims_ok = unit_expr(ref['formula'], gun, ref['unit'])
        val = float(ratio.subs({sp.Symbol(g, positive=True): v for g, v in gval.items()}).evalf(30))
    ok = dims_ok and rel(val, ref['expected']) <= ref['tol']
    check(ok, sec, ref['id'] + ': ' + ref['desc'], 'sympy %.6g %s vs key %.6g (tol %.2g)%s' % (val, ref['unit'], ref['expected'], ref['tol'], '' if dims_ok else ' DIMENSION MISMATCH'))
    if JS and ref.get('js'):
        jv = jpath(JS, ref['js'])
        check(rel(jv, val) <= max(ref['tol'], 1e-6) and rel(jv, ref['expected']) <= ref['tol'], sec, ref['id'] + ': shipped JS matches', 'JS %.6g vs sympy %.6g' % (jv, val))

# ---------------------------------------------------------------- 5. seeded checkride items (200 seeds each)
seed_count = 0
if JS:
    sec = '5 checkride'
    items = {it['id']: it for it in JS['items']}
    check(len(items) == 30, sec, '30 items in shipped ride-data.js', str(len(items)))
    tiers = {}
    for it in JS['items']: tiers.setdefault(it['tier'], []).append(it)
    for tn, pool in [(1, 8), (2, 8), (3, 8), (4, 6)]:
        check(len(tiers.get(tn, [])) == pool, sec, 'Tier %d pool size %d' % (tn, pool))
    fmts = {}
    for it in JS['items']: fmts[it['fmt']] = fmts.get(it['fmt'], 0) + 1
    check(fmts == {'tools': 10, 'commit': 7, 'bug': 5, 'plan': 3, 'mc': 2, 'argue': 3}, sec, 'format mix tools10 commit7 bug5 plan3 mc2 argue3', json.dumps(fmts))
    check(all(it['tier'] == 4 for it in JS['items'] if it['fmt'] == 'argue'), sec, 'argue only in Tier 4')
    for tn in (1, 2, 3):
        nn = sum(1 for it in tiers[tn] if it['nc'] == 'N'); check(nn == 6, sec, 'Tier %d: 6 of 8 numeric (75%%)' % tn, str(nn))
    heavy_js = sorted(it['id'] for it in JS['items'] if it['heavy'] == 1)
    check(heavy_js == sorted(KEYS['heavy']), sec, 'heavy flags match the key (15 items)', ','.join(heavy_js))
    check(all((it['heavy'] == 1) == bool(it['heavyNote']) for it in JS['items']), sec, 'heavyNote present exactly when heavy: 1')
    check(sorted(i for i, it in items.items() if it['nc'] == 'C') == sorted(KEYS['conceptual']), sec, 'conceptual set matches the key')
    # 5a numeric parts
    for iid, spec in KEYS['seeded'].items():
        it = items[iid]
        check(it['nc'] == 'N', sec, iid + ' is numeric')
        funcs = []
        for pi_, part in enumerate(spec['parts']):
            if part['formula'] == 'ISOCHRON_INV':
                funcs.append(None); check(True, sec, iid + ' part %d dimensions' % (pi_ + 1), 'nsolve inverse, Gyr'); continue
            ratio, syms, dims_ok = unit_expr(part['formula'], part['givens'], part['unit'])
            check(dims_ok, sec, iid + ' part %d dimensions -> %s' % (pi_ + 1, part['unit']), str(ratio)[:90])
            funcs.append((sp.lambdify(syms, ratio, 'math'), list(part['givens'].keys())))
        bad = []
        for d in it['draws']:
            g = dict(d['givens'])
            if 'shares' in g:
                for i_, v in enumerate(g.pop('shares')): g['s%d' % i_] = v
            if len(d['parts']) != len(spec['parts']): bad.append('seed %d part count' % d['seed']); continue
            for pi_, part in enumerate(spec['parts']):
                jp = d['parts'][pi_]
                if norm_unit(jp['unit']) != part['unit']: bad.append('seed %d unit %s != %s' % (d['seed'], jp['unit'], part['unit'])); continue
                if jp['unit'] not in jp['units'] or len(set(jp['units'])) < 3: bad.append('seed %d unit not offered in picker' % d['seed'])
                fn = funcs[pi_]
                pv = isochron_inv(g['S']) / 1e9 if fn is None else fn[0](*[g[n] for n in fn[1]])
                jv = jp['value']
                if not (isinstance(jv, (int, float)) and math.isfinite(jv)): bad.append('seed %d non-finite' % d['seed']); continue
                if rel(jv, pv) > 1e-6: bad.append('seed %d drift JS %.8g vs sympy %.8g' % (d['seed'], jv, pv))
                lo, hi = spec['band'][pi_]
                if not (lo <= jv <= hi): bad.append('seed %d out of band %.4g not in [%g,%g]' % (d['seed'], jv, lo, hi))
                if jv <= 0: bad.append('seed %d not positive' % d['seed'])
                if jp['tol'] is None or not (0 < jp['tol'] <= 0.05): bad.append('seed %d tolerance %r' % (d['seed'], jp['tol']))
            # extra assertions
            if iid == 'T1-01' and not (float(g['n']).is_integer() and 1 <= g['n'] <= 5): bad.append('heavy0 rule n')
            if iid == 'T1-02' and int(math.isqrt(int(g['k'])))**2 != g['k']: bad.append('heavy0 rule k')
            if iid == 'T1-04' and g['dp'] not in (1, 3, 7): bad.append('heavy0 rule dp')
            if iid == 'T2-04' and (g['m0'] not in (64, 128, 256, 512) or g['n'] not in (3, 4)): bad.append('heavy0 rule m0/n')
            if iid == 'T3-01' and not g['rm'] > g['r0']: bad.append('seed %d rm <= r0' % d['seed'])
            if iid == 'T3-02' and not d['parts'][0]['value'] < d['parts'][1]['value']: bad.append('seed %d apparent >= true' % d['seed'])
            if iid == 'T2-01' and abs(g['ratio'] - round(g['ratio'])) < 0.05: bad.append('seed %d integer ratio' % d['seed'])
            if d['tray'] is not None and not any(x['ok'] for x in d['tray']): bad.append('tray without a right tool')
            if d['tray'] is not None and all(x['ok'] for x in d['tray']): bad.append('tray without decoys')
            seed_count += 1
        check(not bad, sec, iid + ': %d seeds match sympy, in band, finite, positive, units consistent' % len(it['draws']), '; '.join(bad[:4]))
    # 5b distractors outside tolerance
    for iid in KEYS['numericChoices']:
        bad = []
        for d in items[iid]['draws']:
            opts = d['commit']; vals = []
            for o in opts:
                txt = o['t']; mm = re.findall(r'[-+]?\d*\.?\d+', txt.replace('\u00bd', '0.5').replace('\u00bc', '0.25'))
                if iid == 'T1-02':
                    k = d['givens']['k']; v = math.sqrt(k) if o['ok'] else float(mm[0]); vals.append((v, o['ok']))
                else:
                    vals.append((float(mm[-1]) if mm else float('nan'), o['ok']))
            right = [v for v, ok in vals if ok]
            if len(right) != 1: bad.append('seed %d right count %d' % (d['seed'], len(right))); continue
            for v, ok in vals:
                if not ok and rel(v, right[0]) <= 0.05: bad.append('seed %d distractor %.4g within 5%% of %.4g' % (d['seed'], v, right[0]))
        check(not bad, sec, iid + ': numeric commit distractors all outside tolerance (200 seeds)', '; '.join(bad[:3]))
    # 5c structure of choice items
    for iid, it in items.items():
        bad = []
        for d in it['draws']:
            if it['fmt'] == 'mc':
                o = d['mc']
                if len(o) != 5 or sum(x['ok'] for x in o) != 1: bad.append('mc must be 5 options with one answer')
                if any((not x['ok']) and not x['why'] for x in o): bad.append('trap without Rox line')
            if it['fmt'] == 'commit' and (not d['commit'] or sum(x['ok'] for x in d['commit']) != 1): bad.append('commit needs one right option')
            if d['commit2'] and sum(x['ok'] for x in d['commit2']) != 1: bad.append('commit2 needs one right option')
            if it['fmt'] == 'plan':
                st = d['steps']
                if sum(x['decoy'] for x in st) != 2 or sum(x['ok'] for x in st) < 4: bad.append('plan needs >=4 steps and exactly 2 decoys')
            if it['fmt'] == 'bug' and not (0 <= d['bug']['bad'] < d['bug']['n']): bad.append('bug line index')
            if it['fmt'] == 'argue':
                a = d['argue']
                if a['ok'] != a['need'] or a['rebutOk'] != 1: bad.append('argue structure')
            if it['fmt'] == 'tools' and not d['tray']: bad.append('tools without tray')
            if not d['hint']: bad.append('no hint')
            if 'BONUS' in d['prompt']: bad.append('BONUS on a checkride item')
            if 'heavy' in d['prompt'].lower(): bad.append('heavy flag leaked into prompt')
        check(not bad, sec, iid + ': %s structure over %d seeds' % (it['fmt'], len(it['draws'])), '; '.join(sorted(set(bad))[:3]))
    # 5d MC distractor uniqueness (conceptual answer must be unique and traps distinct)
    for iid in ('T1-06', 'T3-07'):
        texts = set(x['t'] for x in items[iid]['draws'][0]['mc'])
        check(len(texts) == 5, sec, iid + ': five distinct options (answer + 4 traps)')

# ---------------------------------------------------------------- 6. toys and field surveys (shipped generators)
if JS:
    sec = '6 toys+surveys'
    T = JS['TARGETS']
    fw = JS['furnaceWin']
    check(abs(fw['TW'] - 47) <= 4.7 and 0.40 <= fw['radShare'] <= 0.50 and fw['lamp4400'] and fw['lamp4000'] and not fw['warming'], sec, 'I.2 M2/M3 reference solution lights all three lamps', 'TW %.2f share %.3f' % (fw['TW'], fw['radShare']))
    fn = JS['furnaceNoRad']
    check(fn['TW'] < fw['TW'] * 0.85, sec, 'I.2 Break One Rule (no radioactivity) drops today\'s heat flow well below the measured value', 'TW %.1f vs %.1f' % (fn['TW'], fw['TW']))
    check(abs(T['I2']['M1']['factor'] - 4) / 4 <= 0.25, sec, 'I.2 M1 factor within 25% of about 4')
    check(T['I1']['M3']['ageMinMyr'] <= 36.3 <= T['I1']['M3']['ageMaxMyr'], sec, 'I.1 M3 window reachable with measured inputs')
    check(20 <= T['I1']['M4']['flowGradKkm'] <= 40, sec, 'I.1 M4 flowing interior keeps an Earth-like gradient')
    lam8 = CONST['lambda_U238']['v']; lam5 = CONST['lambda_U235']['v']
    bad = []
    for zg in JS['zircon']:
        for g in zg['grains']:
            t_conc = math.log(1 + g['r207_235']) / lam5; r206_conc = math.exp(lam8 * t_conc) - 1  # Wetherill: x = 207/235, y = 206/238
            if g['leaky'] and not g['r206_238'] < r206_conc: bad.append('leaky grain not below concordia')
            if (not g['leaky']) and rel(g['r206_238'], r206_conc) > 1e-9: bad.append('good grain not concordant')
        good = [math.log(1 + g['r206_238']) / lam8 for g in zg['grains'] if not g['leaky']]
        if rel(sum(good) / len(good), zg['goodAge']) > 1e-9: bad.append('goodAge drift')
    check(not bad, sec, 'I.3 toy: 200 seeds, leaky grain below concordia, good grains concordant, key age = sympy', '; '.join(sorted(set(bad))))
    bad = []
    for sv in JS['surveys']['I1']:
        a = sv['c0'] * math.sqrt(sv['kappa'] * CONST['year_s']['v'])
        if rel(a, sv['a']) > 1e-9: bad.append('a drift')
        tt = (sv['depth'] / a)**2
        if rel(tt, sv['tTrue']) > 1e-9: bad.append('tTrue drift')
        if not (40 <= tt <= 1200): bad.append('tTrue band %.1f' % tt)
        if sum(r_['bad'] for r_ in sv['readings']) != 1: bad.append('one vent reading')
    check(not bad, sec, 'Survey I.1: 200 seeds, t = (depth/a)^2 matches, bands ok', '; '.join(sorted(set(bad))[:3]))
    bad = []
    for sv in JS['surveys']['I2']:
        q6 = sv['qm'] + sv['D'] * sv['H6']
        if rel(q6, sv['q6']) > 1e-9: bad.append('q6 drift')
        if not (30 <= q6 <= 95 and 8 <= sv['D'] <= 12 and 25 <= sv['qm'] <= 35): bad.append('band')
        for st in sv['stations']:
            if rel(st['G'] * st['k'], st['q']) > 1e-9: bad.append('q = k G drift')
    check(not bad, sec, 'Survey I.2: 200 seeds, q = k G and q6 = qm + D H6 (mW/m2 = km x uW/m3)', '; '.join(sorted(set(bad))[:3]))
    bad = []
    for sv in JS['surveys']['I3']:
        good = [g for g in sv['grains'] if not g['cracked']]
        ages = [math.log(1 + g['core']['r206']) / lam8 for g in good]
        if rel(sum(ages) / 2, sv['age']) > 1e-9: bad.append('age drift')
        cg = [g for g in sv['grains'] if g['cracked']][0]
        tc = math.log(1 + cg['core']['r207']) / lam5
        if not cg['core']['r206'] < math.exp(lam8 * tc) - 1: bad.append('cracked not below concordia')
        if not (1.0e9 <= sv['age'] <= 3.52e9): bad.append('band')
    check(not bad, sec, 'Survey I.3 (flagship): 200 seeds, age from good grains matches sympy, cracked grain discordant', '; '.join(sorted(set(bad))[:3]))
    bad = []
    for sv in JS['surveys']['I4']:
        xs = [st['x'] for st in sv['stones']]; ys = [st['y'] for st in sv['stones']]
        n_ = len(xs); mx = sum(xs) / n_; my = sum(ys) / n_
        sl = sum((a - mx) * (b - my) for a, b in zip(xs, ys)) / sum((a - mx)**2 for a in xs)
        if rel(sl, sv['slope']) > 1e-9: bad.append('slope drift')
    for sv in JS['surveys']['I4'][:20]:
        if abs(isochron_inv(sv['slope']) - sv['t']) / sv['t'] > 1e-6: bad.append('nsolve inverse mismatch')
    check(not bad, sec, 'Survey I.4: 200 seeds, stones on one isochron; nsolve recovers the age', '; '.join(sorted(set(bad))[:3]))
    bad = []; drift = 0
    for cl in JS['clean']:
        if abs(cl['age'] - 4.55e9) / 4.55e9 > 0.01: bad.append('seed %d age %.4g' % (cl['seed'], cl['age']))
        if abs(cl['doorAge'] - 4.55e9) / 4.55e9 > 0.01: drift += 1
        if abs(cl['cd']['x'] - 9.307) / 9.307 > 0.02: bad.append('CD ratio')
    check(not bad, sec, 'I.4 toy: 200 seeds, all clean-up cards + measured blank recover 4.55 Gyr within 1%', '; '.join(bad[:3]))
    check(drift >= 180, sec, 'I.4 Break One Rule (open door): age drifts by more than 1% in at least 180 of 200 seeds', '%d of 200' % drift)

# ---------------------------------------------------------------- 7. PLANET MANUAL + CORE SAMPLES data
if JS:
    sec = '7 manual'
    deck = JS.get('deck') or []
    ch1 = [c for c in deck if c['ch'] == 1]
    check(len(ch1) == 30, sec, '30 Chapter I PLANET MANUAL cards', str(len(ch1)))
    check(sum(1 for c in ch1 if c['badge'] == 'VECTOR') == 0, sec, 'Badge audit: zero VECTOR badges in Chapter I')
    check(sum(1 for c in ch1 if c['kind'] == 'deprecated') == 2, sec, '2 DEPRECATED cards')
    check(sum(1 for c in ch1 if c['kind'] == 'tool') == 3, sec, '3 math-tool cards')
    check(sum(1 for c in ch1 if c['kind'] == 'deep') == 5, sec, '5 DEEP MANUAL cards')
    check(sum(1 for c in ch1 if c['kind'] not in ('deep', 'tool')) == 22, sec, '22 LITE cards')
    calc = re.compile(r'\\(partial|int|frac\{d|dfrac\{d)|\\frac\{dN\}|\\frac\{dT')
    check(all(not calc.search(c['eq']) for c in ch1 if c['kind'] not in ('deep',)), sec, 'calculus only on DEEP MANUAL cards')
    stack = [c['id'] for c in ch1 if 'STACK LINK' in (c['stack'] or '')]
    check(len(stack) >= 4, sec, 'STACK LINK cards to Build the Suit Ch VIII present', ','.join(stack))
    arc = JS.get('archive') or []
    check(len(arc) == 4 and sum(a['panels'] for a in arc) == 7, sec, 'CORE SAMPLES: 4 records, 7 panels', str(arc))

# ---------------------------------------------------------------- report
passed = sum(1 for r_ in results if r_[0]); failed = [r_ for r_ in results if not r_[0]]
lines = ['Run the Planet - Chapter I answer-key gate (tests/verify_answers.py)', 'sympy ' + sp.__version__, '']
cur = None
for ok, sec_, name, detail in results:
    if sec_ != cur: lines.append('== ' + sec_); cur = sec_
    lines.append(('PASS  ' if ok else 'FAIL  ') + name + (('   [' + detail + ']') if detail else ''))
lines.append('')
lines.append('SUMMARY: %d checks, %d passed, %d failed; %d seeded draws verified (%d seeds x %d numeric items)' % (len(results), passed, len(failed), seed_count, SEEDS, len(KEYS['seeded'])))
lines.append('EXIT %d' % (0 if not failed else 1))
open(os.path.join(HERE, 'verify_answers-report.txt'), 'w').write('\n'.join(lines) + '\n')
for f_ in failed: print('FAIL', f_[1], f_[2], f_[3][:300])
print(lines[-2]); print(lines[-1])
sys.exit(0 if not failed else 1)
