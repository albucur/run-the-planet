#!/usr/bin/env bash
# Release greps over the SHIPPED site files. Prints one line per check and exits 1 if any check fails.
cd "$(dirname "$0")/.."
SITE="admin archive assets chapters deck checkrides.html index.html toys.html sw.js"
VEND="assets/vendor"
FAIL=0
chk() { desc="$1"; n="$2"; if [ "$n" -eq 0 ]; then echo "PASS  $desc (0)"; else echo "FAIL  $desc ($n)"; FAIL=1; fi; }
chk "forbidden book-labelling phrasing (not in book / outside the book)" "$(grep -rniE "not in (the )?(book|textbook)|outside (of )?(the )?(book|textbook)" $SITE | grep -v "^$VEND" | wc -l)"
chk "VECTOR badge on Chapter I cards" "$(grep -rnw VECTOR $SITE | grep -v "^$VEND" | grep -v 'badge is never VECTOR' | wc -l)"
chk "secret/token patterns (ghp_, github_pat_, sk-, private keys)" "$(grep -rniIE "ghp_[A-Za-z0-9]{10}|github_pat_|sk-[A-Za-z0-9]{20}|BEGIN (RSA |EC )?PRIVATE KEY" . --exclude-dir=.git --exclude-dir=.venv --exclude-dir=venv --exclude-dir=node_modules --exclude-dir=refs --exclude-dir=sheets --exclude=greps.sh | wc -l)"
chk "plaintext passcode literal next to passcode/password words" "$(grep -rniE "pass(code|word)['\"]? *[:=] *['\"][A-Za-z0-9]{3,24}['\"]" $SITE tests tools --include=*.js --include=*.py --include=*.html --include=*.sh | grep -viE "HASH|aria-label|placeholder|type=" | grep -v "^$VEND" | wc -l)"
chk "external URLs in shipped code (https:// outside vendor; w3.org allowed)" "$(grep -rnE "https?://" $SITE --include=*.js --include=*.html --include=*.css | grep -v "^$VEND" | grep -v "w3.org" | wc -l)"
chk "heavyNote rendered outside data/admin/answer files" "$(grep -rn "heavyNote" assets/js chapters --include=*.js --include=*.html | grep -vE "admin-console.js|prof-answers.js|ride-data.js|ch1lib.js" | wc -l)"
chk "starter-brief owner name in shipped site files" "$(grep -rniE "gerry|hendley" $SITE | grep -v "^$VEND" | wc -l)"
chk "doom wording" "$(grep -rniE "we are all going to die|we're doomed|humanity is doomed" $SITE | grep -v "^$VEND" | wc -l)"
chk "sw.js precache lists no dev folders (refs/tools/tests/docs/handover)" "$(grep -cE "\"(refs|tools|tests|docs|handover|source)/" sw.js)"
echo "NOTE  owner-name mentions in shipped site files (expected: Professor-only console text and one admin.js comment):"; grep -rniE "alex|bucur" $SITE | grep -v "^$VEND" | cut -c1-120
# Chapter IX (v1.12) release checks
chk "sw.js cache name is rtp-v1.13" "$([ "$(grep -c "const CACHE = 'rtp-v1.13';" sw.js)" -eq 1 ] && echo 0 || echo 1)"
MISS=0; for f in assets/js/ch9-charts.js assets/js/ch9-extras.js assets/js/ch9lib.js assets/js/deck-data-ch9.js chapters/ch9/ch9-data.js chapters/ch9/ensemble.js chapters/ch9/surveys.js chapters/ch9/ride-data.js chapters/ch9/index.html chapters/ch9/ride.html chapters/ch9/f1/index.html chapters/ch9/f2/index.html chapters/ch9/f3/index.html chapters/ch9/f4/index.html assets/art/ch9/*.jpg; do grep -q "\"$f\"" sw.js || { MISS=$((MISS+1)); echo "  not precached: $f"; }; done
chk "sw.js precaches every Chapter IX JS/HTML/art file" "$MISS"
# Chapter X (v1.13) release checks
MISS=0; for f in assets/js/ch10-charts.js assets/js/ch10-extras.js assets/js/ch10lib.js assets/js/deck-data-ch10.js chapters/ch10/ch10-data.js chapters/ch10/killone.js chapters/ch10/surveys.js chapters/ch10/ride-data.js chapters/ch10/index.html chapters/ch10/ride.html chapters/ch10/f1/index.html chapters/ch10/f2/index.html chapters/ch10/f3/index.html chapters/ch10/f4/index.html assets/art/ch10/*.jpg; do grep -q "\"$f\"" sw.js || { MISS=$((MISS+1)); echo "  not precached: $f"; }; done
chk "sw.js precaches every Chapter X JS/HTML/art file" "$MISS"
exit $FAIL
