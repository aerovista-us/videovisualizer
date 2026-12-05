# Operator guide — StageDeck V0.5

## Launch and setup
Clone the candidate branch and serve it as described in the README. Desktop Chromium is the first acceptance target (Windows Edge/Chrome); browser support is not yet certified. Use the same localhost origin/port to retain the local library. Keep browser tab active. Ensure disk space for recordings and save backups before switching songs/themes. A music file is never included by default.

## First music video — Final Boss
1. Open Director (index.html), choose Built-in themes / arcade and Final Boss / arcade.
2. Set title/artist, fighter names, P1/P2 rigs, arena, camera, colors and intensity. Defaults: Rogue vs Founder, rooftop, 144 BPM; BPM is a starting estimate, not verified from audio.
3. Load your final MP3/WAV (browser codec dependent). Check duration and waveform; use the seek slider or timeline to verify sound. Silent rehearsal works without audio.
4. Set BPM and beat offset (seconds), grid 1, 1/2 or 1/4 beat. Enable Snap only if it aligns to the actual track. Reduced flash/motion are on by default; they reduce rather than eliminate risk.
5. Press Record effects near Play, then play and perform the keys below. Existing automatic cues continue while recording if Auto-play is enabled. Finish effect take to stop adding cues without stopping music; Reset and Play to replay. Use short practice runs.
6. Edit timestamps directly in the cue list; delete mistakes, undo last recorded cue, seek and replay. Demo cues are example timings, not synchronized to the finished Final Boss song.
7. Save project and export cues; retain song file with them. For reuse of settings alone, export the FX bank or pack where applicable.
8. Finish effect take, reset to beginning, record stage, then press Play. Finish recording at desired end. Inspect the downloaded file for audio, picture, sync and duration. Disable looping for final capture.
9. If browser capture fails, use OBS clean fullscreen or Program Window. The popup is a silent mirror; route music audio separately. Avoid double-recording the same audio. Do not assume popup/OBS behavior works until tested.

## Keyboard reference

| Key | Legacy production action | Key | Legacy production action |
|---|---|---|---|
| 1 | Intro / New Challenger | 2 | Round 1 |
| 3 | Round 2 | 4 | Final Round |
| 5 | Fight | 6 | Perfect |
| 7 | K.O. | 8 | You Win |
| Q | Player 1 hit | W | Player 2 hit |
| E | Counter | R | Combo |
| T | Super | Y | Glitch |
| A | Bass drop | S | Shake |
| D | Flash | G | Rain |
| H | HUD | J | Boss entrance |
| Z | AERO! | X | VISTA! |
| C | Vision Takes Flight | V | Game Over |
| B | Next arena | N | Camera |
| K | Kick | U | Projectile |
| I | Guard | O | Dash |
| L | Finisher | P | Boss portrait |

Special moves follow last attacking side (default P2). Q/W select it by attacking. Declarative packs redefine these labels/actions and disable unassigned keys. These are visual events, not game sounds.

| Control | Function |
|---|---|
| Space | Play/pause (outside input/button focus) |
| F | Clean stage fullscreen |
| Esc | Exit fullscreen |
| Backspace | Reset visuals (not delete cue list) |
| M | Mute song |
| Shift+physical digits 1–8 | Universal FX slots |
| Mouse/touch | On-screen pads; timeline click seek |

Default FX bank slots: 1 lightning; 2 shake; 3 smoke; 4 glitch; 5 distortion; 6 sparks; 7 title; 8 wipe. Edit slot type, label, color, duration, intensity, title text, then Apply slot. FX recorded earlier retain their own parameter snapshot. Paused FX auditions run on wall clock; song playback and replay use song time.

## Use another song
Save prior project first. Choose one of the five built-ins or import a validated pack JSON. Changing production clears cues after confirmation; it does not automatically translate old actions to a new theme. Set song metadata, load new audio, reset or clear prior cues as appropriate. Opening a project unloads the prior song: reload its matching audio. Imported packs may persist in browser storage; session-only warnings mean export before closing.

## Design your own pack
Open Pack Workshop. Clone a template, use a unique pack ID, update name/version, edit scenes and layers. Add procedural layers or import PNG/JPEG/WebP to the embedded media library. Add image/sprite/kinetic layer; configure center position, size, opacity, rotation, fit, motion and blend. For an Asset Lab eight-frame strip use 8 columns, 1 row, 8 frames. Choose visible layers and their order for each scene. Assign allowed key, label, action, target index or caption. Rehearse in preview. Export the JSON and import in Director. Workshop drafts are lost on reload unless exported. A new custom ID prevents collision with installed packs.

## Asset Lab
Select fighter, arena, move, facing and view mode. Export fighter (transparent PNG), sprite strip (eight horizontal frames), arena, composed scene or manifest. To reuse the strip, import it in Workshop; if it exceeds raster limits, downscale while preserving equal cells. Exported assets are original procedural graphics, not proprietary game characters or audio.

## Recommended file organization (operator convention)
```text
EchoVerse/StageDeck/Final-Boss/
  audio/final-boss-master.wav
  project/final-boss-take-001.json
  cues/final-boss-take-001.json
  packs/custom-arcade.stagepack.json
  fx/final-boss.stagefx.json
  media/
  renders/
  evidence/
```
Use dated take versions; do not overwrite the only copy. Store media and source audio locally or in an approved AV workspace. Browser library is convenience storage, not backup or account sync.

## Troubleshooting
| Symptom | Action |
|---|---|
| Blank page | Use static HTTP; verify all assets JS files load; inspect Console/Network |
| No music | Load song, check mute, play from user click, try browser-supported format |
| No waveform | Audio decoder or >100 MiB analysis limit; playback may still work |
| Pack rejected | Verify API, unique ID, valid JSON, allowed assets, correct sprite grid |
| Pack doesn't persist | Export JSON; localStorage capped at 2 MiB serialized library, storage may be unavailable |
| Can't play/capture | Check media readiness and decode errors; correct invalid sprite dimensions or use another pack |
| Keys don't respond | Click outside text/select inputs; use actual Shift+digit keys for FX |
| Wrong cues | Confirm correct pack/version and song; use original project; leave Auto-play enabled to replay existing cues |
| Program popup blocked | Allow popup, use fullscreen instead; popup has no audio |
| Video export fails | Keep tab active, stop capture, test supported browser/codec, use OBS as fallback |
| Video missing sound | Confirm audio loaded before recording; check captured audio track; separate OBS audio routing |
| Lost Workshop draft | Only previously exported files can be recovered; no automatic draft storage |

No finished master audio or commercial game effects are included. Keep samples/artwork rights records when later adding your own media.

## Direct timeline authoring
See [timeline authoring](timeline-authoring.md) for click-to-place, repeat on beat, selection, dragging and per-cue FX editing. Pause and disarm, add scheduled cues, then Reset and Play with Auto-play cues enabled.

## Live effect recording (V0.7.1)
Press **Record effects** near Play or above the timeline, before or during playback (Shift+R also toggles). While the song plays, every manual production pad/key, universal FX pad/Shift+digit, sample pad or Fire selected now action is immediately heard/seen and added at the current song time. Paused presses audition only. The recording panel shows active/ready state, new cue count and last captured timestamp. Auto-play cues stays independent; leave it enabled for overdubbing on top of earlier cues. The new cue is suppressed only on its current playback pass, including future-snapped timestamps and after finishing a take, so it cannot fire twice. Explicit seek/reset/loop clears pass suppression. Reset and natural song end finish the take; a loop starts ordinary replay, not another recording pass. Pause leaves the take ready; resume continues recording. Finish effect take leaves playback running. Manual timeline placement, drag and destructive edits still require pause/disarm. No project or cue format change. Video recording is separate and can run simultaneously. Existing saved FX/sample snapshots retained. Save library or export project when finished.
