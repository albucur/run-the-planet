# WORKFLOW RULES: Run the Planet (READ BEFORE ANY WORK)

**Owner:** Alex Bucur (GitHub `albucur`) · **Learner:** Avram (14) · **Last updated:** Wed Dec 23, 2026 (ET)

These are Alex's standing rules. They override anything else in this repo and any habit you bring from another project. They are also mirrored in `OWNER-RULES-LEDGER.md` (root and `docs/`). If a rule here conflicts with what Alex says in chat today, Alex's latest word wins: then update this file and note the date.

> Quick card: (1) owner is Alex Bucur. (2) GitHub Pages only, never Vercel. (3) Build/test/look on YOUR computer; cloud agents only publish verified archives. (4) Pass every gate, look at screenshots, verify on a clean extraction. (5) Publish only on Alex's explicit go-ahead. (6) Report cleanly: no SHAs in chat. (7) Zero CDN, hashes-only passcodes, no "not in book", 0 VECTOR badges on Ch I, heavy flags never shown. (8) iPad: one-screen story panels, Oil and Water layout on dark navy. (9) Hockey first. Only Avram has blue hair. (10) Keep the docs current, zero secrets.

## 1. Identity and ownership
1. **The owner is Alex Bucur everywhere** (docs, UI text, checklists, review sheets, commit messages). The original starter brief used a different name ("Gerry Hendley"); that was a mistake in the brief. Never write it in any deliverable; treat any such reference as Alex.

## 2. Hosting and repo
2. **Hosting stays on GitHub Pages** at `albucur/run-the-planet`, branch `main`, served from the repo root, with `.nojekyll` kept. Live: https://albucur.github.io/run-the-planet/index.html . **Never Vercel** (Alex rejected it). No server, no database, no build step.
3. The repo is being made private (Alex, Dec 13, 2026). `refs/` (Avram likeness images) is in the repo and must stay out of the `sw.js` precache. If the repo is ever made public again, remove `refs/` first.

## 3. Where work happens (the box rule)
4. **Build, test, screenshot and inspect only on YOUR OWN computer** (your Linux box or sandbox). Keep a working copy of the repo there. All coding, test runs, typechecks, builds, screenshots and screenshot review happen there.
5. **Cloud coding agents never write features, never run test cycles, never take or read screenshots.** They only publish finished, verified, numbered archives (archive + `.sha256` + `.manifest.txt`) in a fresh, short run per publish. The publish job, exactly:
   a. Create a backup branch `backup/main-<current main sha>` before touching main.
   b. Take archive X and verify SHA-256 Y. Stop if it does not match.
   c. Extract it over main's content (keeping any folders Alex names), commit with the given message, and fast-forward push.
   d. Append a section to `STATUS.md` (date, backup branch, publish commit sha, archive SHA-256, file count) in a follow-up commit.
   e. Confirm live: the site URLs return HTTP 200 and the new build/cache key shows (`build vX` in the page, `const CACHE='rtp-vX'` in `sw.js`).
   Keep each publish run small and quick; start a fresh run for each publish.

## 4. Gates before ANY release (all on your computer)
6. Every release passes ALL of these. One command runs them: `bash tools/run_gates.sh` (details: `docs/HANDOVER.md` section 6).
   a. `python3 tests/verify_answers.py` exits 0 (sympy; 200-seed sanity on every numeric item).
   b. Playwright at **768x1024 (touch), 1024x768, 1180x820, 1440x900** plus the reduced-height iPad sizes **1024x690, 1180x740, 768x920**.
   c. The **storyfit** check (`tests/qa_m1.py storyfit`): on EVERY story step the header, tab row, art bottom edge, dialogue and the next button are inside the viewport with no scrolling (student and Professor mode).
   d. The sweep (no console errors, no horizontal overflow, touch targets at least 44 px, no clipped text, no `.katex-error`), `qa_smoke.py`, `qa_flow.py` (every toy mission, Field Survey and checkride tier), and the offline service-worker test (every view loads with the network off; old caches are deleted on activate).
   e. Greps over shipped files (`bash tools/greps.sh`): secrets, external URLs (must be 0), forbidden phrasing, VECTOR badges on Chapter I scalar cards, heavy-note leaks to students, owner name.
   f. **Look at the screenshots yourself** (story step, toy, manual, Field Survey, hub, checkride at 1024x768 and 768x1024; `python3 tools/shots.py`). Look once, note what you saw, fix what is off.
   g. **Verify the packed archive on a clean extraction** (`bash tools/verify_archive.sh <archive>`): checksum, manifest hashes, then all gates from the extracted copy.

## 5. Releases, milestones and backups
7. **Publish only with Alex's explicit go-ahead.** Work in conservative milestones (not dozens of tiny rebuilds, not one giant one). **Never publish a partial milestone.** After each milestone save a numbered archive in persistent storage with its SHA-256 (`tools/pack_release.py`).
8. **Backups:** before every publish a `backup/main-<sha>` branch exists. Keep only the previous one or two backups (branches and archives) and prune older ones. Never leave large amounts of work unsaved: after a crash, resume from the last saved milestone, do not redo work.
9. **Every release bumps the version together:** `RTP_BUILD` in `assets/js/store.js` (the visible "build vX" label), `const CACHE='rtp-vX'` in `sw.js`, and a regenerated precache list (`python3 tools/gen_sw.py rtp-vX`). The save key `rtp.v1` never changes (it keeps players' saves working).

## 6. Reporting to Alex
10. **Clean reporting.** When a publish follows the approved flow cleanly, do NOT put commit SHAs, backup branch names or archive hashes in chat. Report only what is live, what changed, the live link, and what to test on the iPad (a short checklist). Those technical details go into `STATUS.md`. Surface them only if something deviated or failed.
11. **Progress updates only at real milestones** (at most every 10 to 20 minutes), unless something important happens. Do not re-read images or long logs repeatedly; look at a screenshot once. Run long jobs in the background and check results instead of re-running after an error.

## 7. App guardrails (non-negotiable)
12. **Zero runtime CDN requests.** KaTeX 0.19.1 and mhchem are vendored in `assets/vendor/katex/` and precached. Verified online and offline: 0 external requests.
13. **Passcodes: SHA-256 hashes only**, checked with `crypto.subtle` (`assets/js/admin.js`). Never write a passcode in plaintext in chat, files, comments, tests, docs or commits. The Demo passcode is set (Alex has it; only its hash is stored). The Professor passcode is still a placeholder, deferred by Alex because there are no saved games or scores to review yet.
14. **Never write "not in book" or "outside the book"** (or any phrase labelling material as off-syllabus) in UI, copy or PDFs. `BONUS:` is the only internal cue for enrichment. A grep enforces this.
15. **Facts and agency, no doom, no partisan policy.** Deep-time and climate science with numbers and mechanisms; planetary-scale events without victims; every human-era lesson ends with what the physics says we can change. Teen-safe throughout. No rote: derive, then name. Toys must be challenging (a goal that can fail, a constraint, a hidden quantity, par for stars, a failure that teaches; never a bare "drag to the end").
16. **0 VECTOR badges on Chapter I scalar cards** (the badge is only for genuinely vector quantities; the answer gate checks it).
17. **Heavy math is flagged in data only:** items needing logs, exponentials, fourth roots, quadratics, trigonometry, powers-of-ten notation or multi-step algebra carry `heavy: 1` and a `heavyNote` in the source data. The flag and note are NEVER shown to Avram; they appear only in the Professor console's Heavy-Math Quick Index. Never dumb the math down.

## 8. iPad layout and look
18. **iPad first (Safari, landscape and portrait).** Every story panel plus its text fits ONE iPad screen with the header and tab row visible (no scrolling): art is sized from the viewport height (svh/vh). Lesson pages use the **Oil and Water layout** from the sister app Keep It Alive (header with back link, kicker and title; five icon tabs; art left and dialogue right; square back/next buttons, dots, counter) **on a dark navy background, never white.** One shared inline-SVG icon set (`assets/js/icons.js`), the same icon for the same concept everywhere. The palette is the navy from https://pearl-aurora-eagle-umbra.grok.me/ as CSS variables in `assets/css/rtp.css`, with WCAG AA body-text contrast (the lowest is 6.3:1 today).

## 9. Content canon
19. **Avram's tie-ins and analogies:** **ice hockey is the principal tie-in, with video games**; volleyball and drums are secondary. Use hockey and games first when an analogy helps, then drop the analogy for the real mechanism.
20. **Canon: ONLY Avram has blue hair or blue streaks.** Check every generated image for a second blue-haired character (Rox has short dark hair). Always pass BOTH canonical Avram refs for lab art; never for historical-only sheets; never redraw his face from words. No text, numbers or logos inside generated images.

## 10. Documentation
21. **Keep `STATUS.md`, `docs/HANDOVER.md`, `README.md`, `README-FIRST.md`, `CHANGES.md`, `docs/PATCH-LIST.md` and `OWNER-RULES-LEDGER.md` current after every step**, with zero secrets (no passwords, tokens, plaintext passcodes). `STATUS.md` carries what is live, the shas, test results, what is waiting on Alex, open questions and a "please test on the iPad" checklist.

## 11. Approved decisions and the family of apps
22. **M0 decisions (all 12 approved by Alex, Dec 13, 2026, "let's go with your defaults")** are in `OWNER-RULES-LEDGER.md` section 2: single-planet CONTROL hub; Marie Tharp hologram guide from Chapter III (Wegener is Chapter III's historical star); Hazen's *The Story of Earth* as optional spine; nine chapters plus the Chapter X Finale; checkride tiers Local Weather, Ice Age, Supercontinent, Snowball Earth; Chapter IX is physics, measurement and history only; repo `albucur/run-the-planet`; Field Surveys from Chapter I; the confirmed UI terms; the two canonical Avram refs; the booster shelf named DEEP CORE; M0 approved and M1 green-lit.
23. **Sister apps** (same universe, same visual family, same owner): **Build the Suit** (physics, `albucur/physics-workshop`), **Matter Kitchen** (chemistry), **Keep It Alive** (biology; the source of the Oil and Water lesson layout). Run the Planet is Earth science, climate and deep time.

## 12. Alex's Dec 22–23, 2026 Overrides (binding over earlier sections)
- **Direct GitHub Pages publish (Dec 22, 2026):** Publish directly from the box to GitHub Pages (`albucur/run-the-planet`, `main` root) on Alex's explicit go-ahead, without launching Grok Build or cloud coding agents (to minimize token cost). Still build, test, run all gates, inspect screenshots on the box, keep `rtp.v1` unchanged, and never write passcodes or tokens into any file.
- **Backup branches (Dec 23, 2026):** Keep only the 2 most recent backup branches on GitHub for version reversal unless Alex states otherwise, and trim older ones automatically.
- **iPad landscape-first + portrait rotate prompt (Dec 23, 2026):** Focus on iPad landscape; do not force cramped portrait layouts—show a clean in-world `ROTATE TO LANDSCAPE` prompt on portrait viewports.
- **Global learner-name parameter (Dec 23, 2026):** Never hardwire "Avram" in player-facing UI or copy—use the global redefinable learner-name parameter (`RTP_LEARNER` / `RTPStore.setLearner()`) defaulted to `"Avi"` (preparing for a future "who are you" setup).
- **Zero school words in player-facing copy (Dec 23, 2026):** Never use school words (`lesson`, `teaching`, `teacher`, `course`, `student`, `quiz`, `homework`, `classroom`, `grading`) anywhere player-facing (internal code/docs only). Enforced by `tests/qa_m1.py uichecks`.
- **UI typography, palette, and audio (Dec 23, 2026):** Minimum **16 px** font size on every visible text element (including KaTeX glyphs), enforced by `tests/qa_m1.py uichecks`. Keep the Deep Time Control navy palette, sleek non-cartoonish orbital Earth, and discrete in-world styling for boards and buttons. Skip audio for now.
- **Scientific-inquiry editorial rule (Dec 23, 2026):** Keep all modern "global warming" / man-made climate change narrative push out of Chapters I–VIII. Stick strictly to first-principles physics, measurements, mechanisms and skeptical scientific inquiry ("science is the belief in the ignorance of experts"), and keep a radar watch for narrative push. Human-era climate topics are held until the final chapter(s) (Chapter IX/X), and even then are presented on a tight leash under Alex's review, as one unitary science-first treatment. Applied Dec 23, 2026: Chapter VII File VII.4 panel 5 rewritten to pure physics (warm Pacific surface water releasing heat into the air, no "long-term trend"); Chapter V CO₂ labels "× pre-industrial" renamed "× 280 ppm"; the locked Chapter IX Hub tile placeholder changed to "Opening soon".
