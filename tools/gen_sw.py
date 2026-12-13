#!/usr/bin/env python3
"""Regenerate the sw.js precache list from the shipped runtime files. Usage: python3 tools/gen_sw.py <cache-name>"""
import os, re, sys
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(root)
name=sys.argv[1] if len(sys.argv)>1 else 'rtp-v1.1'
files=['./']
for d in ['admin','archive','assets','chapters','deck']:
    for r,_,fs in os.walk(d):
        for f in fs:
            p=os.path.join(r,f).replace(os.sep,'/')
            if p.endswith(('.md','.pyc','VERSION')) or '__pycache__' in p: continue
            files.append(p)
files+=['checkrides.html','index.html','toys.html']
files=['./']+sorted(set(files)-{'./'})
s=open('sw.js').read()
s=re.sub(r"const CACHE = '[^']*';", "const CACHE = '%s';"%name, s)
body=',\n'.join('  "%s"'%f for f in files)
s=re.sub(r"const PRE = \[.*?\n  \];", "const PRE = [\n%s\n  ];"%body, s, flags=re.S)
open('sw.js','w').write(s); print(name, len(files),'entries')
