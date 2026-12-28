'use strict';
/* ─────────────────────────────────────────────────────────────
   Moteur de particules Vicky Media (WebGL, sans bibliothèque)

   FX.swap(element, change)  l'élément se disperse en particules, change,
                             puis se reforme à l'endroit exact
   FX.form(element)          l'élément apparaît en se formant
   FIELD.portrait(oui)       le portrait se forme derrière l'emblème, ou se disperse
   FIELD.show(nom)           l'emblème vivant prend la forme d'une icône

   Les canevas suivent la densité réelle de l'écran, jusqu'à 3840 px (4K).
   ───────────────────────────────────────────────────────────── */
window.VM_FX = (() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = Math.min(innerWidth, innerHeight) < 600;
  const MAX = 3840;

  /* ── Outils WebGL ── */
  function surface(id) {
    const cv = document.getElementById(id);
    const gl = calm ? null : cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'high-performance' });
    const s = { cv, gl, k: 1, w: 0, h: 0, lost: false };
    s.fit = () => {
      s.w = cv.clientWidth || innerWidth; s.h = cv.clientHeight || innerHeight;
      s.k = Math.min(devicePixelRatio || 1, 3, MAX / Math.max(s.w, s.h));
      cv.width = Math.round(s.w * s.k); cv.height = Math.round(s.h * s.k);
      gl?.viewport(0, 0, cv.width, cv.height);
    };
    if (gl) {
      cv.addEventListener('webglcontextlost', e => { e.preventDefault(); s.lost = true; });
      cv.addEventListener('webglcontextrestored', () => { s.lost = false; s.init?.(); });
    }
    s.fit();
    return s;
  }
  function program(gl, vs, fs) {
    const p = gl.createProgram();
    for (const [t, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
      const sh = gl.createShader(t); gl.shaderSource(sh, src); gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh));
      gl.attachShader(p, sh);
    }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i).name; u[a] = gl.getUniformLocation(p, a); }
    return { p, u };
  }

  /* ── 1. Photographier un élément du DOM vers un canevas ── */
  let shot, sx, noPics = false;
  const fresh = () => { shot = document.createElement('canvas'); sx = shot.getContext('2d', { willReadFrequently: true }); };
  fresh();
  const alphaOf = c => { const m = c.match(/[\d.]+/g); return !m ? 0 : m.length > 3 ? +m[3] : 1; };

  function paint(el, root) {
    if (el.nodeType !== 1 || el.dataset.fx === 'skip' || el.hidden) return;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return;
    const r = el.getBoundingClientRect();
    const hide = cs.overflow !== 'visible';
    if (hide && (r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth)) return;
    if (el !== root && r.height && (r.top > innerHeight + 40 || (r.bottom < -40 && !el.children.length))) return;
    if (el !== root && el.classList.contains('wait')) return;
    const op = el === root || 'pix' in el.dataset ? 1 : +cs.opacity;
    if (op < .04) return;
    sx.save();
    sx.globalAlpha *= op;
    if (alphaOf(cs.backgroundColor) > .75 && cs.backgroundColor !== 'rgba(0, 0, 0, 0)') { sx.fillStyle = cs.backgroundColor; box(r, parseFloat(cs.borderTopLeftRadius)); sx.fill(); }
    if (hide) { box(r, parseFloat(cs.borderTopLeftRadius)); sx.clip(); }
    const bt = parseFloat(cs.borderTopWidth), bb = parseFloat(cs.borderBottomWidth), bl = parseFloat(cs.borderLeftWidth);
    if (bt && bb && bl) { sx.strokeStyle = cs.borderTopColor; sx.lineWidth = Math.max(1.4, bt); box(r, parseFloat(cs.borderTopLeftRadius)); sx.stroke(); }
    else {
      if (bt) { sx.fillStyle = cs.borderTopColor; sx.fillRect(r.left, r.top, r.width, Math.max(1.4, bt)); }
      if (bb) { sx.fillStyle = cs.borderBottomColor; sx.fillRect(r.left, r.bottom - 1.4, r.width, Math.max(1.4, bb)); }
    }
    if (el.tagName === 'IMG') picture(el, r, cs);
    else if (el.tagName === 'svg') glyph(el, r, cs);
    else if (el.tagName === 'DETAILS' && !el.open) paint(el.querySelector('summary'), root);
    else for (const n of el.childNodes) n.nodeType === 3 ? words(n, cs) : paint(n, root);
    sx.restore();
  }
  function box(r, rad) {
    sx.beginPath();
    const q = Math.min(rad || 0, r.width / 2, r.height / 2);
    if (q > 1 && sx.roundRect) sx.roundRect(r.left, r.top, r.width, r.height, q); else sx.rect(r.left, r.top, r.width, r.height);
  }
  function picture(im, r, cs) {
    if (!im.complete || !im.naturalWidth || !r.width) return;
    if (noPics) { const g = sx.createLinearGradient(0, r.top, 0, r.bottom); g.addColorStop(0, '#e6c9cc'); g.addColorStop(1, '#8c5a6b'); sx.fillStyle = g; sx.fillRect(r.left, r.top, r.width, r.height); return; }
    const iw = im.naturalWidth, ih = im.naturalHeight;
    let x = 0, y = 0, w = iw, h = ih;
    if (cs.objectFit === 'cover') {
      const s = Math.max(r.width / iw, r.height / ih), [px, py] = cs.objectPosition.split(' ').map(v => parseFloat(v) / 100);
      w = r.width / s; h = r.height / s; x = (iw - w) * (isNaN(px) ? .5 : px); y = (ih - h) * (isNaN(py) ? .5 : py);
    }
    try { sx.drawImage(im, x, y, w, h, r.left, r.top, r.width, r.height); } catch { /* image indisponible */ }
  }
  function glyph(svg, r, cs) {
    const p = svg.querySelector('path'), v = svg.viewBox.baseVal;
    if (!p || !v || !v.width || !svg.classList.contains('ic')) return;
    sx.save(); sx.translate(r.left, r.top); sx.scale(r.width / v.width, r.height / v.height);
    sx.fillStyle = cs.color; sx.fill(new Path2D(p.getAttribute('d'))); sx.restore();
  }
  const range = document.createRange();
  function words(node, cs) {
    const s = node.data;
    if (!s.trim()) return;
    range.selectNodeContents(node);
    const all = range.getBoundingClientRect();
    if (all.bottom < 0 || all.top > innerHeight || !all.width) return;
    sx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    sx.direction = cs.direction; sx.textAlign = 'left';
    if ('letterSpacing' in sx) sx.letterSpacing = cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing;
    sx.fillStyle = cs.color;
    const re = /\S+/g; let m;
    while ((m = re.exec(s))) {
      range.setStart(node, m.index); range.setEnd(node, m.index + m[0].length);
      const r = range.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight || !r.width) continue;
      const t = sx.measureText(m[0]), a = t.fontBoundingBoxAscent, d = t.fontBoundingBoxDescent;
      const y = r.top + (r.height - a - d) / 2 + a, far = t.actualBoundingBoxLeft > t.width * .5;
      if ('letterSpacing' in sx) sx.fillText(m[0], r.left + (far ? t.width : 0), y);
      else sx.fillText(m[0], r.left + (far ? Math.min(t.width, r.width) : 0), y, r.width);
    }
  }

  /** Renvoie les points visibles de l'élément : { n, xy, rgba, step } */
  function sample(el, cap) {
    const r = el.getBoundingClientRect();
    const x0 = Math.max(0, Math.floor(r.left)), y0 = Math.max(0, Math.floor(r.top));
    const x1 = Math.min(innerWidth, Math.ceil(r.right)), y1 = Math.min(innerHeight, Math.ceil(r.bottom));
    const w = x1 - x0, h = y1 - y0;
    if (w < 2 || h < 2) return { n: 0, step: 2 };
    const s = Math.min(F.k, small ? 2 : 3, MAX / Math.max(w, h));   // capture à la densité réelle de l'écran
    const shoot = () => {
      shot.width = Math.ceil(w * s); shot.height = Math.ceil(h * s);
      sx.setTransform(s, 0, 0, s, -x0 * s, -y0 * s); sx.globalAlpha = 1;
      paint(el, el);
      return sx.getImageData(0, 0, shot.width, shot.height).data;
    };
    let px;
    // Ouvert en file://, le navigateur interdit de lire les photos : on les remplace par un dégradé
    try { px = shoot(); } catch (err) { if (noPics) throw err; noPics = true; fresh(); px = shoot(); }
    const W = shot.width, H = shot.height;
    let full = 0;
    for (let i = 3; i < px.length; i += 16) if (px[i] > 70) full++;
    const step = Math.max(small ? 1.5 : 1.6, Math.sqrt(full * 4 / cap));
    const xy = [], rgba = [];
    for (let y = step / 2; y < H; y += step) for (let x = step / 2; x < W; x += step) {
      const i = ((y | 0) * W + (x | 0)) * 4;
      if (px[i + 3] > 70) { xy.push(x0 + x / s, y0 + y / s); rgba.push(px[i], px[i + 1], px[i + 2], px[i + 3]); }
    }
    return { n: xy.length / 2, xy, rgba, step: step / s };
  }

  /* ── 2. Transitions : disperser puis reformer ── */
  const F = surface('fx'), B0 = surface('field');
  const VS = `
  attribute vec2 a; attribute vec2 b; attribute vec4 ca; attribute vec4 cb; attribute vec2 r;
  uniform vec2 res, org, dy; uniform float p, k, sa, sb, amp, fade; varying vec4 c; varying float m;
  void main(){
    float far = length(a - org) / length(res);
    float late = min(.42, far * .3 + r.x * .16);
    float t = clamp((p - late) / .58, 0., 1.);
    float e = t * t * t * (t * (t * 6. - 15.) + 10.);
    m = sin(3.14159 * e);
    vec2 q = mix(a - vec2(0., dy.x), b - vec2(0., dy.y), e);
    float g = r.x * 6.2832 + r.y * 9.;
    vec2 away = normalize(a - org + vec2(.01));
    q += (vec2(cos(g), sin(g)) * (.25 + r.y) + away * .55) * m * amp;
    q += vec2(sin(q.y * .011 + p * 5.), cos(q.x * .011 + p * 4.)) * m * amp * .32;
    vec4 mixc = mix(ca, cb, smoothstep(.38, .62, e));
    vec3 spark = r.y > .7 ? vec3(.5, .59, .74) : vec3(.7, .45, .53);
    c = vec4(mix(mixc.rgb, spark, m * .42), mixc.a * fade * (1. - m * .25));
    gl_Position = vec4(q.x / res.x * 2. - 1., 1. - q.y / res.y * 2., 0., 1.);
    gl_PointSize = max(1., mix(sa, sb, e) * k * mix(1.12, .5 + r.y * .8, m));
  }`;
  const FS = `precision mediump float; varying vec4 c; varying float m;
  void main(){ vec2 d = abs(gl_PointCoord - .5); float s = mix(1., 1. - smoothstep(.3, .5, length(d)), step(.02, m)); gl_FragColor = vec4(c.rgb, 1.) * c.a * s; }`;
  let prog, runs = [], raf = 0, quality = 1;
  if (F.gl) {
    F.init = () => { prog = program(F.gl, VS, FS); F.gl.enable(F.gl.BLEND); F.gl.blendFunc(F.gl.ONE, F.gl.ONE_MINUS_SRC_ALPHA); runs.forEach(finish); runs = []; };
    try { F.init(); } catch { F.gl = null; }
  }
  const ok = () => F.gl && !F.lost && !document.hidden;
  const capFor = share => Math.round((small ? 56000 : F.cv.width > 3000 ? 230000 : 130000) * quality * share);

  function batch(A, B, opt) {
    const gl = F.gl, n = Math.max(A.n, B.n);
    if (!n) return null;
    const f = new Float32Array(n * 8), u8 = new Uint8Array(f.buffer), sp = opt.amp;
    for (let i = 0; i < n; i++) {
      const o = i * 8, r1 = Math.random(), r2 = Math.random(), ia = A.n ? Math.floor(i * A.n / n) : -1, ib = B.n ? Math.floor(i * B.n / n) : -1;
      let ax, ay, bx, by;
      if (ia >= 0) { ax = A.xy[ia * 2]; ay = A.xy[ia * 2 + 1]; }
      if (ib >= 0) { bx = B.xy[ib * 2]; by = B.xy[ib * 2 + 1]; }
      if (ia < 0) { ax = bx + (r1 - .5) * sp * 3; ay = by + (r2 - .5) * sp * 3; }
      if (ib < 0) { bx = ax + (r1 - .5) * sp * 3; by = ay + (r2 - .5) * sp * 3; }
      f[o] = ax; f[o + 1] = ay; f[o + 2] = bx; f[o + 3] = by;
      const cA = ia >= 0 ? ia : ib, sA = ia >= 0 ? A : B, cB = ib >= 0 ? ib : ia, sB = ib >= 0 ? B : A;
      for (let j = 0; j < 4; j++) { u8[o * 4 + 16 + j] = sA.rgba[cA * 4 + j]; u8[o * 4 + 20 + j] = sB.rgba[cB * 4 + j]; }
      if (ia < 0) u8[o * 4 + 19] = 0;
      if (ib < 0) u8[o * 4 + 23] = 0;
      f[o + 6] = r1; f[o + 7] = r2;
    }
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, f, gl.STATIC_DRAW);
    const run = { buf, n, sa: A.n ? A.step : B.step, sb: B.n ? B.step : A.step, t0: 0, ...opt };
    runs.push(run);
    if (!raf) raf = requestAnimationFrame(frame);
    return run;
  }
  function finish(run) {
    if (run.done) return; run.done = true; clearTimeout(run.guard);
    if (run.el) { run.el.style.opacity = ''; run.el.style.transition = ''; run.el.classList.remove('wait'); if (run.el._run === run) run.el._run = null; }
    if (run.buf && F.gl && !F.lost) F.gl.deleteBuffer(run.buf);
    run.end?.();
  }
  let last = 0, slow = 0;
  function frame(now) {
    raf = 0;
    const gl = F.gl;
    if (F.lost) { runs.forEach(finish); runs = []; return; }
    if (last && now - last < 200) { slow = slow * .85 + (now - last) * .15; if (slow > 30) quality = Math.max(.3, quality * .97); else if (slow < 18) quality = Math.min(1, quality * 1.004); }
    last = now;
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.useProgram(prog.p);
    const loc = n => gl.getAttribLocation(prog.p, n);
    runs = runs.filter(run => {
      if (run.done) return false;
      run.t0 ||= now;
      const p = Math.min(1, (now - run.t0) / run.dur), y = scrollY;
      if (p > .9 && run.el && !run.back) { run.back = true; run.el.style.transition = `opacity ${run.dur * .1 | 0}ms linear`; run.el.style.opacity = '1'; }
      gl.bindBuffer(gl.ARRAY_BUFFER, run.buf);
      for (const [n, c, t, norm, off] of [['a', 2, gl.FLOAT, false, 0], ['b', 2, gl.FLOAT, false, 8], ['ca', 4, gl.UNSIGNED_BYTE, true, 16], ['cb', 4, gl.UNSIGNED_BYTE, true, 20], ['r', 2, gl.FLOAT, false, 24]]) { const l = loc(n); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, c, t, norm, 32, off); }
      const u = prog.u;
      gl.uniform2f(u.res, F.w, F.h); gl.uniform2f(u.org, run.org[0], run.org[1]);
      gl.uniform2f(u.dy, 0, run.stick ? 0 : y - run.y1);
      gl.uniform1f(u.p, p); gl.uniform1f(u.k, F.k); gl.uniform1f(u.sa, run.sa); gl.uniform1f(u.sb, run.sb); gl.uniform1f(u.amp, run.amp);
      gl.uniform1f(u.fade, p > .94 ? (1 - p) / .06 : 1);
      gl.drawArrays(gl.POINTS, 0, run.n);
      if (p >= 1) { finish(run); return false; }
      return true;
    });
    if (runs.length) raf = requestAnimationFrame(frame);
    else { last = 0; gl.clear(gl.COLOR_BUFFER_BIT); }
  }

  let tap = [innerWidth / 2, innerHeight / 2], tapAt = 0;
  addEventListener('pointerdown', e => { tap = [e.clientX, e.clientY]; tapAt = performance.now(); }, true);
  const origin = el => { if (performance.now() - tapAt < 900) return tap; const r = el.getBoundingClientRect(); return [r.left + r.width / 2, Math.min(innerHeight, Math.max(0, r.top)) + Math.min(r.height, innerHeight) / 2]; };
  const stop = el => { if (el._run) finish(el._run); };
  const stopAll = el => { runs.forEach(r => { if (r.el && r.el !== el && el.contains(r.el)) finish(r); }); stop(el); };

  function swap(el, change, { dur = 1050, share = 1, amp = small ? 90 : 170, stick = false } = {}) {
    if (!ok()) { change(); if (!calm) el.animate?.([{ opacity: 0 }, { opacity: 1 }], 220); return; }
    stopAll(el);
    let A = { n: 0, step: 2 }, B = A, org = origin(el), changed = false;
    try {
      A = sample(el, capFor(share));
      el.style.transition = 'none'; el.style.opacity = '0';
      changed = true; change();
      if (F.cv.clientWidth !== F.w) { F.fit(); B0.fit(); }   // la barre de défilement est apparue ou a disparu
      B = sample(el, capFor(share));
    } catch (err) { console.warn(err); if (!changed) change(); }
    const run = batch(A, B, { el, dur, amp, org, stick, y1: scrollY });
    if (!run) { el.style.opacity = ''; el.style.transition = ''; return; }
    el._run = run; run.guard = setTimeout(() => finish(run), dur + 1500);
  }
  function form(el, { dur = 850, share = .22, amp = small ? 60 : 110 } = {}) {
    if (!ok()) { el.classList.remove('wait'); return; }
    stopAll(el);
    let B = { n: 0, step: 2 };
    try { B = sample(el, capFor(share)); } catch (err) { console.warn(err); }
    const r = el.getBoundingClientRect();
    const run = B.n && batch({ n: 0, step: 2 }, B, { el, dur, amp, org: [r.left + r.width / 2, r.top + r.height / 2], y1: scrollY });
    if (!run) { el.classList.remove('wait'); return; }
    el.style.transition = 'none'; el.style.opacity = '0'; el._run = run;
    run.guard = setTimeout(() => finish(run), dur + 1500);
  }

  /* ── 3. Champ vivant : l'emblème en particules derrière toutes les pages ── */
  const B = B0;
  const N = small ? 8000 : 16000, DUST = small ? 260 : 700, T = N + DUST;
  const pos = new Float32Array(T * 2), vel = new Float32Array(T * 2), goal = new Float32Array(N * 3), rnd = new Float32Array(T * 2), out = new Float32Array(T * 4);
  for (let i = 0; i < T; i++) { rnd[i * 2] = Math.random(); rnd[i * 2 + 1] = Math.random(); const g = Math.random() * 6.283, d = Math.max(innerWidth, innerHeight) * (.5 + Math.random() * .7); pos[i * 2] = innerWidth / 2 + Math.cos(g) * d; pos[i * 2 + 1] = innerHeight / 2 + Math.sin(g) * d; }
  const mould = document.createElement('canvas'); mould.width = mould.height = 260;
  const mx = mould.getContext('2d', { willReadFrequently: true });
  /* Emblème exact : le M, déjà ajouré par le filet du V, puis le V */
  const EXACT = ['M22.000 30.000L22.000 33.000L27.000 33.000L27.000 95.000L20.000 95.000L20.000 98.000L43.000 98.000L43.000 95.000L36.000 95.000L36.000 50.800L27.333 30.000ZM65.000 73.000L48.983 41.694L65.034 78.119L81.456 42.235ZM107.000 33.000L107.000 30.000L102.605 30.000L101.319 33.000ZM89.000 95.000L82.000 95.000L82.000 98.000L108.000 98.000L108.000 95.000L101.000 95.000L101.000 33.744L89.000 61.744Z', 'M16 21H47V24H39L65 83 92 24H82V21H112V24H103L67 108H62L27 24H16Z'];
  const wait4 = new Float32Array(N);   // instant où chaque particule quitte l'orbite pour sa place
  function exact() {
    const q = 520, x = document.createElement('canvas').getContext('2d', { willReadFrequently: true }); x.canvas.width = x.canvas.height = q;
    x.scale(q / 100, q / 100); x.translate(-14, -14.5); EXACT.forEach(d => x.fill(new Path2D(d)));
    const px = x.getImageData(0, 0, q, q).data, pts = []; for (let i = 0; i < q * q; i++) if (px[i * 4 + 3] > 200) pts.push(i);
    // Contour : suivi segment par segment, à distance égale
    const seg = []; let len = 0;
    for (const d of EXACT) for (const sub of d.split('Z')) {
      const p = []; let X = 0, Y = 0;
      for (const [, c, a] of sub.matchAll(/([MLHV])([^MLHV]*)/g)) { const n = a.trim().split(/[ ,]+/).map(Number); if (c === 'H') { X = n[0]; p.push([X, Y]); } else if (c === 'V') { Y = n[0]; p.push([X, Y]); } else for (let i = 0; i < n.length; i += 2) { X = n[i]; Y = n[i + 1]; p.push([X, Y]); } }
      p.forEach((a, i) => { const b = p[(i + 1) % p.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l) { seg.push([a, b, len, l]); len += l; } });
    }
    const g = new Float32Array(N * 3), edge = N * .42 | 0; let k = 0;
    for (let i = 0; i < N; i++) {
      let u, v;
      if (i < edge) { const at = i / edge * len; while (k < seg.length - 1 && seg[k][2] + seg[k][3] < at) k++; const [a, b, s0, l] = seg[k], t = (at - s0) / l; u = (a[0] + (b[0] - a[0]) * t - 14) / 100; v = (a[1] + (b[1] - a[1]) * t - 14.5) / 100; wait4[i] = .15 + i / edge * .75; }
      else { const n = pts[Math.random() * pts.length | 0]; u = (n % q + Math.random()) / q; v = ((n / q | 0) + Math.random()) / q; wait4[i] = .5 + (1 - v) * .55 + Math.random() * .12; }
      g[i * 3] = u - .5; g[i * 3 + 1] = v - .5; g[i * 3 + 2] = 0;
    }
    return g;
  }
  /* Le même tracé en vectoriel : il prend le relais à l'instant du verrouillage */
  const seal = document.createElement('div'); seal.className = 'seal'; seal.setAttribute('aria-hidden', 'true');
  seal.innerHTML = `<i></i><svg viewBox="14 14.5 100 100"><defs><clipPath id="sealClip"><path d="${EXACT[0]}"/><path d="${EXACT[1]}"/></clipPath></defs><path class="m" d="${EXACT[0]}"/><path class="v" d="${EXACT[1]}"/><g clip-path="url(#sealClip)"><rect class="glint" x="-40" y="0" width="26" height="130"/></g></svg>`;
  let lk = 0;                          // âge du verrouillage, en secondes
  const LOCK = 1.9, ease = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  seal.addEventListener('click', () => { if (B.gl && lk > LOCK + .6) { lk = 0; seal.classList.remove('on'); for (let i = 0; i < N * 2; i++) vel[i] += (Math.random() - .5) * 44; } });
  /* Un nom écrit par le visiteur, tracé dans la police du site */
  function word(text) {
    const q = 1200, h = 360, x = document.createElement('canvas').getContext('2d', { willReadFrequently: true }); x.canvas.width = q; x.canvas.height = h;
    const ar = /[\u0600-\u06ff]/.test(text), f = s => `${ar ? 600 : 500} ${s}px ${ar ? 'Reem, PlexAr' : 'Bodoni, serif'}`; let s = 260; x.font = f(s); s = Math.min(s, s * (q - 40) / x.measureText(text).width); x.font = f(s);
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.direction = ar ? 'rtl' : 'ltr'; x.fillText(text, q / 2, h / 2, q - 20);
    const px = x.getImageData(0, 0, q, h).data, pts = []; for (let i = 0; i < q * h; i++) if (px[i * 4 + 3] > 140) pts.push(i);
    const g = new Float32Array(N * 3); if (!pts.length) return null;
    for (let i = 0; i < N; i++) { const n = pts[Math.random() * pts.length | 0]; g[i * 3] = ((n % q + Math.random()) / q - .5) * 1.45; g[i * 3 + 1] = (((n / q | 0) + Math.random()) / q - h / q / 2) * 1.45; g[i * 3 + 2] = 0; }
    return g;
  }
  const cache = {};
  function cloud(name) {
    if (cache[name]) return cache[name];
    if (name === 'mark') return (cache.mark = exact());
    mx.setTransform(1, 0, 0, 1, 0, 0); mx.clearRect(0, 0, 260, 260); mx.fillStyle = '#fff';
    {
      const [size, d] = window.VM_ICONS[name]; mx.scale(260 / size, 260 / size); const q = new Path2D(d); mx.fill(q);
      if (size === 256) { mx.lineWidth = 3; mx.strokeStyle = '#fff'; mx.stroke(q); }
    }
    const px = mx.getImageData(0, 0, 260, 260).data, pts = [];
    for (let i = 0; i < 67600; i++) if (px[i * 4 + 3] > 128) pts.push(i);
    const g = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) { const q = pts[Math.floor((i + Math.random()) / N * pts.length)] || 0; g[i * 3] = (q % 260 + Math.random()) / 260 - .5; g[i * 3 + 1] = (Math.floor(q / 260) + Math.random()) / 260 - .5; g[i * 3 + 2] = (Math.random() - .5) * .16; }
    return (cache[name] = g);
  }
  const pt = { x: -9999, y: -9999, tx: 0, ty: 0 };
  addEventListener('pointermove', e => { pt.x = e.clientX; pt.y = e.clientY; pt.tx = e.clientX / innerWidth - .5; pt.ty = e.clientY / innerHeight - .5; }, { passive: true });
  addEventListener('pointerleave', () => { pt.x = pt.y = -9999; });
  addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') pt.x = pt.y = -9999; });
  let slot = null, fprog, fbuf, turn = 0, fl = 0, current = '';
  const bs = new Float64Array(T), bc = new Float64Array(T);
  for (let i = 0; i < T; i++) { bs[i] = Math.sin(rnd[i * 2] * 40); bc[i] = Math.cos(rnd[i * 2] * 40); }
  const FV = `attribute vec4 d; attribute vec2 r; uniform vec2 res; uniform float k, big, pin; varying vec4 c;
  void main(){ gl_Position = vec4(d.x / res.x * 2. - 1., 1. - d.y / res.y * 2., 0., 1.);
    float hot = clamp(d.w, 0., 1.);
    vec3 base = r.x > .86 ? vec3(.46, .56, .72) : mix(vec3(.34, .2, .27), vec3(.69, .43, .5), r.y);
    base = mix(base, vec3(1., .96, .94), pin);   // sur le buste, l'emblème devient clair
    c = vec4(mix(base, vec3(.72, .5, .6), hot * .6), d.z);
    gl_PointSize = max(1., (big + r.y * big * .7 + hot * .8) * k); }`;
  const FF = `precision mediump float; varying vec4 c; void main(){ float s = 1. - smoothstep(.28, .5, length(gl_PointCoord - .5)); gl_FragColor = vec4(c.rgb, 1.) * c.a * s; }`;
  let rbuf;

  /* Portrait : chaque particule porte la couleur du point de la photo où elle se pose */
  const PV = `attribute vec2 a; attribute vec4 tint; attribute vec2 r; uniform vec2 res, mid, box, mouse; uniform float k, p, s, turn, size, rad; varying vec4 c;
  void main(){
    float t = clamp((p - r.x * .38) / .62, 0., 1.), e = t * t * (3. - 2. * t), m = sin(3.14159 * e);
    float depth = 1. - abs(a.x - .5) * 1.6;
    vec2 home = mid + (a - .5) * box; home.x += turn * depth * box.x * .09;
    home += vec2(sin(s * 1.3 + r.x * 40.), cos(s * 1.1 + r.y * 40.)) * .7;
    float g = r.y * 6.2832 + s * .12 + r.x * 3.;
    vec2 far = mid + vec2(cos(g) * res.x * .62, sin(g) * res.y * .62) * (.35 + r.x * .9);
    vec2 q = mix(far, home, e);
    q += vec2(sin(q.y * .012 + s), cos(q.x * .012 + s)) * m * 60.;
    vec2 d = q - mouse; float l = length(d); q += d / max(l, 1.) * pow(max(0., 1. - l / rad), 2.) * 46.;
    vec3 spark = r.y > .7 ? vec3(.52, .6, .74) : vec3(.72, .48, .55);
    c = vec4(mix(tint.rgb, spark, (1. - e) * .8), tint.a * smoothstep(0., .3, t));
    gl_Position = vec4(q.x / res.x * 2. - 1., 1. - q.y / res.y * 2., 0., 1.);
    gl_PointSize = max(1., size * k * (.8 + r.y * .45));
  }`;
  // Étalonnage doux du portrait : prune, rose poudré, ivoire
  const TONE = [[104, 78, 94], [198, 158, 157], [252, 238, 232]];
  const PN = small ? 34000 : B.cv.width > 3000 ? 130000 : 80000;
  let pprog, pbuf, pdata = null, pn = 0, pgoal = 0, pnow = 0, asked = false;
  function loadPortrait() {
    if (asked || !B.gl) return; asked = true;
    const im = new Image(); im.src = 'assets/portrait-particules.webp';
    im.decode().then(() => {
      const c = document.createElement('canvas'), w = c.width = im.naturalWidth, h = c.height = im.naturalHeight, x = c.getContext('2d', { willReadFrequently: true });
      x.drawImage(im, 0, 0); const px = x.getImageData(0, 0, w, h).data;
      // Plus de particules là où la lumière accroche : visage, cheveux, bijoux
      const lum = i => (px[i] * .3 + px[i + 1] * .59 + px[i + 2] * .11) / 255, acc = new Float32Array(w * h); let sum = 0;
      for (let y = 1; y < h - 1; y++) for (let q = 1; q < w - 1; q++) {
        const n = y * w + q, i = n * 4, al = px[i + 3] / 255; if (al > .04) { const l = lum(i); sum += al * (.7 + Math.min(.75, l * 1.6) + Math.min(.8, (Math.abs(l - lum(i + 4)) + Math.abs(l - lum(i + w * 4))) * 7)); } acc[n] = sum;
      }
      for (let n = 1; n < acc.length; n++) if (acc[n] < acc[n - 1]) acc[n] = acc[n - 1];
      const f = new Float32Array(PN * 5), u = new Uint8Array(f.buffer); let n = 0;
      for (let j = 0; j < PN; j++) {
        const want = (j + Math.random()) / PN * sum; while (n < acc.length - 1 && acc[n] < want) n++;
        const i = n * 4, l = lum(i), o = j * 5, t = Math.min(1, l * 1.55);
        f[o] = (n % w + Math.random()) / w; f[o + 1] = (Math.floor(n / w) + Math.random()) / h;
        for (let q = 0; q < 3; q++) u[o * 4 + 8 + q] = Math.min(255, px[i + q] * 1.25 * .14 + (t < .5 ? TONE[0][q] + (TONE[1][q] - TONE[0][q]) * t * 2 : TONE[1][q] + (TONE[2][q] - TONE[1][q]) * (t * 2 - 1)) * .86);
        u[o * 4 + 11] = px[i + 3] * .94;
        f[o + 3] = Math.random(); f[o + 4] = Math.random();
      }
      pdata = f; sendPortrait();
    }).catch(() => { /* photo illisible (ouverture en file://) : l'emblème reste seul */ });
  }
  function sendPortrait() { const gl = B.gl; if (!pdata || B.lost) return; pbuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, pbuf); gl.bufferData(gl.ARRAY_BUFFER, pdata, gl.STATIC_DRAW); pn = PN; }
  function drawPortrait(s, W, H, X, Y, size) {
    const gl = B.gl, u = pprog.u, h = size * (small ? 1.6 : 2);
    gl.useProgram(pprog.p); gl.bindBuffer(gl.ARRAY_BUFFER, pbuf);
    for (const [n, c, t, norm, off] of [['a', 2, gl.FLOAT, false, 0], ['tint', 4, gl.UNSIGNED_BYTE, true, 8], ['r', 2, gl.FLOAT, false, 12]]) { const l = gl.getAttribLocation(pprog.p, n); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, c, t, norm, 20, off); }
    gl.uniform2f(u.res, W, H); gl.uniform2f(u.mid, X, Y + size * (small ? .13 : .23)); gl.uniform2f(u.box, h * 528 / 720, h); gl.uniform2f(u.mouse, pt.x, pt.y);
    gl.uniform1f(u.k, B.k); gl.uniform1f(u.p, pnow); gl.uniform1f(u.s, s % 1000); gl.uniform1f(u.turn, turn); gl.uniform1f(u.rad, small ? 60 : 95);
    gl.uniform1f(u.size, Math.max(1.2, Math.sqrt(h * h * .733 * .5 / PN) * 2.05));
    gl.drawArrays(gl.POINTS, 0, pn);
  }
  if (B.gl) {
    B.init = () => {
      const gl = B.gl; fprog = program(gl, FV, FF); pprog = program(gl, PV, FF); sendPortrait(); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      fbuf = gl.createBuffer(); rbuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, rbuf); gl.bufferData(gl.ARRAY_BUFFER, rnd, gl.STATIC_DRAW);
    };
    try { B.init(); requestAnimationFrame(tick); } catch { B.gl = null; }
  }
  if (!B.gl) { document.documentElement.classList.add('still'); const home = document.querySelector('.orbit .emblem'); if (home) { home.append(seal); seal.classList.add('on', 'fixed'); } }
  function tick(now) {
    requestAnimationFrame(tick);
    if (B.lost || document.hidden) { fl = now; return; }
    const dt = Math.min(2.2, (now - fl) / 16.7 || 1); fl = now;
    const s = now / 1000, W = B.w, H = B.h;
    const rc = slot?.isConnected ? slot.getBoundingClientRect() : null, on = rc && rc.width > 0 && rc.bottom > -60 && rc.top < H + 60;
    turn += ((Math.sin(s * .5) * .3 + pt.tx * .7) - turn) * .05 * dt;
    const flat = current === 'word' ? .25 : 1, cy = Math.cos(turn * flat), sy = Math.sin(turn * flat), tilt = pt.ty * .25;
    const damp = Math.pow(.82, dt), size = on ? Math.min(rc.width, rc.height) : 0, X = on ? rc.left + rc.width / 2 : 0, Y = on ? rc.top + rc.height / 2 : 0, R = small ? 60 : 95;
    // Pendant le portrait, l'emblème se resserre et se pose sur le buste
    pnow = pgoal && pn ? Math.min(1, pnow + dt / 105) : Math.max(0, pnow - dt / 62);
    const pin = pnow * pnow * (3 - 2 * pnow), mark = on && current === 'mark', EY = Y + size * pin * (small ? .52 : .6), EX = X + size * pin * .04;
    // Verrouillage : orbite, départ ordonné le long du tracé, impact, puis immobilité
    if (mark) lk += dt * .0167; else lk = 0;
    const hit = lk - LOCK, grip = mark ? ease(1.55, LOCK, lk) : 0;
    const stamp = !mark ? 1 : hit < 0 ? 1 + .1 * ease(1.35, LOCK, lk) : 1 + .1 * Math.exp(-hit * 7.5) * Math.cos(hit * 23);
    const ES = size * (1 - pin * .66) * stamp, veil = grip * (1 - ease(0, .5, hit) * .9);
    if (mark) {
      if (seal.parentNode !== slot) slot.append(seal);
      if (hit >= 0 && !seal.classList.contains('on')) { seal.classList.add('on'); for (let i = N; i < T; i++) { const dx = pos[i * 2] - X, dy = pos[i * 2 + 1] - Y, l = Math.hypot(dx, dy) + 1, f = 26 * Math.exp(-l / (size * 1.6)); vel[i * 2] += dx / l * f; vel[i * 2 + 1] += dy / l * f; } }
      seal.style.width = seal.style.height = size + 'px'; seal.style.opacity = ease(1.72, LOCK, lk);
      seal.style.transform = `translate(-50%, -50%) translate(${EX - X}px, ${EY - Y}px) scale(${ES / size})`; seal.classList.toggle('worn', pin > .5);
    } else if (seal.style.opacity !== '0') { seal.style.opacity = 0; seal.classList.remove('on', 'worn'); }
    const s16 = Math.sin(s * 1.6), c16 = Math.cos(s * 1.6), ringOn = on && slot.dataset.emblem === 'ring', ringK = ringOn ? +(slot.dataset.ring || .86) : 0;
    for (let i = 0; i < T; i++) {
      const a = i * 2, r1 = rnd[a], r2 = rnd[a + 1]; let gx, gy, al, st;
      if (mark && i < N) {
        const w = lk - wait4[i] - r1 * .08; gx = EX + goal[i * 3] * ES; gy = EY + goal[i * 3 + 1] * ES;
        if (w < 0) { const g = r2 * 6.283 + lk * (2.4 + r1 * 1.4), q = size * (.62 + r1 * .5) * (1 - ease(0, 1, lk) * .18); gx = X + Math.cos(g) * q; gy = Y + Math.sin(g) * q * .92; st = .045; al = .5; }
        else { st = .06 + .3 * ease(0, .55, w); al = .55 + r2 * .45; }
        if (grip > 0) { const f = Math.min(1, grip * .5 * dt); pos[a] += (gx - pos[a]) * f; pos[a + 1] += (gy - pos[a + 1]) * f; vel[a] *= 1 - f; vel[a + 1] *= 1 - f; al *= hit > 0 ? veil + .08 : 1; }
      } else if (on && i < N) {
        const x = goal[i * 3], y = goal[i * 3 + 1], z = goal[i * 3 + 2], zz = x * sy + z * cy, per = 1 / (1 - zz * .35);
        const br = (s16 * bc[i] + c16 * bs[i]) * .0035;
        gx = EX + (x * cy - z * sy + br) * ES * per; gy = EY + (y + zz * tilt + br) * ES * per;
        al = .42 + r2 * .5 + zz * .5; st = .035 + r1 * .06;
      } else if (ringOn && i % 3 === 0) {
        const g = r1 * 6.283 + s * (.08 + r2 * .1) * (i % 2 ? 1 : -1), q = size * (.98 + (r2 - .5) * .03) * ringK;
        gx = X + Math.cos(g) * q; gy = Y + Math.sin(g) * q; al = .35 + r2 * .6; st = .05;
      } else {
        gx = ((r1 * W * 1.2 + s * (4 + r2 * 9)) % (W * 1.2)) - W * .1; gy = ((r2 * H * 1.2 - s * (3 + r1 * 8)) % (H * 1.2) + H * 1.2) % (H * 1.2) - H * .1;
        al = i < N ? (i % 9 ? 0 : .16) : .16 + .34 * Math.abs(Math.sin(s * (.4 + r1) + r2 * 9)); st = .012 + r1 * .02;
        if (Math.abs(gx - pos[a]) > W * .9 || Math.abs(gy - pos[a + 1]) > H * .9) { if (i >= N || !on) { pos[a] = gx; pos[a + 1] = gy; } }
      }
      if (!al && out[i * 4 + 2] < .002) { pos[a] = gx; pos[a + 1] = gy; vel[a] = vel[a + 1] = 0; out[i * 4] = gx; out[i * 4 + 1] = gy; out[i * 4 + 2] = 0; continue; }
      let vx = vel[a], vy = vel[a + 1];
      vx += (gx - pos[a]) * st * dt; vy += (gy - pos[a + 1]) * st * dt;
      const dx = pos[a] - pt.x, dy = pos[a + 1] - pt.y, d2 = dx * dx + dy * dy;
      if (d2 < R * R && !(grip > .5 && i < N)) { const f = (1 - Math.sqrt(d2) / R) * 5 * dt / Math.sqrt(d2 + 1); vx += dx * f; vy += dy * f; }
      vx *= damp; vy *= damp; vel[a] = vx; vel[a + 1] = vy; pos[a] += vx * dt; pos[a + 1] += vy * dt;
      const o = i * 4; out[o] = pos[a]; out[o + 1] = pos[a + 1]; out[o + 2] += (al - out[o + 2]) * .08 * dt; out[o + 3] = (Math.abs(vx) + Math.abs(vy)) * .09;
    }
    const gl = B.gl, u = fprog.u;
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    if (pnow > 0 && pn && on) drawPortrait(s, W, H, X, Y, size);
    gl.useProgram(fprog.p);
    const ld = gl.getAttribLocation(fprog.p, 'd'), lr = gl.getAttribLocation(fprog.p, 'r');
    gl.bindBuffer(gl.ARRAY_BUFFER, fbuf); gl.bufferData(gl.ARRAY_BUFFER, out, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(ld); gl.vertexAttribPointer(ld, 4, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, rbuf); gl.enableVertexAttribArray(lr); gl.vertexAttribPointer(lr, 2, gl.FLOAT, false, 0, 0);
    gl.uniform2f(u.res, W, H); gl.uniform1f(u.k, B.k); gl.uniform1f(u.pin, pin * pin); gl.uniform1f(u.big, Math.max(.9, Math.min(1.7, size / 300 || 1)));
    gl.drawArrays(gl.POINTS, 0, T);
  }
  const FIELD = {
    show(name) { if (!B.gl || name === current || (name !== 'mark' && !window.VM_ICONS[name])) return; if (current === 'mark') for (let i = 0; i < N * 2; i++) vel[i] += (Math.random() - .5) * 30; current = name; lk = 0; seal.classList.remove('on'); goal.set(cloud(name)); },
    at(el) { slot = el; },
    write(text) {
      if (!B.gl || !text) return;
      document.fonts.load(/[\u0600-\u06ff]/.test(text) ? '600 40px Reem' : '500 40px Bodoni', text).catch(() => {}).then(() => { const g = word([...text].slice(0, 24).join('')); if (!g) return; current = 'word'; lk = 0; seal.classList.remove('on'); goal.set(g); });
    },
    portrait(yes) { loadPortrait(); pgoal = yes ? 1 : 0; return pn > 0; },
    burst(p = 16) { for (let i = 0; i < N * 2; i++) vel[i] += (Math.random() - .5) * p; }
  };

  /* Décoder les photos au repos pour que la première dispersion parte sans attendre */
  const warmCtx = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const warm = () => document.querySelectorAll('#view img[src]').forEach(im => im.decode().then(() => { warmCtx.drawImage(im, 0, 0, 1, 1); warmCtx.getImageData(0, 0, 1, 1); }).catch(() => {}));
  if (!calm) addEventListener('load', () => setTimeout(warm, 2200));

  let rz = 0;
  addEventListener('resize', () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(() => { if (F.cv.clientWidth !== F.w) { runs.forEach(finish); runs = []; } F.fit(); B.fit(); }); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { runs.forEach(finish); runs = []; } });
  return { swap, form, stop, FIELD, calm, live: () => !!F.gl };
})();
