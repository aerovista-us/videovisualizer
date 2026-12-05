# File formats and compatibility (V0.8.0)

All files are JSON today. .stagepack/.stagefx/.stageproject are conceptual families; actual downloads end in .json. No ZIP loader or executable plugin SDK. Examples in packs/ are canonical working fixtures.

## Compatibility matrix
| Family | Write | Read | Scope |
|---|---|---|---|
| Project | version 4 | 1–4 | Entire configuration, embedded pack, FX bank, transition preset bank, artwork, cue list; no song |
| Cue export | version 5 | 3–5, matching pack v2; legacy arrays in legacy mode | Production ID/version, timestamps, sample assets and transition snapshots |
| Production pack | API 1 or 2 | 1,2 | Portable scene/asset manifest |
| FX bank | API 1 | 1 | Exactly eight live effect slot definitions |
| Asset Lab manifest | renderer version metadata | Manual import | Sprite geometry, facing, sampled times; not itself a production pack |

Older StageDeck builds cannot read project v4 or cue v5. Export copies before upgrading; do not downgrade by renaming files. Project v4 adds the eight-entry transition preset bank. Cue v5 adds first-class transition events. This build continues to read project v1–v3 and cue v3–v4. Saved projects must be opened with matching audio selected manually.

## Production pack
```json
{
  "kind":"stagepack","apiVersion":1,"id":"custom-night","version":"1.0.0",
  "name":"Custom Night","description":"Example procedural production",
  "layers":[{"type":"rain","color":"#69e9ef","opacity":0.5,"speed":1,"count":64,"scale":1}],
  "scenes":[{"name":"Night","background":"#111122","accent":"#69e9ef","caption":"NIGHT","layers":[0]}],
  "pads":{"1":{"label":"Night","action":"scene","index":0},"g":{"label":"Rain","action":"toggleLayer","index":0}}
}
```
ID: lowercase letter first, then lowercase letters/digits/hyphens, length 3–64, unique, legacy reserved; built-ins protected. Version digits.digits.digits. Name max 80, description max 300. Layers 1–16; scenes 1–12; ordered unique layer indices (zero-based). Scene caption max 100; name max 80. Colors six-digit hex. Common layer fields: opacity [0,1], speed [0,4], count [1,160], scale [.25,3], text required for text/kinetic (1–100 chars). Procedural types: gradient, stars, rain, rings, wave, bars, silhouette, text. Pad keys are the exact 32 production keys listed in operator guide; label max 32. Actions: pulse, glitch, caption (text required), nextScene, scene (index), toggleLayer (index), clear. Unrecognized actions rejected.

## API v2 multimedia
Add assets array with entries {id,name,src}; src must be embedded base64 PNG/JPEG/WebP data URL, not a remote URL, SVG or script. Asset ID length 1–64, lowercase pattern; unique. Add layer type image/sprite/kinetic. Image/sprite asset ID must reference an asset. Common media fields:
| Field | Bounds/default |
|---|---|
| x,y | -1..2 normalized center; .5 default |
| width,height | .01..3 stage fraction; .8 default |
| rotation | -360..360 degrees; 0 |
| motion | none/drift/pulse/spin |
| blend | source-over/screen/multiply/lighter |
| fit (image/sprite) | contain/cover/stretch |
| columns, rows | integer 1..32, 1..16 |
| frames | integer 1..256, <= columns × rows |
| fps | 1..60 |
| playback | loop/pingpong/once |
| fontSize (kinetic) | 12..300 |

Sprite strip dimensions must divide evenly into grid. Use actual PNG data from Asset Lab or packs/neon-transit.json. Frame selection derives from song time, not an action-local clock.

## Project
Top-level `{"version":2,"project":{...},"cues":[...]}`. Known fields: title, artist, p1, p2, theme (arcade/ritual/signal), bpm (40–240), c1/c2, intensity (0–100), arena, rig1, rig2, camera (wide/close/dynamic), beatOffset (-10..10), beatDiv (1/2/4), production, pack (null or full normalized manifest), fxBank (eight definitions), art (bg/p1/p2/logo local image data URLs). Import derives production from pack; validates FX bank and cue availability. Project export does not include audio, playback position or Workshop drafts. Imported projects unload previously loaded song.

## Cue v3
```json
{
  "version":3,"packId":"legacy","packVersion":"1",
  "cues":[
    {"time":12.5,"key":"3"},
    {"time":14.0,"key":"fx1","seed":42,
     "fx":{"type":"lightning","label":"Strike","color":"#69e9ef","duration":1.2,"intensity":0.65,"text":"ECHOVERSE"}}
  ]
}
```
Time seconds, finite [0,86400]; maximum 10,000 entries, sorted on import. FX keys fx1..fx8; complete FX definition captured at record time; integer seed. Normal cues retain physical key and need exact production identity. Legacy arrays contain normal {time,key} objects; v2 envelopes use packId/packVersion/cues. No stable semantic action ID yet. Do not silently remap cues.

## FX bank
`{"kind":"stagefx-bank","apiVersion":1,"slots":[eight definitions]}`. Types: lightning, shake, smoke, glitch, distortion, vignette, sparks, title, wipe, letterbox. Label nonempty max 32, six-digit hex color, duration .1–10 seconds, intensity 0–1, optional text max 100. Import changes live bank only, not previous cue snapshots.

## Limits and persistence
| Item | Current boundary |
|---|---|
| Standalone pack JSON | 8 MiB |
| Embedded raster assets | 12; aggregate encoded src length 6 MiB |
| Workshop individual raster file | 4 MiB |
| Decoded media | max 8192 per dimension; aggregate 32 million pixels |
| Pack library | 24 custom packs; 2 MiB serialized character budget; quota dependent |
| Standalone project import | 90 MiB |
| Legacy artwork upload | 15 MiB per file; broader image allowlist |
| Cue import | 8 MiB, 10,000 events |
| FX bank import | 64 KiB |
| Waveform analysis | 100 MiB input file; decoded memory may be larger |
| FX active | 64 entries per live/audition list |
| Canvas | 1920×1080, requested capture 30 fps |

Limits are implementation bounds, not proof of safe browser memory use. No binary archive validation yet. Browser storage may be session-only; export pack/project to durable storage. No cross-device sync.

## V0.6 sample increment
Project exports v3 (reads v1–v3), cue exports v4 (reads older matching formats). Sample assets embedded once per project/cue envelope, slots and cue snapshots reference immutable asset IDs. See [SampleDeck](sampledeck.md) for details. These supersede earlier write-version tables.

Project v3 also includes `macros`, up to 32 named groups, each scoped to pack ID/version with 1–256 validated relative cues spanning up to 120 seconds. Expanded groups are ordinary independent cues; standalone cue envelopes do not carry the macro library. Sample assets retained for macros. Capture max buffered chunks 512 MiB; abort on budget failure.

## V0.7 full production bundle
.stagebundle: ASCII 8-byte magic STAGEB1 followed by newline, four-byte big-endian manifest length, UTF-8 JSON {version:1,project:<project envelope>,song:null or {name,type,size}}, followed by exactly size raw audio bytes. Project JSON format remains v3; cue format v4. No ZIP extraction or executable content. 90 MiB manifest, 100 MiB song; IndexedDB 40 entries, 512 MiB logical aggregate. See [production library](production-library.md).

## V0.7.2 production API v3
API v3 preserves v2 media contracts and adds tunnel, laser, grid, orbital, equalizer, nebula, shards, frame, spectrum and glyphs. New fields: accent hex color, x/y -1..2, width/height .05..3, rotation ±360, detail 0..1, reactivity 0..2, motion none/drift/pulse/spin, blend source-over/screen/multiply/lighter. Existing layer limits and pack validation remain. FX definitions now accept shockwave, flare, confetti, scan, impact and focus in addition to the original ten. Project v3/cue v4 envelopes unchanged. Earlier applications reject new types; current version accepts older formats. See [Element Forge](element-forge.md).

## V0.7.3 saga layer and event extensions
API v3 additionally accepts `type: saga`, mode boot/round1/round2/critical/reboot/final/victory/over. Saga pad action `saga` requires an enumerated event and a saga layer in the pack; scene selection resets saga state; actions reconstruct deterministically. Existing v4 cue envelope unchanged. Optional timing metadata in shipped scores is advisory (estimated, bpm, bars, referenceSeconds, scaledSeconds, title, sections); standard cue import reads cues and ignores advisory metadata. No external executable assets or media added. See [saga guide](final-boss-saga.md).

## Transition presets and cue v5
The project object stores `transitionBank`, exactly eight validated entries. Each entry is `{type,label,color,duration,intensity}`. Types: `fade`, `wipe-left`, `wipe-right`, `wipe-up`, `wipe-down`, `iris`, `glitch`, `flash`. Labels are 1–48 characters, colors are six-digit hex, duration is 0.15–6 seconds, and intensity is 0.05–1. A cue snapshots the chosen preset so later preset edits do not change existing choreography:

```json
{"time":24.5,"key":"tr","transition":{"type":"wipe-left","label":"Cyan wipe","color":"#64e4f5","duration":0.9,"intensity":1},"seed":12}
```

The transition renderer uses song-time progress, so playback and seeking reconstruct the same overlay. Cue macros retain transition snapshots. Transition presets can be imported/exported independently as `{version:1,presets:[...]}`. The overlay masks an underlying scene cut; this is not a dual-source dissolve or a true crossfade. No external URLs or executable content are accepted.
