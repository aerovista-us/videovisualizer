# EchoVerse StageDeck — V0.8.0 Transition Director
**EchoVerse Audio · An AeroVista LLC division**

A local-first, keyboard-performed music-video studio. The stage is a 1920×1080 canvas; load a song, perform a visual world in time with the music, record the cues, refine the take, and capture the result. The permanent transport, sequencer and capture engine is separate from declarative production packs and reusable universal effects.

**Release state:** V0.8.0 Transition Director development candidate. Eight reusable transition presets, first-class transition cues, timeline lane, and project/cue format upgrades are implemented. 14 native test suites and the full Chromium browser regression pass. V0.8.0 is installed in the NXCore shared StageDeck folder. The open localhost:8080 browser tab still reports V0.7.4 because it is served by a separate local copy; see the handoff. Main promotion remains gated on V1 acceptance. Main promotion remains gated on V1 acceptance. See [developer handoff](docs/HANDOFF.md), [release acceptance](docs/RELEASE-ACCEPTANCE.md) and [PR #1](https://github.com/aerovista-us/videovisualizer/pull/1).

## Start locally

```sh
git clone https://github.com/aerovista-us/videovisualizer.git
cd videovisualizer
git switch feature/stagedeck-v02-arcade-expansion
python -m http.server 8080 --bind 127.0.0.1
```

Open http://127.0.0.1:8080/ in a current desktop Chromium browser. Python is only a convenient static server, not an application dependency. On Windows use `py -m http.server 8080 --bind 127.0.0.1` if needed. Opening index.html directly may work, but browser storage/capture behavior under file:// is inconsistent; use HTTP for acceptance. No npm install, API keys, login, paid renderer or backend required. Keep all repository files together. The GitHub file viewer is source, not an app launch URL.

## Workspaces

| Workspace | Entry | Purpose |
|---|---|---|
| StageDeck Director | index.html | Load song, choose production, perform, cue timeline, FX bank, program window, record |
| Asset Lab | asset-lab.html | Five original fighter rigs, four arenas, animation preview, transparent PNG/sprite export |
| Pack Workshop | pack-workshop.html | Clone/create production, edit scenes/layers and pad actions, embedded raster/sprites, export pack |

Seven declarative packs are bundled: Rain Ritual, Subfrequency, Midnight Memphis, Afterglow, Neon Transit, Prism Forge and AeroVista Final Boss Saga. The legacy renderer contains Final Boss arcade and older Ritual/Signal themes. The five rigs, four arenas and 32 production pad positions are retained. Eight universal FX pads add Shift+1–8; unassigned production pads are disabled in declarative packs.

## Documentation

| Document | Use |
|---|---|
| [HANDOFF](docs/HANDOFF.md) | Start here for development ownership, state, priorities, continuation instructions |
| [OPERATOR-GUIDE](docs/OPERATOR-GUIDE.md) | Complete practical workflow, shortcuts, backup, troubleshooting |
| [ARCHITECTURE](docs/ARCHITECTURE.md) | Module boundaries, clocks, render/audio pipeline, state, security |
| [FILE-FORMATS](docs/FILE-FORMATS.md) | Version contracts, schema and limits |
| [RELEASE-ACCEPTANCE](docs/RELEASE-ACCEPTANCE.md) | Evidence, test commands, browser gate, release/rollback |
| [ROADMAP](docs/ROADMAP.md) | Ordered engineering backlog, SampleDeck design and acceptance criteria |
| [Production packs](docs/production-packs.md) | API v1/v2 overview; v3 elements in Element Forge |
| [Director](docs/director-preview.md) | Timeline, local library and program mirror |
| [Multimedia](docs/multimedia-packs.md) | Raster and sprite layer authoring |
| [Workshop](docs/pack-workshop.md) | No-code pack authoring |
| [FX](docs/universal-fx.md) | Reusable FX bank |

## Timeline authoring
Choose a production action or FX slot, add at an exact time/playhead, or click Place on timeline. Repeat on a beat interval, select/drag markers, edit individual FX and undo an edit. See [timeline authoring](docs/timeline-authoring.md).

## SampleDeck
See [SampleDeck](docs/sampledeck.md) for local sample import, trims, timeline scheduling, reusable cue-range macros, capture lifecycle and format migration.

## Production library
Save named productions with songs and all embedded project assets, restore a separate recovery checkpoint, or export a portable full bundle. See [production library](docs/production-library.md).

## Tests
Node.js is only needed for developer tests (use Node 22 LTS-compatible tooling). Run from the repository root:
```sh
node tests/arcade-pack.test.cjs
node tests/director.test.cjs
node tests/stage-plugins.test.cjs
node tests/stage-media.test.cjs
node tests/multimedia-demo.test.cjs
node tests/stage-fx.test.cjs
node tests/stage-timeline.test.cjs
node tests/stage-samples.test.cjs
node tests/macros-capture.test.cjs
node tests/stage-library.test.cjs
node tests/stage-live.test.cjs
node tests/stage-elements.test.cjs
node tests/stage-saga.test.cjs
```
These are module tests using simulated canvas/image interfaces, not real browser or recorder acceptance. There is no checked-in CI workflow yet. Do not claim production readiness from these tests alone.

## Data and rights
Save projects and pack/FX exports outside browser storage. The song is not embedded in projects; retain the source audio separately. No commercial game sprites, original game sound recordings, or finished Final Boss audio are bundled. Use original or appropriately licensed assets and samples. A repository-wide license has not been confirmed or added; do not infer open-source redistribution rights from public visibility.

## Browser regression
Node 22 and an installed Chromium executable: `CHROMIUM_BIN=/path/to/chromium node tests/browser-accept.cjs` (PowerShell set `$env:CHROMIUM_BIN` separately). Uses fresh localhost origin and profile, synthetic WAV, library roundtrip and capture, with optional ffprobe inspection. See [V0.7 evidence](docs/V07-BROWSER-EVIDENCE.md). Keep the generated temporary artifacts only as test evidence.

## Live effect recording
Record effects while the song plays, including overdubs over existing automatic cues. See [timeline authoring](docs/timeline-authoring.md). Run `node tests/stage-live.test.cjs` and the updated browser regression harness.

## Element Forge
Ten API v3 procedural elements, a Prism Forge production, expanded FX catalog (16 types; eight assignable slots), and Workshop element geometry controls. See [element guide](docs/element-forge.md).

## Final Boss Saga (V0.7.3)
Built-in shared two-part arcade production with one-click estimated choreography for Built Different and Final Form. Standard importable scores: [Part I](packs/final-boss-part-1.cues.json), [Part II](packs/final-boss-part-2.cues.json). [Guide](docs/final-boss-saga.md).

## Multi-cue timeline (V0.7.4)
Box-select across cue lanes, Shift-click individual events, group drag with spacing preserved, snap, nudge, group duplicate/delete and undo. See [timeline authoring](docs/timeline-authoring.md).

## Local installation verification
The V0.7.4 application payload at commit `3cdf948476c33daaeb88933ba1aafb17c92cb579` was installed into the existing shared StageDeck folder on December 5, 2026. All 59 files matched the release archive byte-for-byte; all 13 native test suites and the complete browser acceptance harness passed directly against that installation. The previous V0.5.1 installation was retained as a backup. The shared installation is a standalone static application, not a Git checkout. Subsequent local edits have not been rechecked. See [release acceptance](docs/RELEASE-ACCEPTANCE.md).

## Director Precision (V0.7.5)
Independent timeline panning, zoom up to 64×, follow playhead toggle, fit song, Ctrl/Cmd+wheel zoom around pointer, Shift+wheel pan, 40-step session cue undo/redo, and proportional section retiming. FX/sample durations remain unchanged. History is cleared on live recording, song/pack/project replacement and cue import; retained history protects referenced sample assets. See [timeline authoring](docs/timeline-authoring.md).

## V0.8.0 — Transition Director
Eight editable, project-scoped presets: fade, four directional wipes, iris, signal glitch and flash. Add a transition as a first-class cue, preview it immediately, edit its snapshot in the timeline inspector, and preserve it in macros, cue exports and full project bundles. Transition cues replay and reconstruct during seek; a sixth timeline lane visualizes their duration. Project envelope v4 and cue export v5 are backward-readable by this build for older formats. Transition overlays mask a scene cut; true two-source crossfades and independent Preview/Program renderers are deliberately not claimed yet. See [transition authoring](docs/timeline-authoring.md).
