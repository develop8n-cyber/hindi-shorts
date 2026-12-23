"""timings.json + script.json -> index.html (deterministic GSAP timeline, 1080x1920, 30 fps).
If custom/short.html exists it is used instead; its token __TIMINGS__ is replaced by the timings JSON."""
import base64, html, json, os, re

T = json.load(open("build/timings.json")); S = json.load(open("script.json", encoding="utf-8"))
if os.path.exists("custom/short.html"):
    # custom scene written by an agent. Tokens: __TIMINGS__, __TOTAL__, __CAPTIONS__ (list from script.json), __GSAP__, __KIT__ (SceneKit), __FONTS__
    b64 = lambda f: base64.b64encode(open(os.path.join("vendor", f), "rb").read()).decode()
    fonts = ("@font-face{font-family:'Noto Sans Devanagari';font-weight:800;src:url(data:font/woff2;base64," + b64("nsd-deva-800.woff2") + ") format('woff2');unicode-range:U+0900-097F,U+200C-200D,U+20B9}"
             "@font-face{font-family:'Noto Sans Devanagari';font-weight:800;src:url(data:font/woff2;base64," + b64("nsd-latin-800.woff2") + ") format('woff2');unicode-range:U+0000-00FF,U+2000-206F,U+20AC}")
    h = open("custom/short.html", encoding="utf-8").read()
    if "SceneKit.init(" not in h or "S.finish()" not in h:
        raise SystemExit("custom/short.html does not use SceneKit. Write scene.json instead (see README) and let tools/make_scene.py generate the scene. Hand-written scenes are not allowed.")
    h = (h.replace("__TIMINGS__", json.dumps(T)).replace("__TOTAL__", str(T["total"])).replace("__FONTS__", fonts)
          .replace("__CAPTIONS__", json.dumps([l.get("caption", l["text"]) for l in S["lines"]], ensure_ascii=False))
          .replace("__KIT__", open("vendor/scenekit.js", encoding="utf-8").read().replace("</script", "<\\/script"))
          .replace("__GSAP__", open("vendor/gsap.min.js", encoding="utf-8").read().replace("</script", "<\\/script")))
    open("index.html", "w", encoding="utf-8").write(h); print("used custom/short.html"); raise SystemExit

if not S.get("mode") == "text":
    raise SystemExit("No scene.json / custom scene found. Add scene.json (see README). Caption-only text mode runs only if script.json has \"mode\": \"text\".")
total = T["total"]
beats = []
for ln, tm in zip(S["lines"], T["lines"]):
    cap = ln.get("caption", ln["text"])
    # *highlight* may sit anywhere, even inside a word or across words; each word = list of (text, highlighted) pieces
    inside, words = False, []
    for tok in cap.split():
        pieces = []
        for j, part in enumerate(tok.split("*")):
            if j > 0: inside = not inside
            if part: pieces.append((part, inside))
        if pieces: words.append(pieces)
    beats.append({"words": words, "start": tm["start"], "end": tm["end"]})
nxt = [b["start"] for b in beats[1:]] + [total]
for b, n in zip(beats, nxt): b["off"] = n

PAL = [("#14213d", "#fca311"), ("#2b2d42", "#ef233c"), ("#003049", "#fcbf49"), ("#22223b", "#4cc9f0")]
def span(pieces, i):
    inner = "".join(f'<i class="h">{html.escape(t)}</i>' if h else html.escape(t) for t, h in pieces)
    return f'<span class="w">{inner}</span>'
body = "".join(f'<div class="beat" id="b{i}">' + "".join(span(w, i) for w in b["words"]) + "</div>" for i, b in enumerate(beats))
title = html.escape(S.get("title", ""))
data = json.dumps({"beats": [{k: v for k, v in b.items() if k != "words"} for b in beats], "total": total, "pal": PAL})
page = """<!doctype html><html lang="hi"><head><meta charset="utf-8"><title>short</title>
<script>__GSAP__</script>
<style>
@font-face{font-family:'Noto Sans Devanagari';font-weight:800;src:url(data:font/woff2;base64,__FDEVA__) format('woff2');unicode-range:U+0900-097F,U+1CD0-1CF9,U+200C-200D,U+20A8,U+20B9,U+25CC,U+A830-A839,U+A8E0-A8FF}
@font-face{font-family:'Noto Sans Devanagari';font-weight:800;src:url(data:font/woff2;base64,__FLATIN__) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2074,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
html,body{margin:0;width:1080px;height:1920px;overflow:hidden;background:#000}
#root{position:relative;width:1080px;height:1920px;overflow:hidden}
#bg{position:absolute;inset:0;background:#14213d}
#stage{position:absolute;inset:0;transform-origin:50% 50%}
.sh{position:absolute;border-radius:50%;opacity:.16}
#tag{position:absolute;left:80px;top:230px;font:800 44px 'Noto Sans Devanagari',sans-serif;color:#fff;opacity:.75}
.beat{position:absolute;left:80px;width:880px;top:460px;height:1000px;display:flex;flex-wrap:wrap;justify-content:center;align-content:center;font:800 96px/1.35 'Noto Sans Devanagari',sans-serif;color:#fff;opacity:0;text-shadow:0 6px 24px rgba(0,0,0,.45)}
.w{display:inline-block;margin:0 .14em;opacity:0}
.w .h{color:var(--acc);font-style:normal}
#bar{position:absolute;left:80px;top:1470px;width:920px;height:10px;background:#fff;opacity:.85;transform-origin:0 50%;border-radius:5px}
</style></head><body>
<div id="root" data-composition-id="short" data-start="0" data-width="1080" data-height="1920" data-duration="__TOTAL__" data-fps="30">
<div id="bg"></div><div id="stage"><div id="shapes"></div><div id="tag">__TITLE__</div>__BODY__</div><div id="bar"></div></div>
<script>
const D=__DATA__;
window.__timelines=window.__timelines||{};
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const r=rng(7), sh=document.getElementById('shapes');
for(let i=0;i<7;i++){const e=document.createElement('div');e.className='sh';const s=180+r()*320;
 e.style.cssText=`width:${s}px;height:${s}px;left:${r()*900}px;top:${200+r()*1300}px;background:#fff`;e.id='s'+i;sh.appendChild(e)}
const tl=gsap.timeline({paused:true});
tl.to({v:0},{v:1,duration:D.total,ease:'none'},0);
tl.fromTo('#bar',{scaleX:0},{scaleX:1,duration:D.total,ease:'none'},0);
for(let i=0;i<7;i++) tl.to('#s'+i,{x:(r()-.5)*500,y:(r()-.5)*500,duration:D.total,ease:'none'},0);
D.beats.forEach((b,i)=>{
 const p=D.pal[i%D.pal.length], el=document.getElementById('b'+i), ws=[...el.querySelectorAll('.w')];
 el.style.setProperty('--acc',p[1]);
 tl.to('#bg',{backgroundColor:p[0],duration:.3,ease:'power2.out'},Math.max(0,b.start-.15));
 tl.fromTo('#stage',{scale:i%2?1.07:1},{scale:i%2?1:1.07,duration:b.off-b.start+.15,ease:'none'},Math.max(0,b.start-.15));
 tl.set(el,{opacity:1},b.start-.05);
 const n=ws.reduce((a,w)=>a+w.textContent.length,0), span=Math.max(.3,b.end-b.start-.35);
 let c=0;
 ws.forEach(w=>{const st=b.start+span*(c/n);c+=w.textContent.length;
  tl.fromTo(w,{opacity:0,y:36,scale:.92},{opacity:1,y:0,scale:1,duration:.22,ease:'power3.out'},st)});
 if(i<D.beats.length-1) tl.to(el,{opacity:0,duration:.18},b.off-.2);
});
window.__timelines['short']=tl;
</script></body></html>"""
page = (page.replace("__TOTAL__", str(total)).replace("__TITLE__", title).replace("__BODY__", body).replace("__DATA__", data))
b64 = lambda f: base64.b64encode(open(os.path.join("vendor", f), "rb").read()).decode()
page = (page.replace("__GSAP__", open("vendor/gsap.min.js", encoding="utf-8").read().replace("</script", "<\\/script"))
        .replace("__FDEVA__", b64("nsd-deva-800.woff2")).replace("__FLATIN__", b64("nsd-latin-800.woff2")))
open("index.html", "w", encoding="utf-8").write(page)
print("wrote index.html", len(page), "bytes,", len(beats), "beats,", total, "s")
