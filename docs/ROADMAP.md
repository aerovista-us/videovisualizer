# Roadmap and engineering work order

This roadmap reflects the current source and acceptance evidence. Candidate completion does not mean V1 production release.

| Stage | Slice | State |
|---|---|---|
| V0.6 | SampleDeck, shared Web Audio mix, sample cue snapshots | Implemented; native/browser evidence retained |
| V0.7 | IndexedDB projects, song preservation, bundles, recovery, timeline precision | Implemented; 13 native suites and full Chromium regression passed |
| V0.8.0 | Transition Director, eight project-scoped presets, transition cue snapshots and sixth timeline lane | Implemented candidate; 14 native suites and full Chromium regression passed |
| V0.8.1 | Independent Preview and Program renderers, true dual-source crossfades | Next engineering slice |
| V0.8.2 | Video layers and local video loops with bounded decode/memory lifecycle | Proposed |
| V0.9 | Timed lyrics, beat analysis/assistance, automation and reusable scene choreography | Proposed |
| V0.9.5 | MIDI/controller mapping, pack builder polish, long-take and OBS acceptance | Proposed |
| V1.0 | Reusable production studio release | Not released |

## V0.8.0 — Transition Director
Deliverables: eight editable transition presets scoped to each project; first-class transition cue; immutable cue snapshot; timeline lane with duration bars; preview, playhead scheduling, cue inspector editing, repeat/macro integration, seek reconstruction, cue v5 export, project v4 persistence and bundle compatibility. Transitions are deterministic song-time overlays that mask a hard scene cut. They do not claim a true two-source crossfade.

Acceptance: validate every preset type and bound; native module tests; actual Chromium rendering/pixel checks; cue scheduling during playback; seek reconstruction; macro and bundle round trip; prior library/capture/pack regression; zero uncaught exceptions.

## V0.8.1 — Independent Preview / Program
Separate preview renderer and program renderer with explicit Take/Commit action. Program output remains the only captured output. Design an atomic scene/pack handoff and independent audio/transport policy. Add a true crossfade only after two render surfaces can be tested without leaking preview state into capture. Existing Program window is a mirror, not a second renderer; do not describe it as independent.

## V0.8.2 — Video layers
Local user-imported video assets only; no remote media fetch. Define IndexedDB blob ownership, size/duration limits, seekable decoding, poster fallback, audio mute policy, cleanup on project replacement, and capture synchronization before adding timeline tracks. Preserve the no-required-backend architecture.

## V0.9 — Lyrics and beat assistance
Timed text cues, editable lyric blocks, optional offline waveform/transient assistance, BPM/beat-grid confidence and explicit manual correction. Detected beat times are estimates; never silently shift existing cues. Automation and macro updates require cue snapshot/version tests.

## Release rules
- Main stays unchanged until V1 gates and explicit release review pass.
- Preserve the no-required-backend, local-first architecture and user-owned assets.
- No commercial game audio or unauthorized media bundled.
- Keep project/cue schema changes backward-readable where safe; reject unsupported versions rather than silently dropping new cue data.
- Update README, HANDOFF, formats and acceptance with every release-affecting change.
