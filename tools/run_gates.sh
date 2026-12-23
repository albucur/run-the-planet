#!/usr/bin/env bash
# Run every release gate for Run the Planet from a clean checkout.
#   bash tools/run_gates.sh            # all gates
#   RTP_PORT=18931 bash tools/run_gates.sh
#   RTP_DEMO_PASS=<the Demo passcode, ask Alex> bash tools/run_gates.sh   # also runs the Demo passcode check
# Needs: python3 with sympy, mpmath, playwright (+ chromium), and node on PATH. See docs/HANDOVER.md section 6.
set -u
cd "$(dirname "$0")/.."
PORT="${RTP_PORT:-18931}"
export RTP_BASE="http://127.0.0.1:${PORT}/"
export RTP_SHOTS="${RTP_SHOTS:-/tmp/rtp-qa-shots}"
LOGS="${RTP_LOGS:-/tmp/rtp-gate-logs}"; mkdir -p "$LOGS" "$RTP_SHOTS"
python3 -m http.server "$PORT" --bind 127.0.0.1 >"$LOGS/server.log" 2>&1 &
SRV=$!
trap 'kill $SRV 2>/dev/null' EXIT
sleep 1
FAIL=0
run() { name="$1"; shift; "$@" >"$LOGS/$name.log" 2>&1; rc=$?; echo "[$name] exit $rc"; [ $rc -ne 0 ] && FAIL=1; return 0; }
run answers python3 tests/verify_answers.py
grep SUMMARY "$LOGS/answers.log"
MODES="storyfit sweep flows offline uichecks"
[ -n "${RTP_DEMO_PASS:-}" ] && MODES="$MODES demopass"
run qa_m1 python3 tests/qa_m1.py $MODES
run smoke python3 tests/qa_smoke.py
run flow python3 tests/qa_flow.py
run greps bash tools/greps.sh
echo "--- key lines"
grep -E "STORYFIT|failures [1-9]|SWEEP page|SWEEP issues|SWEEP external|OFFLINE|OLD CACHES|SW caches|External requests|DEMO PASSCODE|FLOW page errors|student-visible leaks" "$LOGS/qa_m1.log" | cut -c1-200
tail -1 "$LOGS/smoke.log"; tail -2 "$LOGS/flow.log"
cat "$LOGS/greps.log"
[ $FAIL -eq 0 ] && echo "ALL GATES PASSED (logs in $LOGS)" || echo "GATE FAILURE (see $LOGS)"
exit $FAIL
