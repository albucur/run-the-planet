# OWNER-RULES-LEDGER — Run the Planet

**Owner:** Alex Bucur (GitHub: albucur) · **Learner:** Avram (14)
**Initialized:** Sunday, Dec 13, 2026 (ET), at the start of Milestone 1, Step 1.
**Mirror:** the master copy of the numbered workflow rules is handover/WORKFLOW-RULES.md; section 1 below mirrors it (last synced Dec 13, 2026, ET).
**Purpose:** the single list of the owner's standing rules and approved decisions. Every agent picking up this project reads this first. Update it whenever Alex changes a rule; never delete an entry without noting who changed it and when.

---

## 1. Standing Workflow Rules (Alex Bucur, Dec 13, 2026; consolidated for the zero-start handover)

These change how we work only. They override habits from other projects. Numbering below is the same as in handover/WORKFLOW-RULES.md.

### 1.1 Identity and ownership
1. **The owner is Alex Bucur everywhere** (docs, UI text, checklists, review sheets, commit messages). The original starter brief used a different name ("Gerry Hendley"); that was a mistake in the brief. Never write it in any deliverable; treat any such reference as Alex.

### 1.2 Hosting and repo
2. **Hosting stays on GitHub Pages** at `albucur/run-the-planet`, branch `main`, served from the repo root, with `.nojekyll` kept. Live: https://albucur.github.io/run-the-planet/index.html . **Never Vercel** (Alex rejected it). No server, no database, no build step.
3. The repo is being made private (Alex, Dec 13, 2026). `refs/` (Avram likeness images) is in the repo and must stay out of the `sw.js` precache. If the repo is ever made public again, remove `refs/` first.

### 1.3 Where work happens (the box rule)
4. **Build, test, screenshot and inspect only on YOUR OWN computer** (your Linux box or sandbox). Keep a working copy of the repo there. All coding, test runs, typechecks, builds, screenshots and screenshot review happen there.
5. **Cloud coding agents never write features, never run test cycles, never take or read screenshots.** They only publish finished, verified, numbered archives (archive + `.sha256` + `.manifest.txt`) in a fresh, short run per publish. The publish job, exactly:
   a. Create a backup branch `backup/main-<current main sha>` before touching main.
   b. Take archive X and verify SHA-256 Y. Stop if it does not match.
   c. Extract it over main's content (keeping any folders Alex names), commit with the given message, and fast-forward push.
   d. Append a section to `STATUS.md` (date, backup branch, publish commit sha, archive SHA-256, file count) in a follow-up commit.
   e. Confirm live: the site URLs return HTTP 200 and the new build/cache key shows (`build vX` in the page, `const CACHE='rtp-vX'` in `sw.js`).
   Keep each publish run small and quick; start a fresh run for each publish.

### 1.4 Gates before ANY release (all on your computer)
6. Every release passes ALL of these. One command runs them: `bash tools/run_gates.sh` (details: `docs/HANDOVER.md` section 6).
   a. `python3 tests/verify_answers.py` exits 0 (sympy; 200-seed sanity on every numeric item).
   b. Playwright at **768x1024 (touch), 1024x768, 1180x820, 1440x900** plus the reduced-height iPad sizes **1024x690, 1180x740, 768x920**.
   c. The **storyfit** check (`tests/qa_m1.py storyfit`): on EVERY story step the header, tab row, art bottom edge, dialogue and the next button are inside the viewport with no scrolling (student and Professor mode).
   d. The sweep (no console errors, no horizontal overflow, touch targets at least 44 px, no clipped text, no `.katex-error`), `qa_smoke.py`, `qa_flow.py` (every toy mission, Field Survey and checkride tier), and the offline service-worker test (every view loads with the network off; old caches are deleted on activate).
   e. Greps over shipped files (`bash tools/greps.sh`): secrets, external URLs (must be 0), forbidden phrasing, VECTOR badges on Chapter I scalar cards, heavy-note leaks to students, owner name.
   f. **Look at the screenshots yourself** (story step, toy, manual, Field Survey, hub, checkride at 1024x768 and 768x1024; `python3 tools/shots.py`). Look once, note what you saw, fix what is off.
   g. **Verify the packed archive on a clean extraction** (`bash tools/verify_archive.sh <archive>`): checksum, manifest hashes, then all gates from the extracted copy.

### 1.5 Releases, milestones and backups
7. **Publish only with Alex's explicit go-ahead.** Work in conservative milestones (not dozens of tiny rebuilds, not one giant one). **Never publish a partial milestone.** After each milestone save a numbered archive in persistent storage with its SHA-256 (`tools/pack_release.py`).
8. **Backups:** before every publish a `backup/main-<sha>` branch exists. Keep only the previous one or two backups (branches and archives) and prune older ones. Never leave large amounts of work unsaved: after a crash, resume from the last saved milestone, do not redo work.
9. **Every release bumps the version together:** `RTP_BUILD` in `assets/js/store.js` (the visible "build vX" label), `const CACHE='rtp-vX'` in `sw.js`, and a regenerated precache list (`python3 tools/gen_sw.py rtp-vX`). The save key `rtp.v1` never changes (it keeps players' saves working).

### 1.6 Reporting to Alex
10. **Clean reporting.** When a publish follows the approved flow cleanly, do NOT put commit SHAs, backup branch names or archive hashes in chat. Report only what is live, what changed, the live link, and what to test on the iPad (a short checklist). Those technical details go into `STATUS.md`. Surface them only if something deviated or failed.
11. **Progress updates only at real milestones** (at most every 10 to 20 minutes), unless something important happens. Do not re-read images or long logs repeatedly; look at a screenshot once. Run long jobs in the background and check results instead of re-running after an error.

### 1.7 App guardrails (non-negotiable)
12. **Zero runtime CDN requests.** KaTeX 0.19.1 and mhchem are vendored in `assets/vendor/katex/` and precached. Verified online and offline: 0 external requests.
13. **Passcodes: SHA-256 hashes only**, checked with `crypto.subtle` (`assets/js/admin.js`). Never write a passcode in plaintext in chat, files, comments, tests, docs or commits. The Demo passcode is set (Alex has it; only its hash is stored). The Professor passcode is still a placeholder, deferred by Alex because there are no saved games or scores to review yet.
14. **Never write "not in book" or "outside the book"** (or any phrase labelling material as off-syllabus) in UI, copy or PDFs. `BONUS:` is the only internal cue for enrichment. A grep enforces this.
15. **Facts and agency, no doom, no partisan policy.** Deep-time and climate science with numbers and mechanisms; planetary-scale events without victims; every human-era lesson ends with what the physics says we can change. Teen-safe throughout. No rote: derive, then name. Toys must be challenging (a goal that can fail, a constraint, a hidden quantity, par for stars, a failure that teaches; never a bare "drag to the end").
16. **0 VECTOR badges on Chapter I scalar cards** (the badge is only for genuinely vector quantities; the answer gate checks it).
17. **Heavy math is flagged in data only:** items needing logs, exponentials, fourth roots, quadratics, trigonometry, powers-of-ten notation or multi-step algebra carry `heavy: 1` and a `heavyNote` in the source data. The flag and note are NEVER shown to Avram; they appear only in the Professor console's Heavy-Math Quick Index. Never dumb the math down.

### 1.8 iPad layout and look
18. **iPad first (Safari, landscape and portrait).** Every story panel plus its text fits ONE iPad screen with the header and tab row visible (no scrolling): art is sized from the viewport height (svh/vh). Lesson pages use the **Oil and Water layout** from the sister app Keep It Alive (header with back link, kicker and title; five icon tabs; art left and dialogue right; square back/next buttons, dots, counter) **on a dark navy background, never white.** One shared inline-SVG icon set (`assets/js/icons.js`), the same icon for the same concept everywhere. The palette is the navy from https://pearl-aurora-eagle-umbra.grok.me/ as CSS variables in `assets/css/rtp.css`, with WCAG AA body-text contrast (the lowest is 6.3:1 today).

### 1.9 Content canon
19. **Avram's tie-ins and analogies:** **ice hockey is the principal tie-in, with video games**; volleyball and drums are secondary. Use hockey and games first when an analogy helps, then drop the analogy for the real mechanism.
20. **Canon: ONLY Avram has blue hair or blue streaks.** Check every generated image for a second blue-haired character (Rox has short dark hair). Always pass BOTH canonical Avram refs for lab art; never for historical-only sheets; never redraw his face from words. No text, numbers or logos inside generated images.

### 1.10 Documentation
21. **Keep `STATUS.md`, `docs/HANDOVER.md`, `README.md`, `README-FIRST.md`, `CHANGES.md`, `docs/PATCH-LIST.md` and `OWNER-RULES-LEDGER.md` current after every step**, with zero secrets (no passwords, tokens, plaintext passcodes). `STATUS.md` carries what is live, the shas, test results, what is waiting on Alex, open questions and a "please test on the iPad" checklist.

### 1.11 Approved decisions and the family of apps
22. **M0 decisions (all 12 approved by Alex, Dec 13, 2026, "let's go with your defaults")** are in `OWNER-RULES-LEDGER.md` section 2: single-planet CONTROL hub; Marie Tharp hologram guide from Chapter III (Wegener is Chapter III's historical star); Hazen's *The Story of Earth* as optional spine; nine chapters plus the Chapter X Finale; checkride tiers Local Weather, Ice Age, Supercontinent, Snowball Earth; Chapter IX is physics, measurement and history only; repo `albucur/run-the-planet`; Field Surveys from Chapter I; the confirmed UI terms; the two canonical Avram refs; the booster shelf named DEEP CORE; M0 approved and M1 green-lit.
23. **Sister apps** (same universe, same visual family, same owner): **Build the Suit** (physics, `albucur/physics-workshop`), **Matter Kitchen** (chemistry), **Keep It Alive** (biology; the source of the Oil and Water lesson layout). Run the Planet is Earth science, climate and deep time.


## 2. Approved M0 Defaults (Alex Bucur, Dec 13, 2026: "let's go with your defaults")

| # | Question | Approved default |
|---|----------|------------------|
| 1 | Hub artifact | Single-planet **CONTROL** dashboard |
| 2 | Ghost guide | **Marie Tharp** from Chapter III, with Wegener as Chapter III's historical star |
| 3 | Anchor book | Hazen, *The Story of Earth*, as optional spine |
| 4 | Chapter count | Keep all nine chapters plus the Chapter X Finale (no merge of VI into V) |
| 5 | Checkride tier ladder | Local Weather → Ice Age → Supercontinent → Snowball Earth |
| 6 | Chapter IX tone | Physics, measurement and history only; facts and agency, no doom; no partisan policy positions |
| 7 | Repository | `albucur/run-the-planet`, public, GitHub Pages |
| 8 | Field Surveys | Built from Chapter I onward |
| 9 | UI terminology | Confirmed as proposed: Rox, Dusty Moraine, PLANET MANUAL, CORE SAMPLES, FIRMWARE NOTES, STORM MODE, SYSTEM STABLE, HABITABILITY CERTIFIED (plus LITE / DEEP MANUAL, ROX ASKS, Professor / Demo Mode, rtp-vN / RTP_BUILD / rtp.v1) |
| 10 | Avram references | Reuse `refs/avram-arena-drums.png` and `refs/avram-bunk-stretch.png` from `albucur/physics-workshop` |
| 11 | Booster shelf name | **DEEP CORE** |
| 12 | M0 approval | Approved; M1 green-lit (style swatch + model sheets first) |

Owner name: Alex Bucur is the owner who reviews all work (some earlier drafts used a different name; treat any such reference as Alex). *(Wording tidied Dec 13, 2026 during the M1 release pass so the docs name only Alex Bucur; meaning unchanged.)*

## 3. Non-Negotiable Guardrails (v1.1 brief)

- **No rote.** Never make Avram memorise lists for their own sake. Every fact arrives as the answer to a question he can feel: why is it built that way, where did it come from, what constraint forced it, what breaks if you change it. Derive, then name.
- **Toys must be challenging.** A real goal that can be failed, a constraint, a hidden or derived quantity, a par for stars, and a failure that teaches (never a game over). No "drag to the end" toys.
- **Heavy math: flagged in data only.** Never dumb down. Items needing logs, exponentials, fourth roots, quadratics, trigonometry, powers-of-ten notation or multi-step algebra carry `heavy: 1` and a `heavyNote` in the source data. The flag never shows to Avram; flagged items appear in Alex's Heavy-Math Quick Index.
- **Offline typesetting.** KaTeX plus mhchem vendored locally in `assets/vendor/katex/` (pinned version recorded in HANDOVER.md), every file in the Service Worker precache; **zero CDN calls**, verified online and offline; zero `.katex-error`.
- **Answer gate.** `python3 tests/verify_answers.py` (sympy) must exit 0 before any milestone is saved or shipped; includes 200-seed sanity on numeric items.
- **Visual QA.** Playwright gate at four viewports: 1024×768, 1180×820, 768×1024 (touch) and 1440×900; no overflow, no clipped text, touch targets at least 44 px, every tab reachable; every new screen looked at once.
- **BONUS: only.** `BONUS:` alone is the internal cue for enrichment material. Never use "not in book" or any phrasing that labels material as outside the book, in UI, copy or PDFs; a grep enforces this.
- **Facts and agency, no doom.** Climate and deep-time science with numbers and mechanisms, never fear or guilt, never partisan policy. Disasters at planetary scale without victims; every human-era lesson ends with what the physics says we can change.
- **Clean publish reporting.** When a publish follows the approved flow cleanly, do not report backup branch names, commit SHAs or archive hashes to Alex; report only what is live, what changed, the live link and what to test on the iPad. Surface those details only if something deviated or failed (they still go into STATUS.md).
- **No secrets anywhere.** Passcodes as SHA-256 hashes only; never plaintext in chat, files, commits or the repo.

## 4. Owner Updates After M0

- **Dec 13, 2026 (M1): Avram tie-ins and analogies.** For Avram's personal tie-ins and analogies, **ice hockey** is the principal tie-in, alongside **video games**; **volleyball and drums are secondary**. Use hockey and games first when an analogy helps, then drop the analogy for the real mechanism.

## 5. M1 Step 1 Record

- `albucur/run-the-planet`: GitHub API returned 404 on Dec 13, 2026 (does not exist yet; to be created only at publish time, on Alex's word).
- Canonical Avram refs copied from `albucur/physics-workshop/refs/` to `refs/` (still in the repo after the handover; see section 7); also present there: `swatch-v2.jpg` (approved "Holo Lab" style swatch of Build the Suit), `avram-ref-earlier-supporting.png`, `ref-hist-pythagoras.jpg`, `README.md`.
- Style swatch: `refs/style-swatch.png` (4:3, 1152×864), prompt in `refs/style-swatch-prompt.txt`. Pending Alex's approval before model sheets.

## 6. M1 Release Record (Dec 13, 2026)

- Alex Bucur, Dec 13, 2026, 2:22 AM ET: "Just save where you are now, and resume at 10:45, finish and publish Milestone 1." The work was saved as `backups/run-the-planet/v1-wip-20261213-0222/` and resumed at 10:45 AM ET.
- The v1 release overlay was packed and verified on the box (see STATUS.md). Publishing follows Standing Rule 2.

## 7. Handover Record (Dec 13, 2026, ET)

- v1.1.1 is live on GitHub Pages. Alex asked for a "zero start" handover so a Grok Bot on a different account, knowing nothing, can continue from the repo alone: see README-FIRST.md, handover/ and docs/HANDOVER.md.
- Alex (Dec 13, 2026): the repo will be made private. refs/ (Avram likeness images) therefore stays IN the repo; no separate private zip is needed. Keep refs/ out of the sw.js precache. Family details needed for content and context are OK in docs; still zero secrets and no plaintext passcodes.
- Alex (Dec 13, 2026): the Demo passcode is set (only its SHA-256 hash is stored; Alex has the word). The Professor passcode is deferred until there are saved games and scores to watch.
- Alex (Dec 13, 2026): canon is that ONLY Avram has blue hair or blue streaks.
