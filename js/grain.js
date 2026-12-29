'use strict';
/* ─────────────────────────────────────────────────────────────
   La matière du grand écran : films, images, noms et logos y sont
   faits de particules, à leurs propres couleurs.
   Entre deux plans, les mêmes particules s'envolent et recomposent l'image suivante.
   Pointeur : elles s'écartent. Appui maintenu : l'image devient nette.
   ───────────────────────────────────────────────────────────── */
window.VM_GRAIN = host => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, small = Math.min(innerWidth, innerHeight) < 600;
  const cv = document.createElement('canvas'); cv.className = 'grain'; cv.setAttribute('aria-hidden', 'true');
  const gl = calm ? null : cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
  const none = { live: false, set() {}, run() {}, off() {} };
  if (!gl || gl.getParameter(gl.MAX_VERTEX_TEXTURE_IMAGE_UNITS) < 2) return none;
  const VS = `
  attribute vec2 a, r; uniform sampler2D A, B; uniform vec2 box; uniform float k, cell, p, out_, hold, s, dir; uniform vec3 mouse; varying vec4 c;
  void main(){
    float t = clamp(p * 1.55 - r.x * .55, 0., 1.), e = t * t * (3. - 2. * t), fly = sin(e * 3.14159), live = 1. - hold, g = r.y * 6.2832;
    vec3 col = mix(texture2D(A, a).rgb, texture2D(B, a).rgb, smoothstep(.3, .7, e));
    vec2 q = a * box + (r - .5) * cell * .5 * live;
    vec2 away = vec2(cos(g + e * 2.4), sin(g + e * 2.4)) * (box.y * (.08 + r.x * .34));
    q += (away + vec2(-dir * box.x * .1 * (e - .5), sin(a.x * 7. + r.y * 2.) * box.y * .06)) * fly;
    q += (away * 1.5 + vec2(0., box.y * .12)) * out_ * out_;
    float lift = pow(max(0., sin(a.x * 4.2 + a.y * 2.4 - s * .6)), 10.) * live;
    q += vec2(sin(a.y * 13. + s * 1.1 + g), cos(a.x * 12. + s + g)) * live * 1.1;
    q += vec2(cos(g + s * .5), sin(g + s * .5)) * lift * (2. + r.x * 8.);
    vec2 d = q - mouse.xy; float l = length(d); q += d / max(l, 1.) * pow(max(0., 1. - l / 95.), 2.) * 34. * live * mouse.z;
    float tw = .5 + .5 * sin(s * 1.7 + g * 3.);
    col += (lift * .16 + fly * .12 + tw * step(.93, r.x) * .2) * live;
    c = vec4(col, (1. - fly * .25) * (1. - out_) * live);
    gl_Position = vec4(q.x / box.x * 2. - 1., 1. - q.y / box.y * 2., 0., 1.);
    gl_PointSize = max(1.5, cell * k * (.86 + r.y * .5 + lift * .5 + fly * .35));
  }`;
  const FS = 'precision mediump float; varying vec4 c; void main(){ float m = 1. - smoothstep(.36, .5, length(gl_PointCoord - .5)); gl_FragColor = vec4(c.rgb, 1.) * c.a * m; }';
  const QV = 'attribute vec2 a; varying vec2 v; void main(){ v = a; gl_Position = vec4(a.x * 2. - 1., 1. - a.y * 2., 0., 1.); }';
  const QF = 'precision mediump float; varying vec2 v; uniform sampler2D A, B; uniform float p, o; void main(){ gl_FragColor = vec4(mix(texture2D(A, v).rgb, texture2D(B, v).rgb, smoothstep(.35, .65, p)), 1.) * o; }';
  let P, Q, grid, quad, tex, n = 0, w = 0, h = 0, k = 1, cell = 2, dead = false;
  const make = (v, f) => { const pr = gl.createProgram(); for (const [t, x] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const sh = gl.createShader(t); gl.shaderSource(sh, x); gl.compileShader(sh); if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh)); gl.attachShader(pr, sh); } gl.linkProgram(pr); const u = {}; for (let i = 0; i < gl.getProgramParameter(pr, gl.ACTIVE_UNIFORMS); i++) { const m = gl.getActiveUniform(pr, i).name; u[m] = gl.getUniformLocation(pr, m); } return { pr, u, a: gl.getAttribLocation(pr, 'a'), r: gl.getAttribLocation(pr, 'r') }; };
  function init() {
    P = make(VS, FS); Q = make(QV, QF); grid = gl.createBuffer(); quad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
    tex = [0, 1].map(i => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); for (const [a, b] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, a, b); return t; });
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  }
  try { init(); } catch (e) { console.warn(e); return none; }
  const sheet = document.createElement('canvas'), prev = document.createElement('canvas'), sx = sheet.getContext('2d'), px = prev.getContext('2d');
  const send = (i, c) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, tex[i]); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, c); };
  function size() {
    const W = host.clientWidth, H = host.clientHeight; if (!W || !H || W === w && H === h) return; w = W; h = H;
    k = Math.min(devicePixelRatio || 1, 2, 2600 / Math.max(w, h)); cv.width = Math.round(w * k); cv.height = Math.round(h * k);
    cell = Math.max(small ? 2 : 2.4, Math.sqrt(w * h / (small ? 34000 : 105000)));
    const nx = Math.round(w / cell), ny = Math.round(h / cell), f = new Float32Array((n = nx * ny) * 4);
    for (let i = 0; i < n; i++) { f[i * 4] = (i % nx + .5) / nx; f[i * 4 + 1] = ((i / nx | 0) + .5) / ny; f[i * 4 + 2] = Math.random(); f[i * 4 + 3] = Math.random(); }
    gl.bindBuffer(gl.ARRAY_BUFFER, grid); gl.bufferData(gl.ARRAY_BUFFER, f, gl.STATIC_DRAW);
    const q = Math.min(1.6 * (devicePixelRatio > 1 ? 1.25 : 1), (small ? 900 : 1280) / w), keep = sheet.width > 1 && prev.width > 0 ? null : 1;
    for (const c of [sheet, prev]) { c.width = Math.round(w * q); c.height = Math.round(h * q); }
    sx.fillStyle = px.fillStyle = '#2c1a23'; sx.fillRect(0, 0, sheet.width, sheet.height); px.fillRect(0, 0, prev.width, prev.height); send(0, prev); send(1, sheet); if (!keep) p = 1; stale = true; wake();
  }
  let src = null, dir = 1, p = 1, gone = 0, away = false, hold = 0, press = false, on = false, near = 0, over = false, mx = 0, my = 0, born = 0, s = 0, last = 0, raf = 0, stale = true, waited = 0;
  function tick(now) {
    raf = 0; if (dead || document.hidden || !w) return;
    const dt = Math.min(.05, last ? (now - last) / 1000 : .016); last = now; if (on) { s += dt; born += dt; }
    if (src) {
      const ok = (stale || src.moves && on || p < 1) ? src.paint(sx, sheet.width, sheet.height, born) : true;
      if (ok !== false) { if (ok !== true || stale || src.moves) send(1, sheet); stale = false; if (p < 1) p = Math.min(1, p + dt / 1.25); } else { stale = true; waited += dt; if (waited > 4) { fallback(); return; } }
    }
    const to = (v, g, q) => v + Math.sign(g - v) * Math.min(Math.abs(g - v), dt / q);
    gone = to(gone, away ? 1 : 0, .7); hold = to(hold, press ? 1 : 0, .35); near = to(near, over ? 1 : 0, .4);
    gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    const e = p * p * (3 - 2 * p), H = hold * hold * (3 - 2 * hold), base = (1 - Math.sin(e * Math.PI) * .92) * (1 - gone) * (.8 + .2 * H);
    gl.useProgram(Q.pr); gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.enableVertexAttribArray(Q.a); gl.vertexAttribPointer(Q.a, 2, gl.FLOAT, false, 0, 0); gl.uniform1i(Q.u.A, 0); gl.uniform1i(Q.u.B, 1); gl.uniform1f(Q.u.p, e); gl.uniform1f(Q.u.o, base); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    if (H < 1 && gone < 1) {
      const u = P.u; gl.useProgram(P.pr); gl.bindBuffer(gl.ARRAY_BUFFER, grid); gl.enableVertexAttribArray(P.a); gl.enableVertexAttribArray(P.r); gl.vertexAttribPointer(P.a, 2, gl.FLOAT, false, 16, 0); gl.vertexAttribPointer(P.r, 2, gl.FLOAT, false, 16, 8);
      gl.uniform1i(u.A, 0); gl.uniform1i(u.B, 1); gl.uniform2f(u.box, w, h); for (const [q, v] of [['k', k], ['cell', cell], ['p', p], ['out_', gone], ['hold', H], ['s', s % 1000], ['dir', dir]]) gl.uniform1f(u[q], v); gl.uniform3f(u.mouse, mx, my, near); gl.drawArrays(gl.POINTS, 0, n);
    }
    if (on && !(away && gone === 1) || p < 1 && !(away && gone === 1) || gone !== (away ? 1 : 0) || hold !== (press ? 1 : 0) || near !== (over ? 1 : 0) || stale && src) raf = requestAnimationFrame(tick); else last = 0;
  }
  const wake = () => { if (!raf && !dead) { last = 0; raf = requestAnimationFrame(tick); } };
  const fallback = () => { dead = true; host.classList.remove('alive'); cv.remove(); };
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); fallback(); });
  host.prepend(cv); host.classList.add('alive'); new ResizeObserver(size).observe(host); size();
  const box = () => host.getBoundingClientRect();
  host.addEventListener('pointermove', e => { if (e.pointerType === 'touch' && !press) return; const r = box(); mx = e.clientX - r.left; my = e.clientY - r.top; over = true; wake(); });
  let hpt = 0; host.addEventListener('pointerdown', e => { const r = box(); mx = e.clientX - r.left; my = e.clientY - r.top; over = true; if (!e.target.closest('a,button')) hpt = setTimeout(() => { press = true; wake(); }, 220); wake(); });
  const up = e => { clearTimeout(hpt); press = false; if (!e || e.type !== 'pointerup' || e.pointerType !== 'mouse') over = false; wake(); }; for (const q of ['pointerup', 'pointercancel', 'pointerleave']) host.addEventListener(q, up);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(); });
  return {
    get live() { return !dead; },
    set(next, d = 1) { if (dead) return; if (src && gone < .5) { px.drawImage(sheet, 0, 0); } else { px.fillStyle = '#2c1a23'; px.fillRect(0, 0, prev.width, prev.height); } send(0, prev); src = next; dir = d; p = 0; born = 0; waited = 0; stale = true; away = false; if (gone === 1) gone = 0; wake(); },
    off() { away = true; wake(); }, run(v) { on = v; wake(); }
  };
};
/* Peintres : ce que les particules doivent représenter */
window.VM_GRAIN.fit = (c, im, iw, ih, W, H, zoom = 1, dx = 0, whole = false) => { const z = (whole ? Math.min(W / iw, H / ih) : Math.max(W / iw, H / ih)) * zoom, a = iw * z, b = ih * z; if (whole) { c.fillStyle = '#2c1a23'; c.fillRect(0, 0, W, H); } c.drawImage(im, (W - a) / 2 + dx * W, (H - b) / 2, a, b); };
window.VM_GRAIN.dusk = (c, W, H, t) => { const g = c.createLinearGradient(0, 0, W, H * .8), q = Math.sin(t * .25) * .12; g.addColorStop(0, '#33202a'); g.addColorStop(.55 + q, '#74415a'); g.addColorStop(1, '#c08493'); c.fillStyle = g; c.fillRect(0, 0, W, H); };

/* ── Sphères de particules autour des icônes, et étincelles au toucher ── */
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const orbs = new Map(), COL = ['#573443', '#a2586a', '#c98f9b', '#b08d7c', '#8ea6d8'];
  const io = new IntersectionObserver(es => es.forEach(e => { const o = orbs.get(e.target); if (o) o.on = e.isIntersecting; }), { rootMargin: '30px' });
  function find() {
    for (const [el, o] of orbs) if (!el.isConnected) { io.unobserve(el); orbs.delete(el); }
    document.querySelectorAll('.ball,.steps .orb').forEach(el => { if (orbs.has(el)) return; const cv = document.createElement('canvas'); cv.className = 'halo'; cv.setAttribute('aria-hidden', 'true'); el.append(cv); const D = Array.from({ length: 170 }, () => { const z = Math.random() * 2 - 1; return [Math.random() * 6.283, z, Math.sqrt(1 - z * z), 1.02 + Math.random() ** 2 * .36, Math.random() * COL.length | 0, .7 + Math.random() * 1.3]; }); const o = { cv, c: cv.getContext('2d'), D, on: false, kick: 1, spin: Math.random() * 6 }; orbs.set(el, o); io.observe(el); const host = el.closest('a') || el; host.addEventListener('pointerenter', () => { o.kick = Math.max(o.kick, .55); }); host.addEventListener('pointerdown', () => { o.kick = 1.3; }); });
  }
  const sky = document.createElement('canvas'), sc = sky.getContext('2d'); sky.className = 'sparks'; sky.setAttribute('aria-hidden', 'true'); document.body.append(sky); let bits = [];
  addEventListener('pointerdown', e => { const b = e.target.closest?.('button,a,.btn,.tile,summary,label'); if (!b) return; for (let i = 0; i < 26; i++) { const g = Math.random() * 6.283, v = 40 + Math.random() * 190; bits.push([e.clientX, e.clientY, Math.cos(g) * v, Math.sin(g) * v, .45 + Math.random() * .45, 0, 1 + Math.random() * 2, COL[Math.random() * COL.length | 0]]); } }, { passive: true });
  let last = 0, dirty = false;
  (function loop(now) {
    requestAnimationFrame(loop); const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; if (document.hidden) return;
    const k = Math.min(devicePixelRatio || 1, 2);
    for (const [el, o] of orbs) {
      const R = el.offsetWidth / 2; if (!o.on || !R) continue; const S = Math.round(R * 3.4), c = o.c; if (o.cv.width !== Math.round(S * k)) { o.cv.width = o.cv.height = Math.round(S * k); o.cv.style.width = o.cv.style.height = S + 'px'; }
      o.kick = Math.max(0, o.kick - dt * .9); o.spin += dt * (.5 + o.kick * 4); c.setTransform(k, 0, 0, k, S * k / 2, S * k / 2); c.clearRect(-S / 2, -S / 2, S, S);
      const tilt = .42, ct = Math.cos(tilt), st = Math.sin(tilt);
      for (const [a, z, q, r, m, d] of o.D) { const x = Math.cos(a + o.spin * (.6 + q * .4)) * q, y0 = Math.sin(a + o.spin * (.6 + q * .4)) * q, y = z * ct - y0 * st, f = z * st + y0 * ct, l = r * R * (1 + o.kick * o.kick * .22 * (d - .4)), X = x * l, Y = y * l, u = Math.hypot(X, Y); if (f > 0 ? u < R * .72 : u < R * .98) continue; c.globalAlpha = f > 0 ? .95 : .4; c.fillStyle = u < R ? '#f7d9d8' : COL[m]; c.beginPath(); c.arc(X, Y, d * (f > 0 ? 1 : .7), 0, 6.283); c.fill(); }
    }
    if (bits.length || dirty) {
      const W = innerWidth, H = innerHeight; if (sky.width !== W * k || sky.height !== H * k) { sky.width = W * k; sky.height = H * k; } sc.setTransform(k, 0, 0, k, 0, 0); sc.clearRect(0, 0, W, H); dirty = bits.length > 0;
      bits = bits.filter(b => (b[5] += dt) < b[4]); for (const b of bits) { const f = Math.exp(-dt * 4.5); b[2] *= f; b[3] = b[3] * f + 60 * dt; b[0] += b[2] * dt; b[1] += b[3] * dt; sc.globalAlpha = 1 - b[5] / b[4]; sc.fillStyle = b[7]; sc.beginPath(); sc.arc(b[0], b[1], b[6], 0, 6.283); sc.fill(); }
    }
  })(0);
  setInterval(find, 600); addEventListener('load', find);
})();
