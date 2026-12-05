# StageDeck production packs — API v1

The permanent engine owns audio, playback, keyboard events, cue timing, capture, and project files. A production pack owns a visual scene graph and pad actions. Existing arcade/ritual/signal rendering remains the legacy built-in adapter; full extraction of the arcade renderer and Director timeline is a later migration.

## Use
Download a JSON example from `packs/`, open StageDeck and import it in Production plugins. Select another production when desired. The preview and capture canvas are the same 1920×1080 output. Imported pack manifests are embedded in project JSON for portability; reload the song separately. The current session registers imported packs in memory; saving a project or exporting a pack makes it portable. Switching production clears cues after confirmation to avoid replaying the wrong keys. Save the project first. Unassigned pads are disabled. No external assets, remote URLs, dynamic scripts or arbitrary code are accepted in API v1.

## Contract
`kind: "stagepack"`, `apiVersion: 1`, unique kebab-case `id`, semantic `version`, name, description, layers (1–16), scenes (1–12), pads keyed by existing performance keys. Layers support gradient, stars, rain, rings, wave, bars, silhouette and text. Colors are six-digit hex; opacity 0–1, speed 0–4, count 1–160, scale .25–3. Scenes specify background and accent, caption and ordered layer indices. Actions: pulse, caption, nextScene, scene, toggleLayer, clear, glitch. All input is normalized and validated before use, 256 KB maximum standalone import. Pack-specific cues use the existing key/time format; the embedded manifest supplies interpretation. The renderer uses song time so paused visuals freeze, unlike legacy free-running scenes.

## Future SDK
Separate stable semantic action IDs from keys; version cue schemas; support mixed packs via explicit scene tracks; add image/video assets by validated archive manifest and local blobs; allow first-party reviewed renderer modules behind a bounded interface. Untrusted code plugins would require isolated execution and capability restrictions, not eval or script injection. Director Mode, beat-grid offset, waveform, MIDI and separate program/preview outputs remain planned. No claim of full sandboxing for arbitrary JavaScript is made.
