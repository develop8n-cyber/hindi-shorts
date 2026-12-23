"""scene.json + script.json -> custom/short.html (SceneKit). The agent writes only JSON; this script writes and checks the HTML.
Exits with a clear message if anything is wrong, so a bad scene never renders silently."""
import json, os, re, sys

if not os.path.exists("scene.json"):
    print("no scene.json: skipping"); sys.exit(0)
S = json.load(open("scene.json", encoding="utf-8")); L = json.load(open("script.json", encoding="utf-8"))["lines"]
TYPES = {"laptop", "phone", "router", "server", "cloud", "globe", "person", "book", "building", "packet", "check", "wifi", "dot"}
BGS = {"sky", "night", "grid", "warm"}
E = []
def err(m): E.append(m)
def frac(v, where):
    if not isinstance(v, (int, float)) or not 0 <= v <= 1: err(f"{where}: 'at'/'dur' must be a number between 0 and 1 (a fraction of the beat), got {v!r}")
def num(v, lo, hi, where):
    if not isinstance(v, (int, float)) or not lo <= v <= hi: err(f"{where}: must be a number between {lo} and {hi}, got {v!r}")

if S.get("bg", "sky") not in BGS: err(f"bg must be one of {sorted(BGS)}")
beats = S.get("beats", [])
if len(beats) != len(L): err(f"scene.json has {len(beats)} beats but script.json has {len(L)} lines: they must match one to one")
out = []
for i, b in enumerate(beats):
    w = f"beat {i}"; ids = {}; js = []
    actors = b.get("actors", [])
    if len([a for a in actors if a.get("type") != "dot"]) > 5: err(f"{w}: more than 5 actors")
    if len(actors) + len(b.get("texts", [])) == 0: err(f"{w}: empty beat (no actors and no texts)")
    if b.get("step"): js.append(f"b.step({int(b['step'][0])}, {json.dumps(b['step'][1], ensure_ascii=False)});")
    if b.get("sea"): frac(b["sea"].get("at", 0), w + " sea"); js.append(f"b.sea({json.dumps(b['sea'])});")
    for a in actors:
        t, k = a.get("type"), a.get("id")
        if t not in TYPES: err(f"{w}: unknown actor type {t!r}; allowed: {sorted(TYPES)}"); continue
        if not k or not re.fullmatch(r"[A-Za-z0-9_]+", k): err(f"{w}: every actor needs an id with letters/digits/underscore"); continue
        if k in ids: err(f"{w}: duplicate id {k}")
        ids[k] = 1
        num(a.get("x", 540), 80, 1000, f"{w} {k}.x"); num(a.get("y", 500), 200, 900, f"{w} {k}.y"); num(a.get("size", 250), 60, 420, f"{w} {k}.size"); frac(a.get("at", 0), f"{w} {k}")
        o = {q: a[q] for q in ("x", "y", "size", "label", "color", "at") if q in a}
        js.append(f"A.{k} = b.add({json.dumps(t)}, {json.dumps(o, ensure_ascii=False)});")
    for t in b.get("texts", []):
        num(t.get("x", 540), 100, 980, f"{w} text.x"); num(t.get("y", 150), 100, 950, f"{w} text.y"); num(t.get("size", 54), 30, 110, f"{w} text.size"); frac(t.get("at", 0), w + " text")
        o = {q: t[q] for q in ("x", "y", "size", "bg", "color", "at") if q in t}
        js.append(f"b.text({json.dumps(t['text'], ensure_ascii=False)}, {json.dumps(o)});")
    def need(*names):
        for n in names:
            if n not in ids: err(f"{w}: refers to actor id {n!r} which is not in this beat's actors"); return False
        return True
    for l in b.get("links", []):
        frac(l.get("at", 0), w + " link")
        if need(l["from"], l["to"]): js.append(f"b.link(A.{l['from']}, A.{l['to']}, {json.dumps({q: l[q] for q in ('at','dashed','color','dur','width') if q in l})});")
    for m in b.get("moves", []):
        frac(m.get("at", 0), w + " move")
        if need(m["actor"]): js.append(f"b.move(A.{m['actor']}, {json.dumps({q: m[q] for q in ('to','at','dur') if q in m})});")
    for s in b.get("sends", []):
        frac(s.get("at", 0.3), w + " send"); frac(s.get("dur", 0.25), w + " send")
        if need(s["from"], s["to"]): js.append(f"b.send(A.{s['from']}, A.{s['to']}, {json.dumps({q: s[q] for q in ('at','dur','color') if q in s})});")
    for s in b.get("says", []):
        frac(s.get("at", 0.5), w + " say")
        if need(s["actor"]): js.append(f"b.say(A.{s['actor']}, {json.dumps(s['text'], ensure_ascii=False)}, {json.dumps({'at': s.get('at', 0.5)})});")
    for s in b.get("pulses", []):
        frac(s.get("at", 0.5), w + " pulse")
        if need(s["actor"]): js.append(f"b.pulse(A.{s['actor']}, {json.dumps({'at': s.get('at', 0.5)})});")
    out.append(f"S.beat({i}, b => {{ const A = {{}};\n  " + "\n  ".join(js) + "\n});")
if E:
    print("SCENE ERRORS (fix scene.json):"); [print(" -", e) for e in E]; sys.exit(1)
html = """<!doctype html><html lang="hi"><head><meta charset="utf-8"><title>scene</title>
<script>__GSAP__</script>
<script>__KIT__</script>
<style>__FONTS__
html,body{margin:0;width:1080px;height:1920px;overflow:hidden;background:#000}
#root{position:relative;width:1080px;height:1920px;overflow:hidden}
</style></head><body>
<div id="root" data-composition-id="short" data-start="0" data-width="1080" data-height="1920" data-duration="__TOTAL__" data-fps="30"></div>
<script>
const T = __TIMINGS__;
const S = SceneKit.init(T, { captions: __CAPTIONS__, bg: %s });
%s
S.finish();
</script></body></html>""" % (json.dumps(S.get("bg", "sky")), "\n".join(out))
os.makedirs("custom", exist_ok=True); open("custom/short.html", "w", encoding="utf-8").write(html)
print(f"scene.json OK: {len(beats)} beats -> custom/short.html")
