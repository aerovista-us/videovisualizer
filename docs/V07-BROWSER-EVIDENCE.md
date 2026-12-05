# V0.7 real-browser acceptance evidence
Candidate implementation: 8d727d17030ed70bd21f461fb150104324acf2a4
Environment: NXCore Linux; Node v22.21.0; Chromium headless shell 159.0.8154.6; isolated temporary origin/profile, synthetic eight-second mono WAV at 48 kHz, no actual Final Boss song. Test date: Dec 4 Pacific / Dec 5 UTC 2026.

## Native module tests
All ten tests/*.test.cjs passed under native Node 22. This includes the adapted Canvas/Web Audio double tests; module-level pass does not prove actual rendering/audio by itself.

## Real Chromium run
The committed tests/browser-accept.cjs is the CDP harness executed successfully. It starts an isolated localhost static server on an ephemeral port and creates a fresh browser profile and downloads folder. Requires Node 22 and a compatible installed Chromium binary, with ffprobe recommended. No npm dependencies. Use CHROMIUM_BIN=/path/to/chromium STAGEDECK_ROOT=/path/to/repo node tests/browser-accept.cjs. Set STAGEDECK_NO_SANDBOX=1 only when necessary on an isolated, controlled test host. Never reuse a production browser profile. The script retains synthetic test artifacts in the printed temp evidence directory.

PASS Director boot; real WAV decode and waveform; named save; copy with shared song ID; recovery checkpoint; reload/open restores song/title/cue; stale revision rejection; actual 769606-byte full bundle download; bundle roundtrip; recovery restore as unsaved copy; deletion retains active work/shared song; actual WAV sample decode and audio cue; short capture download; ffprobe video and audio stream inspection; Asset Lab and Pack Workshop boot; zero uncaught browser exceptions.

Actual successful clip: 1,338,858 bytes, WebM VP9 1920x1080 + Opus audio. Stream duration metadata absent; nominal frame-rate metadata not suitable to assert 30fps. No independent proof of sample audibility, latency, frame continuity, long-take stability or OBS. The first capture harness incorrectly searched for file extensions due to a double-escaped regex, although the actual recording existed and ffprobe confirmed both streams. Corrected the matcher and reran successfully (exit code 0; 9.37s). Test artifacts on NXCore in /tmp/stagedeck-browser-uy7QQl/downloads (temporary, not durable public release assets).

## Remaining gate
This is partial real-device acceptance on a headless Linux browser, not Windows operator acceptance. Actual click/drag interactions, sprite PNG exports, full-track sync, 3–5 minute capture, audio mix measurement, OBS, real hardware performance, production rehearsal, and approval remain open. Main remains V0.1; do not promote before V1 scope and release gate completion.
