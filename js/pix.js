'use strict';
/* ─────────────────────────────────────────────────────────────
   Photos vivantes : toute image posée dans une page (120 px et plus)
   devient un tapis de particules à ses propres couleurs.

   Survol ou doigt posé : les particules se resserrent, la photo devient nette.
   Clic, toucher ou Entrée : la photo reste fixée. Un second la libère.

   Rien à déclarer : une nouvelle <img> est prise en charge d'elle-même.
   Pour en exclure une, ajoutez l'attribut data-net.
   ───────────────────────────────────────────────────────────── */
window.VM_PIX = (() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = Math.min(innerWidth, innerHeight) < 600;
  const view = document.getElementById('view'), M = 46;   // marge de dispersion autour de la photo
  const cv = document.createElement('canvas');
  const gl = calm ? null : cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
  const items = new Map();
  let label = ['', ''];
  if (!gl) return { live: false, label() {}, scan() {} };

  const VS = `
  attribute vec2 a; attribute vec4 tint; attribute vec2 r;
  uniform vec2 box, full; uniform float k, cell, form, hold, s; uniform vec3 mouse; varying vec4 c; varying float sharp;
  void main(){
    float t = clamp((form - r.x * .4) / .6, 0., 1.), e = t * t * (3. - 2. * t), live = 1. - hold;
    vec2 home = a * box + ${M}. + (r - .5) * cell * .55 * live;
    float g = r.y * 6.2832;
    vec2 far = home + vec2(cos(g), sin(g)) * (30. + r.x * box.y * .45) + vec2(0., (r.y - .5) * box.y * .3);
    vec2 q = mix(far, home, e);
    float lift = pow(max(0., sin(a.x * 3.4 + a.y * 2.2 - s * .55)), 14.) * live;
    q += vec2(sin(a.y * 11. + s * .9 + r.x), cos(a.x * 10. + s * .8 + r.y)) * live * .9;
    q += vec2(cos(g + s * .4), sin(g + s * .4)) * lift * (2. + r.x * 7.);
    vec2 d = q - mouse.xy; float l = length(d);
    q += d / max(l, 1.) * pow(max(0., 1. - l / 70.), 2.) * 22. * live * mouse.z;
    float lum = dot(tint.rgb, vec3(.3, .59, .11));
    vec3 duo = lum < .5 ? mix(vec3(.3, .19, .26), vec3(.76, .58, .61), lum * 2.) : mix(vec3(.76, .58, .61), vec3(1., .96, .95), lum * 2. - 1.);
    c = vec4(mix(tint.rgb, duo, live * .26 + (1. - e) * .3) + lift * .1, tint.a * smoothstep(0., .35, t));
    sharp = hold;
    gl_Position = vec4(q.x / full.x * 2. - 1., 1. - q.y / full.y * 2., 0., 1.);
    gl_PointSize = max(1., cell * k * mix(1.02 + r.y * .5, 1.4, hold));
  }`;
  const FS = `precision mediump float; varying vec4 c; varying float sharp;
  void main(){ float s = mix(1. - smoothstep(.4, .5, length(gl_PointCoord - .5)), 1., sharp); gl_FragColor = vec4(c.rgb, 1.) * c.a * s; }`;
  let prog, u = {}, at = {}, lost = false;
  function init() {
    prog = gl.createProgram();
    for (const [t, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const sh = gl.createShader(t); gl.shaderSource(sh, src); gl.compileShader(sh); if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh)); gl.attachShader(prog, sh); }
    gl.linkProgram(prog); gl.useProgram(prog);
    for (const n of ['box', 'full', 'k', 'cell', 'form', 'hold', 's', 'mouse']) u[n] = gl.getUniformLocation(prog, n);
    for (const n of ['a', 'tint', 'r']) { at[n] = gl.getAttribLocation(prog, n); gl.enableVertexAttribArray(at[n]); }
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  }
  try { init(); } catch (e) { console.warn(e); return { live: false, label() {}, scan() {} }; }
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true; items.forEach(show); });
  cv.addEventListener('webglcontextrestored', () => { lost = false; init(); items.forEach(it => { it.key = ''; }); });

  const show = it => { it.im.style.opacity = ''; it.out.style.opacity = 0; };
  const sheet = document.createElement('canvas'), sx = sheet.getContext('2d', { willReadFrequently: true });

  /* Une particule par cellule, avec la couleur moyenne de la photo à cet endroit */
  function build(it, w, h) {
    const im = it.im, cap = small ? 30000 : 78000, cell = Math.max(small ? 2 : 2.1, Math.sqrt(w * h / cap));
    const nx = Math.max(2, Math.round(w / cell)), ny = Math.max(2, Math.round(h / cell)), cs = getComputedStyle(im);
    const iw = im.naturalWidth, ih = im.naturalHeight; let x = 0, y = 0, cw = iw, ch = ih;
    if (cs.objectFit === 'cover') { const s = Math.max(w / iw, h / ih), [px, py] = cs.objectPosition.split(' ').map(v => parseFloat(v) / 100); cw = w / s; ch = h / s; x = (iw - cw) * (isNaN(px) ? .5 : px); y = (ih - ch) * (isNaN(py) ? .5 : py); }
    sheet.width = nx; sheet.height = ny; sx.imageSmoothingQuality = 'high'; sx.drawImage(im, x, y, cw, ch, 0, 0, nx, ny);
    const px = sx.getImageData(0, 0, nx, ny).data, n = nx * ny, f = new Float32Array(n * 5), b = new Uint8Array(f.buffer);
    for (let i = 0; i < n; i++) {
      const o = i * 5; f[o] = (i % nx + .5) / nx; f[o + 1] = ((i / nx | 0) + .5) / ny;
      for (let j = 0; j < 4; j++) b[o * 4 + 8 + j] = px[i * 4 + j];
      f[o + 3] = Math.random(); f[o + 4] = Math.random();
    }
    if (it.buf) gl.deleteBuffer(it.buf);
    it.buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, it.buf); gl.bufferData(gl.ARRAY_BUFFER, f, gl.STATIC_DRAW);
    it.n = n; it.cell = cell;
  }

  const io = new IntersectionObserver(es => { for (const e of es) { const it = items.get(e.target); if (!it) continue; it.on = e.isIntersecting; if (!it.on && !it.pin) it.form = 0; } wake(); }, { rootMargin: '40px' });
  function add(im) {
    const out = document.createElement('canvas'), zone = im.closest('.frame') || im;
    out.className = 'pix'; out.setAttribute('aria-hidden', 'true'); im.after(out);
    const it = { im, out, ctx: out.getContext('2d'), form: 0, hold: 0, over: false, pin: false, on: false, key: '', mx: -999, my: -999 };
    im.dataset.pix = ''; items.set(im, it); io.observe(im);
    zone.classList.add('pinnable'); zone.tabIndex = 0; zone.setAttribute('role', 'button'); name(it, zone);
    it.zone = zone;
    const pin = () => { it.pin = !it.pin; it.over = it.pin && it.over; zone.setAttribute('aria-pressed', String(it.pin)); wake(); };
    zone.addEventListener('pointerenter', () => { it.over = true; wake(); });
    zone.addEventListener('pointerdown', () => { it.over = true; wake(); });
    for (const n of ['pointerleave', 'pointercancel']) zone.addEventListener(n, () => { it.over = false; });
    zone.addEventListener('focus', () => { if (zone.matches(':focus-visible')) { it.over = true; wake(); } }); zone.addEventListener('blur', () => { it.over = false; wake(); });
    zone.addEventListener('click', pin);
    zone.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pin(); } });
  }
  function name(it, zone = it.zone) { const a = it.im.alt; zone.setAttribute('aria-pressed', String(it.pin)); zone.setAttribute('aria-label', (a ? a + '. ' : '') + label[0]); }
  function scan() {
    for (const [im, it] of items) if (!im.isConnected) { io.unobserve(im); it.out.remove(); if (it.buf) gl.deleteBuffer(it.buf); items.delete(im); }
    view.querySelectorAll('.page:not([hidden]) img:not([data-net])').forEach(im => { if (!items.has(im) && im.offsetWidth >= 120 && im.offsetHeight >= 90 && !/\.svg($|\?)/.test(im.src)) add(im); });
  }

  let raf = 0, last = 0;
  function wake() { if (!raf) { last = 0; raf = requestAnimationFrame(tick); } }
  function tick(now) {
    raf = 0;
    const dt = Math.min(50, last ? now - last : 16) / 1000, s = now / 1000; last = now; let busy = false;
    if (lost || document.hidden) return;
    for (const it of items.values()) {
      const { im, out } = it;
      if (!it.on || !im.complete || !im.naturalWidth) { if (it.on) busy = true; continue; }
      const w = im.offsetWidth, h = im.offsetHeight; if (!w || !h) continue;
      const key = `${im.currentSrc || im.src}|${w}|${h}`;
      if (key !== it.key) {
        try { build(it, w, h); } catch { it.on = false; io.unobserve(im); show(it); continue; }   // lecture interdite : la photo reste simple
        if (it.key) it.form = 1;   // changement d'image : la transition du site s'en est déjà chargée
        it.key = key;
        const k = it.k = Math.min(devicePixelRatio || 1, 2, 3000 / Math.max(w, h));
        out.width = Math.round((w + M * 2) * k); out.height = Math.round((h + M * 2) * k);
        Object.assign(out.style, { width: w + M * 2 + 'px', height: h + M * 2 + 'px' });
      }
      out.style.left = im.offsetLeft + im.clientLeft - M + 'px'; out.style.top = im.offsetTop + im.clientTop - M + 'px';
      const goal = it.pin || it.over ? 1 : 0;
      it.form = Math.min(1, it.form + dt / 1.7);
      it.hold += Math.sign(goal - it.hold) * Math.min(Math.abs(goal - it.hold), dt / (goal ? .42 : .8));
      const hold = it.hold * it.hold * (3 - 2 * it.hold), clear = Math.max(0, (hold - .8) / .2);
      im.style.opacity = clear > 0 ? '' : .62 * Math.max(0, it.form - .8) * 5;   // un voile de la photo comble les vides
      out.style.opacity = 1 - clear;
      if (clear >= 1 && goal) continue;   // photo nette : plus rien à dessiner
      busy = true;
      const W = out.width, H = out.height;
      if (cv.width < W || cv.height < H) { cv.width = Math.max(cv.width, W); cv.height = Math.max(cv.height, H); }
      gl.viewport(0, cv.height - H, W, H); gl.enable(gl.SCISSOR_TEST); gl.scissor(0, cv.height - H, W, H);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.bindBuffer(gl.ARRAY_BUFFER, it.buf);
      gl.vertexAttribPointer(at.a, 2, gl.FLOAT, false, 20, 0); gl.vertexAttribPointer(at.tint, 4, gl.UNSIGNED_BYTE, true, 20, 8); gl.vertexAttribPointer(at.r, 2, gl.FLOAT, false, 20, 12);
      gl.uniform2f(u.box, w, h); gl.uniform2f(u.full, w + M * 2, h + M * 2);
      gl.uniform1f(u.k, it.k); gl.uniform1f(u.cell, it.cell); gl.uniform1f(u.form, it.form); gl.uniform1f(u.hold, hold); gl.uniform1f(u.s, s % 1000); gl.uniform3f(u.mouse, -999, -999, 0);
      gl.drawArrays(gl.POINTS, 0, it.n);
      it.ctx.clearRect(0, 0, W, H); it.ctx.drawImage(cv, 0, 0, W, H, 0, 0, W, H);
    }
    if (busy) raf = requestAnimationFrame(tick);
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(); });
  addEventListener('resize', wake);
  view.addEventListener('load', wake, true);
  setInterval(() => { if (!document.hidden) { scan(); wake(); } }, 700);
  return { live: true, scan, label(a) { label = [a]; items.forEach(it => name(it)); } };
})();
