#!/usr/bin/env bash
# Verify a release archive on a FRESH extraction: checksum, manifest hashes, then the full gates from the extracted copy.
#   bash tools/verify_archive.sh /path/to/NAME.tar.gz [--no-gates]
set -u
ARC="$(readlink -f "$1")"; GATES=1; [ "${2:-}" = "--no-gates" ] && GATES=0
( cd "$(dirname "$ARC")" && sha256sum -c "$(basename "$ARC").sha256" ) || exit 1
T="$(mktemp -d)"; tar -xzf "$ARC" -C "$T" || exit 1
python3 - "$ARC.manifest.txt" "$T" <<'PY'
import hashlib, sys, os
man, root = sys.argv[1], sys.argv[2]; n = bad = 0
for l in open(man):
    if l.startswith('#') or not l.strip(): continue
    h, sz, p = l.rstrip('\n').split('  ', 2); n += 1
    if not os.path.exists(os.path.join(root, p)) or hashlib.sha256(open(os.path.join(root, p), 'rb').read()).hexdigest() != h: bad += 1; print('MISMATCH', p)
print('manifest files', n, 'mismatches', bad); sys.exit(1 if bad else 0)
PY
[ $? -eq 0 ] || exit 1
echo "extracted to $T"
[ $GATES -eq 1 ] && ( cd "$T" && RTP_PORT="${RTP_PORT:-18941}" bash tools/run_gates.sh )
