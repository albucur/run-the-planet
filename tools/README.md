# tools/

| File | Use |
|---|---|
| `run_gates.sh` | Runs every release gate from a clean checkout (serves the site, answer gate, Playwright sweep/storyfit/flows/offline/demopass, smoke, flow, greps). |
| `greps.sh` | Release greps over the shipped site files. |
| `pack_release.py` | Packs a numbered archive + `.sha256` + `.manifest.txt` (whole repo by default; `--site-only` for the Pages-only set). |
| `verify_archive.sh` | Verifies an archive on a fresh extraction and runs all gates from it. |
| `shots.py` | Screenshots of the key screens at 1024x768 and 768x1024 for the visual review. |
| `gen_sw.py` | Rewrites `CACHE` and the precache list in `sw.js`: `python3 tools/gen_sw.py rtp-vX`. |
| `crop_sheet.py` | Splits 2x2 art sheets into 576x432 panels; makes contact sheets (needs pillow). |
| `prompts-m1-cast/`, `prompts-ch1/` | The image prompts (cast sheets; Chapter I lab/historical sheets and rerolls). |
| `sheets/` | Raw art sheets and review logs (see `sheets/README.md`). |
