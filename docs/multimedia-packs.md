# Multimedia production packs — API v2 preview

Existing API v1 packs remain valid. API v2 adds an `assets` array of embedded raster data URLs, and image, sprite and kinetic text layer types. The Workshop upgrades a draft to API v2 when media or kinetic text is added. Export JSON, then import into StageDeck. No executable plugin code or remote URLs are accepted. PNG/JPEG/WebP only; SVG, GIF, video and audio samples are not accepted by this version.

## Authoring
Import raster media in Workshop, add an image or sprite layer, then choose the asset and set center X/Y and width/height as fractions of the stage. Use fit (contain, cover, stretch), rotation, opacity, speed, motion (none, drift, pulse, spin), and blend (source-over, screen, multiply, lighter). For sprites set columns, rows, frames, FPS, and loop/pingpong/once playback. Asset Lab's 8-frame horizontal sprite strip is compatible with the default 8×1 grid. All sprite timing is derived from song time, including seek/replay. Layer order is editable per scene. Kinetic text supports positioning, rotation, font size, motion and blend. Media stays in the exported manifest and in saved project files.

## Boundaries
8 MiB pack file cap, 12 assets, 6 MiB combined encoded raster data, 8192 pixels max per dimension and 32 million decoded pixels total. Decoding uses browser image support and checks grid divisibility. Media decode failure blocks playback/recording until resolved. Browser storage retains its existing 2 MiB library cap; previously saved packs and other fitting packs are retained when large packs become session-only. Export the pack/project as a backup. These are not complete archive bundles yet. Video loops, sample audio, timed transitions, separate preview/program buses and real recording acceptance remain pending. No new external dependencies.

## Sample production
Neon Transit is a built-in portable API v2 pack with an original low-resolution pixel skyline, a transparent eight-frame energy sprite, and kinetic typography. It demonstrates all three new layer types. The included art is intentionally stylized pixel art, not photographic footage.
