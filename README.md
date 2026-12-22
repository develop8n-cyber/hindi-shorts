# Hinglish animated shorts, rendered free on GitHub
Two modes, same pipeline (voice -> timings -> render -> merge -> sync check):
1. TEXT MODE (no custom scene): kinetic captions only. This is just a fallback / test.
2. SCENE MODE: an agent writes `custom/short.html`, a real 2D / 3D animated scene (characters, objects, environment)
   timed to the voice. Rules and examples: `skills/animate/` (SKILL.md, reference/rules.md, examples/*.html).

script.json: each line = one beat. `text` = what the voice says (write it in Devanagari so the Hindi voice reads it well),
`caption` = what is shown on screen (Hinglish in Roman letters is fine), `*word*` = highlight.
No length limit. Longer scripts just take longer to render.

Tokens usable inside custom/short.html:
  __TIMINGS__  JSON {"fps":30,"total":SECONDS,"lines":[{"i","start","end","dur"}...]}   (read with: const T = __TIMINGS__;)
  __TOTAL__    video length in seconds (use it for data-duration)
  __GSAP__     put inside <script>__GSAP__</script> (animation library, bundled)
  __FONTS__    put inside <style>__FONTS__</style> (Devanagari + Latin font 'Noto Sans Devanagari', weight 800, bundled)
Scenes must never hardcode times: derive every beat from T.lines[i].start / .end so the video follows the voice.
Three.js scenes (3D toy): the page cannot load libraries from the internet reliably, so vendor the file into the repo and import it by relative path.

Run: commit + push. The Action starts by itself. Actions > latest run > Artifacts > final-short.
Voices: hm_omega, hm_psi (male), hf_alpha, hf_beta (female).
