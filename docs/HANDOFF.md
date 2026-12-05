# StageDeck developer handoff
**AeroVista LLC / EchoVerse Audio · V0.5 FX Preview**  
**Handoff date:** 2026-12-04 Pacific / 2026-12-05 UTC  
**Audience:** next engineer, coding agent, release operator and founder.

## 1. Release anchor and decision

| Field | Verified state before documentation commit |
|---|---|
| Repository | https://github.com/aerovista-us/videovisualizer |
| Candidate branch | feature/stagedeck-v02-arcade-expansion |
| Last application implementation | e1843840ceba70f55ca05e6dc9c3d065ecdd3a6c |
| main | b020550f8cdbf5ebb858d9c115ec5387a2636ce3 |
| PR | #1, open, draft, unmerged |
| Deployment | Not established/verified |
| Validation | Source audit, JS compilation, six test scripts in adapted JS harness; earlier simulated integration tests |
| Release decision | HOLD production merge; real browser, capture, media and rehearsal gates open |

The branch name is historical; it now includes V0.5. This handoff is a docs-only successor to the implementation anchor. Re-read live branch/PR before modifying or merging; do not force-reset main or assume mergeability. The PR snapshot reported mergeable=false; draft status and actual mergeability must be reconciled through GitHub. No production URL, final audio or actual device benchmark was provided.

## 2. Product definition
StageDeck turns a web page into a performable music-video stage. The operator plays local audio and triggers scene/effect changes on the beat, records timestamps, then replays and captures a take. Preserve a single generic engine with interchangeable production packs, asset layers and universal FX. A pack may change all visual identity and performance labels; it is not just a skin. Final Boss is the original arcade use case, not the product boundary.

Design constraints: local-first, no required subscriptions/accounts/network, original art or licensed user assets, 1080p program canvas, portable JSON, explicit validation, no arbitrary JavaScript from imported packs, safe migration and no silent cross-production cue interpretation. Actual output is browser dependent, not a guaranteed encoding pipeline.

## 3. Current inventory
- Director: local song, silent rehearsal clock (220s fallback), play/pause, loop, seek, BPM, offset, subdivision, waveform peak overview, scene/effect/title lanes, cue edits and replay, fullscreen, silent mirrored program window, MediaRecorder capture.
- Legacy arcade: five original articulated fighters, four arenas, camera modes, 32 production controls, boss reveals and special moves; legacy Ritual/Signal retained.
- Production API v1/v2: five installed example packs, scenes/layers/pad actions; 24 custom packs and 2 MiB serialized browser library; bounded image/sprite/kinetic layers. API v2 packs include embedded raster assets.
- Workshop: no-code clone/import, edit scenes, layer order, geometry, media and pad mapping; export JSON. Drafts in memory.
- Asset Lab: animated rigs and arenas; 768×768 fighter PNG, 6144×768 eight-frame strip, 1920×1080 arena/scene, JSON manifest.
- FX: ten effect types and eight slots (Shift+digits), user parameters, FX bank interchange, snapshot cues and seeded replay.
- Formats: project v2 (v1 read support); cues v3 (matching v2 and legacy arrays read support); pack API 1/2; FX bank API 1.
- Not yet implemented: SampleDeck, video layers, archives, ID-based cue semantics, true separate preview/program, automated beat/lyrics, MIDI, production deployment.

## 4. Read in this order
1. [Operator guide](OPERATOR-GUIDE.md) — understand actual workflow and all key bindings.
2. [Architecture](ARCHITECTURE.md) — understand modules and data flow before editing.
3. [File formats](FILE-FORMATS.md) — preserve compatibility and validation.
4. [Release acceptance](RELEASE-ACCEPTANCE.md) — execute outstanding gates and document actual evidence.
5. [Roadmap](ROADMAP.md) — prioritized corrective work and next feature slice.

## 5. First work session
- Fetch latest branch and main; record exact SHA, PR state, diff, and existing worktree changes.
- Start static server; run all six native Node tests and syntax checks. Do not mistake prior JS harness results for native Node or browser runs.
- Perform release smoke on Windows Edge or Chrome with user-owned audio. Capture screenshots of Director, Workshop, Asset Lab, Final Boss and Neon Transit. Record browser version, OS, hardware, console errors, frame timing, actual output file codecs/dimensions/duration/audio.
- Reproduce and fix P0 risks in RELEASE-ACCEPTANCE; add tests. Keep existing formats readable; validate before mutation.
- Rehearse Final Boss when the actual track is available; demo timestamps are illustrative. Confirm user can perform and capture a usable video.
- Update PR with factual evidence. No merge/deployment until gates are approved.

## 6. Ready-to-copy task for the next agent

> Continue EchoVerse StageDeck in aerovista-us/videovisualizer on feature/stagedeck-v02-arcade-expansion (PR #1). Read docs/HANDOFF.md, ARCHITECTURE.md, FILE-FORMATS.md, RELEASE-ACCEPTANCE.md and ROADMAP.md. Verify current branch head and main; preserve user changes. Run native Node suites and actual browser acceptance first; report failures and fix root causes with regression tests. Retain V0.1–V0.5 project compatibility, existing 32 production slots and eight FX slots, local-only data handling and 1080p capture. Do not execute arbitrary imported code, use unlicensed game assets, overwrite stored work silently, or claim live acceptance without evidence. Prioritize capture/replay safety and stable state, then implement SampleDeck as a bounded shared audio bus with sample snapshots and cue scheduling. Make one coherent vertical slice, commit to the candidate branch with a compare-and-set/normal fast-forward, update release evidence, and stop before merge unless explicitly authorized and acceptance passes.

## 7. Definition of a completed handoff
Repository docs, exact baseline, operational instructions, contracts, test commands, evidence limitations, known risks, owner-ready acceptance criteria, and ordered next work are recorded. This is an engineering transfer, not a declaration of production completion.

## Post-handoff application increment: V0.5.1
The timeline now has an authoring picker, exact-time/click placement, repeat on configured beat grid, drag, selected cue inspector, FX snapshot edits, one-level undo and Preview sequence. See [timeline authoring](timeline-authoring.md). Seven module suites now exist; the new timeline and integrated UI were exercised in an adapted JS simulation. Real browser and release assurance remain open. The original baseline above is historical; fetch latest branch head before continuing.

## V0.6 SampleDeck increment
Application commits 7e30a6b and fa8a463 add audio sample slots, shared master mix, audio FX lane, project v3/cue v4, project-local reusable macros, capture lifecycle, and audio/visual cue integration. Subsequent project import patch validates/decode-prepares sample and pack assets before committing the candidate. See [SampleDeck](sampledeck.md). Nine module tests now exist. Simulated combined workflow passed. No actual audio codec, recording, browser or OBS evidence; main unchanged. Continue release acceptance before V1 promotion.

## V0.7 production library increment
Named IndexedDB saves with complete songs and project payload, revision safeguards, recovery and full binary bundles implemented at 8d727d17030ed70bd21f461fb150104324acf2a4. All ten native Node tests passed on NXCore; actual Chromium storage, reload and bundle roundtrip plus short VP9/Opus capture passed. See [V0.7 browser evidence](V07-BROWSER-EVIDENCE.md) and [production library](production-library.md). No full release acceptance yet.

## V0.7.1 live effect recording
Dedicated Record effects controls near Play, timeline and sequencer; Shift+R toggles. Manual key/pad/sample presses create timestamped cues during playback, existing autoplay continues independently, current-pass suppression prevents duplicate playback of newly recorded cues, pause auditions without recording, reset/song end finishes take. Eleven native module suites and actual Chromium overdub/record/replay regression passed. See [timeline guide](timeline-authoring.md) and [release evidence](RELEASE-ACCEPTANCE.md). No format change. V1 promotion remains pending.

## V0.7.2 Element Forge
Ten new procedural element types with transform/animation/blend controls, built-in Prism Forge production (three scenes), six additional universal FX types, and Workshop add/duplicate/geometry authoring. API v3 extends v2; v1/v2 packs remain compatible. Twelve native test suites and real Chromium element/FX/Workshop regression passed. See [element guide](element-forge.md) and release acceptance. Main unchanged.

## V0.7.3 Final Boss Saga
Shared API v3 production with eight cinematic stage modes, original armored rigs, seven division powers and arena treatments. Built Different (101 cues), Final Form (111 cues), one-click score load, duration-fit option and standard v4 cue files. Scores use an estimated 112-bar/144 BPM reference (186.667 seconds each), not measured lyrics. All 13 Node suites and real Chromium saga regression passed. Main unchanged. See [Final Boss Saga](final-boss-saga.md).

## V0.7.4 Multi-cue timeline
Marquee select across lanes, Shift/Ctrl/Cmd-click toggle selection, Select all, group drag with preview, shared snap offset and boundary clamping, group move/duplicate/delete, keyboard nudge and one-step undo. Cue snapshots and spacing preserved; no file-format changes. Native 13/13 suites and actual Chromium mouse/keyboard regression passed. Pause/disarm before editing. Main unchanged.

## Local installation reconciliation (2026-12-05)
V0.7.4 application commit `3cdf948476c33daaeb88933ba1aafb17c92cb579` was copied to the shared standalone StageDeck installation; 59/59 payload files verified, 13/13 native suites passed, full Chromium regression passed from destination. Prior V0.5.1 folder preserved. This documents the last verified install, not a fresh comparison of subsequent local edits. The development branch remains the source of truth until V1 promotion.

## V0.7.5 Director Precision
64× zoom, independent panning, fit and follow controls, modifier-wheel navigation, 40-step cue history with redo, proportional section retiming, history-aware sample retention, and whole-group selection after repeat/macro insertion. No schema changes. All 13 native suites and full isolated Chromium regression passed. Manual edits remain paused/disarmed. History is session-only and reset by song/production/project changes, cue import or live take edits. See timeline-authoring.md. V1 gate unchanged.

## V0.8.0 Transition Director — current candidate
Candidate branch adds `assets/stage-transitions.js`: eight validated project-scoped presets, deterministic song-time overlay renderer, preview and playhead scheduling, first-class transition cue snapshots, inspector editing, macro compatibility, seek reconstruction and a sixth timeline lane. Project envelope is v4; cue export is v5. StageLibrary accepts project v4 while retaining v1–v3. The overlay masks a hard scene cut; it is not a true two-source crossfade. Independent Preview/Program remains V0.8.1. 14 native suites and full Chromium acceptance now pass. The candidate is installed at `\\\\100.115.9.61\\acos\\Apps\\AudioTools\\STAGEDECK` (61 files, SHA-256 verified). Previous V0.7.5 shared folder backed up at `/srv/ACOS/Apps/AudioTools/STAGEDECK.backup-v0.7.5-20261205-143922`. The open Browser tab at `http://localhost:8080/` still displays V0.7.4; it is a separate local server/copy and was not refreshed by the NXCore share update. The NXCore localhost listener did not serve this share. Windows localhost deployment remains an operator sync step. PR #1 remains draft; main unchanged.

### V0.8.0 acceptance update — 2026-12-05
14 native Node suites passed. Full isolated Chromium regression passed in 26.82 seconds (exit 0; evidence directory `/tmp/stagedeck-browser-KE4w1P`). Verified transition preset bank, timeline insertion and cue inspector snapshot editing, sixth lane, real seek reconstruction, macro preservation, project v4/cue v5 validation, canvas fade/wipe pixel output and v3 project migration. Existing library, song/bundle, recovery, sample playback, live capture, pack workshop, saga, mouse editing, section retime, undo/redo and navigation tests all passed. 1080p VP9/Opus capture produced 1,335,288 bytes. Zero uncaught browser exceptions. Main remains unchanged; PR #1 remains draft. Shared-folder promotion follows this acceptance.

## V0.8.0 shared-folder deployment — December 5, 2026
Installed candidate `31367ef93eeea2c6760120caf5ebd125d8901146` from the accepted feature branch into `/srv/ACOS/Apps/AudioTools/STAGEDECK`, corresponding to `\\100.115.9.61\acos\Apps\AudioTools\STAGEDECK`. Verified all 61 release files by SHA-256 and reran all 14 native suites from the installed folder. Backup: `/srv/ACOS/Apps/AudioTools/STAGEDECK.backup-v0.7.5-20261205-143922`. The user's open browser tab `http://localhost:8080/` still reports V0.7.4. That listener is not the NXCore share and was not changed; the Windows-served copy must be synchronized separately before claiming localhost is current.
