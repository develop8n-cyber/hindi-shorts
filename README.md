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

## How a video is made: script.json + scene.json (agents write ONLY these two JSON files)
Never write HTML. `tools/make_scene.py` turns scene.json into the scene and rejects anything invalid with a clear message.

script.json lines: {"text": spoken Devanagari, "caption": Hinglish on screen with *stars* on key words}
scene.json = {"bg": "sky|night|grid|warm", "beats": [ one object per script line, same order ]}
Each beat can have (all optional except it must not be empty):
  "step": [1, "title"]
  "actors": [{"id":"me","type":"laptop","x":240,"y":560,"size":250,"label":"Aap","color":"#38bdf8","at":0.0}]
      types: laptop phone router server cloud globe person book building packet check wifi dot
      x 80-1000, y 200-900, max 5 actors (dots do not count)
  "texts":  [{"text":"www.example.com","x":330,"y":330,"size":46,"bg":"#fff","at":0.2}]
  "links":  [{"from":"me","to":"web","at":0.5,"dashed":true,"color":"#fff"}]
  "sends":  [{"from":"me","to":"web","at":0.65,"dur":0.3,"color":"#22c55e"}]   a data packet travels from -> to
  "moves":  [{"actor":"me","to":[500,500],"at":0.3,"dur":0.3}]
  "says":   [{"actor":"dns","text":"93.184.216.34","at":0.58}]
  "pulses": [{"actor":"ok","at":0.7}]
  "sea":    {"y":640,"at":0.05}
Every "at" and "dur" is a FRACTION 0-1 of that beat's voice line. An actor must be listed in the same beat before it is linked or sent.
Look at the existing scene.json: copy its style. Sizes: 230-260 for normal icons, up to 360 for one hero object.
Caption-only text mode runs only if script.json contains "mode": "text".
