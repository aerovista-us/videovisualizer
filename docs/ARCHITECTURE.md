# Architecture and engineering boundaries

## Runtime
Static, dependency-free HTML/CSS/JavaScript. Three pages use classic scripts and globals; modules expose CommonJS for tests. No bundler, server-side code, database, authentication, API keys or network upload path. Serve same-origin files over HTTP. Do not introduce mandatory hosted services.

```text
Operator input / recorded cues
          |
index.html: transport, project state, scheduler, UI
          |------------------- StageDirector: storage, waveform, timeline
          |------------------- StageMedia: decode and draw local raster/sprite assets
          v
  legacy renderer (StageArcade) OR StagePlugins declarative renderer
          |
    StageFX universal post-compositor (scratch canvas)
          |
    1920 x 1080 program canvas
      |             |             |
 fullscreen     popup mirror   canvas.captureStream(30)
                                   + WebAudio destination -> MediaRecorder
```

## Module map
| Path | Responsibility | Key interface |
|---|---|---|
| index.html | DOM/controller, transport, legacy rendering, file IO, cue scheduling, program/capture | trigger, triggerFX, reconstruct, prepareMedia, draw, setupAudio, selectProduction |
| assets/arcade-pack.js | Original rigs, moves, arenas, boss overlay | StageArcade fighters/arenas/moves, drawArena/drawFighter/drawMove/bossOverlay, get/cycle |
| assets/stage-media.js | API v2 embedded raster validation, dimensions, sprite sampling, transforms | StageMedia validateAssets/layer/frameIndex/crop/render/decode/checkGrid |
| assets/stage-plugins.js | Manifest normalization, scene state, action dispatch, procedural drawing | StagePlugins validate/initial/action/render/keys |
| assets/builtin-packs.js | Bundled pack objects (five) | StageBuiltins array |
| assets/director.js | Registry persistence, cue classification, snapping, waveform peaks and timeline drawing | StageDirector library/classify/snap/peaks/timeline |
| assets/stage-fx.js | Eight-slot bank, effect validation, snapshots, active/replay and compositing | StageFX catalog/validate/defaults/validateBank/key/add/active/reconstruct/render |
| asset-lab.html | Rig and arena preview/export | StageArcade |
| pack-workshop.html | Editable manifest, scene and layer mapping, embedded media, preview/export | StageMedia + StagePlugins + StageBuiltins |
| packs/*.json | Five portable example manifests | API 1/2 |
| tests/*.test.cjs | Six module tests | Node assert, Canvas/Image doubles |

Director load order: arcade, media, plugins, builtins, director, FX, inline controller. Workshop: media, plugins, builtins, inline editor. Asset Lab: arcade and inline editor. Keep builtins synchronized with packs/*.json; source duplication is a maintenance risk.

## Timing/state
- `pos()`: HTMLAudioElement.currentTime when loaded, otherwise silent wall-clock-derived position; fallback length 220 sec.
- Audio analysis: Web Audio analyser FFT size 1024, byte frequency/time arrays; bass estimated from lowest 12 frequency bins. OfflineAudioContext peak overview (900 samples), not tempo detection.
- `trigger()`: live production action; optionally records key/time, then dispatches legacy or declarative state change. FX trigger separately snapshots validated effect + seed.
- `draw()`: requestAnimationFrame reads position, replays cues crossed since lastPos when autoplay enabled and not armed, updates timeline and meter, draws legacy or plugin stage, then applies shared FX.
- `reconstruct(t)`: initial state, apply prior cues; restores plugin scene/layer changes and still-active FX. Legacy transient captions, hits, particles and charge are explicitly reset. Legacy free-running animations/random particles are not frame-deterministic. Plugin media sample time = song time × layer speed; sprite once mode is absolute song-time, not re-triggered per action.
- `StagePlugins.initial()`: scene, hidden layer indices, caption, cue timestamps for pulse/glitch. Scene action clears hidden state. Media prepare generation prevents stale decode results from replacing current assets.
- `StageFX`: song-time active events plus separate wall-time paused auditions, deterministic seeded particles, max 64 events per list; combined post-processing, safety attenuations. FX bank changes never rewrite existing FX cue snapshots.
- Project state is in memory. Installed pack registry in localStorage key echoverse.stagedeck.packs.v1. Embedded project pack is scoped to project; selection by ID has edge cases when installed version differs. Song is separate local blob URL.
- Production changes currently clear all cues (including FX) after confirmation. Do not silently carry old cue meanings across packs.

## Audio and capture
HTMLAudioElement -> MediaElementAudioSourceNode -> analyser -> speakers and MediaStreamAudioDestinationNode. Capture builds MediaStream with canvas video + destination audio if song loaded. Requested 30 fps and 8 Mbps video; codec selection attempts VP9/Opus, VP8/Opus, WebM, MP4. Actual format determined by browser. Recording chunks accumulate in memory. Program popup consumes separate canvas capture stream; muted/silent mirror, not preview/take bus. No sound sample mixer yet.

## Trust and resource boundaries
No dynamic script execution from manifests. Normalize recognized fields and reject invalid schema, unknown actions, remote image URLs and non-raster plugin data. Raster header checks are not full image validation; decoded dimension/pixel checks happen after browser decode. APNG/animated WebP are not explicitly rejected. Legacy artwork uses a wider image allowlist (including SVG data URLs) and is not the same validation boundary. Do not advertise a hardened arbitrary-code sandbox. Browser storage is origin/profile-specific; quota failures must warn and preserve exports. Large media, audio decoding and long recordings may consume substantial RAM. User-owned data stays local; no hidden upload path or tracking is designed.

## Architectural decisions and future extraction
- Preserve legacy arcade adapter until real regression coverage exists; then extract from inline controller using a documented renderer interface.
- Introduce stable action IDs separate from keyboard bindings before allowing mixed-pack timelines.
- Prefer IndexedDB for large binary assets, with manifest hashes and local blobs; keep JSON import compatibility. Archive support must enforce normalized paths, allowlisted MIME, count/size budgets and no executable content.
- Separate program/preview render state, transition scheduling and output capture; do not label the current mirror as an independent bus.
- Add sample mixing as a dedicated module feeding the same destination; avoid a second conflicting master audio clock.
