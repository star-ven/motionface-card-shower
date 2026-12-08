# Card shower

A 2.60-second portrait motion study. Warm paper forms tumble through three depth layers while a single sharp card rises into focus, holds for reading, and pitches away near the end.

720 × 1280, 25 fps, 65 frames. The automotive opening is 1080 × 1920, 30 fps, 78 frames.

## Preview and render

Use Node.js 22 or later and npm.

```sh
npm ci
npm run typecheck
npm run studio
npm run render -- CardShower out/reference-study.mp4
npm run render -- EpisodeOpening out/episode-segment.mp4
```

Set `REMOTION_BROWSER_EXECUTABLE` to use a local Chrome installation. Without it, Remotion selects its rendering browser.

## Timing

The hero card arrives during the first 0.49 seconds, drifts gently through 2.13 seconds, and exits over the last 0.47 seconds.

All cards, printed detail, lighting, and shadows are drawn in React and CSS. Both versions have deterministic per-card motion and require no downloaded media.

The studio registrations expose separate reference and episode compositions. The exports carry picture only so the episode can retain its existing narration and audio timing.
