# Roadmap and engineering work order
Order is proposed based on the current source audit; not an approved release schedule. No time estimates or completion percentages.

| Priority | Slice | State |
|---|---|---|
| P0 | V0.5 release assurance, native tests, browser and capture | Open |
| P0 | Transactional project/song switching and recorder cleanup | Open |
| P1 | SampleDeck shared sample engine (V0.6 candidate) | Proposed |
| P1 | Stable action IDs / cue scheduler and project library | Proposed |
| P1 | Multimedia video loops, validated archive bundles / IndexedDB | Proposed |
| P2 | Independent Director preview/program and transitions | Proposed |
| P2 | Timed lyrics, beat assistance, programmable macros | Proposed |
| P2 | MIDI / controller mapping, pack builder polish | Proposed |
| Target | V1.0 reusable production studio | Not released |

## A. Release assurance (next immediate task)
Inputs: application baseline in HANDOFF, final track if supplied, Windows Edge/Chrome, approved local test host. Deliverables: native Node results, browser regression harness, real media/capture artifacts, known-defect fixes, documented sign-off. Gate: RELEASE-ACCEPTANCE R01–R12; missing track blocks only actual song rehearsal, not generic testing. Do not start a production merge or silently expand feature scope to compensate for failure.

## B. SampleDeck — first complete audio-performance slice
Goal: user-supplied announcer/SFX audio as reusable pads, mixed with song and captured program. Preserve 32 production pads + eight universal FX pads; reserve an explicit non-conflicting sample bank (proposed Alt+1–8 may conflict with browser/OS; test alternatives and support clickable pads). No commercial Street Fighter sound recordings bundled. Use original/authorized announcer recordings and retain attribution/license metadata.

Proposed module assets/stage-samples.js:
- Validate bounded manifest and supported audio MIME; decode user WAV/MP3 (browser dependent) via Web Audio, no remote URLs, no executable content.
- Eight configurable slots: stable sample ID, user label, gain, trim in/out, retrigger policy; optional paired FX macro; preview and stop.
- Shared audio graph: sample source -> sample gain -> master mix feeding speakers AND existing capture destination, while preserving analyser semantics (decide song-only vs mixed analysis explicitly). No second master clock.
- Record immutable sample definition/asset reference + cue time, version and macro snapshot; schedule playback against transport; handle seek/loop/stop, overlapping voices and pause semantics. Do not replay historical samples merely because seek crosses them.
- Proposed cap: 8 slots, <=16 concurrent voices, bounded file/decoded duration and aggregate memory; choose final limits from measured device performance. Manage AudioBuffer lifetime and cleanup. User-visible errors; no clipping or unbounded voice creation.
- Save/export compatible projects and sample banks; keep source assets in local blob store or bounded portable bundle. Version contract before writing. Preserve project v1/v2 and cue v2/v3 import; add migrations/tests.
- Tests: schema/trim/gain, voice limits, deterministic schedule, canceled seek, stale decode, replay snapshots, actual audio in recorded output, no double routing, sample replacement retains original take.
- Acceptance: record an original ROUND TWO/FIGHT/PERFECT sample + FX macro with Final Boss; replay same take; verify audio alignment and capture. Use test tone/original voice when actual track missing.

## C. Production data architecture
Stable semantic action IDs separate physical pad mappings. Versioned cue event schema and scheduler index; explicit migration for existing keys, pack version pinning/hash. IndexedDB asset/project library with transactional save, export backup, quota warnings and orphan cleanup. Bounded archive import: manifest, allowlisted relative paths/media, reject traversal and executable code, size/entry limits and resource cleanup. Offline HTTP support as optional enhancement, not service dependency.

## D. Multimedia and Director
Video layer loop/trim/start/end, deterministic seek semantics and capture-safe same-origin blobs; no autoplay policy surprises. Real preview/program buses with queued scenes, cut/dissolve/wipe transitions and separate rendered outputs; FX ordering documented. Timed lyrics track and text styles with manual entry/import (use user-owned lyrics). Beat grid assistance with user confirmation and offset editing, not guaranteed automatic tempo. MIDI input mapping and conflict resolution.

## E. Product readiness
Accessibility and keyboard focus, reduced-motion across all renderers, screen/capture stability, local library backup, crash recovery, real supported browser matrix, licenses/attribution, documentation and founder-approved release. Optional static hosting on AeroVista infrastructure after target approved. No required subscription or cloud renderer.

## Working rules for contributors
One coherent vertical slice per change; compatibility tests; pin baseline SHA, avoid force pushes; preserve existing cues and assets, no silent data loss; evidence before completion claim. Update README, HANDOFF, formats and acceptance when contracts change. Review actual source not just previous status prose.

## V0.6 candidate update
SampleDeck and project-local cue range macros implemented; capture controller extracted with bounded chunks and cleanup. Native/real-device release gate remains open; V1 promotion is not approved until acceptance.

## V0.7 candidate update
IndexedDB named projects/song blobs, explicit save/open/delete/copy, optimistic revision checks, idle recovery and portable full bundles implemented. Shared media catalog across unrelated projects and stable semantic action IDs remain pending. Do not promote before real-device acceptance.
