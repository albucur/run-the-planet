# tests/

- `verify_answers.py`: the sympy answer gate (`constants.json`, `answer-keys/ch1.json`, `dump_js.cjs` loads the shipped JS via node). Writes `verify_answers-report.txt`. Exit 0 or the release is blocked.
- `qa_m1.py [storyfit] [sweep] [flows] [offline] [demopass]`: main Playwright suite. `demopass` needs `RTP_DEMO_PASS` in the environment (ask Alex; never write it in a file).
- `qa_smoke.py`, `qa_flow.py`: smoke and full-flow suites.
- All read `RTP_BASE` (default `http://127.0.0.1:18931/`) and `RTP_SHOTS` (default `/tmp/rtp-qa-shots`). `bash tools/run_gates.sh` runs them all.
