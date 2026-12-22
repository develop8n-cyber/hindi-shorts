---
name: animate
description: Make an animated Short (YouTube Shorts, Reels, TikTok) as ONE html file that the user renders to an MP4 on their own computer for free with HyperFrames (Node.js + FFmpeg). Three styles - 3D toy, illustrated (flat cartoon), 8-bit pixel. Use when the user asks for an animated short, cartoon, explainer, story video, 3D or pixel animation, or says "animate".
---

# animate: one sentence in, one animated Short out

You write a complete animated vertical video as a single file, `short.html`. The user renders it themselves with one free command. No credits, no video AI, no editing app: the animation is code, and you write all of it.

## 1. Ask once, then build
If something is missing, ask in ONE short message (skip what they already said):
1. The topic in one sentence (a story, a fact, a how-to).
2. The style: **3D toy**, **illustrated** or **8-bit**. If they don't care, pick the one that fits the topic and say which.
3. Length: default 8-15 seconds. Max 30.
4. The on-screen language, if not English.

## 2. Plan the beats (show it in 5 lines, then keep going)
- 3 to 5 beats, 2-4 seconds each. Beat 1 is the hook: something moves in the first 0.3 s and the first caption is on screen by 0.5 s.
- One caption per beat, 8 words or fewer, one or two words highlighted in an accent colour.
- One clear action per beat (something arrives, changes, gets stamped, falls, reveals). The last beat is the payoff.
- Plan the camera for every beat: push in, pull back, pan, orbit. It never stands still.

## 3. Build it from the matching example
- Read ONLY the example for the chosen style: `examples/3d-toy.html`, `examples/illustrated.html` or `examples/8bit.html`. Each is a finished, working 8-second Short ("Paris 1925, a con man sells the Eiffel Tower").
- Keep its skeleton exactly: the head (scripts, fonts), the `#root` div with its data attributes, the paused GSAP timeline, the `renderAt(t)` drawing function where there is one, and the last lines that register the timeline.
- Replace the story, the scenes, the props, the colours and the captions with the user's. Draw everything in code (SVG shapes, canvas pixels, Three.js primitives). No image files.
- Follow every rule in `reference/rules.md`. They are what make the render work.
- Set `data-duration` on `#root` to the real length, and make the timeline exactly that long.

## 4. Check before you hand it over
- [ ] One file named `short.html`, nothing else needed except an internet connection while rendering.
- [ ] `#root` has `data-composition-id="short"`, `data-width="1080"`, `data-height="1920"`, `data-fps="30"`, and the right `data-duration`.
- [ ] `window.__timelines['short'] = tl;` is the last thing the script does, and `tl` is created with `{paused:true}`.
- [ ] No `Math.random`, `Date.now`, `setTimeout`, `setInterval`, `requestAnimationFrame` loops, CSS animations or transitions.
- [ ] Every caption is inside the safe area (see rules) and never covers the main character's face.
- [ ] Something moves in every second of the video.
- [ ] HTML is complete (closing tags, no "..." left in the code).

## 5. Hand it over
Give the file, then tell the user exactly this:
1. Put `short.html` in a new empty folder.
2. Open a terminal in that folder (Windows: click the address bar of the folder, type `cmd`, press Enter. Mac: right-click the folder, "New Terminal at Folder").
3. Run: `npx hyperframes render -c short.html -o short.mp4`
4. The first time it asks to install HyperFrames: type `y`. A few minutes later `short.mp4` is in the folder.

It needs Node.js 22 or newer and FFmpeg installed once (both free). If something fails, see "Fixes" in `reference/rules.md`.

## 6. Changes
When they ask for a change, edit only that part and give the whole updated file again. Keep everything they liked.
