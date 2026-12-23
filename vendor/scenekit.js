/* SceneKit: ready-made 2D explainer parts for HyperFrames. Needs gsap. Everything is timed from the voice timings.
   Usage in custom/short.html:  const S = SceneKit.init(__TIMINGS__, {captions: __CAPTIONS__, bg: 'sky'});
   S.beat(0, b => { b.step(1,'Title'); const a=b.add('laptop',{x:250,y:500,label:'Aap'}); ... });  ...  S.finish();
   Stage is 1080 x 1000 (x 0-1080, y 0-1000). All "at"/"dur" values are FRACTIONS (0-1) of the beat's voice line. */
(function () {
  const PAL = { ink: '#0f172a', blue: '#3b82f6', sky: '#38bdf8', teal: '#14b8a6', orange: '#f59e0b', red: '#ef4444', purple: '#8b5cf6', green: '#22c55e', yellow: '#facc15', white: '#ffffff' };
  const SV = (s) => '<svg viewBox="0 0 200 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
  const ICONS = {
    laptop: (c) => SV('<rect x="30" y="45" width="140" height="95" rx="10" fill="#1e293b"/><rect x="40" y="55" width="120" height="75" rx="5" fill="' + c + '"/><circle cx="100" cy="92" r="16" fill="#fff" opacity=".35"/><path d="M12 150 H188 L174 168 H26 Z" fill="#cbd5e1"/><rect x="84" y="150" width="32" height="5" rx="2" fill="#94a3b8"/>'),
    phone: (c) => SV('<rect x="58" y="14" width="84" height="172" rx="16" fill="#1e293b"/><rect x="67" y="34" width="66" height="124" rx="6" fill="' + c + '"/><circle cx="100" cy="171" r="5" fill="#64748b"/>'),
    router: (c) => SV('<line x1="62" y1="115" x2="40" y2="45" stroke="#e2e8f0" stroke-width="9" stroke-linecap="round"/><line x1="138" y1="115" x2="160" y2="45" stroke="#e2e8f0" stroke-width="9" stroke-linecap="round"/><rect x="20" y="112" width="160" height="58" rx="14" fill="' + c + '"/><circle cx="60" cy="141" r="7" fill="#fef9c3"/><circle cx="88" cy="141" r="7" fill="#fff"/><circle cx="116" cy="141" r="7" fill="#fff"/><rect x="138" y="135" width="30" height="12" rx="6" fill="#0f172a" opacity=".35"/>'),
    server: (c) => SV([25, 78, 131].map((y, i) => '<rect x="30" y="' + y + '" width="140" height="44" rx="9" fill="#1e293b" stroke="' + c + '" stroke-width="5"/><circle cx="55" cy="' + (y + 22) + '" r="7" fill="' + c + '"/><rect x="80" y="' + (y + 17) + '" width="70" height="10" rx="5" fill="' + c + '" opacity=".5"/>').join('')),
    cloud: (c) => SV('<circle cx="68" cy="112" r="36" fill="' + c + '"/><circle cx="108" cy="86" r="46" fill="' + c + '"/><circle cx="150" cy="116" r="32" fill="' + c + '"/><rect x="40" y="112" width="140" height="38" rx="19" fill="' + c + '"/>'),
    globe: (c) => SV('<circle cx="100" cy="100" r="76" fill="' + c + '"/><g fill="none" stroke="#fff" stroke-width="5" opacity=".85"><ellipse cx="100" cy="100" rx="34" ry="76"/><line x1="24" y1="100" x2="176" y2="100"/><path d="M34 62 Q100 82 166 62"/><path d="M34 138 Q100 118 166 138"/></g>'),
    person: (c) => SV('<path d="M36 186 Q36 118 100 118 Q164 118 164 186 Z" fill="' + c + '"/><circle cx="100" cy="68" r="34" fill="#fcd5b5"/><path d="M66 64 Q68 28 100 28 Q132 28 134 64 Q116 46 66 64 Z" fill="#1e293b"/><circle cx="88" cy="72" r="4" fill="#1e293b"/><circle cx="112" cy="72" r="4" fill="#1e293b"/><path d="M88 88 Q100 98 112 88" stroke="#1e293b" stroke-width="4" fill="none" stroke-linecap="round"/>'),
    book: (c) => SV('<rect x="38" y="24" width="124" height="152" rx="12" fill="' + c + '"/><rect x="38" y="24" width="20" height="152" rx="8" fill="#000" opacity=".25"/><g stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".9"><line x1="76" y1="62" x2="144" y2="62"/><line x1="76" y1="88" x2="144" y2="88"/><line x1="76" y1="114" x2="130" y2="114"/></g>'),
    building: (c) => SV('<line x1="100" y1="22" x2="100" y2="62" stroke="#e2e8f0" stroke-width="7"/><circle cx="100" cy="20" r="9" fill="#fef08a"/><rect x="42" y="62" width="116" height="118" rx="8" fill="' + c + '"/><g fill="#fff" opacity=".85"><rect x="60" y="82" width="24" height="22" rx="3"/><rect x="116" y="82" width="24" height="22" rx="3"/><rect x="60" y="120" width="24" height="22" rx="3"/><rect x="116" y="120" width="24" height="22" rx="3"/></g><rect x="88" y="146" width="24" height="34" rx="3" fill="#0f172a" opacity=".4"/>'),
    packet: (c) => SV('<rect x="24" y="48" width="152" height="104" rx="14" fill="' + c + '"/><path d="M30 58 L100 112 L170 58" fill="none" stroke="#7c5a00" stroke-width="7" stroke-linejoin="round" opacity=".55"/>'),
    check: (c) => SV('<circle cx="100" cy="100" r="80" fill="' + c + '"/><path d="M58 102 L88 132 L144 70" fill="none" stroke="#fff" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>'),
    wifi: (c) => SV('<g fill="none" stroke="' + c + '" stroke-width="13" stroke-linecap="round"><path d="M30 80 Q100 20 170 80"/><path d="M55 110 Q100 70 145 110"/></g><circle cx="100" cy="144" r="13" fill="' + c + '"/>'),
    dot: (c) => SV('<circle cx="100" cy="100" r="46" fill="' + c + '"/>'),
  };
  const DEF = { laptop: PAL.sky, phone: PAL.sky, router: PAL.orange, server: PAL.green, cloud: '#e0f2fe', globe: PAL.blue, person: PAL.blue, book: PAL.purple, building: PAL.red, packet: PAL.yellow, check: PAL.green, wifi: '#ffffff', dot: '#ffffff' };
  const CSS = '#root{font-family:"Noto Sans Devanagari",sans-serif}.sk-bg,.sk-stage,.sk-caps{position:absolute;left:0;top:0}.sk-bg{width:1080px;height:1920px;overflow:hidden}' +
    '.sk-stage{top:250px;width:1080px;height:1000px;transform-origin:50% 50%}.sk-caps{width:1080px;height:1920px;pointer-events:none}.sk-abs{position:absolute;left:0;top:0}' +
    '.sk-lab{position:absolute;left:50%;top:100%;transform:translateX(-50%);margin-top:6px;white-space:nowrap;font-weight:800;font-size:46px;color:#fff;text-shadow:0 3px 12px rgba(0,0,0,.5)}' +
    '.sk-cap{position:absolute;left:70px;width:940px;top:1330px;min-height:180px;display:flex;flex-wrap:wrap;justify-content:center;align-content:center;padding:26px 30px;box-sizing:border-box;border-radius:44px;background:rgba(8,15,40,.72);font-weight:800;font-size:68px;line-height:1.3;color:#fff}' +
    '.sk-w{display:inline-block;margin:0 .12em;opacity:0}.sk-w i{font-style:normal;color:#fcd34d}' +
    '.sk-txt{position:absolute;left:0;top:0;white-space:nowrap;font-weight:800;color:#fff;text-shadow:0 3px 14px rgba(0,0,0,.45)}' +
    '.sk-chip{position:absolute;left:0;top:30px;white-space:nowrap;padding:12px 34px;border-radius:999px;background:#fff;color:#0f172a;font-weight:800;font-size:44px}' +
    '.sk-bub{position:absolute;left:0;top:0;white-space:nowrap;padding:14px 28px;border-radius:26px;background:#fff;color:#0f172a;font-weight:800;font-size:40px}' +
    '.sk-bar{position:absolute;left:70px;top:1730px;width:940px;height:10px;border-radius:5px;background:#fff;opacity:.8;transform-origin:0 50%}';

  function rng(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function mk(tag, cls, parent, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; if (parent) parent.appendChild(e); return e; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  function init(T, opt) {
    opt = opt || {};
    const st = mk('style', null, document.head, CSS);
    const root = document.getElementById('root');
    const total = T.total, tl = gsap.timeline({ paused: true });
    const R = rng(11);
    const bgEl = mk('div', 'sk-bg', root), stage = mk('div', 'sk-stage', root), capL = mk('div', 'sk-caps', root);
    tl.to({ v: 0 }, { v: 1, duration: total, ease: 'none' }, 0);
    const bar = mk('div', 'sk-bar', root);
    tl.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: total, ease: 'none', immediateRender: false }, 0);

    // ---------- backgrounds ----------
    const bgName = opt.bg || 'sky';
    const drift = (e, dx) => tl.fromTo(e, { x: 0 }, { x: dx, duration: total, ease: 'none', immediateRender: false }, 0);
    if (bgName === 'night') {
      bgEl.style.background = 'linear-gradient(180deg,#050816 0%,#14124a 55%,#2a1a6b 100%)';
      for (let i = 0; i < 60; i++) { const s = 3 + R() * 5, e = mk('div', 'sk-abs', bgEl); e.style.cssText += 'width:' + s + 'px;height:' + s + 'px;border-radius:50%;background:#fff;left:' + (R() * 1070) + 'px;top:' + (R() * 1500) + 'px'; const d = 0.8 + R() * 1.6; tl.fromTo(e, { opacity: 0.2 }, { opacity: 1, duration: d, yoyo: true, repeat: Math.max(1, Math.floor(total / d)), ease: 'sine.inOut', immediateRender: false }, 0); }
      const moon = mk('div', 'sk-abs', bgEl); moon.style.cssText += 'left:800px;top:130px;width:150px;height:150px;border-radius:50%;background:#fef9c3;box-shadow:0 0 80px #fde68a';
    } else if (bgName === 'grid') {
      bgEl.style.background = 'linear-gradient(180deg,#022c3a 0%,#064e5f 60%,#0b7285 100%)';
      const g = mk('div', 'sk-abs', bgEl); g.style.cssText += 'width:1080px;height:1920px;background-image:linear-gradient(rgba(255,255,255,.10) 2px,transparent 2px),linear-gradient(90deg,rgba(255,255,255,.10) 2px,transparent 2px);background-size:90px 90px';
      tl.fromTo(g, { backgroundPositionY: '0px' }, { backgroundPositionY: '180px', duration: total, ease: 'none', immediateRender: false }, 0);
      for (let i = 0; i < 5; i++) { const s = 160 + R() * 260, e = mk('div', 'sk-abs', bgEl); e.style.cssText += 'width:' + s + 'px;height:' + s + 'px;border-radius:50%;background:rgba(45,212,191,.16);left:' + (R() * 900) + 'px;top:' + (R() * 1500) + 'px'; drift(e, (R() - .5) * 300); }
    } else if (bgName === 'warm') {
      bgEl.style.background = 'linear-gradient(180deg,#7c2d12 0%,#ea580c 55%,#fbbf24 100%)';
      const sun = mk('div', 'sk-abs', bgEl); sun.style.cssText += 'left:340px;top:1040px;width:400px;height:400px;border-radius:50%;background:#fef3c7;box-shadow:0 0 120px #fde68a'; tl.fromTo(sun, { y: 0 }, { y: -160, duration: total, ease: 'none', immediateRender: false }, 0);
      [['#7c2d12', 1560, -200], ['#9a3412', 1640, 200]].forEach(function (h) { const e = mk('div', 'sk-abs', bgEl); e.style.cssText += 'left:' + h[2] + 'px;top:' + h[1] + 'px;width:1000px;height:600px;border-radius:50%;background:' + h[0]; });
    } else {
      bgEl.style.background = 'linear-gradient(180deg,#0b1d4d 0%,#1d4ed8 45%,#7dd3fc 100%)';
      for (let i = 0; i < 7; i++) { const x = R() * 1000 - 100, y = 80 + R() * 1250, s = 0.7 + R() * 0.9, e = mk('div', 'sk-abs', bgEl); e.style.cssText += 'left:' + x + 'px;top:' + y + 'px;width:' + (220 * s) + 'px;height:' + (90 * s) + 'px;opacity:' + (0.35 + R() * 0.4);
        e.innerHTML = '<div style="position:absolute;left:0;top:30%;width:100%;height:70%;border-radius:999px;background:#fff"></div><div style="position:absolute;left:18%;top:0;width:40%;height:80%;border-radius:50%;background:#fff"></div><div style="position:absolute;left:44%;top:8%;width:32%;height:64%;border-radius:50%;background:#fff"></div>'; drift(e, 140 + R() * 220); }
      [['#0a1a45', 1620, -260], ['#0e2a6e', 1700, 240]].forEach(function (h) { const e = mk('div', 'sk-abs', bgEl); e.style.cssText += 'left:' + h[2] + 'px;top:' + h[1] + 'px;width:1100px;height:600px;border-radius:50%;background:' + h[0]; });
    }

    const used = [];
    function beat(i, fn) {
      const L = T.lines[i]; if (!L) return;
      const s = L.start, len = Math.max(0.5, L.dur), off = (i < T.lines.length - 1) ? T.lines[i + 1].start : total;
      const tt = (f) => s + Math.max(0, Math.min(1, f == null ? 0 : f)) * len;
      const bs = mk('div', 'sk-abs', stage), bc = mk('div', 'sk-abs', capL);
      [bs, bc].forEach(function (e) { e.style.width = '100%'; e.style.height = '100%'; gsap.set(e, { opacity: 0 }); });
      const t0 = i === 0 ? 0 : s - 0.1;
      tl.fromTo([bs, bc], { opacity: 0 }, { opacity: 1, duration: 0.2, ease: 'none', immediateRender: false }, t0);
      if (i < T.lines.length - 1) tl.to([bs, bc], { opacity: 0, duration: 0.18, ease: 'none', immediateRender: false }, off - 0.22);
      const alt = i % 2;
      tl.fromTo(stage, { scale: alt ? 1.06 : 1 }, { scale: alt ? 1 : 1.06, duration: (off - s) + 0.3, ease: 'none', immediateRender: false }, Math.max(0, s - 0.1));
      // caption (word by word)
      const cap = (opt.captions && opt.captions[i]) || '';
      if (cap) {
        const c = mk('div', 'sk-cap', bc), words = []; let inside = false;
        cap.split(/\s+/).filter(Boolean).forEach(function (tok) {
          let html = ''; tok.split('*').forEach(function (part, j) { if (j > 0) inside = !inside; if (part) html += inside ? '<i>' + esc(part) + '</i>' : esc(part); });
          if (html) words.push(mk('span', 'sk-w', c, html));
        });
        const n = words.reduce(function (a, w) { return a + w.textContent.length; }, 0) || 1; let acc = 0;
        words.forEach(function (w) { const at = s + 0.1 + (len * 0.7) * (acc / n); acc += w.textContent.length; tl.fromTo(w, { opacity: 0, y: 24, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: 0.2, ease: 'power3.out', immediateRender: false }, at); });
      }
      const B = {};
      B.step = function (n, text) { const c = mk('div', 'sk-chip', bs, '<span style="color:#2563eb">STEP ' + n + '</span> · ' + esc(text)); gsap.set(c, { x: 540, xPercent: -50 }); tl.fromTo(c, { y: -40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: 'back.out(1.7)', immediateRender: false }, tt(0)); };
      B.add = function (type, o) {
        o = o || {}; const size = (o.size || 250) * (type === 'dot' ? 0.2 : 1), a = { x: o.x == null ? 540 : o.x, y: o.y == null ? 500 : o.y, size: size };
        const e = mk('div', 'sk-abs', bs, ICONS[type](o.color || DEF[type] || PAL.blue)); e.style.width = size + 'px'; e.style.height = size + 'px';
        if (o.label) mk('div', 'sk-lab', e, esc(o.label));
        a.el = e; gsap.set(e, { x: a.x, y: a.y, xPercent: -50, yPercent: -50, opacity: 0, scale: 0.5 });
        tl.fromTo(e, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(1.8)', immediateRender: false }, tt(o.at)); return a;
      };
      B.text = function (str, o) {
        o = o || {}; const e = mk('div', 'sk-txt', bs, esc(str)); e.style.fontSize = (o.size || 54) + 'px'; if (o.color) e.style.color = o.color;
        if (o.bg) { e.style.background = o.bg; e.style.padding = '10px 26px'; e.style.borderRadius = '20px'; e.style.color = o.color || '#0f172a'; e.style.textShadow = 'none'; }
        gsap.set(e, { x: o.x == null ? 540 : o.x, y: o.y == null ? 150 : o.y, xPercent: -50, yPercent: -50, opacity: 0 });
        tl.fromTo(e, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.3, ease: 'power3.out', immediateRender: false }, tt(o.at)); return { el: e };
      };
      B.move = function (a, o) { const to = o.to, d = Math.max(0.2, (o.dur || 0.25) * len); tl.fromTo(a.el, { x: a.x, y: a.y }, { x: to[0], y: to[1], duration: d, ease: 'power2.inOut', immediateRender: false }, tt(o.at)); a.x = to[0]; a.y = to[1]; };
      B.link = function (a, b, o) {
        o = o || {}; const dx = b.x - a.x, dy = b.y - a.y, dist = Math.hypot(dx, dy), ang = Math.atan2(dy, dx) * 180 / Math.PI;
        const e = mk('div', 'sk-abs', bs); e.style.width = dist + 'px'; e.style.height = (o.width || 10) + 'px'; e.style.borderRadius = '6px';
        e.style.background = o.dashed ? 'repeating-linear-gradient(90deg,' + (o.color || '#fff') + ' 0 26px,transparent 26px 46px)' : (o.color || '#fff'); e.style.opacity = '0';
        gsap.set(e, { x: a.x, y: a.y, yPercent: -50, rotation: ang, transformOrigin: '0 50%', scaleX: 0 });
        tl.fromTo(e, { scaleX: 0, opacity: 0.9 }, { scaleX: 1, opacity: 0.9, duration: Math.max(0.25, (o.dur || 0.2) * len), ease: 'power2.out', immediateRender: false }, tt(o.at)); return { el: e };
      };
      B.send = function (a, b, o) {
        o = o || {}; const e = mk('div', 'sk-abs', bs, ICONS.packet(o.color || PAL.yellow)); e.style.width = '84px'; e.style.height = '84px';
        gsap.set(e, { x: a.x, y: a.y, xPercent: -50, yPercent: -50, opacity: 0, scale: 0.6 });
        const t = tt(o.at == null ? 0.3 : o.at), d = Math.max(0.35, (o.dur || 0.25) * len);
        tl.fromTo(e, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.15, ease: 'power2.out', immediateRender: false }, t);
        tl.fromTo(e, { x: a.x, y: a.y }, { x: b.x, y: b.y, duration: d, ease: 'power1.inOut', immediateRender: false }, t);
        tl.to(e, { opacity: 0, scale: 0.4, duration: 0.15, ease: 'power2.in', immediateRender: false }, t + d);
      };
      B.say = function (a, str, o) {
        o = o || {}; const e = mk('div', 'sk-bub', bs, esc(str)); gsap.set(e, { x: a.x, y: a.y - a.size * 0.85, xPercent: -50, yPercent: -100, opacity: 0 });
        tl.fromTo(e, { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(1.7)', immediateRender: false }, tt(o.at == null ? 0.5 : o.at));
      };
      B.pulse = function (a, o) { const t = tt(o && o.at); tl.to(a.el, { scale: 1.25, duration: 0.18, ease: 'power2.out', immediateRender: false }, t); tl.to(a.el, { scale: 1, duration: 0.25, ease: 'power2.in', immediateRender: false }, t + 0.18); };
      B.sea = function (o) {
        o = o || {}; const top = o.y || 640, e = mk('div', 'sk-abs', bs, '<svg viewBox="0 0 1080 360" width="1080" height="360"><rect width="1080" height="360" fill="#0369a1"/><path d="M0 40 Q135 0 270 40 T540 40 T810 40 T1080 40 V0 H0 Z" fill="#0ea5e9"/><g fill="none" stroke="#7dd3fc" stroke-width="5" opacity=".55"><path d="M60 120 Q110 95 160 120 T260 120"/><path d="M520 170 Q570 145 620 170 T720 170"/><path d="M820 100 Q870 75 920 100 T1020 100"/><path d="M200 240 Q250 215 300 240 T400 240"/></g></svg>');
        gsap.set(e, { x: 0, y: top, opacity: 0 }); tl.fromTo(e, { opacity: 0, y: top + 80 }, { opacity: 1, y: top, duration: 0.4, ease: 'power2.out', immediateRender: false }, tt(o.at));
      };
      fn(B); used.push(i);
    }
    function finish() { window.__timelines = window.__timelines || {}; window.__timelines['short'] = tl; return tl; }
    return { beat: beat, finish: finish, tl: tl, PAL: PAL };
  }
  window.SceneKit = { init: init };
})();
