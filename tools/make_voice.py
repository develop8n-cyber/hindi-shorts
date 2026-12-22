"""script.json -> build/voice.wav + build/timings.json (one clip per line, exact start/end times)."""
import json, math, os, sys, urllib.request
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

FPS = 30
BASE = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/"
os.makedirs("models", exist_ok=True); os.makedirs("build", exist_ok=True)
for f in ("kokoro-v1.0.onnx", "voices-v1.0.bin"):
    p = os.path.join("models", f)
    if not os.path.exists(p) or os.path.getsize(p) < 1_000_000:
        print("downloading", f, flush=True); urllib.request.urlretrieve(BASE + f, p)

cfg = json.load(open("script.json", encoding="utf-8"))
lines = cfg["lines"]
if not lines: sys.exit("script.json has no lines")
voice, speed, gap = cfg.get("voice", "hm_omega"), float(cfg.get("speed", 1.0)), float(cfg.get("gap", 0.25))
lead, tail = 0.2, 0.6
k = Kokoro("models/kokoro-v1.0.onnx", "models/voices-v1.0.bin")

SR, chunks, timings, t = None, [], [], lead
for i, ln in enumerate(lines):
    a, sr = k.create(ln["text"], voice=ln.get("voice", voice), speed=float(ln.get("speed", speed)), lang="hi")
    SR = SR or sr
    d = len(a) / sr
    timings.append({"i": i, "start": round(t, 3), "end": round(t + d, 3), "dur": round(d, 3)})
    chunks.append((t, a)); t += d + gap
end = timings[-1]["end"]
total = math.ceil((end + tail) * FPS) / FPS          # video length snapped to the frame grid
audio = np.zeros(int(round(total * SR)), dtype=np.float32)
for st, a in chunks:
    s = int(round(st * SR)); audio[s:s + len(a)] += a[: len(audio) - s]
audio = np.clip(audio, -1, 1)
sf.write("build/voice.wav", audio, SR)
json.dump({"fps": FPS, "total": total, "lines": timings}, open("build/timings.json", "w"), indent=1)
print(f"voice {end:.1f}s speech, video length {total:.2f}s, {len(lines)} beats")
