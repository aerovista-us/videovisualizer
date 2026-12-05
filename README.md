# EchoVerse StageDeck — V0.5 FX Preview

Open `index.html` locally with the `assets` directory alongside it, or serve the repository with any static HTTP server. No dependencies or accounts.

## Original asset pack
- Five articulated vector fighter rigs: NeXuS Sentinel, TIMBR Founder, BYTE Glitch Witch, ECHO Bass Wraith, and Rogue Challenger. Select either fighter independently. Uploaded artwork overrides the rig.
- Four animated layered arenas: SkyForge Rooftop, NeXuS Core Vault, EchoVerse Underground, and AeroVista Obsidian Throne. Custom background art overrides the built-in arena.
- Original procedural artwork; no third-party game sprites, trademarks, or sound recordings bundled.
- Existing Final Boss, Rain Ritual and Signal themes retained. New rigs and arenas render in the arcade theme.

## Asset Lab
Open `asset-lab.html` (linked from the studio). Browse fighters and arenas, loop animations, change facing, isolate layers, and export a transparent 768×768 fighter PNG, eight-frame horizontal sprite strip, 1920×1080 arena or scene PNG, and JSON metadata. The strip samples the active move window with a fixed ground anchor. Browser download and visual checks remain pending.

## New performance controls
| Key | Action |
|---|---|
| B | Cycle arena |
| N | Cycle wide / close / dynamic camera |
| K | Heavy kick |
| U | Energy projectile |
| I | Guard |
| O | Dash attack |
| L | Finisher |
| P | Cinematic boss portrait |
| J | Boss entrance (existing, enhanced) |

Attacks follow the last attacking side, defaulting to Player 2. Select Q/W first to direct special moves. Existing 24 pads remain. New events participate in cue recording, replay and JSON export. Arena and camera cue state is preserved across round transitions; project choices are persisted. Beat snap assumes a zero-offset, constant project BPM and is opt-in. Cue times are editable; undo removes the most recently recorded cue. Reduced flash and reduced camera motion default on. Camera affects the scene, not HUD framing.

## Verification and limits
Renderer smoke tests exercise all arena and rig combinations through a Canvas API double. Run `node tests/arcade-pack.test.cjs`. Actual audio, browser performance, recording codec compatibility, and full visual acceptance still require real-device rehearsal. Built-in visuals are vector artwork, not hand-drawn sprite sheets. No actual song or game audio is included. Project JSON remains version 1 for backward compatibility; V0.1 ignores added fields and unknown cues. Existing import/export audio is separate.

## Next development
Sprite-sheet import, layered visual editor, custom SFX sample pads with licensing manifest, tempo offset and beat-grid editing, waveform timeline, cue tracks, isolated OBS output, MIDI mapping, and WebM/MP4 export validation. Keep recording local by default.

## Multimedia production packs
See [API v2 authoring](docs/multimedia-packs.md). StageDeck and Pack Workshop now support portable raster images, sprite strips and kinetic text; browser media acceptance is pending.

## Universal effects
See [FX bank](docs/universal-fx.md). Eight assignable Shift+digit pads apply to every production and record parameter snapshots. Browser capture validation remains open.
