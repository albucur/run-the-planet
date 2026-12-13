#!/usr/bin/env python3
"""Pack a numbered Run the Planet release archive.

  python3 tools/pack_release.py NAME OUTDIR [--site-only]

NAME     e.g. site-v1.2-overlay  (the archive becomes NAME.tar.gz, plus NAME.tar.gz.sha256 and NAME.tar.gz.manifest.txt)
OUTDIR   the persistent store folder for this release (created if missing)
Default  = the WHOLE repo working tree (site + tests + tools + docs + handover + refs), the right thing for a private repo.
--site-only  = only the files GitHub Pages must serve (drops refs/, tools/, handover/, *.docx), like the v1 to v1.1.1 overlays.
Always skipped: .git, __pycache__, *.pyc, node_modules, files over 50 MB.
Run it from the repo root. Afterwards run: bash tools/verify_archive.sh OUTDIR/NAME.tar.gz
"""
import hashlib, os, sys, tarfile, datetime
if len(sys.argv) < 3: print(__doc__); sys.exit(2)
name, out = sys.argv[1], sys.argv[2]; site_only = '--site-only' in sys.argv
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(root); os.makedirs(out, exist_ok=True)
files = []
for r, ds, fs in os.walk('.'):
    ds[:] = [d for d in ds if d not in ('.git', '__pycache__', 'node_modules', '.venv', 'venv')]
    for f in fs:
        p = os.path.relpath(os.path.join(r, f), '.').replace(os.sep, '/')
        if f.endswith('.pyc') or os.path.getsize(p) > 50 * 1024 * 1024: continue
        if site_only and (p.startswith(('refs/', 'tools/', 'handover/', 'docs/plans/tools/')) or p.endswith('.docx')): continue
        files.append(p)
files.sort()
arc = os.path.join(out, name + '.tar.gz')
with tarfile.open(arc, 'w:gz') as t:
    for p in files:
        ti = t.gettarinfo(p, arcname=p); ti.uid = ti.gid = 0; ti.uname = ti.gname = ''
        with open(p, 'rb') as fh: t.addfile(ti, fh)
sha = hashlib.sha256(open(arc, 'rb').read()).hexdigest()
open(arc + '.sha256', 'w').write('%s  %s\n' % (sha, os.path.basename(arc)))
rows = ['%s  %d  %s' % (hashlib.sha256(open(p, 'rb').read()).hexdigest(), os.path.getsize(p), p) for p in files]
now = datetime.datetime.now().strftime('%Y-%m-%d %H:%M %Z')
open(arc + '.manifest.txt', 'w').write('# %s manifest\n# %s  files: %d  sha256: %s\n# columns: sha256  bytes  path\n' % (name, now, len(files), sha) + '\n'.join(rows) + '\n')
print('packed %d files -> %s\nsha256 %s' % (len(files), arc, sha))
