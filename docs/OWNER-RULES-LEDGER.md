# OWNER-RULES-LEDGER — Run the Planet

**Owner:** Alex Bucur (GitHub: albucur) · **Learner:** Avram (14)
**Initialized:** Sunday, Dec 13, 2026 (ET), at the start of Milestone 1, Step 1.
**Purpose:** the single list of the owner's standing rules and approved decisions. Every agent picking up this project reads this first. Update it whenever Alex changes a rule; never delete an entry without noting who changed it and when.

---

## 1. Standing Workflow Rules (Alex Bucur, Dec 13, 2026)

These change how we work only; the working build and the GitHub repo stay as they are.

1. **Build on the box, not in the Cursor agent.** Keep a working copy of the repo on the box. Do all coding, test runs, typechecks, builds, screenshots and screenshot review there. The Cursor cloud agent never writes features, never runs the full test and build cycle, and never takes or reads screenshots or images.
2. **The Cursor agent only publishes finished, verified work.** When a milestone passes all checks on the box, pack it as a numbered archive (e.g. `site-vNN.tar.gz`), save it in the persistent store and record its SHA-256. Then send the Cursor agent a short, exact job:
   a. Create a backup branch `backup/main-<current main sha>` before touching main.
   b. Take archive X and verify SHA-256 Y. Stop if it doesn't match.
   c. Replace main's content with the archive, keeping any folders Alex names. Commit with message Z and push.
   d. Make a follow-up commit updating `STATUS.md` with the new sha.
   e. Run quick live checks (named URLs return 200, the version string shows) and report the shas.
   Each Cursor run should be small and quick; start a fresh, focused run for each publish.
3. **Milestones and saves.** Split work into conservative milestones (not dozens of tiny rebuilds, not one giant one). After each milestone, save a numbered version (archive in the store with its SHA-256, optionally a `milestone/vNN` branch). Don't publish partial milestones live; publish only when a feature or section is complete, or when Alex asks. Never leave large amounts of work uncommitted or unsaved.
4. **Backups.** Before every publish, create `backup/main-<sha>`. Keep only the previous one or two backups (branches and archives) and prune older ones.
5. **Documentation that stays current.** `STATUS.md` current after every step (what's live, the shas, test results, what's waiting on Alex, open questions, a "please test" checklist). `HANDOVER.md` and `README.md` so a bot with zero knowledge could pick up the work (project, links, architecture, file map, build/test/publish procedure, standing rules, current state, roadmap). Keep a patch list of open fixes and requests. **Never put credentials, passwords or tokens in any file.**
6. **Cost and stability.** Don't re-read images or long logs over and over; look at a screenshot once, note what was seen, move on. Run long jobs in the background and check results rather than re-running after an error. After a crash, resume from the last saved milestone; don't redo work. Progress updates to Alex only at real milestones, about every 10 to 20 minutes at most, unless something important happens.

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
- Canonical Avram refs copied from `albucur/physics-workshop/refs/` to `refs/`; also present there: `swatch-v2.jpg` (approved "Holo Lab" style swatch of Build the Suit), `avram-ref-earlier-supporting.png`, `ref-hist-pythagoras.jpg`, `README.md`.
- Style swatch: `refs/style-swatch.png` (4:3, 1152×864), prompt in `refs/style-swatch-prompt.txt`. Pending Alex's approval before model sheets.

## 6. M1 Release Record (Dec 13, 2026)

- Alex Bucur, Dec 13, 2026, 2:22 AM ET: "Just save where you are now, and resume at 10:45, finish and publish Milestone 1." The work was saved as `backups/run-the-planet/v1-wip-20261213-0222/` and resumed at 10:45 AM ET.
- The v1 release overlay was packed and verified on the box (see STATUS.md). Publishing follows Standing Rule 2.
