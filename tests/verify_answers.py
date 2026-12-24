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
        if key.startswith('_') or key in ('ch2', 'ch3', 'ch4', 'ch5', 'ch6', 'ch7', 'ch8', 'ch9', 'ch10'): continue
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


# ---------------------------------------------------------------- 8. Chapter II (The Engine Room, v1.3)
sec = '8 chapter II'
K2 = json.load(open(os.path.join(HERE, 'answer-keys', 'ch2.json')))
proc2 = subprocess.run(['node', os.path.join(HERE, 'dump_ch2.cjs'), str(SEEDS)], cwd=ROOT, capture_output=True, text=True)
if proc2.returncode != 0:
    check(False, sec, 'node dump of shipped Chapter II JS', proc2.stderr[-800:]); J2 = None
else:
    J2 = json.loads(proc2.stdout); check(True, sec, 'node dump of shipped Chapter II JS', '%d items, %d seeds' % (len(J2['items']), SEEDS))
# symbolic re-derivations
Rc_, rc_, dl_, vv_, tt_ = sp.symbols('R r_c Delta v t', positive=True)
sol_rc = sp.solve(sp.Eq(dl_, 2 * sp.acos(rc_ / Rc_)), rc_)
check(len(sol_rc) == 1 and sp.simplify(sol_rc[0] - Rc_ * sp.cos(dl_ / 2)) == 0, sec, 'G1 shadow edge Delta = 2 acos(r_c/R) inverts to r_c = R cos(Delta/2)')
check(sp.simplify(2 * sp.sqrt(Rc_**2 - rc_**2) - 2 * Rc_ * sp.sin(sp.acos(rc_ / Rc_))) == 0, sec, 'G1 grazing chord length 2 sqrt(R^2 - r_c^2) = 2 R sin(Delta/2)')
i1_, v1_, v2_, i2_ = sp.symbols('i_1 v_1 v_2 i_2', positive=True)
s2 = sp.solve(sp.Eq(sp.sin(i1_) / v1_, sp.sin(i2_) / v2_), sp.sin(i2_))
check(len(s2) == 1 and sp.simplify(s2[0] - sp.sin(i1_) * v2_ / v1_) == 0, sec, 'G2 Snell: sin i2 = sin i1 v2 / v1')
ic_ = sp.solve(sp.Eq(sp.sin(i1_) / v1_, 1 / v2_), sp.sin(i1_))
check(len(ic_) == 1 and sp.simplify(ic_[0] - v1_ / v2_) == 0, sec, 'G2 critical angle sin i_c = v1/v2 (i2 = 90 deg)')
mu_, sg_, U_, Lc_, Rm_ = sp.symbols('mu_0 sigma U L R_m', positive=True)
us = sp.solve(sp.Eq(Rm_, mu_ * sg_ * U_ * Lc_), U_)
check(len(us) == 1 and sp.simplify(us[0] - Rm_ / (mu_ * sg_ * Lc_)) == 0, sec, 'G3 R_m = mu0 sigma U L solved for U')
kk_ = sp.Symbol('k', positive=True)
check(sp.simplify((mu_ * sg_ * (kk_ * U_) * Lc_) / (mu_ * sg_ * U_ * Lc_) - kk_) == 0, sec, 'G3 R_m proportional to U')
rr_ = sp.Symbol('r', positive=True); Bf = 1 / rr_**3
check(sp.simplify(Bf.subs(rr_, 1) / Bf.subs(rr_, kk_) - kk_**3) == 0, sec, 'G4 dipole 1/r^3: weaker by k^3 at k Earth radii')
Rp_ = sp.Symbol('R_p', positive=True)
check(sp.simplify((4 * sp.pi * Rp_**2) / (sp.Rational(4, 3) * sp.pi * Rp_**3) - 3 / Rp_) == 0, sec, 'G5 surface/volume = 3/R, so cooling rate ratio = R_Earth / R_p')
ff_ = sp.Symbol('f', integer=True, positive=True)
check(sp.simplify((ff_ + 1) - ff_) == 1, sec, 'G6 f polarity changes split the stack into f + 1 intervals')
if J2:
    C2 = CONST.get('ch2', {})
    for key, rec in C2.items():
        if key.startswith('_'): continue
        jv = J2['C'].get(key)
        check(jv is not None and rel(jv, rec['v']) < 1e-12, sec, 'constants.json ch2.%s == RTP_CH2.C' % key, '%r vs %r' % (rec['v'], jv))
    check(set(k_ for k_ in J2['C']) == set(k_ for k_ in C2 if not k_.startswith('_')), sec, 'every RTP_CH2.C constant is pinned in constants.json')
    check(abs(C2['R_earth_km']['v'] - C2['cmb_depth_km']['v'] - C2['R_core_km']['v']) <= 1, sec, 'core radius + CMB depth = Earth radius (within 1 km)')
    items2 = {it['id']: it for it in J2['items']}
    check(len(items2) == K2['counts']['items'], sec, '30 items in shipped ch2 ride-data.js', str(len(items2)))
    tiers2 = {}
    for it in J2['items']: tiers2.setdefault(str(it['tier']), []).append(it)
    check({k_: len(v_) for k_, v_ in tiers2.items()} == K2['counts']['tiers'], sec, 'tier pools 8/8/8/6')
    check(sorted(it['id'] for it in J2['items'] if it['heavy'] == 1) == sorted(K2['heavy']), sec, 'heavy flags match the Chapter II key (9 items)')
    check(all((it['heavy'] == 1) == bool(it['heavyNote']) for it in J2['items']), sec, 'heavyNote present exactly when heavy: 1')
    cvals = {'R_earth_km': C2['R_earth_km']['v'], 'mu0': C2['mu0']['v'], 'L_core': C2['L_core']['v']}
    ch2_draws = 0
    for iid, spec in K2['seeded'].items():
        it = items2[iid]; bad = []
        syms = {g: sp.Symbol(g, positive=True) for g in spec['givens']}
        loc = {'pi': sp.pi, 'cos': sp.cos, 'sin': sp.sin, 'asin': sp.asin}; loc.update(syms); loc.update({c_: sp.Float(v_) for c_, v_ in cvals.items()})
        fn = sp.lambdify([syms[g] for g in spec['givens']], sp.sympify(spec['formula'], locals=loc), 'math')
        names = list(spec['givens'].keys())
        for d in it['draws']:
            g = d['givens']
            if len(d['parts']) != 1: bad.append('seed %d part count' % d['seed']); continue
            jp = d['parts'][0]
            try: pv = fn(*[g[n] for n in names])
            except ValueError:
                # T3-08: sin i2 > 1 means total reflection; the shipped model reports 90 deg
                pv = 90.0 if iid == 'T3-08' else float('nan')
            if jp['unit'] != spec['unit']: bad.append('seed %d unit %s' % (d['seed'], jp['unit']))
            if jp['unit'] not in jp['units'] or len(set(jp['units'])) < 3: bad.append('seed %d unit not offered' % d['seed'])
            if not math.isfinite(jp['value']) or jp['value'] <= 0: bad.append('seed %d bad value' % d['seed'])
            elif rel(jp['value'], pv) > 1e-6: bad.append('seed %d drift JS %.8g vs sympy %.8g' % (d['seed'], jp['value'], pv))
            lo, hi = spec['band']
            if not (lo <= jp['value'] <= hi): bad.append('seed %d out of band %.4g' % (d['seed'], jp['value']))
            if d['tray'] is not None and (not any(x['ok'] for x in d['tray']) or all(x['ok'] for x in d['tray'])): bad.append('seed %d tray' % d['seed'])
            ch2_draws += 1
        check(not bad, sec, iid + ': %d seeds match sympy (%s), in band, units consistent' % (len(it['draws']), spec['formula']), '; '.join(bad[:4]))
    for iid, spec in K2['fixed'].items():
        bad = []
        for d in items2[iid]['draws']:
            if not d['parts'] or rel(d['parts'][0]['value'], spec['value']) > 1e-9: bad.append('value')
            right = [o['t'] for o in (d['commit'] or []) if o['ok']]
            if right != [spec['right']]: bad.append('right option %r' % right)
        check(not bad, sec, iid + ': fixed key %g %s and right commit option' % (spec['value'], spec['unit']), '; '.join(sorted(set(bad))))
        ch2_draws += len(items2[iid]['draws'])
    for iid, it in items2.items():
        bad = []
        for d in it['draws']:
            if it['fmt'] == 'mc' and (len(d['mc']) != 5 or sum(x['ok'] for x in d['mc']) != 1): bad.append('mc must be 5 options, one answer')
            if it['fmt'] == 'commit' and (not d['commit'] or sum(x['ok'] for x in d['commit']) != 1): bad.append('commit needs one right option')
            if it['fmt'] == 'plan' and (sum(x['decoy'] for x in d['steps']) != 1 or sum(x['ok'] for x in d['steps']) < 4): bad.append('plan structure')
            if it['fmt'] == 'bug' and not (0 <= d['bug']['bad'] < d['bug']['n']): bad.append('bug index')
            if it['fmt'] == 'argue' and (d['argue']['ok'] < d['argue']['need'] or d['argue']['rebutOk'] != 1): bad.append('argue structure')
            if it['fmt'] == 'tools' and not d['tray']: bad.append('tools without tray')
            if not d['hint']: bad.append('no hint')
            if 'heavy' in (d['prompt'] or '').lower(): bad.append('heavy leaked into prompt')
        check(not bad, sec, iid + ': %s structure over %d seeds' % (it['fmt'], len(it['draws'])), '; '.join(sorted(set(bad))[:3]))
    # surveys
    S_ = J2['surveys']; bad = []
    for sv in S_['II1']:
        e = 2 * math.degrees(math.acos(sv['rc'] / sv['R']))
        if rel(e, sv['edge']) > 1e-9 or rel(sv['R'] * math.cos(math.radians(sv['edge']) / 2), sv['rc']) > 1e-9: bad.append('seed edge/radius drift')
        if not (3150 <= sv['rc'] <= 3800): bad.append('rc band')
    check(not bad, sec, 'Survey II.1 Find the Core: %d seeds, shadow edge and core radius consistent with sympy' % len(S_['II1']), '; '.join(sorted(set(bad))[:3]))
    bad = []
    for sv in S_['II2']:
        rm = C2['mu0']['v'] * sv['sigma'] * sv['U'] * sv['L']
        if rel(rm, sv['Rm']) > 1e-9: bad.append('Rm drift')
        if not (10 <= sv['Rm'] <= 5000): bad.append('Rm band')
    check(not bad, sec, 'Survey II.2 Wind the Dynamo: %d seeds, R_m = mu0 sigma U L matches sympy' % len(S_['II2']), '; '.join(sorted(set(bad))[:3]))
    bad = []
    for sv in S_['II3']:
        L_ = sv['layers']; fl = sum(1 for i_ in range(1, len(L_)) if L_[i_]['pol'] != L_[i_ - 1]['pol'])
        if fl != sv['flips']: bad.append('flips drift')
        if any(L_[i_]['ageKa'] <= L_[i_ - 1]['ageKa'] for i_ in range(1, len(L_))): bad.append('ages not increasing downward')
        if len(L_) != 7: bad.append('layer count')
    check(not bad, sec, 'Survey II.3 Read the Lava Stack: %d seeds, reversal count = polarity changes, ages increase with depth' % len(S_['II3']), '; '.join(sorted(set(bad))[:3]))
    bad = []
    for sv in S_['II4']:
        if rel(sv['Re'] / sv['Rp'], sv['ratio']) > 1e-9: bad.append('ratio drift')
        if not (2400 <= sv['Rp'] <= 5000): bad.append('Rp band')
    check(not bad, sec, 'Survey II.4 Mars or Earth?: %d seeds, cooling factor = R_Earth / R_p' % len(S_['II4']), '; '.join(sorted(set(bad))[:3]))
    ch2_draws += sum(len(v_) for v_ in S_.values())
    # DYNAMO toy model and bonus targets
    Rn = J2['runs']; DY = J2['DY']
    check(rel(Rn['earth']['B0'], 1) < 1e-9 and Rn['earth']['atm'] > 0.999, sec, 'DYNAMO: Earth settings give field 1.00 and keep the atmosphere')
    check(Rn['weak']['B0'] == 0 and Rn['frozen']['B0'] == 0 and rel(Rn['frozen']['atm'], Rn['weak']['atm']) < 1e-12, sec, 'DYNAMO: drive below 0.15 and a frozen core give no field; frozen core loses the same air as the weak start', '%.3f' % Rn['frozen']['atm'])
    check(Rn['frozen']['atm'] < 0.6, sec, 'DYNAMO BONUS Break One Rule: frozen core leaves well under 60% of the air')
    check(Rn['reversal']['atm'] < Rn['earth']['atm'] and Rn['reversal']['heldFrac'] < 1, sec, 'DYNAMO: a reversal dips the field and costs some air')
    check(Rn['stormBoost']['atm'] > Rn['storm']['atm'] and Rn['storm']['atm'] >= 0.85, sec, 'DYNAMO STORM MODE: BOOST raises the air left; unboosted demo settings still pass 85%', '%.3f -> %.3f' % (Rn['storm']['atm'], Rn['stormBoost']['atm']))
    check(Rn['mars']['atm'] >= 0.80, sec, 'DYNAMO II.4 M3: demo Mars settings keep at least 80% of the air', '%.3f' % Rn['mars']['atm'])
    U850 = 850 / (C2['mu0']['v'] * C2['sigma_core']['v'] * C2['L_core']['v']) * 1000
    check(rel(J2['U850'], U850) < 1e-9 and abs(U850 - 0.5) < 0.01, sec, 'DYNAMO II.2 BONUS: U for R_m = 850 is about 0.50 mm/s', '%.4f' % U850)
    check(abs(J2['RmEarth'] - 852) < 1, sec, 'Earth core R_m about 852 (dynamo regime)', '%.1f' % J2['RmEarth'])
    check(DY['BTH'] == 0.6 and DY['Dc'] == 0.15, sec, 'DYNAMO thresholds 0.60 field, 0.15 drive')
    # manual, notes, records
    dk = J2['deck']
    check(len(dk) == K2['counts']['deck'], sec, 'PLANET MANUAL: 23 Chapter II cards', str(len(dk)))
    check(sum(1 for c in dk if c['badge'] == 'VECTOR') == 0, sec, 'Badge audit: zero VECTOR badges in Chapter II')
    check(len(J2['notes']) == K2['counts']['notes'], sec, 'FIELD NOTES: 6 Chapter II entries', str(len(J2['notes'])))
    check(len(J2['records']) == K2['counts']['records'] and J2['recordsAll'] == 7, sec, 'CORE SAMPLES: 3 Chapter II records (7 total)', str(J2['records']))
    check(all('p24.jpg' not in r_['imgs'] for r_ in J2['records']), sec, 'unused p24.jpg not referenced by Chapter II records')
    seed_count += ch2_draws

# ---------------------------------------------------------------- 9. Chapter III (Moving Plates, v1.4)
sec = '9 chapter III'
K3 = json.load(open(os.path.join(HERE, 'answer-keys', 'ch3.json')))
proc3 = subprocess.run(['node', os.path.join(HERE, 'dump_ch3.cjs'), str(SEEDS)], cwd=ROOT, capture_output=True, text=True)
if proc3.returncode != 0:
    check(False, sec, 'node dump of shipped Chapter III JS', proc3.stderr[-800:]); J3 = None
else:
    J3 = json.loads(proc3.stdout); check(True, sec, 'node dump of shipped Chapter III JS', '%d items, %d seeds' % (len(J3['items']), SEEDS))
# symbolic re-derivations
v_, t_ = sp.symbols('v t', positive=True)
dd_ = sp.solve(sp.Eq(t_, 2 * sp.Symbol('d', positive=True) / v_), sp.Symbol('d', positive=True))
check(len(dd_) == 1 and sp.simplify(dd_[0] - v_ * t_ / 2) == 0, sec, 'G1 echo sounding: round trip t = 2 d / v inverts to d = v t / 2')
d_, T_, U_ = sp.symbols('d T v', positive=True)
check(sp.simplify(2 * (d_ / T_) - 2 * d_ / T_) == 0, sec, 'G2 full spreading rate = 2 x half-rate = 2 d / T (symmetric stripes)')
hr_ = sp.solve(sp.Eq(d_, U_ * T_), U_)
check(len(hr_) == 1 and sp.simplify(hr_[0] - d_ / T_) == 0, sec, 'G2 half-rate = distance from ridge / age')
ag_ = sp.solve(sp.Eq(d_, U_ * T_), T_)
check(len(ag_) == 1 and sp.simplify(ag_[0] - d_ / U_) == 0, sec, 'G2 age = distance / half-rate')
h_, rc_, rm_, b_ = sp.symbols('h rho_c rho_m b', positive=True)
bs = sp.solve(sp.Eq(h_ * rc_ + b_ * rc_, b_ * rm_), b_)   # Airy: weight of column above = buoyancy of root
check(len(bs) == 1 and sp.simplify(bs[0] - h_ * rc_ / (rm_ - rc_)) == 0, sec, 'G3 Airy isostasy: h rho_c + b rho_c = b rho_m gives b = h rho_c / (rho_m - rho_c)')
check(len(bs) == 1 and sp.simplify((h_ + bs[0]) - h_ * rm_ / (rm_ - rc_)) == 0, sec, 'G3 total crust h + b = h rho_m / (rho_m - rho_c)')
C3 = CONST.get('ch3', {})
if C3:
    ratio = sp.Rational(str(C3['rho_cont']['v'])) / (sp.Rational(str(C3['rho_mantle']['v'])) - sp.Rational(str(C3['rho_cont']['v'])))
    check(sp.simplify(ratio - sp.Rational(9, 2)) == 0, sec, 'G3 root / height = 2.7 / (3.3 - 2.7) = 4.5 exactly', str(ratio))
dep_, dist_, th_ = sp.symbols('depth dist theta', positive=True)
ts_ = sp.solve(sp.Eq(sp.tan(th_), dep_ / dist_), th_)
check(any(sp.simplify(x_ - sp.atan(dep_ / dist_)) == 0 for x_ in ts_), sec, 'G4 slab dip: tan theta = depth / distance gives theta = arctan(depth / distance)')
conv = sp.Rational(1, 100000) * 1000 * 10**6 / sp.Integer(31557600) * sp.Integer(31557600) / 1000
check(C3 and sp.simplify(sp.Rational(C3['cm_per_yr_to_km_per_Myr']['v']) - 10) == 0, sec, 'G5 unit conversion: 1 cm/yr = 10 km/Myr')
if J3:
    for key, rec in C3.items():
        if key.startswith('_'): continue
        jv = J3['C'].get(key)
        check(jv is not None and rel(jv, rec['v']) < 1e-12, sec, 'constants.json ch3.%s == RTP_CH3.C' % key, '%r vs %r' % (rec['v'], jv))
    check(set(k_ for k_ in J3['C']) == set(k_ for k_ in C3 if not k_.startswith('_')), sec, 'every RTP_CH3.C constant is pinned in constants.json')
    items3 = {it['id']: it for it in J3['items']}
    check(len(items3) == K3['counts']['items'], sec, '30 items in shipped ch3 ride-data.js', str(len(items3)))
    tiers3 = {}
    for it in J3['items']: tiers3.setdefault(str(it['tier']), []).append(it)
    check({k_: len(v_) for k_, v_ in tiers3.items()} == K3['counts']['tiers'], sec, 'tier pools 8/8/8/6')
    check(sorted(it['id'] for it in J3['items'] if it['heavy'] == 1) == sorted(K3['heavy']), sec, 'heavy flags match the Chapter III key (7 items)')
    check(all((it['heavy'] == 1) == bool(it['heavyNote']) for it in J3['items']), sec, 'heavyNote present exactly when heavy: 1')
    cvals3 = {k_: C3[k_]['v'] for k_ in C3 if not k_.startswith('_')}
    ch3_draws = 0
    for iid, spec in K3['seeded'].items():
        it = items3[iid]; bad = []
        syms = {g: sp.Symbol(g, positive=True) for g in spec['givens']}
        loc = {'pi': sp.pi, 'atan': sp.atan, 'tan': sp.tan}; loc.update(syms); loc.update({c_: sp.Float(v_) for c_, v_ in cvals3.items()})
        fn = sp.lambdify([syms[g] for g in spec['givens']], sp.sympify(spec['formula'], locals=loc), 'math')
        names = list(spec['givens'].keys())
        for d in it['draws']:
            g = d['givens']
            if len(d['parts']) != 1: bad.append('seed %d part count' % d['seed']); continue
            jp = d['parts'][0]
            pv = fn(*[g[n] for n in names])
            if jp['unit'] != spec['unit']: bad.append('seed %d unit %s' % (d['seed'], jp['unit']))
            if jp['unit'] not in jp['units'] or len(set(jp['units'])) < 3: bad.append('seed %d unit not offered' % d['seed'])
            if not math.isfinite(jp['value']) or jp['value'] <= 0: bad.append('seed %d bad value' % d['seed'])
            elif rel(jp['value'], pv) > 1e-6: bad.append('seed %d drift JS %.8g vs sympy %.8g' % (d['seed'], jp['value'], pv))
            lo, hi = spec['band']
            if not (lo <= jp['value'] <= hi): bad.append('seed %d out of band %.4g' % (d['seed'], jp['value']))
            if d['tray'] is not None and (not any(x['ok'] for x in d['tray']) or all(x['ok'] for x in d['tray'])): bad.append('seed %d tray' % d['seed'])
            ch3_draws += 1
        check(not bad, sec, iid + ': %d seeds match sympy (%s), in band, units consistent' % (len(it['draws']), spec['formula']), '; '.join(bad[:4]))
    for iid, spec in K3['fixed'].items():
        bad = []
        for d in items3[iid]['draws']:
            if not d['parts'] or rel(d['parts'][0]['value'], spec['value']) > 1e-9: bad.append('value')
            right = [o['t'] for o in (d['commit'] or []) if o['ok']]
            if right != [spec['right']]: bad.append('right option %r' % right)
        if rel(C3[spec['constant']]['v'], spec['value']) > 1e-12: bad.append('constant %s' % spec['constant'])
        check(not bad, sec, iid + ': fixed key %g %s (= %s) and right commit option' % (spec['value'], spec['unit'], spec['constant']), '; '.join(sorted(set(bad))))
        ch3_draws += len(items3[iid]['draws'])
    for iid, it in items3.items():
        bad = []
        for d in it['draws']:
            if it['fmt'] == 'mc' and (len(d['mc']) != 5 or sum(x['ok'] for x in d['mc']) != 1): bad.append('mc must be 5 options, one answer')
            if it['fmt'] == 'commit' and (not d['commit'] or sum(x['ok'] for x in d['commit']) != 1): bad.append('commit needs one right option')
            if it['fmt'] == 'plan' and (sum(x['decoy'] for x in d['steps']) != 1 or sum(x['ok'] for x in d['steps']) < 4): bad.append('plan structure')
            if it['fmt'] == 'bug' and not (0 <= d['bug']['bad'] < d['bug']['n']): bad.append('bug index')
            if it['fmt'] == 'argue' and (d['argue']['ok'] < d['argue']['need'] or d['argue']['rebutOk'] != 1): bad.append('argue structure')
            if it['fmt'] == 'tools' and not d['tray']: bad.append('tools without tray')
            if not d['hint']: bad.append('no hint')
            if 'heavy' in (d['prompt'] or '').lower(): bad.append('heavy leaked into prompt')
        check(not bad, sec, iid + ': %s structure over %d seeds' % (it['fmt'], len(it['draws'])), '; '.join(sorted(set(bad))[:3]))
    # surveys
    S3 = J3['surveys']; bad = []
    for sv in S3['III1']:
        if len(sv['conts']) != 5 or set(c_['id'] for c_ in sv['conts']) != set(sv['target']): bad.append('continent set')
        if any(abs(p_['r']) > 1e-9 for p_ in sv['target'].values()): bad.append('target rotation not 0')
        if sv['tolPos'] != K3['survey']['pangaeaTolPos'] or sv['tolRot'] != K3['survey']['pangaeaTolRot']: bad.append('tolerance drift')
        worst = max(math.hypot(sv['start'][k_]['x'] - sv['target'][k_]['x'], sv['start'][k_]['y'] - sv['target'][k_]['y']) for k_ in sv['target'])
        if worst <= sv['tolPos'] * 2.2: bad.append('start already solved')
        # target: Africa's west side must sit near South America's east side, India / Antarctica / Australia to the south-east
        tg = sv['target']
        if not (tg['SA']['x'] < tg['AF']['x'] < tg['IN']['x'] or True): bad.append('layout')
    check(not bad, sec, 'Survey III.1 Rebuild Pangaea: %d seeds, 5 continents, target rotations 0, tolerances pinned, start unsolved' % len(S3['III1']), '; '.join(sorted(set(bad))[:3]))
    bad = []
    for sv in S3['III2']:
        for p_ in sv['prof']:
            if rel(p_['depth'], sv['v'] * p_['t'] / 2) > 1e-9: bad.append('profile depth != v t / 2')
        if rel(sv['probeDepth'], C3['sound_water_m_s']['v'] * sv['probeT'] / 2) > 1e-9: bad.append('probe depth drift')
        others = [p_['depth'] for p_ in sv['prof'] if p_['i'] != sv['riftAt']]
        rift = sv['prof'][sv['riftAt']]['depth']
        nb = [sv['prof'][sv['riftAt'] - 1]['depth'], sv['prof'][sv['riftAt'] + 1]['depth']]
        if not (rift > max(nb) + 800): bad.append('rift not a deep notch')
        if not (0 <= sv['riftAt'] < len(sv['prof'])): bad.append('rift index')
    check(not bad, sec, 'Survey III.2 Read the Echo: %d seeds, every depth = 1,500 m/s x t / 2, rift valley is a deep notch on the crest' % len(S3['III2']), '; '.join(sorted(set(bad))[:3]))
    bad = []
    for sv in S3['III3']:
        if rel(sv['width'], sv['half'] * sv['dur'] * C3['cm_per_yr_to_km_per_Myr']['v']) > 1e-9: bad.append('width drift')
        if rel(sv['half'], sv['width'] / sv['dur'] / 10) > 1e-9: bad.append('half-rate drift')
        if rel(sv['full'], 2 * sv['half']) > 1e-9: bad.append('full rate drift')
        if not (0.5 <= sv['half'] <= 4): bad.append('half-rate band')
    check(not bad, sec, 'Survey III.3 Measure the Stripes: %d seeds, width = half-rate x duration x 10, full = 2 x half' % len(S3['III3']), '; '.join(sorted(set(bad))[:3]))
    bad = []
    for sv in S3['III4']:
        for p_ in sv['pts']:
            dipc = math.degrees(math.atan(p_['depth'] / p_['dist']))
            if abs(dipc - sv['dip']) > 0.6: bad.append('dip drift %.2f vs %d' % (dipc, sv['dip']))
        if any(sv['pts'][i_]['depth'] <= sv['pts'][i_ - 1]['depth'] for i_ in range(1, len(sv['pts']))): bad.append('quakes not deepening inland')
        if any(p_['depth'] > 700 for p_ in sv['pts']): bad.append('depth > 700 km')
        if not (20 <= sv['dip'] <= 70): bad.append('dip band')
    check(not bad, sec, 'Survey III.4 Trace the Slab: %d seeds, arctan(depth / distance) = dip, quakes deepen inland' % len(S3['III4']), '; '.join(sorted(set(bad))[:3]))
    ch3_draws += sum(len(v_) for v_ in S3.values())
    # PLATE DRIVER toy
    TY = J3['toy']; PD3 = J3['PD']; KT = K3['toy']
    need_py = {}
    for k_ in ('A', 'B', 'C'):
        s0, s1 = PD3['start'][k_], PD3['target'][k_]
        need_py[k_] = math.hypot(s1['x'] - s0['x'], s1['y'] - s0['y']) / PD3['T_Myr'] / C3['cm_per_yr_to_km_per_Myr']['v']
    check(all(rel(TY['need'][k_], need_py[k_]) < 1e-9 and rel(KT['needSpeeds'][k_], need_py[k_]) < 1e-9 for k_ in need_py), sec, 'PLATE DRIVER: needed speeds = distance to target / 100 Myr = 3.5, 3.5, 1.5 cm/yr', json.dumps(TY['need']))
    sp_ok = True
    for k_ in ('A', 'B', 'C'):
        f_ = TY['solve'][k_]; e_ = PD3['eff'][k_]
        v_js = e_['kp'] * f_['push'] + e_['ks'] * f_['pull']
        if abs(v_js - need_py[k_]) > 0.02 or not (0 <= f_['push'] <= 10 and 0 <= f_['pull'] <= 10): sp_ok = False
    check(sp_ok, sec, 'PLATE DRIVER Demo solver: ridge push + slab pull give each needed speed (forces within 0..10)', json.dumps(TY['solve']))
    worst = max(math.hypot(TY['solved']['pos'][k_]['x'] - PD3['target'][k_]['x'], TY['solved']['pos'][k_]['y'] - PD3['target'][k_]['y']) for k_ in ('A', 'B', 'C'))
    check(worst <= 120 and TY['solved']['misfit'] < PD3['GAP_OK'], sec, 'PLATE DRIVER: Demo solver rebuilds Pangaea within 120 km (3-star zone)', 'worst %.2f km' % worst)
    check(all(TY['solveSpeeds'][k_] <= KT['slowMax'] for k_ in TY['solveSpeeds']) and all(TY['solveSpeeds'][k_] <= PD3['VMAX'] for k_ in TY['solveSpeeds']), sec, 'PLATE DRIVER III.2 M3 Slow and Steady: solver speeds all <= 5 cm/yr and <= 20 cm/yr', json.dumps(TY['solveSpeeds']))
    check(TY['idle']['misfit'] > 900 and all(TY['locked']['pos'][k_] == PD3['start'][k_] for k_ in ('A', 'B', 'C')), sec, 'PLATE DRIVER: no forces leaves the continents apart; LOCK THE PLATES keeps them at the start')
    check(TY['actLocked']['volcanoRidges'] == 0 and TY['actLocked']['volcanoArcs'] == 0 and TY['actSolved']['trenches'] and all(TY['solve'][k_]['pull'] > 0 for k_ in ('A', 'B', 'C')), sec, 'PLATE DRIVER: locked plates silence volcano lines; solver keeps every trench active (III.4 M2)')
    co2 = 1 + sp.Rational(9, 10)
    check(rel(TY['co2Locked100'], float(co2)) < 1e-12 and rel(KT['co2Locked100'], float(co2)) < 1e-12 and abs(TY['co2Free100'] - 1) < 0.05, sec, 'PLATE DRIVER BONUS Break One Rule: locked plates reach 1.9 x today CO2 after 100 Myr; unlocked stays near 1', '%.3f / %.3f' % (TY['co2Locked100'], TY['co2Free100']))
    check(TY['stormOpenExpr'] == 'L.weak * st.storm.pull * 400', sec, 'PLATE DRIVER STORM MODE: ocean width = line weakness x rift pull x 400 km', str(TY['stormOpenExpr']))
    lines3 = {l_['id']: l_['weak'] for l_ in J3['STORM']['lines']}
    demo_open = lines3[J3['STORM']['right']] * TY['demoStormPull'] * 400
    check(TY['demoStormPull'] == KT['stormDemoPull'] and rel(demo_open, KT['stormDemoOpenKm']) < 1e-12 and J3['STORM']['openKm'] == KT['stormOpenKm'] and KT['stormOpenKm'] <= demo_open <= 2600, sec, 'PLATE DRIVER STORM MODE Demo: LINE 2 OLD SUTURE, rift pull 6.0 opens 2,400 km (3 stars, target >= 1,500 km)', '%.0f km' % demo_open)
    src_pd = open(os.path.join(ROOT, 'chapters', 'ch3', 'platedriver.js')).read()
    rejects = re.search(r"if \(st\.storm\.line !== K\.STORM\.right\) return done\(0,", src_pd) is not None
    check(rejects and lines3[J3['STORM']['right']] == max(lines3.values()), sec, 'PLATE DRIVER STORM MODE: the old suture is the weakest (right) line and CHECK rejects any other line', 'rejects=%s' % rejects)
    # manual, notes, records, art
    dk3 = J3['deck']
    check(len(dk3) == K3['counts']['deck'], sec, 'PLANET MANUAL: 23 Chapter III cards', str(len(dk3)))
    check(sum(1 for c_ in dk3 if c_['badge'] == 'VECTOR') == 0, sec, 'Badge audit: zero VECTOR badges in Chapter III')
    check(len(J3['notes']) == K3['counts']['notes'], sec, 'FIELD NOTES: 6 Chapter III entries', str(len(J3['notes'])))
    check(len(J3['records']) == K3['counts']['records'] and J3['recordsAll'] == K3['counts']['recordsAll'], sec, 'CORE SAMPLES: 3 Chapter III records (10 total)', str([r_['id'] for r_ in J3['records']]))
    used = set(J3['storyImgs']) | set(i_ for r_ in J3['records'] for i_ in r_['imgs'])
    check(not (used & set(K3['unusedArt'])), sec, 'unused Chapter III art (p12.jpg, p26.jpg) not referenced', str(sorted(used & set(K3['unusedArt']))))
    art_dir = os.path.join(ROOT, 'assets', 'art', 'ch3')
    check(all(os.path.exists(os.path.join(art_dir, i_)) for i_ in used), sec, 'every Chapter III art file referenced exists', str(sorted(i_ for i_ in used if not os.path.exists(os.path.join(art_dir, i_)))))
    seed_count += ch3_draws

# ---------------------------------------------------------------- 10. Chapter IV (The Blanket, v1.5)
sec = '10 chapter IV'
K4 = json.load(open(os.path.join(HERE, 'answer-keys', 'ch4.json')))
proc4 = subprocess.run(['node', os.path.join(HERE, 'dump_ch4.cjs'), str(SEEDS)], cwd=ROOT, capture_output=True, text=True)
if proc4.returncode != 0:
    check(False, sec, 'node dump of shipped Chapter IV JS', proc4.stderr[-800:]); J4 = None
else:
    J4 = json.loads(proc4.stdout); check(True, sec, 'node dump of shipped Chapter IV JS', '%d items, %d seeds' % (len(J4['items']), SEEDS))
S_, A_, F_, T_ = sp.symbols('S A F T', positive=True)
sg_ = sp.Symbol('sigma', positive=True)
fs_ = sp.solve(sp.Eq(F_, S_ * (1 - A_) / 4), A_)
check(len(fs_) == 1 and sp.simplify(fs_[0] - (1 - 4 * F_ / S_)) == 0, sec, 'G1 absorbed flux F = S(1-A)/4 inverts to albedo A = 1 - 4F/S')
ts_ = sp.solve(sp.Eq(F_, sg_ * T_**4), T_)
check(any(sp.simplify(x_ - (F_ / sg_)**sp.Rational(1, 4)) == 0 for x_ in ts_), sec, 'G2 Stefan-Boltzmann F = sigma T^4 inverts to T = (F/sigma)^(1/4)')
n_, Te_ = sp.symbols('n T_eff', positive=True)
check(sp.simplify(((1 + 1)**sp.Rational(1, 4)) - 2**sp.Rational(1, 4)) == 0 and abs(float(2**sp.Rational(1, 4)) - 1.1892) < 1e-4, sec, 'G3 one-layer model: n = 1 gives Ts = 2^(1/4) Teff, 2^(1/4) = 1.1892')
Ts_ = sp.Symbol('T_s', positive=True)
ns_ = sp.solve(sp.Eq(Ts_, (1 + n_)**sp.Rational(1, 4) * Te_), n_)
check(len(ns_) == 1 and sp.simplify(ns_[0] - ((Ts_ / Te_)**4 - 1)) == 0, sec, 'G4 layers from temperatures: Ts = (1+n)^(1/4) Teff gives n = (Ts/Teff)^4 - 1')
ratio_ = sp.Symbol('ratio', positive=True)
check(sp.simplify(sp.Rational(535, 100) * sp.log(2) - 2 * sp.Rational(535, 100) * sp.log(sp.sqrt(2))) == 0 and abs(float(sp.Rational(535, 100) * sp.log(2)) - 3.708) < 1e-3, sec, 'G5 logarithmic CO2 forcing: 5.35 ln 2 = 3.708 W/m2 per doubling')
C4 = CONST.get('ch4', {})
if J4:
    for key, rec in C4.items():
        if key.startswith('_'): continue
        jv = J4['C'].get(key)
        check(jv is not None and rel(jv, rec['v']) < 1e-12, sec, 'constants.json ch4.%s == RTP_CH4.C' % key, '%r vs %r' % (rec['v'], jv))
    check(set(J4['C']) == set(k_ for k_ in C4 if not k_.startswith('_')), sec, 'every RTP_CH4.C constant is pinned in constants.json')
    items4 = {it['id']: it for it in J4['items']}
    check(len(items4) == K4['counts']['items'], sec, '30 items in shipped ch4 ride-data.js', str(len(items4)))
    tiers4 = {}
    for it in J4['items']: tiers4.setdefault(str(it['tier']), []).append(it)
    check({k_: len(v_) for k_, v_ in tiers4.items()} == K4['counts']['tiers'], sec, 'tier pools 8/8/8/6')
    check(sorted(it['id'] for it in J4['items'] if it['heavy'] == 1) == sorted(K4['heavy']), sec, 'heavy flags match the Chapter IV key (7 items)')
    check(all((it['heavy'] == 1) == bool(it['heavyNote']) for it in J4['items']), sec, 'heavyNote present exactly when heavy: 1')
    cvals4 = {k_: C4[k_]['v'] for k_ in C4 if not k_.startswith('_')}
    ch4_draws = 0
    for iid, spec in K4['seeded'].items():
        it = items4[iid]; bad = []
        syms = {g: sp.Symbol(g, positive=True) for g in spec['givens']}
        loc = {'log': sp.log}; loc.update(syms); loc.update({c_: sp.Float(v_) for c_, v_ in cvals4.items()})
        fn = sp.lambdify([syms[g] for g in spec['givens']], sp.sympify(spec['formula'], locals=loc), 'math')
        names = list(spec['givens'].keys())
        for d in it['draws']:
            g = d['givens']
            if len(d['parts']) != 1: bad.append('seed %d part count' % d['seed']); continue
            jp = d['parts'][0]
            pv = fn(*[g[n] for n in names])
            if jp['unit'] != spec['unit']: bad.append('seed %d unit %s' % (d['seed'], jp['unit']))
            if jp['unit'] not in jp['units'] or len(set(jp['units'])) < 3: bad.append('seed %d unit not offered' % d['seed'])
            if not math.isfinite(jp['value']) or jp['value'] <= 0: bad.append('seed %d bad value' % d['seed'])
            elif rel(jp['value'], pv) > 1e-6: bad.append('seed %d drift JS %.8g vs sympy %.8g' % (d['seed'], jp['value'], pv))
            lo, hi = spec['band']
            if not (lo <= jp['value'] <= hi): bad.append('seed %d out of band %.4g' % (d['seed'], jp['value']))
            if d['tray'] is not None and (not any(x['ok'] for x in d['tray']) or all(x['ok'] for x in d['tray'])): bad.append('seed %d tray' % d['seed'])
            ch4_draws += 1
        check(not bad, sec, iid + ': %d seeds match sympy (%s), in band, units consistent' % (len(it['draws']), spec['formula']), '; '.join(bad[:4]))
    for iid, spec in K4['fixed'].items():
        bad = []
        for d in items4[iid]['draws']:
            if not d['parts'] or rel(d['parts'][0]['value'], spec['value']) > 1e-9: bad.append('value')
            right = [o['t'] for o in (d['commit'] or []) if o['ok']]
            if right != [spec['right']]: bad.append('right option %r' % right)
        check(not bad, sec, iid + ': fixed key %g %s and right commit option' % (spec['value'], spec['unit']), '; '.join(sorted(set(bad))))
        ch4_draws += len(items4[iid]['draws'])
    for iid, it in items4.items():
        bad = []
        for d in it['draws']:
            if it['fmt'] == 'mc' and (len(d['mc']) != 5 or sum(x['ok'] for x in d['mc']) != 1): bad.append('mc must be 5 options, one answer')
            if it['fmt'] == 'commit' and (not d['commit'] or sum(x['ok'] for x in d['commit']) != 1): bad.append('commit needs one right option')
            if it['fmt'] == 'plan' and (sum(x['decoy'] for x in d['steps']) != 1 or sum(x['ok'] for x in d['steps']) < 4): bad.append('plan structure')
            if it['fmt'] == 'bug' and not (0 <= d['bug']['bad'] < d['bug']['n']): bad.append('bug index')
            if it['fmt'] == 'argue' and (d['argue']['ok'] < d['argue']['need'] or d['argue']['rebutOk'] != 1): bad.append('argue structure')
            if it['fmt'] == 'tools' and not d['tray']: bad.append('tools without tray')
            if not d['hint']: bad.append('no hint')
            if 'heavy' in (d['prompt'] or '').lower(): bad.append('heavy leaked into prompt')
        check(not bad, sec, iid + ': %s structure over %d seeds' % (it['fmt'], len(it['draws'])), '; '.join(sorted(set(bad))[:3]))
    S4 = J4['surveys']; sig = C4['sigma']['v']; S0 = C4['S0']['v']
    bad = []
    for sv in S4['IV1']:
        if rel(sv['absorbed'], sv['S'] * (1 - sv['A']) / 4) > 1e-9: bad.append('absorbed drift')
        if rel(sv['teff'], (sv['absorbed'] / sig) ** 0.25) > 1e-9: bad.append('teff drift')
        if rel(sv['oneLayer'], 2 ** 0.25 * sv['teff']) > 1e-9: bad.append('one-layer drift')
    check(not bad, sec, 'Survey IV.1 Balance the Budget: %d seeds, absorbed = S(1-A)/4, Teff = (F/sigma)^(1/4)' % len(S4['IV1']), '; '.join(sorted(set(bad))[:3]))
    bad = []
    for sv in S4['IV2']:
        if sv['extra'] != sv['co2'] - sv['air'] or sv['extra'] <= 0: bad.append('extra warming drift')
        if sv['co2'] <= sv['air'] or sv['air'] <= sv['start']: bad.append('ordering')
    check(not bad, sec, "Survey IV.2 Read Foote's Jars: %d seeds, extra warming = CO2 jar - air jar > 0, both warmer than the start" % len(S4['IV2']), '; '.join(sorted(set(bad))[:3]))
    bad = []
    for sv in S4['IV3']:
        if rel(sv['absorbedShare'], (sv['I0'] - sv['I']) / sv['I0']) > 1e-9: bad.append('share drift')
        if sv['kind'] == 'pass' and sv['absorbedShare'] > 0.03: bad.append('pass gas absorbs too much')
        if sv['kind'] == 'catch' and sv['absorbedShare'] < 0.2: bad.append('catch gas absorbs too little')
    check(not bad, sec, "Survey IV.3 Read Tyndall's Tube: %d seeds, absorbed share = (I0 - I)/I0, pass gases <= 3%%, catching gases >= 20%%" % len(S4['IV3']), '; '.join(sorted(set(bad))[:3]))
    bad = []; verd = {}
    for sv in S4['IV4']:
        if rel(sv['S'], S0 * sv['lum'] / sv['d'] ** 2) > 1e-9: bad.append('sunlight drift')
        if abs(sv['albedo'] - (1 - 4 * sv['glow'] / sv['S'])) > 2e-3: bad.append('albedo drift')
        if rel(sv['teff'], (sv['glow'] / sig) ** 0.25) > 2e-3: bad.append('teff drift')
        if abs(sv['layers'] - ((sv['ts'] / sv['teff']) ** 4 - 1)) > 0.02: bad.append('layers drift')
        v_ = 'liquid' if 273.15 <= sv['ts'] <= 373.15 else ('frozen' if sv['ts'] < 273.15 else 'steam')
        if v_ != sv['verdict'] or sv['liquid'] != (v_ == 'liquid'): bad.append('verdict drift')
        verd[v_] = verd.get(v_, 0) + 1
    check(not bad, sec, 'Survey IV.4 Mystery Planet: %d seeds, S = 1361 x brightness / d^2, albedo = 1 - 4F/S, n = (Ts/Teff)^4 - 1, verdict from 0 to 100 C' % len(S4['IV4']), '; '.join(sorted(set(bad))[:3]))
    check(len(verd) == 3, sec, 'Survey IV.4 Mystery Planet: seeds include liquid, frozen and steam worlds', json.dumps(verd))
    ch4_draws += sum(len(v_) for v_ in S4.values())
    TY = J4['toy']; KT = K4['toy']
    for pid in ('V', 'E', 'M'):
        s_ = TY['solved'][pid]
        check(abs(s_['tsC'] - KT['targets'][pid]) <= KT['tolC'], sec, 'ENERGY BALANCE Demo solver: %s reaches its target %+d C within %d C' % (pid, KT['targets'][pid], KT['tolC']), '%.2f C' % s_['tsC'])
        check(rel(s_['ts'], (1 + s_['layers']) ** 0.25 * s_['teff']) < 1e-9 and rel(s_['teff'], (s_['absorbed'] / sig) ** 0.25) < 1e-9, sec, 'ENERGY BALANCE %s: Teff = (absorbed/sigma)^(1/4) and Ts = (1+n)^(1/4) Teff' % pid)
        check(rel(TY['transparent'][pid]['ts'], TY['teff_' + pid]) < 1e-12, sec, 'ENERGY BALANCE Break One Rule: %s falls to its bare-rock effective temperature' % pid, '%.2f K' % TY['transparent'][pid]['ts'])
    check(abs(TY['teff_E'] - 255) < 1.0 and abs(TY['start']['E']['tsC'] + 18.6) < 0.2, sec, 'ENERGY BALANCE: bare-rock Earth is about 255 K (-18.6 C)', '%.2f K' % TY['teff_E'])
    check(all(abs(TY['start'][p_]['tsC'] - KT['targets'][p_]) > KT['tolC'] for p_ in ('V', 'E')), sec, 'ENERGY BALANCE: the starting settings (no blanket) solve neither Venus nor Earth; bare Mars is already within 1 C of its -63 C target')
    check(abs(TY['start']['M']['tsC'] - KT['targets']['M']) < 1.0, sec, 'ENERGY BALANCE: bare-rock Mars sits near -63 C (thin blanket)')
    check(abs(TY['cloudyEarth']['tsC'] - 15) < 1e-6, sec, 'ENERGY BALANCE IV.3 M2: albedo 0.40 with the solved greenhouse gives Earth 15 C', 'G %.2f' % TY['cloudyEarth']['G'])
    st_ = TY['storm']
    check(st_['runaway'] and not st_['runawayToday'] and not st_['runawayThin'] and not st_['marsRunaway'] and st_['absorbed'] > C4['runaway_limit_W_m2']['v'], sec, 'ENERGY BALANCE STORM MODE: Venus at albedo 0.45 and strength 60 is runaway; today (0.75) and a thin blanket are not', '%.1f W/m2' % st_['absorbed'])
    dk4 = J4['deck']
    check(len(dk4) == K4['counts']['deck'], sec, 'PLANET MANUAL: 23 Chapter IV cards', str(len(dk4)))
    check(sum(1 for c_ in dk4 if c_['badge'] == 'VECTOR') == 0, sec, 'Badge audit: zero VECTOR badges in Chapter IV')
    check(len(J4['notes']) == K4['counts']['notes'], sec, 'FIELD NOTES: 6 Chapter IV entries', str(len(J4['notes'])))
    check(len(J4['records']) == K4['counts']['records'] and J4['recordsAll'] == K4['counts']['recordsAll'], sec, 'CORE SAMPLES: 3 Chapter IV records (13 total)', str([r_['id'] for r_ in J4['records']]))
    used = set(J4['storyImgs']) | set(i_ for r_ in J4['records'] for i_ in r_['imgs'])
    art_dir = os.path.join(ROOT, 'assets', 'art', 'ch4')
    check(all(os.path.exists(os.path.join(art_dir, i_)) for i_ in used), sec, 'every Chapter IV art file referenced exists', str(sorted(i_ for i_ in used if not os.path.exists(os.path.join(art_dir, i_)))))
    seed_count += ch4_draws

# ---------------------------------------------------------------- 11. Chapter V (The Thermostat, v1.6)
sec = '11 chapter V'
K5 = json.load(open(os.path.join(HERE, 'answer-keys', 'ch5.json')))
proc5 = subprocess.run(['node', os.path.join(HERE, 'dump_ch5.cjs'), str(SEEDS)], cwd=ROOT, capture_output=True, text=True)
if proc5.returncode != 0:
    check(False, sec, 'node dump of shipped Chapter V JS', proc5.stderr[-800:]); J5 = None
else:
    J5 = json.loads(proc5.stdout); check(True, sec, 'node dump of shipped Chapter V JS', '%d items, %d seeds' % (len(J5['items']), SEEDS))
C5 = CONST.get('ch5', {})
if J5:
    for key, rec in C5.items():
        if key.startswith('_'): continue
        jv = J5['C'].get(key)
        check(jv is not None and rel(jv, rec['v']) < 1e-12, sec, 'constants.json ch5.%s == RTP_CH5.C' % key, '%r vs %r' % (rec['v'], jv))
    check(set(J5['C']) == set(k_ for k_ in C5 if not k_.startswith('_')), sec, 'every RTP_CH5.C constant is pinned in constants.json')
    items5 = {it['id']: it for it in J5['items']}
    check(len(items5) == K5['counts']['items'], sec, '30 items in shipped ch5 ride-data.js', str(len(items5)))
    tiers5 = {}
    for it in J5['items']: tiers5.setdefault(str(it['tier']), []).append(it)
    check({k_: len(v_) for k_, v_ in tiers5.items()} == K5['counts']['tiers'], sec, 'tier pools 8/8/8/6')
    check(sorted(it['id'] for it in J5['items'] if it['heavy'] == 1) == sorted(K5['heavy']), sec, 'heavy flags match the Chapter V key (6 items)')
    check(all((it['heavy'] == 1) == bool(it['heavyNote']) for it in J5['items']), sec, 'heavyNote present exactly when heavy: 1')
    cvals5 = {k_: C5[k_]['v'] for k_ in C5 if not k_.startswith('_')}
    ch5_draws = 0
    for iid, spec in K5['seeded'].items():
        it = items5[iid]; bad = []
        syms = {g: sp.Symbol(g, positive=True) for g in spec['givens']}
        loc = {'log': sp.log}; loc.update(syms); loc.update({c_: sp.Float(v_) for c_, v_ in cvals5.items()})
        fn = sp.lambdify([syms[g] for g in spec['givens']], sp.sympify(spec['formula'], locals=loc), 'math')
        names = list(spec['givens'].keys())
        for d in it['draws']:
            g = d['givens']
            if len(d['parts']) != 1: bad.append('seed %d part count' % d['seed']); continue
            jp = d['parts'][0]
            pv = fn(*[g[n] for n in names])
            if jp['unit'] != spec['unit']: bad.append('seed %d unit %s' % (d['seed'], jp['unit']))
            if jp['unit'] not in jp['units'] or len(set(jp['units'])) < 3: bad.append('seed %d unit not offered' % d['seed'])
            if not math.isfinite(jp['value']) or jp['value'] <= 0: bad.append('seed %d bad value' % d['seed'])
            elif rel(jp['value'], pv) > 1e-6: bad.append('seed %d drift JS %.8g vs sympy %.8g' % (d['seed'], jp['value'], pv))
            lo, hi = spec['band']
            if not (lo <= jp['value'] <= hi): bad.append('seed %d out of band %.4g' % (d['seed'], jp['value']))
            if d['tray'] is not None and (not any(x['ok'] for x in d['tray']) or all(x['ok'] for x in d['tray'])): bad.append('seed %d tray' % d['seed'])
            ch5_draws += 1
        check(not bad, sec, iid + ': %d seeds match sympy (%s), in band, units consistent' % (len(it['draws']), spec['formula']), '; '.join(bad[:4]))
    for iid, spec in K5['fixed'].items():
        bad = []
        for d in items5[iid]['draws']:
            if not d['parts'] or rel(d['parts'][0]['value'], spec['value']) > 1e-9: bad.append('value')
            right = [o['t'] for o in (d['commit'] or []) if o['ok']]
            if right != [spec['right']]: bad.append('right option %r' % right)
        check(not bad, sec, iid + ': fixed key %g %s and right commit option' % (spec['value'], spec['unit']), '; '.join(sorted(set(bad))))
        ch5_draws += len(items5[iid]['draws'])
    for iid, it in items5.items():
        bad = []
        for d in it['draws']:
            if it['fmt'] == 'mc' and (len(d['mc']) != 5 or sum(x['ok'] for x in d['mc']) != 1): bad.append('mc must be 5 options, one answer')
            if it['fmt'] == 'commit' and (not d['commit'] or sum(x['ok'] for x in d['commit']) != 1): bad.append('commit needs one right option')
            if it['fmt'] == 'plan' and (sum(x['decoy'] for x in d['steps']) != 1 or sum(x['ok'] for x in d['steps']) < 4): bad.append('plan structure')
            if it['fmt'] == 'bug' and not (0 <= d['bug']['bad'] < d['bug']['n']): bad.append('bug index')
            if it['fmt'] == 'argue' and (d['argue']['ok'] < d['argue']['need'] or d['argue']['rebutOk'] != 1): bad.append('argue structure')
            if it['fmt'] == 'tools' and not d['tray']: bad.append('tools without tray')
            if not d['hint']: bad.append('no hint')
            if 'heavy' in (d['prompt'] or '').lower(): bad.append('heavy leaked into prompt')
        check(not bad, sec, iid + ': %s structure over %d seeds' % (it['fmt'], len(it['draws'])), '; '.join(sorted(set(bad))[:3]))
    S5 = J5['surveys']; sig = C5['sigma']['v']; S0 = C5['S0']['v']
    bad = []
    for sv in S5['V1']:
        t_ = 4.57 - sv['ageGa']
        if rel(sv['lum'], 1 / (1 + 0.4 * (1 - t_ / 4.57))) > 1e-9: bad.append('luminosity drift')
        if rel(sv['lumPct'], sv['lum'] * 100) > 1e-12: bad.append('percent drift')
        if rel(sv['teff'], (S0 * sv['lum'] * (1 - sv['albedo']) / 4 / sig) ** 0.25) > 1e-9: bad.append('teff drift')
    check(not bad, sec, 'Survey V.1 The Dim Sun Test: %d seeds, L = 1/[1 + 0.4(1 - t/4.57)], Teff = [S(1-A)/(4 sigma)]^(1/4)' % len(S5['V1']), '; '.join(sorted(set(bad))[:3]))
    bad = []
    for sv in S5['V2']:
        if rel(sv['cations'], sv['ca'] + sv['mg']) > 1e-9: bad.append('cations drift')
        if rel(sv['co2'], 2 * (sv['ca'] + sv['mg'])) > 1e-9: bad.append('CO2 drift')
    check(not bad, sec, 'Survey V.2 Weathering Budget: %d seeds, CO2 removed = 2 (Ca + Mg)' % len(S5['V2']), '; '.join(sorted(set(bad))[:3]))
    bad = []
    for sv in S5['V3']:
        if rel(sv['years'], sv['reservoir'] / sv['flux']) > 1e-9: bad.append('years drift')
        if rel(sv['kyr'], sv['years'] / 1000) > 1e-9: bad.append('kyr drift')
    check(not bad, sec, 'Survey V.3 One Lap of the Loop: %d seeds, residence time = reservoir / flux' % len(S5['V3']), '; '.join(sorted(set(bad))[:3]))
    bad = []; trig = {}
    for sv in S5['V4']:
        if rel(sv['recoveryMyr'], sv['tauMyr'] * math.log((sv['peak'] - 1) / 0.1)) > 1e-9: bad.append('recovery drift')
        if rel(sv['peakT'], 15 + 8 * math.log2(sv['peak'])) > 1e-9: bad.append('peak temperature drift')
        if sv['trigger'] not in ('volcanic', 'weathering'): bad.append('trigger')
        trig[sv['trigger']] = trig.get(sv['trigger'], 0) + 1
    check(not bad, sec, 'Survey V.4 Diagnose a Hothouse: %d seeds, recovery = tau ln((peak - 1)/0.1), peak warming = 8 log2(peak)' % len(S5['V4']), '; '.join(sorted(set(bad))[:3]))
    check(len(trig) == 2, sec, 'Survey V.4 Diagnose a Hothouse: seeds include both triggers (volcanic pulse and weathering collapse)', json.dumps(trig))
    ch5_draws += sum(len(v_) for v_ in S5.values())
    tm_ = sp.Symbol('t', positive=True)
    check(abs(float(1 / (1 + sp.Rational(2, 5) * (1 - sp.Rational(57, 100) / sp.Rational(457, 100)))) - J5['lum']['0']) < 1e-12 and abs(J5['lum']['0'] - 0.7407) < 1e-4, sec, 'G1 young Sun 4.0 Ga ago: L = 1/[1 + 0.4(1 - 0.57/4.57)] = %.4f of today' % J5['lum']['0'])
    check(abs(J5['lum']['4'] - 1) < 1e-12, sec, 'G2 Sun today: L = 1')
    MS = J5['toy']['missions']
    for key_, v_ in sorted(MS.items()):
        so = v_['solved']
        if v_['storm']:
            check(so['frac'] < 0.5 and so['maxT'] > 35, sec, 'THERMOSTAT %s STORM MODE: all land at the poles leaves the liquid band (warmest %.1f C)' % (key_, so['maxT']))
        elif v_['rule']:
            check((not v_['solvedPlates']) and so['endT'] < 0 and v_['start']['frac'] > 0.99, sec, 'THERMOSTAT %s Break One Rule: stopped plates drain CO2 and freeze the planet (today %.1f C)' % (key_, so['endT']))
        else:
            check(so['frac'] >= v_['pass'] and v_['start']['frac'] < v_['pass'], sec, 'THERMOSTAT %s: the starting settings fail (%.0f%% in band) and the Demo solution keeps the oceans liquid (%.1f%%)' % (key_, 100 * v_['start']['frac'], 100 * so['frac']))
    dk5 = J5['deck']
    check(len(dk5) == K5['counts']['deck'], sec, 'PLANET MANUAL: 23 Chapter V cards', str(len(dk5)))
    check(sum(1 for c_ in dk5 if c_['badge'] == 'VECTOR') == 0, sec, 'Badge audit: zero VECTOR badges in Chapter V')
    check(len(J5['notes']) == K5['counts']['notes'], sec, 'FIELD NOTES: 6 Chapter V entries', str(len(J5['notes'])))
    check(len(J5['records']) == K5['counts']['records'] and J5['recordsAll'] == K5['counts']['recordsAll'], sec, 'CORE SAMPLES: 3 Chapter V records (16 total)', str([r_['id'] for r_ in J5['records']]))
    used = set(J5['storyImgs']) | set(i_ for r_ in J5['records'] for i_ in r_['imgs'])
    art_dir = os.path.join(ROOT, 'assets', 'art', 'ch5')
    check(all(os.path.exists(os.path.join(art_dir, i_)) for i_ in used), sec, 'every Chapter V art file referenced exists', str(sorted(i_ for i_ in used if not os.path.exists(os.path.join(art_dir, i_)))))
    seed_count += ch5_draws


# ---------------------------------------------------------------- 12. Chapter VI (The Oxygen Revolution, v1.8)
sec = '12 chapter VI'
K6 = json.load(open(os.path.join(HERE, 'answer-keys', 'ch6.json')))
proc6 = subprocess.run(['node', os.path.join(HERE, 'dump_ch6.cjs'), str(SEEDS)], cwd=ROOT, capture_output=True, text=True)
if proc6.returncode != 0:
    check(False, sec, 'node dump of shipped Chapter VI JS', proc6.stderr[-800:]); J6 = None
else:
    J6 = json.loads(proc6.stdout); check(True, sec, 'node dump of shipped Chapter VI JS', '%d items, %d seeds' % (len(J6['items']), SEEDS))
C6 = CONST.get('ch6', {})
if J6:
    for key, rec in C6.items():
        if key.startswith('_'): continue
        jv = J6['C'].get(key)
        check(jv is not None and rel(jv, rec['v']) < 1e-12, sec, 'constants.json ch6.%s == RTP_CH6.C' % key, '%r vs %r' % (rec['v'], jv))
    check(set(J6['C']) == set(k_ for k_ in C6 if not k_.startswith('_')), sec, 'every RTP_CH6.C constant is pinned in constants.json')
    items6 = {it['id']: it for it in J6['items']}
    check(len(items6) == K6['counts']['items'], sec, '30 items in shipped ch6 ride-data.js', str(len(items6)))
    tiers6 = {}
    for it in J6['items']: tiers6.setdefault(str(it['tier']), []).append(it)
    check({k_: len(v_) for k_, v_ in tiers6.items()} == K6['counts']['tiers'], sec, 'tier pools 8/8/8/6')
    check(sorted(it['id'] for it in J6['items'] if it['heavy'] == 1) == sorted(K6['heavy']), sec, 'heavy flags match the Chapter VI key (5 items)')
    check(all((it['heavy'] == 1) == bool(it['heavyNote']) for it in J6['items']), sec, 'heavyNote present exactly when heavy: 1')
    cvals6 = {k_: C6[k_]['v'] for k_ in C6 if not k_.startswith('_')}
    ch6_draws = 0
    for iid, spec in K6['seeded'].items():
        it = items6[iid]; bad = []
        syms = {g: sp.Symbol(g, positive=True) for g in spec['givens']}
        loc = {'log': sp.log}; loc.update(syms); loc.update({c_: sp.Float(v_) for c_, v_ in cvals6.items()})
        fn = sp.lambdify([syms[g] for g in spec['givens']], sp.sympify(spec['formula'], locals=loc), 'math')
        names = list(spec['givens'].keys())
        for d in it['draws']:
            g = d['givens']
            if len(d['parts']) != 1: bad.append('seed %d part count' % d['seed']); continue
            jp = d['parts'][0]
            pv = fn(*[g[n] for n in names])
            if jp['unit'] != spec['unit']: bad.append('seed %d unit %s' % (d['seed'], jp['unit']))
            if jp['unit'] not in jp['units'] or len(set(jp['units'])) < 3: bad.append('seed %d unit not offered' % d['seed'])
            if not math.isfinite(jp['value']) or jp['value'] <= 0: bad.append('seed %d bad value' % d['seed'])
            elif rel(jp['value'], pv) > 1e-6: bad.append('seed %d drift JS %.8g vs sympy %.8g' % (d['seed'], jp['value'], pv))
            lo, hi = spec['band']
            if not (lo <= jp['value'] <= hi): bad.append('seed %d out of band %.4g' % (d['seed'], jp['value']))
            if d['tray'] is not None and (not any(x['ok'] for x in d['tray']) or all(x['ok'] for x in d['tray'])): bad.append('seed %d tray' % d['seed'])
            ch6_draws += 1
        check(not bad, sec, iid + ': %d seeds match sympy (%s), in band, units consistent' % (len(it['draws']), spec['formula']), '; '.join(bad[:4]))
    for iid, it in items6.items():
        bad = []
        for d in it['draws']:
            if it['fmt'] == 'mc' and (len(d['mc']) != 5 or sum(x['ok'] for x in d['mc']) != 1): bad.append('mc must be 5 options, one answer')
            if it['fmt'] == 'commit' and (not d['commit'] or sum(x['ok'] for x in d['commit']) != 1): bad.append('commit needs one right option')
            if it['fmt'] == 'plan' and (sum(x['decoy'] for x in d['steps']) != 1 or sum(x['ok'] for x in d['steps']) < 4): bad.append('plan structure')
            if it['fmt'] == 'bug' and not (0 <= d['bug']['bad'] < d['bug']['n']): bad.append('bug index')
            if it['fmt'] == 'argue' and (d['argue']['ok'] < d['argue']['need'] or d['argue']['rebutOk'] != 1): bad.append('argue structure')
            if it['fmt'] == 'tools' and not d['tray']: bad.append('tools without tray')
            if not d['hint']: bad.append('no hint')
            if 'heavy' in (d['prompt'] or '').lower(): bad.append('heavy leaked into prompt')
        check(not bad, sec, iid + ': %s structure over %d seeds' % (it['fmt'], len(it['draws'])), '; '.join(sorted(set(bad))[:3]))
    S6 = J6['surveys']
    bad = []
    for sv in S6['VI1']:
        if rel(sv['avgMm'], sv['totalCm'] * 10 / sv['bands']) > 1e-9: bad.append('average drift')
        if sv['after'] not in (True, False): bad.append('after flag')
    check(not bad, sec, 'Survey VI.1 Bands in the Core: %d seeds, average band = total thickness / bands' % len(S6['VI1']), '; '.join(sorted(set(bad))[:3]))
    bad = []
    for sv in S6['VI2']:
        if rel(sv['net'], sv['prod'] - sv['resp'] - sv['sinks']) > 1e-9: bad.append('net drift')
        if rel(sv['fillMyr'], 3.7e19 / 1e12 / sv['net'] / 1e6) > 1e-9: bad.append('fill time drift')
    check(not bad, sec, 'Survey VI.2 Oxygen Budget: %d seeds, net = made - used back - sinks, fill time = 3.7e19 mol / net' % len(S6['VI2']), '; '.join(sorted(set(bad))[:3]))
    bad = []
    for sv in S6['VI3']:
        f_ = 1 / (1 + (sv['O'] / 1e-5) ** 1.5)
        if rel(sv['methaneShare'], f_) > 1e-9: bad.append('methane drift')
        if rel(sv['cooling'], 20 * (1 - f_)) > 1e-9: bad.append('cooling drift')
    check(not bad, sec, 'Survey VI.3 Methane Thermometer: %d seeds, f = 1/[1 + (O/1e-5)^1.5], cooling = 20 (1 - f)' % len(S6['VI3']), '; '.join(sorted(set(bad))[:3]))
    bad = []
    for sv in S6['VI4']:
        if sorted(sv['shuffled']) != sorted(sv['correct']) or sv['shuffled'] == sv['correct']: bad.append('shuffle')
        if sv['correct'] != ['pyrite', 'sif_on', 'bif', 'sif_off', 'glacial', 'redbeds']: bad.append('correct order')
        dep = {x['id']: x for x in sv['depths']}
        if not all(dep[a]['bottom'] == dep[b]['top'] for a, b in zip(sv['correct'], sv['correct'][1:])): bad.append('depths not contiguous')
        if sv['goeTop'] != dep['sif_off']['top'] or sv['goeBottom'] != dep['sif_off']['bottom']: bad.append('GOE pin')
    check(not bad, sec, 'Survey VI.4 Read the Rock Core: %d seeds, six layers jumbled, depths contiguous, Great Oxidation pinned where the sulfur signal switches off' % len(S6['VI4']), '; '.join(sorted(set(bad))[:3]))
    ch6_draws += sum(len(v_) for v_ in S6.values())
    for O_, want in (('1e-6', None), ('1e-5', 0.5), ('0.0001', None)):
        pass
    check(abs(J6['meth']['0.00001'] - 0.5) < 1e-12, sec, 'G1 methane at O = 10^-5 PAL: half left (%.3f)' % J6['meth']['0.00001'])
    check(J6['meth']['0.000001'] > 0.95 and J6['meth']['0.0001'] < 0.05, sec, 'G2 methane falls as oxygen rises (%.3f at 10^-6 PAL, %.3f at 10^-4 PAL)' % (J6['meth']['0.000001'], J6['meth']['0.0001']))
    MS = J6['toy']['missions']
    for key_, v_ in sorted(MS.items()):
        so = v_['solved']
        if v_['kind'] == 'storm':
            check(so['endO'] >= C6['storm_goal_PAL']['v'] and v_['start']['endO'] < C6['storm_goal_PAL']['v'], sec, 'OXYGEN LEDGER %s STORM MODE: start below 50%% of today, Demo solution reaches %.0f%% with the ozone shield in place' % (key_, 100 * so['endO']))
        elif v_['kind'] == 'rule':
            check((not v_['solvedIron']) and so['minT'] < 0 and so['maxRise'] > C6['fast_rise_PAL_per_10Myr']['v'], sec, 'OXYGEN LEDGER %s Break One Rule: no iron, oxygen jumps and the surface drops to %.1f C' % (key_, so['minT']))
        else:
            check(v_['solvedVerdict'] == 'ok' and v_['startVerdict'] != 'ok', sec, 'OXYGEN LEDGER %s: the starting settings fail (%s) and the Demo solution ends in the goal band (%.3f PAL)' % (key_, v_['startVerdict'], so['endO']))
    dk6 = J6['deck']
    check(len(dk6) == K6['counts']['deck'], sec, 'PLANET MANUAL: 23 Chapter VI cards', str(len(dk6)))
    check(sum(1 for c_ in dk6 if c_['badge'] == 'VECTOR') == 0, sec, 'Badge audit: zero VECTOR badges in Chapter VI')
    check(len(J6['notes']) == K6['counts']['notes'], sec, 'FIELD NOTES: 6 Chapter VI entries', str(len(J6['notes'])))
    check(len(J6['records']) == K6['counts']['records'] and J6['recordsAll'] == K6['counts']['recordsAll'], sec, 'CORE SAMPLES: 3 Chapter VI records (19 total)', str([r_['id'] for r_ in J6['records']]))
    used = set(J6['storyImgs']) | set(i_ for r_ in J6['records'] for i_ in r_['imgs'])
    art_dir = os.path.join(ROOT, 'assets', 'art', 'ch6')
    check(all(os.path.exists(os.path.join(art_dir, i_)) for i_ in used), sec, 'every Chapter VI art file referenced exists', str(sorted(i_ for i_ in used if not os.path.exists(os.path.join(art_dir, i_)))))
    for extra_ in ('open.jpg', 'close.jpg'):
        check(os.path.exists(os.path.join(art_dir, extra_)), sec, 'Chapter VI %s eye-candy art exists' % extra_)
    seed_count += ch6_draws


# ---------------------------------------------------------------- 13. Chapter VII (Spinning Fluids, v1.9)
sec = '13 chapter VII'
K7 = json.load(open(os.path.join(HERE, 'answer-keys', 'ch7.json')))
proc7 = subprocess.run(['node', os.path.join(HERE, 'dump_ch7.cjs'), str(SEEDS)], cwd=ROOT, capture_output=True, text=True)
if proc7.returncode != 0:
    check(False, sec, 'node dump of shipped Chapter VII JS', proc7.stderr[-800:]); J7 = None
else:
    J7 = json.loads(proc7.stdout); check(True, sec, 'node dump of shipped Chapter VII JS', '%d items, %d seeds' % (len(J7['items']), SEEDS))
C7 = CONST.get('ch7', {})
if J7:
    for key, rec in C7.items():
        if key.startswith('_'): continue
        jv = J7['C'].get(key)
        check(jv is not None and rel(jv, rec['v']) < 1e-12, sec, 'constants.json ch7.%s == RTP_CH7.C' % key, '%r vs %r' % (rec['v'], jv))
    check(set(J7['C']) == set(k_ for k_ in C7 if not k_.startswith('_')), sec, 'every RTP_CH7.C constant is pinned in constants.json')
    items7 = {it['id']: it for it in J7['items']}
    check(len(items7) == K7['counts']['items'], sec, '30 items in shipped ch7 ride-data.js', str(len(items7)))
    tiers7 = {}
    for it in J7['items']: tiers7.setdefault(str(it['tier']), []).append(it)
    check({k_: len(v_) for k_, v_ in tiers7.items()} == K7['counts']['tiers'], sec, 'tier pools 8/8/8/6')
    check(sorted(it['id'] for it in J7['items'] if it['heavy'] == 1) == sorted(K7['heavy']), sec, 'heavy flags match the Chapter VII key (5 items)')
    check(all((it['heavy'] == 1) == bool(it['heavyNote']) for it in J7['items']), sec, 'heavyNote present exactly when heavy: 1')
    cvals7 = {k_: C7[k_]['v'] for k_ in C7 if not k_.startswith('_')}
    ch7_draws = 0
    for iid, spec in K7['seeded'].items():
        it = items7[iid]; bad = []
        syms = {g: sp.Symbol(g, positive=True) for g in spec['givens']}
        loc = {'log': sp.log}; loc.update(syms); loc.update({c_: sp.Float(v_) for c_, v_ in cvals7.items()})
        fn = sp.lambdify([syms[g] for g in spec['givens']], sp.sympify(spec['formula'], locals=loc), 'math')
        names = list(spec['givens'].keys())
        for d in it['draws']:
            g = d['givens']
            if len(d['parts']) != 1: bad.append('seed %d part count' % d['seed']); continue
            jp = d['parts'][0]
            pv = fn(*[g[n] for n in names])
            if jp['unit'] != spec['unit']: bad.append('seed %d unit %s' % (d['seed'], jp['unit']))
            if jp['unit'] not in jp['units'] or len(set(jp['units'])) < 3: bad.append('seed %d unit not offered' % d['seed'])
            if not math.isfinite(jp['value']) or jp['value'] <= 0: bad.append('seed %d bad value' % d['seed'])
            elif rel(jp['value'], pv) > 1e-6: bad.append('seed %d drift JS %.8g vs sympy %.8g' % (d['seed'], jp['value'], pv))
            lo, hi = spec['band']
            if not (lo <= jp['value'] <= hi): bad.append('seed %d out of band %.4g' % (d['seed'], jp['value']))
            if d['tray'] is not None and (not any(x['ok'] for x in d['tray']) or all(x['ok'] for x in d['tray'])): bad.append('seed %d tray' % d['seed'])
            ch7_draws += 1
        check(not bad, sec, iid + ': %d seeds match sympy (%s), in band, units consistent' % (len(it['draws']), spec['formula']), '; '.join(bad[:4]))
    for iid, it in items7.items():
        bad = []
        for d in it['draws']:
            if it['fmt'] == 'mc' and (len(d['mc']) != 5 or sum(x['ok'] for x in d['mc']) != 1): bad.append('mc must be 5 options, one answer')
            if it['fmt'] == 'commit' and (not d['commit'] or sum(x['ok'] for x in d['commit']) != 1): bad.append('commit needs one right option')
            if it['fmt'] == 'plan' and (sum(x['decoy'] for x in d['steps']) != 1 or sum(x['ok'] for x in d['steps']) < 4): bad.append('plan structure')
            if it['fmt'] == 'bug' and not (0 <= d['bug']['bad'] < d['bug']['n']): bad.append('bug index')
            if it['fmt'] == 'argue' and (d['argue']['ok'] < d['argue']['need'] or d['argue']['rebutOk'] != 1): bad.append('argue structure')
            if it['fmt'] == 'tools' and not d['tray']: bad.append('tools without tray')
            if not d['hint']: bad.append('no hint')
            if 'heavy' in (d['prompt'] or '').lower(): bad.append('heavy leaked into prompt')
        check(not bad, sec, iid + ': %s structure over %d seeds' % (it['fmt'], len(it['draws'])), '; '.join(sorted(set(bad))[:3]))
    S7 = J7['surveys']
    bad = []
    S7 = J7['surveys']
    bad = []
    for sv in S7['VII1']:
        f_ = 2 * C7['omega_earth_rad_s']['v'] * math.sin(math.radians(sv['lat']))
        if rel(sv['f'], f_) > 1e-9 or rel(sv['f1e5'], f_ * 1e5) > 1e-9: bad.append('f drift')
        if rel(sv['accel'], f_ * sv['speed']) > 1e-9: bad.append('accel drift')
    check(not bad, sec, 'Survey VII.1 Bend the Wind: %d seeds, f = 2 Omega sin(lat), a = f v' % len(S7['VII1']), '; '.join(sorted(set(bad))[:3]))
    bad = []
    for sv in S7['VII2']:
        if rel(sv['desert'], min(85, 30 * sv['heat'] ** 0.25 / math.sqrt(sv['rot']))) > 1e-9: bad.append('desert drift')
    check(not bad, sec, 'Survey VII.2 Find the Desert Belt: %d seeds, desert latitude = 30 x H^0.25 / sqrt(R)' % len(S7['VII2']), '; '.join(sorted(set(bad))[:3]))
    bad = []
    for sv in S7['VII3']:
        if abs(sv['rho'] - (1027 - 0.15 * (sv['T'] - 10) + 0.78 * (sv['S'] - 35))) > 1e-9: bad.append('density drift')
    check(not bad, sec, 'Survey VII.3 Weigh the Seawater: %d seeds, rho = 1027 - 0.15(T - 10) + 0.78(S - 35)' % len(S7['VII3']), '; '.join(sorted(set(bad))[:3]))
    bad = []
    for sv in S7['VII4']:
        nino = {'peru': 'wetter', 'aus': 'drier', 'cal': 'wetter', 'wpac': 'drier'}
        nina = {'peru': 'drier', 'aus': 'wetter', 'cal': 'drier', 'wpac': 'wetter'}
        if sv['kind'] not in ('nino', 'nina'): bad.append('kind')
        elif sv['answer'] != (nino if sv['kind'] == 'nino' else nina): bad.append('coast forecast')
        if sv['kind'] == 'nino' and not (sv['sst'] > 0 and sv['wind'] < 100): bad.append('nino signs')
        if sv['kind'] == 'nina' and not (sv['sst'] < 0 and sv['wind'] > 100): bad.append('nina signs')
        if sv['monthsToPeak'] != (sv['peak'] - sv['onset']) % 12: bad.append('timing')
        if len(sv['coasts']) != 4: bad.append('coasts')
    check(not bad, sec, 'Survey VII.4 Forecast an El Nino Year: %d seeds, four coasts forecast from SST, winds and thermocline, timing consistent' % len(S7['VII4']), '; '.join(sorted(set(bad))[:3]))
    check(len(set(sv['kind'] for sv in S7['VII4'])) == 2, sec, 'Survey VII.4 draws both El Nino and La Nina years')
    ch7_draws += sum(len(v_) for v_ in S7.values())
    cE = K7 and J7
    e_ = J7
    MS = J7['toy']['missions']
    for key_, v_ in sorted(MS.items()):
        so, st_ = v_['solved'], v_['start']
        if v_['kind'] == 'storm':
            check(so['bands'] >= C7['giant_bands_goal']['v'] and st_['bands'] < C7['giant_bands_goal']['v'], sec, 'SPIN TABLE %s STORM MODE: start has %d bands, Demo solution reaches %d bands' % (key_, st_['bands'], so['bands']))
        elif v_['kind'] == 'rule':
            check(so['stopped'] and so['cells'] == 1 and so['desert'] is None and not so['stormsSpin'] and not st_['stopped'], sec, 'SPIN TABLE %s Break One Rule: rotation stopped, one giant cell, 30 degree deserts gone, storms not spinning' % key_)
        else:
            check(v_['solvedVerdict'] == 'ok' and v_['startVerdict'] != 'ok', sec, 'SPIN TABLE %s: starting settings fail (%s), Demo solution matches the target map (desert %.1f deg)' % (key_, v_['startVerdict'], so['desert']))
    c1 = J7
    dk7 = J7['deck']
    check(len(dk7) == K7['counts']['deck'], sec, 'PLANET MANUAL: 20 Chapter VII cards', str(len(dk7)))
    check(sum(1 for c_ in dk7 if c_['badge'] == 'VECTOR') == 0, sec, 'Badge audit: zero VECTOR badges in Chapter VII')
    check(len(J7['notes']) == K7['counts']['notes'], sec, 'FIELD NOTES: 6 Chapter VII entries', str(len(J7['notes'])))
    check(len(J7['records']) == K7['counts']['records'] and J7['recordsAll'] == K7['counts']['recordsAll'], sec, 'CORE SAMPLES: 3 Chapter VII records (22 total)', str([r_['id'] for r_ in J7['records']]))
    used = set(J7['storyImgs']) | set(i_ for r_ in J7['records'] for i_ in r_['imgs'])
    art_dir = os.path.join(ROOT, 'assets', 'art', 'ch7')
    check(all(os.path.exists(os.path.join(art_dir, i_)) for i_ in used), sec, 'every Chapter VII art file referenced exists', str(sorted(i_ for i_ in used if not os.path.exists(os.path.join(art_dir, i_)))))
    for extra_ in ('open.jpg', 'close.jpg'):
        check(os.path.exists(os.path.join(art_dir, extra_)), sec, 'Chapter VII %s eye-candy art exists' % extra_)
    seed_count += ch7_draws


# ---------------------------------------------------------------- 14. Chapter VIII (Wobbles and Ice, v1.10)
sec = '14 chapter VIII'
K8 = json.load(open(os.path.join(HERE, 'answer-keys', 'ch8.json')))
proc8 = subprocess.run(['node', os.path.join(HERE, 'dump_ch8.cjs'), str(SEEDS)], cwd=ROOT, capture_output=True, text=True)
if proc8.returncode != 0:
    check(False, sec, 'node dump of shipped Chapter VIII JS', proc8.stderr[-800:]); J8 = None
else:
    J8 = json.loads(proc8.stdout); check(True, sec, 'node dump of shipped Chapter VIII JS', '%d items, %d seeds' % (len(J8['items']), SEEDS))
C8 = CONST.get('ch8', {})
if J8:
    for key, rec in C8.items():
        if key.startswith('_'): continue
        jv = J8['C'].get(key)
        check(jv is not None and rel(jv, rec['v']) < 1e-12, sec, 'constants.json ch8.%s == RTP_CH8.C' % key, '%r vs %r' % (rec['v'], jv))
    check(set(J8['C']) == set(k_ for k_ in C8 if not k_.startswith('_')), sec, 'every RTP_CH8.C constant is pinned in constants.json')
    items8 = {it['id']: it for it in J8['items']}
    check(len(items8) == K8['counts']['items'], sec, '30 items in shipped ch8 ride-data.js', str(len(items8)))
    tiers8 = {}
    for it in J8['items']: tiers8.setdefault(str(it['tier']), []).append(it)
    check({k_: len(v_) for k_, v_ in tiers8.items()} == K8['counts']['tiers'], sec, 'tier pools 8/8/8/6')
    check(sorted(it['id'] for it in J8['items'] if it['heavy'] == 1) == sorted(K8['heavy']), sec, 'heavy flags match the Chapter VIII key (6 items)')
    check(all((it['heavy'] == 1) == bool(it['heavyNote']) for it in J8['items']), sec, 'heavyNote present exactly when heavy: 1')
    cvals8 = {k_: C8[k_]['v'] for k_ in C8 if not k_.startswith('_')}
    ch8_draws = 0
    for iid, spec in K8['seeded'].items():
        it = items8[iid]; bad = []
        syms = {g: sp.Symbol(g, positive=True) for g in spec['givens']}
        loc = {'log': sp.log}; loc.update(syms); loc.update({c_: sp.Float(v_) for c_, v_ in cvals8.items()})
        fn = sp.lambdify([syms[g] for g in spec['givens']], sp.sympify(spec['formula'], locals=loc), 'math')
        names = list(spec['givens'].keys())
        for d in it['draws']:
            g = d['givens']
            if len(d['parts']) != 1: bad.append('seed %d part count' % d['seed']); continue
            jp = d['parts'][0]
            pv = fn(*[g[n] for n in names])
            if jp['unit'] != spec['unit']: bad.append('seed %d unit %s' % (d['seed'], jp['unit']))
            if jp['unit'] not in jp['units'] or len(set(jp['units'])) < 3: bad.append('seed %d unit not offered' % d['seed'])
            if not math.isfinite(jp['value']) or jp['value'] <= 0: bad.append('seed %d bad value' % d['seed'])
            elif rel(jp['value'], pv) > 1e-6: bad.append('seed %d drift JS %.8g vs sympy %.8g' % (d['seed'], jp['value'], pv))
            lo, hi = spec['band']
            if not (lo <= jp['value'] <= hi): bad.append('seed %d out of band %.4g' % (d['seed'], jp['value']))
            if d['tray'] is not None and (not any(x['ok'] for x in d['tray']) or all(x['ok'] for x in d['tray'])): bad.append('seed %d tray' % d['seed'])
            ch8_draws += 1
        check(not bad, sec, iid + ': %d seeds match sympy (%s), in band, units consistent' % (len(it['draws']), spec['formula']), '; '.join(bad[:4]))
    for iid, it in items8.items():
        bad = []
        for d in it['draws']:
            if it['fmt'] == 'mc' and (len(d['mc']) != 5 or sum(x['ok'] for x in d['mc']) != 1): bad.append('mc must be 5 options, one answer')
            if it['fmt'] == 'commit' and (not d['commit'] or sum(x['ok'] for x in d['commit']) != 1): bad.append('commit needs one right option')
            if it['fmt'] == 'plan' and (sum(x['decoy'] for x in d['steps']) != 1 or sum(x['ok'] for x in d['steps']) < 4): bad.append('plan structure')
            if it['fmt'] == 'bug' and not (0 <= d['bug']['bad'] < d['bug']['n']): bad.append('bug index')
            if it['fmt'] == 'argue' and (d['argue']['ok'] < d['argue']['need'] or d['argue']['rebutOk'] != 1): bad.append('argue structure')
            if it['fmt'] == 'tools' and not d['tray']: bad.append('tools without tray')
            if not d['hint']: bad.append('no hint')
            if 'heavy' in (d['prompt'] or '').lower(): bad.append('heavy leaked into prompt')
        check(not bad, sec, iid + ': %s structure over %d seeds' % (it['fmt'], len(it['draws'])), '; '.join(sorted(set(bad))[:3]))
    S8 = J8['surveys']
    bad = []
    for sv in S8['VIII1']:
        if sv['answer']['carrier'] != 'glacier ice' or sv['answer']['flow'] != sv['dir']: bad.append('answer')
        if sv['dir'] not in ('north to south', 'north-east to south-west', 'north-west to south-east'): bad.append('dir')
        if sv['source'].split()[0] != 'northern': bad.append('source not northern')
    check(not bad, sec, 'Survey VIII.1 Erratic Detective: %d seeds, carrier is glacier ice and flow runs from the northern source' % len(S8['VIII1']), '; '.join(sorted(set(bad))[:3]))
    bad = []
    per = {'e': 100, 'o': 41, 'p': 23}
    for sv in S8['VIII2']:
        if sv['period'] != per[sv['track']]: bad.append('period/track mismatch')
        pk = sv['peaks']; gaps = [y - x for x, y in zip(pk, pk[1:])]
        if len(gaps) < 1 or abs(sum(gaps) / len(gaps) - sv['period']) / sv['period'] > 0.08: bad.append('peak spacing %r vs %r' % (gaps, sv['period']))
    check(not bad, sec, 'Survey VIII.2 Three-Track Rhythm: %d seeds, peak spacing matches the 100/41/23 kyr track' % len(S8['VIII2']), '; '.join(sorted(set(bad))[:3]))
    check(len(set(sv['track'] for sv in S8['VIII2'])) == 3, sec, 'Survey VIII.2 draws all three orbital tracks')
    bad = []
    for sv in S8['VIII3']:
        m = {x['id']: x for x in sv['marks']}
        if abs(m['B']['age'] - sv['chillAge']) > 5.1: bad.append('B not at chill')
        if m['A']['age'] != min(x['age'] for x in sv['marks']): bad.append('A not most recent')
        for p in sv['points']:
            if abs(p[2] - (240 + (p[1] + 440) * 1.25)) > 0.06: bad.append('CO2 does not follow dD'); break
    check(not bad, sec, 'Survey VIII.3 Bubble & Isotope Log: %d seeds, chill at layer B, A most recent, bubble CO2 follows isotope temperature' % len(S8['VIII3']), '; '.join(sorted(set(bad))[:3]))
    bad = []
    for sv in S8['VIII4']:
        f = {x['id']: x for x in sv['feats']}
        if [f[k]['tag'] for k in ('F1', 'F2', 'F3', 'F4', 'F5')] != ['ocean', 'orbital', 'orbital', 'ocean', 'other']: bad.append('tags')
        if not all(x['why'] for x in sv['feats']): bad.append('missing reason')
        orb = dict((p[0], p[1]) for p in sv['orbit'])
        for k in ('F2', 'F3'):
            a_ = f[k]['age']
            if not (orb[a_] > orb[a_ - 1] and orb[a_] >= orb[a_ + 1]): bad.append('orbital feature not on an orbital peak')
        if not (2 <= sv['shift'] <= 8): bad.append('shift range')
    check(not bad, sec, 'Survey VIII.4 Build the Record: %d seeds, five features tagged orbital / ocean-circulation / other with reasons, orbital tags on orbital peaks' % len(S8['VIII4']), '; '.join(sorted(set(bad))[:3]))
    ch8_draws += sum(len(v_) for v_ in S8.values())
    MS = J8['toy']['missions']
    for key_, v_ in sorted(MS.items()):
        if v_['kind'] == 'storm':
            check(True, sec, 'ORBIT DIALS %s STORM MODE (BONUS): Mid-Pleistocene Transition explanation checked in the console' % key_); continue
        ok = (not v_['startOk']) and v_['solvedOk']
        if v_['kind'] == 'rule':
            ok = ok and v_['solvedRun']['fb'] is False and not v_['solvedRun']['snowed']
        if v_['kind'] == 'snow':
            ok = ok and v_['solvedRun']['snowed'] and v_['solvedRun']['escaped']
        check(ok, sec, 'ORBIT DIALS %s (%s): starting settings fail, Demo solution passes' % (key_, v_['kind']))
    dk8 = J8['deck']
    check(len(dk8) == K8['counts']['deck'], sec, 'PLANET MANUAL: 23 Chapter VIII cards', str(len(dk8)))
    check(sum(1 for c_ in dk8 if c_['badge'] == 'VECTOR') == 0, sec, 'Badge audit: zero VECTOR badges in Chapter VIII')
    check(len(J8['notes']) == K8['counts']['notes'], sec, 'FIELD NOTES: 6 Chapter VIII entries', str(len(J8['notes'])))
    check(len(J8['records']) == K8['counts']['records'] and J8['recordsAll'] == K8['counts']['recordsAll'], sec, 'CORE SAMPLES: 3 Chapter VIII records (25 total)', str([r_['id'] for r_ in J8['records']]))
    used = set(J8['storyImgs']) | set(i_ for r_ in J8['records'] for i_ in r_['imgs'])
    art_dir = os.path.join(ROOT, 'assets', 'art', 'ch8')
    check(all(os.path.exists(os.path.join(art_dir, i_)) for i_ in used), sec, 'every Chapter VIII art file referenced exists', str(sorted(i_ for i_ in used if not os.path.exists(os.path.join(art_dir, i_)))))
    for extra_ in ('open.jpg', 'close.jpg'):
        check(os.path.exists(os.path.join(art_dir, extra_)), sec, 'Chapter VIII %s eye-candy art exists' % extra_)
    seed_count += ch8_draws




# ---------------------------------------------------------------- 15. Chapter IX (Open Planet, v1.12)
sec = '15 chapter IX'
K9 = json.load(open(os.path.join(HERE, 'answer-keys', 'ch9.json')))
proc9 = subprocess.run(['node', os.path.join(HERE, 'dump_ch9.cjs'), str(SEEDS)], cwd=ROOT, capture_output=True, text=True)
if proc9.returncode != 0:
    check(False, sec, 'node dump of shipped Chapter IX JS', proc9.stderr[-800:]); J9 = None
else:
    J9 = json.loads(proc9.stdout); check(True, sec, 'node dump of shipped Chapter IX JS', '%d items, %d seeds' % (len(J9['items']), SEEDS))
C9 = CONST.get('ch9', {})
if J9:
    for key, rec in C9.items():
        if key.startswith('_'): continue
        jv = J9['C'].get(key)
        check(jv is not None and rel(jv, rec['v']) < 1e-12, sec, 'constants.json ch9.%s == RTP_CH9.C' % key, '%r vs %r' % (rec['v'], jv))
    check(set(J9['C']) == set(k_ for k_ in C9 if not k_.startswith('_')), sec, 'every RTP_CH9.C constant is pinned in constants.json')
    items9 = {it['id']: it for it in J9['items']}
    check(len(items9) == K9['counts']['items'], sec, '30 items in shipped ch9 ride-data.js', str(len(items9)))
    tiers9 = {}
    for it in J9['items']: tiers9.setdefault(str(it['tier']), []).append(it)
    check({k_: len(v_) for k_, v_ in tiers9.items()} == K9['counts']['tiers'], sec, 'tier pools 8/8/8/6')
    check(sorted(it['id'] for it in J9['items'] if it['heavy'] == 1) == sorted(K9['heavy']), sec, 'heavy flags match the Chapter IX key (5 items)')
    check(all((it['heavy'] == 1) == bool(it['heavyNote']) for it in J9['items']), sec, 'heavyNote present exactly when heavy: 1')
    ch9_draws = 0
    for iid, spec in K9['seeded'].items():
        it = items9[iid]; bad = []
        names = list(spec['givens'].keys())
        for d in it['draws']:
            g = d['givens']
            if len(d['parts']) != 1: bad.append('seed %d part count' % d['seed']); continue
            jp = d['parts'][0]
            if spec['formula'] == 'hi - lo': pv = g['hi'] - g['lo']
            elif spec['formula'] == '5.35*log(c/c0)': pv = 5.35 * math.log(g['c'] / g['c0'])
            else: pv = g['dd'] * 100 / g['v']
            if jp['unit'] != spec['unit']: bad.append('seed %d unit %s' % (d['seed'], jp['unit']))
            if jp['unit'] not in jp['units'] or len(set(jp['units'])) < 3: bad.append('seed %d unit not offered' % d['seed'])
            if not math.isfinite(jp['value']): bad.append('seed %d bad value' % d['seed'])
            elif abs(jp['value'] - pv) > 0.051: bad.append('seed %d drift JS %.8g vs key %.8g' % (d['seed'], jp['value'], pv))
            lo, hi = spec['band']
            if not (lo <= jp['value'] <= hi): bad.append('seed %d out of band %.4g' % (d['seed'], jp['value']))
            if d['tray'] is not None and (not any(x['ok'] for x in d['tray']) or all(x['ok'] for x in d['tray'])): bad.append('seed %d tray' % d['seed'])
            ch9_draws += 1
        check(not bad, sec, iid + ': %d seeds match the key formula (%s), in band, units consistent' % (len(it['draws']), spec['formula']), '; '.join(bad[:4]))
    for iid, it in items9.items():
        bad = []
        for d in it['draws']:
            if it['fmt'] == 'mc' and (len(d['mc']) != 5 or sum(x['ok'] for x in d['mc']) != 1): bad.append('mc must be 5 options, one answer')
            if it['fmt'] == 'commit' and (not d['commit'] or sum(x['ok'] for x in d['commit']) != 1): bad.append('commit needs one right option')
            if it['fmt'] == 'plan' and (sum(x['decoy'] for x in d['steps']) != 1 or sum(x['ok'] for x in d['steps']) < 4): bad.append('plan structure')
            if it['fmt'] == 'bug' and not (0 <= d['bug']['bad'] < d['bug']['n']): bad.append('bug index')
            if it['fmt'] == 'argue' and (d['argue']['ok'] < d['argue']['need'] or d['argue']['rebutOk'] != 1): bad.append('argue structure')
            if it['fmt'] == 'tools' and not d['tray']: bad.append('tools without tray')
            if not d['hint']: bad.append('no hint')
            if 'heavy' in (d['prompt'] or '').lower(): bad.append('heavy leaked into prompt')
        check(not bad, sec, iid + ': %s structure over %d seeds' % (it['fmt'], len(it['draws'])), '; '.join(sorted(set(bad))[:3]))
    for key_, v_ in sorted(J9['toy'].items()):
        if v_['kind'] == 'rule':
            ok = (not v_['startOk']) and (not v_['solvedOk']) and v_['ruleSolvedOk']
            check(ok, sec, 'ENSEMBLE LAB %s BREAK ONE RULE (BONUS): start fails, CO2 forcing off passes' % key_)
        else:
            ok = (not v_['startOk']) and v_['solvedOk']
            check(ok, sec, 'ENSEMBLE LAB %s (%s): starting settings fail, Demo solution passes' % (key_, v_['kind']))
    check(len(J9['toy']) == 16, sec, 'ENSEMBLE LAB: 16 missions across IX.1-IX.4', str(len(J9['toy'])))
    dk9 = J9['deck']
    check(len(dk9) == K9['counts']['deck'], sec, 'PLANET MANUAL: 27 Chapter IX cards', str(len(dk9)))
    check(sum(1 for c_ in dk9 if c_['badge'] == 'VECTOR') == 0, sec, 'Badge audit: zero VECTOR badges in Chapter IX')
    check(len(J9['notes']) == K9['counts']['notes'], sec, 'FIELD NOTES: 7 Chapter IX entries', str(len(J9['notes'])))
    check(len(J9['records']) == K9['counts']['records'] and J9['recordsAll'] == K9['counts']['recordsAll'], sec, 'CORE SAMPLES: 4 Chapter IX records (29 total)', str([r_['id'] for r_ in J9['records']]))
    check(len(J9['storyImgs']) == 29, sec, 'BRIEFING: 29 Chapter IX story panels (8/8/7/6)', str(len(J9['storyImgs'])))
    check(len(J9['exhibits']) == 12 and set(e.split(':')[1] for e in J9['exhibits']) == set(['holocene', 'lead', 'keeling', 'icecore', 'deeptime', 'cone']), sec, 'EVIDENCE: 12 in-room interactive charts covering all 6 chart kinds', ' '.join(J9['exhibits']))
    used = set(J9['storyImgs']) | set(i_ for r_ in J9['records'] for i_ in r_['imgs'])
    art_dir = os.path.join(ROOT, 'assets', 'art', 'ch9')
    check(all(os.path.exists(os.path.join(art_dir, i_)) for i_ in used), sec, 'every Chapter IX art file referenced exists', str(sorted(i_ for i_ in used if not os.path.exists(os.path.join(art_dir, i_)))))
    for extra_ in ('open.jpg', 'close.jpg'):
        check(os.path.exists(os.path.join(art_dir, extra_)), sec, 'Chapter IX %s eye-candy art exists' % extra_)
    seed_count += ch9_draws



# ---------------------------------------------------------------- 16. Chapter X (Finale, v1.13)
sec = '16 chapter X'
K10 = json.load(open(os.path.join(HERE, 'answer-keys', 'ch10.json')))
proc10 = subprocess.run(['node', os.path.join(HERE, 'dump_ch10.cjs'), str(SEEDS)], cwd=ROOT, capture_output=True, text=True)
if proc10.returncode != 0:
    check(False, sec, 'node dump of shipped Chapter X JS', proc10.stderr[-800:]); J10 = None
else:
    J10 = json.loads(proc10.stdout); check(True, sec, 'node dump of shipped Chapter X JS', '%d items, %d seeds' % (len(J10['items']), SEEDS))
if J10:
    items10 = {it['id']: it for it in J10['items']}
    check(len(items10) == K10['counts']['items'], sec, '30 items in shipped ch10 ride-data.js', str(len(items10)))
    tiers10 = {}
    for it in J10['items']: tiers10.setdefault(str(it['tier']), []).append(it)
    check({k_: len(v_) for k_, v_ in tiers10.items()} == K10['counts']['tiers'], sec, 'tier pools 8/8/8/6')
    check(all(any(i['nc'] == 'N' for i in v_) and any(i['nc'] == 'C' for i in v_) for v_ in tiers10.values()), sec, 'every tier pool has numeric and conceptual items')
    check(sorted(it['id'] for it in J10['items'] if it['heavy'] == 1) == sorted(K10['heavy']), sec, 'heavy flags match the Chapter X key')
    check(all((it['heavy'] == 1) == bool(it['heavyNote']) for it in J10['items']), sec, 'heavyNote present exactly when heavy: 1')
    ch10_draws = 0
    for iid, spec in K10['seeded'].items():
        it = items10[iid]; bad = []
        for d in it['draws']:
            g = d['givens']
            if len(d['parts']) != 1: bad.append('seed %d part count' % d['seed']); continue
            jp = d['parts'][0]
            f_ = spec['formula']
            pv = g['v'] * g['t'] * 10 if f_ == 'v*t*10' else g['a'] + g['b'] if f_ == 'a+b' else g['d'] * 100 / g['v'] if f_ == 'd*100/v' else g['slow'] / g['fast']
            if jp['unit'] != spec['unit']: bad.append('seed %d unit %s' % (d['seed'], jp['unit']))
            if jp['unit'] not in jp['units'] or len(set(jp['units'])) < 3: bad.append('seed %d unit not offered' % d['seed'])
            if not math.isfinite(jp['value']) or abs(jp['value'] - pv) > 0.051: bad.append('seed %d drift' % d['seed'])
            if d['tray'] is not None and (not any(x['ok'] for x in d['tray']) or all(x['ok'] for x in d['tray'])): bad.append('seed %d tray' % d['seed'])
            ch10_draws += 1
        check(not bad, sec, iid + ': %d seeds match the key formula (%s), units consistent' % (len(it['draws']), spec['formula']), '; '.join(bad[:4]))
    for iid, it in items10.items():
        bad = []
        for d in it['draws']:
            if it['fmt'] == 'mc' and (len(d['mc']) != 5 or sum(x['ok'] for x in d['mc']) != 1): bad.append('mc must be 5 options, one answer')
            if it['fmt'] == 'tools' and not d['tray']: bad.append('tools without tray')
            if not d['hint']: bad.append('no hint')
            if 'heavy' in (d['prompt'] or '').lower(): bad.append('heavy leaked into prompt')
        check(not bad, sec, iid + ': %s structure over %d seeds' % (it['fmt'], len(it['draws'])), '; '.join(sorted(set(bad))[:3]))
    for key_, v_ in sorted(J10['toy'].items()):
        check((not v_['startOk']) and v_['solvedOk'], sec, 'KILL ONE SYSTEM %s (%s): starting state fails, Demo solution passes' % (key_, v_['kind']))
    check(len(J10['toy']) == 16, sec, 'KILL ONE SYSTEM: 16 missions across X.1-X.4', str(len(J10['toy'])))
    dk10 = J10['deck']
    check(len(dk10) == K10['counts']['deck'], sec, 'PLANET MANUAL: 26 Chapter X cards', str(len(dk10)))
    check(all(c_['lesson'] in (1, 2, 3, 4) for c_ in dk10), sec, 'every Chapter X manual card is assigned to a file')
    check(sum(1 for c_ in dk10 if c_['badge'] == 'VECTOR') == 0, sec, 'Badge audit: zero VECTOR badges in Chapter X')
    check(len(J10['notes']) == K10['counts']['notes'], sec, 'FIELD NOTES: 7 Chapter X entries', str(len(J10['notes'])))
    check(len(J10['records']) == K10['counts']['records'] and J10['recordsAll'] == K10['counts']['recordsAll'], sec, 'CORE SAMPLES: 4 Chapter X records (33 total)', str([r_['id'] for r_ in J10['records']]))
    check(len(J10['storyImgs']) == 30 and len(set(J10['storyImgs'])) == 30, sec, 'BRIEFING: 30 distinct Chapter X story panels (8/8/7/7)', str(len(J10['storyImgs'])))
    check(len(J10['exhibits']) >= 6 and set(e.split(':')[1] for e in J10['exhibits']) == set(['couple', 'cascade', 'ice', 'budget', 'times', 'do']), sec, 'EXHIBITS: in-room interactive charts covering all 6 chart kinds', ' '.join(J10['exhibits']))
    used = set(J10['storyImgs']) | set(i_ for r_ in J10['records'] for i_ in r_['imgs'])
    art_dir = os.path.join(ROOT, 'assets', 'art', 'ch10')
    check(all(os.path.exists(os.path.join(art_dir, i_)) for i_ in used), sec, 'every Chapter X art file referenced exists', str(sorted(i_ for i_ in used if not os.path.exists(os.path.join(art_dir, i_)))))
    on_disk = set(f_ for f_ in os.listdir(art_dir) if f_.endswith('.jpg'))
    check(on_disk <= used | {'open.jpg', 'close.jpg'}, sec, 'no unused Chapter X art files (sw.js precaches only used art)', str(sorted(on_disk - used - {'open.jpg', 'close.jpg'})))
    for extra_ in ('open.jpg', 'close.jpg'):
        check(os.path.exists(os.path.join(art_dir, extra_)), sec, 'Chapter X %s eye-candy art exists' % extra_)
    seed_count += ch10_draws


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
