# README-FIRST: Run the Planet

**Dated:** Sun Dec 13, 2026 (ET) · **Owner:** Alex Bucur (GitHub `albucur`) · **Version live:** `v1.1.1` (Milestone 1: core engine + Chapter I) · **Live:** https://albucur.github.io/run-the-planet/index.html

> ## ⚠ WORKFLOW RULES — READ BEFORE ANY WORK
> Alex's standing rules are in **[handover/WORKFLOW-RULES.md](handover/WORKFLOW-RULES.md)** (mirrored in [OWNER-RULES-LEDGER.md](OWNER-RULES-LEDGER.md)). They are binding and override your habits. In one breath:
> 1. The owner is **Alex Bucur**. 2. Hosting is **GitHub Pages only** (never Vercel). 3. **Build, test, screenshot and inspect only on your own computer**; cloud coding agents never write features or run tests, they only publish finished, verified, numbered archives. 4. **Every gate must pass** (answer gate, Playwright at 7 iPad sizes incl. storyfit, offline, greps) and **you look at the screenshots**. 5. **Publish only on Alex's explicit go-ahead**, never a partial milestone. 6. Report cleanly: no SHAs or hashes in chat. 7. Zero CDN, passcodes as SHA-256 hashes only (never plaintext), never "not in book", 0 VECTOR badges on Ch I, heavy flags never shown to Avram. 8. iPad: one-screen story panels, Oil and Water layout on dark navy. 9. Hockey first for analogies; **only Avram has blue hair**. 10. Keep the docs current, zero secrets.

## What this is
An interactive Earth-science, climate and deep-time course app for **Avram (about 14, 8th grade, IB)**. A static site (no framework, no build step), offline on iPad Safari, hosted on GitHub Pages from the repo root. Avram runs a planet from "Deep Time Control" with Rox (the examiner) and Dusty Moraine (the intern): story panels, challenging toys, Field Surveys, a PLANET MANUAL, CORE SAMPLES case files and ROX ASKS checkrides. Chapter I (*How Old, How Hot?*) is live; Chapters II to IX and the Finale are next. It is a sister app to Build the Suit (physics), Matter Kitchen (chemistry) and Keep It Alive (biology).

## Reading order
1. This file.
2. [handover/WORKFLOW-RULES.md](handover/WORKFLOW-RULES.md): the rules (binding).
3. [docs/HANDOVER.md](docs/HANDOVER.md): zero-start guide: architecture, file map, setup, gates, how to build a chapter, pack and publish, version history, roadmap, open items.
4. [STATUS.md](STATUS.md): what is live right now, the shas, test results, what is waiting on Alex, the iPad test checklist.
5. [docs/PATCH-LIST.md](docs/PATCH-LIST.md): open fixes and requests.
6. [handover/CHARACTER-BIBLE.md](handover/CHARACTER-BIBLE.md) and [handover/ART-PIPELINE.md](handover/ART-PIPELINE.md): before touching any art.
7. [docs/m0/Run-the-Planet-M0-Proposal.md](docs/m0/Run-the-Planet-M0-Proposal.md) (approved concept, all chapters) and [docs/plans/](docs/plans/) (approved Chapter I script and checkride plan). [docs/m0/ORIGIN.md](docs/m0/ORIGIN.md) explains where the project came from.
8. [handover/ONBOARDING-PROMPT.md](handover/ONBOARDING-PROMPT.md): the first message Alex gives a new bot. [handover/skills/](handover/skills/): skills to install. [CHANGES.md](CHANGES.md): release notes.

## Your first hour
Set up a fresh computer per [docs/HANDOVER.md](docs/HANDOVER.md) section 5, run `bash tools/run_gates.sh` (expect `ALL GATES PASSED`), **report the baseline to Alex, and change nothing until he answers.** Do not publish and do not start Chapter II without his word.

## Folder map
`index.html` + `assets/` + `chapters/` + `deck/` + `archive/` + `admin/` + `sw.js`: the live site (repo root is what Pages serves). `tests/`: gates. `tools/`: scripts and art working files. `refs/`: Avram likeness refs and cast sheets (**private; never precached**). `docs/`: handover, ledger, plans, M0. `handover/`: rules, onboarding, skills.
