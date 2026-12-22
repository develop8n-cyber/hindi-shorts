# Rules for short.html (HyperFrames)

HyperFrames opens the file in a hidden Chrome, jumps the timeline to every frame (30 per second) and takes a picture of each one. So the picture at any time t must depend ONLY on t. Everything below follows from that.

## The skeleton (copy it from the example, don't invent your own)
- Page size 1080 x 1920. `html, body` fixed to that size, `overflow:hidden`, a background colour set.
- One root element: `<div id="root" data-composition-id="short" data-start="0" data-width="1080" data-height="1920" data-duration="SECONDS" data-fps="30">`.
- GSAP from the CDN: `<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>`.
- 3D toy only: Three.js through the import map in the example (`three@0.160.0`), script `type="module"`.
- `window.__timelines = window.__timelines || {};` near the top, then ONE timeline: `const tl = gsap.timeline({paused:true});`, and at the very end `window.__timelines['short'] = tl;`.
- Make the timeline exactly `data-duration` long (the examples add a driver tween from 0 to the full length).

## Time and motion
- All motion goes on `tl` with a position: `tl.to(el, {..., duration:.5, ease:'power3.out'}, 2.4)`. Never play it, never loop it.
- Canvas or WebGL: draw inside `renderAt(t)`. Call it from the driver tween's `onUpdate` with `tl.time()`, from `window.addEventListener('hf-seek', e => renderAt(e.detail.time))`, and once with `renderAt(0)`.
- Forbidden: `Math.random()` (use the seeded `rng(seed)` from the examples), `Date.now()`, `performance.now()`, `setTimeout`, `setInterval`, `requestAnimationFrame` loops, CSS `animation`/`transition`, autoplaying `<video>`/`<audio>`, GIFs.
- 8-bit: redraw at 12 drawings per second (`Math.floor(t*12)`), it is part of the look.

## Fonts and text
- Google Fonts with `&display=block`, e.g. `<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,800&display=block" rel="stylesheet">`.
- Text drawn into a canvas or a 3D texture: `await document.fonts.load('800 40px "Font Name"')` before drawing.
- 8-bit: use the built-in 5x7 pixel font (`text()` in the example). Capitals only.

## Layout (vertical platforms)
- Safe area for captions and key things: x 80 to 960, y 220 to 1500. The bottom ~400 px and the right ~120 px sit under the platform's buttons and caption.
- Captions: big (60-110 px), bold, short lines, word by word or line by line, a dark shadow so they read on any background.
- Main subject in the middle of the frame and big (at least 40% of the width) in the middle of every beat; the camera may move, but never loses the subject. Captions never cover a face.

## Make it look premium
- The camera always moves: a slow push in or drift during holds, a faster move on each beat. Ease everything (`power2`, `power3`, `back.out(1.7)`, `sine.inOut`), never `linear` for things the eye follows.
- One impact per beat: a quick scale punch (1 -> 1.08 -> 1), a short shake that dies out, a flash or a stamp.
- Transitions between beats: 0.2-0.3 s (a dip to dark, a whip pan, a push through). Never a hard jump.
- Depth: something in front (blurred or dark), the subject, a background. Light and shadow.
- Characters: simple shapes, big heads, clear silhouettes, a small idle motion (breathing, bobbing) that matches what they say or do.

## Fixes (tell the user when they hit one)
| They see | Fix |
|---|---|
| `No composition found ... No index.html` | They left out `-c short.html`. Run `npx hyperframes render -c short.html -o short.mp4`. |
| `'npx' is not recognized` / `command not found` | Node.js isn't installed or the terminal was open before installing. Install Node.js 22 LTS from nodejs.org, close and reopen the terminal. |
| `ffmpeg not found` | Install FFmpeg (Windows: `winget install Gyan.FFmpeg`; Mac: `brew install ffmpeg`), reopen the terminal. |
| Node version error | `node -v` must say 22 or higher. Install the current LTS. |
| Text in a default font | No internet during the render, or the font name is misspelled. |
| Black or empty video, or the render stops with an error | A JavaScript error. Ask them to paste the last 20 lines of the terminal to you, find the cause, give the whole fixed file. |
| The video freezes after a few seconds | The timeline is shorter than `data-duration`. Make both the same. |
| Very slow render | Normal for 3D on older laptops. Add `--quality draft` for a quick test, render the final without it. |

## Licences
HyperFrames: Apache-2.0. GSAP: free standard licence. Three.js: MIT. The examples in this skill are free to use and change.
