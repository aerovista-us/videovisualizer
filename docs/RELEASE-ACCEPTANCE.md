# Release acceptance and evidence — V0.5
**Baseline application commit:** e1843840ceba70f55ca05e6dc9c3d065ecdd3a6c  
**Decision:** HOLD (candidate only). Real browser/device acceptance not performed in this documentation pass.

## Verified in this handoff
On the pinned application commit, the six repository test sources were executed in a JavaScript isolate with CommonJS and assert adapters. All six passed; nine scripts compiled (six JS modules + three inline page scripts). This is a repeatable logic/source check, **not native Node, actual browser or real codec evidence**. Historical development turns also reported simulated DOM/canvas integration passes for controls, project restore, cue replay, pack persistence, Workshop edits, multimedia and FX snapshots. No physical browser screenshot, finished music-video output or native CI run has been supplied.

| Test file | Scope | Handoff result |
|---|---|---|
| arcade-pack.test.cjs | 4 arenas, 70 rig/move/side cases, 7 effects; 25,910 draw calls | PASS adapted harness |
| director.test.cjs | library, grid snap, peaks | PASS adapted harness |
| stage-plugins.test.cjs | manifest validation, pad actions | PASS adapted harness |
| stage-media.test.cjs | media schema, frame index/crop, invalid input | PASS adapted harness |
| multimedia-demo.test.cjs | sample pack, image doubles, persistence overflow | PASS adapted harness |
| stage-fx.test.cjs | 10 FX types, timing, reconstruction | PASS adapted harness |

## Native commands (must run before release)
```sh
node --version
node tests/arcade-pack.test.cjs
node tests/director.test.cjs
node tests/stage-plugins.test.cjs
node tests/stage-media.test.cjs
node tests/multimedia-demo.test.cjs
node tests/stage-fx.test.cjs
node --check assets/arcade-pack.js
node --check assets/stage-media.js
node --check assets/stage-plugins.js
node --check assets/builtin-packs.js
node --check assets/director.js
node --check assets/stage-fx.js
```
No workflow currently checked in; add reproducible CI with native Node and browser tests in a separate reviewed change. Record command outputs, exit codes, exact commit, date and environment.

## Real-device gate matrix (all pending)
| ID | Acceptance procedure | Required evidence |
|---|---|---|
| R01 | Load all 3 pages on current Edge/Chrome, reload, inspect Console/Network | 3 screenshots, zero uncaught errors, script paths loaded |
| R02 | All 32 legacy pads, Shift+1–8, fullscreen, rounds, moves, arena/camera, custom images | checklist plus recording/screenshots, no clipped HUD |
| R03 | Five built-in packs, Neon Transit real raster decode and sprite frames; malformed/remote media rejection | real PNG inspection, screenshots, console |
| R04 | Asset Lab five exports; verify transparent PNG, exact dimensions, strip cell bounds | file metadata and image inspection |
| R05 | Workshop create/clone/import/edit/export then Director import; duplicate ID, invalid grid, quota warning, reload | project/pack fixtures, screenshots |
| R06 | Play actual MP3/WAV; waveform, pause/resume, seek forward/back, loop and stop; BPM snap and offset | logs plus real audio/video timeline |
| R07 | Record normal + FX cues; edit bank after take, save/reopen, v1/v2 project and v2/v3 cues, reject mismatch | exact fixture roundtrip and playback comparison |
| R08 | Save project A; change production confirm/cancel, open project B, reload correct song; no silent cue loss | two fixtures, state comparison |
| R09 | Built-in recording 30s, 3–5 min, stop and error paths; capture while song loaded; examine output | playable file, dimensions, frame rate, audio track, duration, drift |
| R10 | Program popup on second display, close/reopen, OBS window capture + audio route | OBS sample clip and notes |
| R11 | Low-motion/flash defaults, repeated/overlapping FX, performance stress, memory and tab visibility | frame timing, RAM, no crash; safety review |
| R12 | Final Boss rehearsal with actual song and desired ROUND TWO/PERFECT timings | approved take/project/cues; founder sign-off |

Suggested target (not yet measured): stable 1080p/30fps output, no sustained dropped frames, <=100ms visual/audio alignment on the reference Windows device, no uncaught exceptions, playback/capture resource cleanup. Define actual hardware and tolerance with operator before declaring pass.

## Known risks and corrective backlog (source inspection, not reproduced bugs)
| Priority | Risk | Acceptance fix |
|---|---|---|
| P0 | Recorder error handler only notifies; failed start or stop may leave tracks/buttons/state inconsistent; async capture start can race | single capture state machine, cleanup finally/error, guard double start, tests + real recording |
| P0 | Async project/pack/file operations can complete after user changes state; import should be transactional; prior song replacement with cues may create wrong timing | operation generations, validate/decode before commit, explicit confirmation/identity, preserve last valid state |
| P0 | Real browser raster/audio/capture, popup and OBS not tested; no guaranteed output codec | R01–R12 evidence before promotion |
| P1 | Legacy cue replay uses wall clock and randomness; seek intentionally clears transient effects; not frame-exact deterministic | separate transport clock, seeded render state, deterministic tests for applicable modes |
| P1 | Embedded pack with same ID as installed but different version can show ambiguous registry selection; normal cues bind physical keys | explicit identity/version handling and stable action IDs |
| P1 | Large image decoding checks dimensions only after decode; animated PNG/WebP not explicitly rejected; legacy SVG artwork policy broader | preflight headers/dimensions where feasible, reject unsupported animation, unify media policy, negative tests |
| P1 | Reduced motion/flash does not cover every plugin/legacy effect; repeated FX overlays may still be intense | centralized bounded compositor and safety acceptance; warn operator |
| P1 | Waveform decode and recording buffer use memory, long capture unbounded, 10k cues scanned per frame | budgets, indexed scheduler, long-take memory test, chunk/stream strategy |
| P1 | Projects/Workshop drafts manually exported, 2 MiB library quota, no binary store | IndexedDB migration with backup and transactional validation |
| P2 | Inline controller growing, builtins duplicated, no formal CI/browser test runner, no confirmed repository license | module extraction, fixture generation, CI, licensing decision |

## Release sequence
1. Record candidate SHA and main SHA, preserve existing changes. Check diff and GitHub review/mergeability; do not bypass branch rules.
2. Native tests/CI and real-browser gates with artifacts; resolve P0 and document accepted lower-risk limitations.
3. Founder/operator approval for actual take and release. Mark PR ready only after evidence; merge with normal protected process when authorized.
4. Deploy static directory to approved AeroVista hosting after target confirmed. No deployment target or credential is assumed. Verify immutable commit, HTTP routes, MIME, cache consistency, offline/local workflows and rollback procedure.
5. Record deployed SHA/URL and run smoke. Roll back by reverting/promoting previous verified static build, not force-pushing main. Retain projects/packs and original audio outside the site.

Evidence template: date/time, commit, browser/OS/hardware, gate ID, steps, observed outcome, artifact/link, PASS/FAIL/BLOCKED, defect ID, tester, sign-off. Never replace an untested gate with a simulated pass.

## V0.5.1 timeline authoring increment
Application feature commit 9e2d3584745cce45ecc81742eddb5aae081fe0c6 adds a seventh module test, timeline placement/repeats, pointer drag, cue inspector, FX duration bars and binary cue dispatch. Subsequent patch adds one-click preview and exact-playhead replay. Adapted integration simulation passed exact/repeat insertion, snapshot editing, undo, drag, duplicate/delete, zero-time and later automatic dispatch, pack switching and cue v3 export. Real pointer events, actual audio timing and capture remain pending. Run `node tests/stage-timeline.test.cjs` in addition to the six prior suites. Extend R07 with click placement, fractional beat repeats, marker drag and exact-playhead restart. No merge approval granted.

## V0.6 SampleDeck and macro increment
Module checks for sample validation, gain/trim, bounded voices, cleanup, macro range expansion and capture start/finish/error passed with test doubles. Integrated simulated UI passed WAV sample import/assignment, scheduled audio+FX+scene cues, macro save/place, retained asset references, playback dispatch/voice stop, project v3 restore, cue v4 asset envelope and capture start/finish/error. Project import now decode-prepares sample and pack raster data before replacing prior project. Extend R07/R09 to test native audio decode, speaker and captured mix, actual latency, macro offsets, asset retention, recorder cancellation/errors and invalid media import preserving prior project. Run `node tests/stage-samples.test.cjs` and `node tests/macros-capture.test.cjs` in addition to earlier seven suites. All real-device gates remain open.

## V0.7 real-browser acceptance increment
See [V0.7 browser evidence](V07-BROWSER-EVIDENCE.md). Native Node: 10/10. Headless Chromium: all three workspaces boot; real WAV and sample decode, actual IndexedDB save/reopen/recovery/revision conflict, bundle download/roundtrip and short 1080p VP9/Opus recording verified. R01/R05/R06/R08/R09 partially satisfied; Windows operator interaction, long capture and timing remain open. R02/R03/R04/R07/R10/R11/R12 still require their full procedures. Do not infer full gate passes.

## V0.7.1 live effect recording acceptance
Implementation 9d920fab6dcc0f9c3a5de2a23e16c0ca8bd7e831. Native Node 22: all 11 module suites passed. Real isolated NXCore Chromium 159: synthetic 8-second WAV, existing scheduled ROUND 2 played during live recording, paused audition did not create a cue, CDP keyboard Q recorded at song position, Shift+1 quantized lightning to 2.000s and did not double-fire after recording stopped, selected audio sample recorded while playback continued, pause/resume preserved take, reset replayed saved cues without rerecording. Earlier library/storage/bundle checks and short 1920x1080 VP9/Opus capture (1,332,487 bytes) passed in the same run, all workspaces loaded, zero uncaught browser exceptions, exit code 0 (14.14s). Updated tests/browser-accept.cjs is reproducible with installed Chromium and Node 22. Windows operator, long-take timing, OBS and actual song acceptance remain open. Main unchanged.

## V0.7.2 Element Forge acceptance
Implementation 94e7e411f29f21ca769ebcedcd62925830851d61. NXCore Node 22: 12/12 module suites passed. Isolated Chromium 159: Prism Forge rendered three distinct Canvas scenes (three PNG artifacts in /tmp/stagedeck-browser-TBv3OE); new shockwave effect recorded during actual WAV playback; Workshop added tunnel, edited center and rotation, duplicated layer, added kinetic text without downgrading API v3, and exported a valid v3 pack through the browser. Previous library, live recording and short capture regressions passed in the same run; ffprobe confirmed VP9 1920x1080 and Opus audio, 1,356,990 bytes. All workspaces loaded, zero uncaught exceptions, exit code 0 (16.60s). Updated browser harness retains tests. Visual quality/performance across all elements, imported mixed raster packs beyond the checked kinetic layer, Windows, OBS and long-take sync remain pending. No production acceptance claim.

## V0.7.3 Final Boss Saga acceptance
Implementation 8cea3c44c01118f9f2936a4a2c70a0b3ec4fc3d5. NXCore Node 22: 13/13 native test suites passed (including all saga events/modes, schema, reference scores and scaled-duration generation). Isolated Chromium 159: both reference scores loaded (101/111 cues), reconstruction verified critical health (8 HP), seven-division reboot mask 127, final form, KO and victory; eight distinct 1920x1080 Canvas scene images saved under /tmp/stagedeck-browser-CRTXE1; actual cue JSON exported/imported, division key recorded during transport playback, Workshop cloned saga pack. All prior library, Element Forge and live-recording checks passed; actual short 1080p VP9/Opus clip 1,323,923 bytes; no uncaught browser exceptions; exit code 0 (21.45s). Native scaling tested; actual full-length audio fit and lyric alignment not tested. No generated songs provided; Windows/OBS/long capture/visual review remain open. Regression retained in tests/browser-accept.cjs.

## V0.7.4 multi-cue timeline acceptance
Implementation ddbe65367c1b34a0d8085f3e18c395dcc0feb03c. NXCore Node 22: 13/13 suites passed, including marquee geometry, group spacing, bounds, snapshot preservation, stale selection, duplication and cue limit. Actual isolated Chromium: CDP mouse marquee across scenes, FX and titles; Shift-click add/remove; group drag preserves 10-second intervals, unrelated cue time and FX duration; group duplicate/delete/undo; keyboard nudge; snapped anchor group drag; Escape clears selection. Prior saga, Element Forge, live recording, library and short 1080p capture regressions passed; no uncaught browser exceptions, exit 0 (24.42s). Evidence directory /tmp/stagedeck-browser-gbjGoH. Real Windows/touch device acceptance, zoomed edge auto-scroll, multi-level undo and actual song rehearsal remain open. Retained tests/browser-accept.cjs.

## December 5, 2026 — V0.7.4 shared-folder installation
Installed exact application commit `3cdf948476c33daaeb88933ba1aafb17c92cb579` into existing NXCore StageDeck share. All 35 pre-install files matched the V0.5.1 baseline; complete backup created before copying. Verified all 59 release files with SHA-256 comparisons after copy; preserved share ownership and group-access settings. All 13 native suites passed from installed folder. Complete isolated Chromium acceptance passed directly against installed folder (exit 0, 24.00 seconds; evidence directory `/tmp/stagedeck-browser-TX6uKQ`): production library, recovery, samples, live record, 1080p VP9/Opus capture (1,304,104 bytes), Element Forge, both saga scores, cue import/export, cross-lane marquee, modifier selection, group drag, snap, duplicate/delete/undo and keyboard nudge; no uncaught exceptions. This validates the installed HTTP-served application, not Windows file-URL behavior, actual songs or long takes. Subsequent local modifications could not be checked because the remote host connector was unavailable during the later repository reconciliation. Main remains unchanged.

## V0.7.5 Director Precision acceptance — December 5, 2026
Candidate `90d0527c23b8a38b1efa38a84eb269b4a08dace7` on NXCore: 13/13 native suites passed after correcting sample retention fixture; actual isolated Chromium full regression passed in 26.01s (exit 0, evidence `/tmp/stagedeck-browser-lMe3pz`). Section retime moved selected cues 20/30/40s to 50/55/60s without altering FX duration or unrelated cue; multi-step undo/redo, redo invalidation on new edit, manual panning without changing playhead, follow/fit, production switch clears history all passed. Prior library, recovery, samples, live recording, saga, Element Forge, multi-cue mouse tests and short 1080p VP9/Opus capture (1,146,865 bytes) passed; zero uncaught browser exceptions. Added checks retained in tests/browser-accept.cjs. Keyboard/wheel navigation and max-depth history not independently exercised with actual browser gestures; Windows localhost refresh and long-take/real-song acceptance remain separate. No V1 promotion.

## V0.8.0 Transition Director — acceptance record, December 5, 2026
**Candidate:** `94b33ebc40082f49a6f23c9a9db9cdf166e75cfd` on `feature/stagedeck-v02-arcade-expansion`.

- **Native:** all 14 `tests/*.test.cjs` suites passed under Node 22.21.0, including eight transition presets, validation bounds, timing, event reconstruction, easing and renderer geometry.
- **Browser:** `tests/browser-accept.cjs` passed in isolated Chromium, 26.82 seconds, exit code 0. Actual UI tests verified preset bank, first-class transition cue placement, per-cue snapshot editing, dedicated timeline lane, seek reconstruction, macro retention, project v4/cue v5, and legacy project v3 migration. Canvas pixel tests verified fade and directional wipe rendering. Existing library, IndexedDB, recovery, song, bundle, audio sample, live take, capture, pack, saga, marquee/group drag, timeline retime, undo/redo and pan/zoom regression remained green.
- **Capture:** actual 1920×1080 VP9 video + Opus audio stream; 1,335,288-byte browser acceptance artifact.
- **Runtime:** zero uncaught browser exceptions; Asset Lab and Pack Workshop loaded.
- **Evidence:** `/tmp/stagedeck-browser-KE4w1P` on NXCore.

**Decision:** V0.8.0 feature acceptance PASS as a development candidate. This does not authorize main promotion or V1 release. Transitions are deterministic color/shape overlays that mask a scene cut; dual-source crossfades and independent Preview/Program renderers remain V0.8.1. Windows localhost tab and long real-song rehearsal remain separate operator checks.

## Shared-folder installation record — December 5, 2026
The accepted V0.8.0 candidate was installed at `/srv/ACOS/Apps/AudioTools/STAGEDECK` (UNC: `\\100.115.9.61\acos\Apps\AudioTools\STAGEDECK`). The previous V0.7.5 directory was preserved as `/srv/ACOS/Apps/AudioTools/STAGEDECK.backup-v0.7.5-20261205-143922`. The deployment archive contained 61 files; every file was verified against the source archive by SHA-256. All 14 native suites passed again from the deployed folder. The NXCore listener on 127.0.0.1:8080 did not serve this share. The connected browser tab at `http://localhost:8080/` was separately inspected and still reports V0.7.4; Windows localhost remains a distinct, not-yet-synchronized copy. Do not treat shared-folder deployment as proof that the Windows localhost server is updated.
