'use strict';
/* Barre de navigation vivante : elle s'efface pendant la descente, revient au repos,
   et ses particules comme ses icônes réagissent toujours par paires, en miroir. */
(() => {
  const dock = document.getElementById('dock'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let y0 = scrollY, rest = 0;
  const settle = () => dock.classList.remove('ghost');
  addEventListener('scroll', () => {
    const d = scrollY - y0; y0 = scrollY; clearTimeout(rest); rest = setTimeout(settle, 650);
    if (d > 2) dock.classList.add('ghost'); else if (d < -2) settle();
    speed = Math.max(-40, Math.min(40, speed + d * .35)); wake();
  }, { passive: true });
  dock.addEventListener('focusin', settle);
  let speed = 0; if (calm) return;

  const cv = document.createElement('canvas'), x = cv.getContext('2d'), PAD = 34, N = 150, INK = ['#573443', '#a2586a', '#7f98bd', '#cf9da6'];
  cv.className = 'dock-dust'; cv.setAttribute('aria-hidden', 'true'); document.body.append(cv);
  const P = Array.from({ length: N }, (_, i) => ({ t: (i + .5) / N, r: Math.random(), x: 0, y: 0, vx: 0, vy: 0, c: INK[i % 4] }));
  let raf = 0, last = 0, live = 0, W = 0, H = 0, mx = null, my = 0, pulse = 0;
  const icons = () => [...dock.children];
  function wake() { live = 1; if (!raf) { last = 0; raf = requestAnimationFrame(tick); } }
  function fit() { const r = dock.getBoundingClientRect(), k = Math.min(2, devicePixelRatio || 1), w = r.width + PAD * 2, h = r.height + PAD * 2; if (w !== W || h !== H) { W = w; H = h; cv.width = w * k; cv.height = h * k; cv.style.width = w + 'px'; cv.style.height = h + 'px'; x.setTransform(k, 0, 0, k, 0, 0); } cv.style.transform = `translate(${r.left - PAD}px,${r.top - PAD}px)`; return r; }
  // Moitié droite du contour de la pilule, du milieu haut au milieu bas
  function edge(t, w, h) { const R = h / 2, s = w / 2 - R, L = 2 * s + Math.PI * R; let d = t * L; if (d < s) return [d, -R]; d -= s; if (d < Math.PI * R) { const a = -Math.PI / 2 + d / R; return [s + Math.cos(a) * R, Math.sin(a) * R]; } d -= Math.PI * R; return [s - d, R]; }
  function tick(now) {
    raf = 0; const dt = Math.min(2, last ? (now - last) / 16.7 : 1); last = now;
    const r = fit(), hid = document.body.classList.contains('at-home'), s = now / 1000; live *= Math.pow(.985, dt); speed *= Math.pow(.88, dt); pulse *= Math.pow(.93, dt);
    x.clearRect(0, 0, W, H);
    if (!hid) {
      const cx = W / 2, cy = H / 2, m = mx === null ? null : Math.abs(mx - r.left - r.width / 2), v = Math.abs(speed), dir = Math.sign(speed);
      for (const p of P) {
        let [gx, gy] = edge(p.t, r.width, r.height); const n = v * (.25 + p.r * .9) + pulse * p.r * 26;
        gx += n * .7 + Math.sin(s * 1.6 + p.r * 20) * (1 + live * 2); gy += -dir * v * p.r * .7 + Math.cos(s * 1.3 + p.r * 30) * (1 + live * 2) + (gy < 0 ? -1 : 1) * pulse * p.r * 12;
        if (m !== null && p.r > .45) { const a = p.t * 50 + s * 2.2; const q = 22 + p.r * 6; gx = m + Math.cos(a) * q; gy = Math.sin(a) * q; }
        p.vx = (p.vx + (gx - p.x) * .09 * dt) * Math.pow(.78, dt); p.vy = (p.vy + (gy - p.y) * .09 * dt) * Math.pow(.78, dt); p.x += p.vx * dt; p.y += p.vy * dt;
        x.globalAlpha = Math.min(1, .22 + p.r * .3 + live * .35); x.fillStyle = p.c; const z = 1 + p.r * 1.1;
        x.fillRect(cx + p.x - z / 2, cy + p.y - z / 2, z, z); x.fillRect(cx - p.x - z / 2, cy + p.y - z / 2, z, z);
      }
      // Les icônes s'inclinent en symétrie autour du centre
      const L = icons(), c = (L.length - 1) / 2;
      L.forEach((a, i) => { const k = (i - c) / c, from = mx === null ? 9 : Math.min(Math.abs(a.offsetLeft + a.offsetWidth / 2 - r.width / 2 - m), Math.abs(a.offsetLeft + a.offsetWidth / 2 - r.width / 2 + m)) / 46, up = mx === null ? 0 : Math.exp(-from * from) * 5; a.style.transform = `translate(${(k * v * .16).toFixed(2)}px,${(-up + Math.abs(k) * speed * -.22).toFixed(2)}px) rotate(${(k * speed * .55).toFixed(2)}deg)`; });
    }
    if (live > .03 || mx !== null || v0() ) raf = requestAnimationFrame(tick); else icons().forEach(a => { a.style.transform = ''; });
  }
  const v0 = () => Math.abs(speed) > .1;
  dock.addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; mx = e.clientX; settle(); wake(); });
  dock.addEventListener('pointerleave', () => { mx = null; });
  dock.addEventListener('pointerdown', () => { pulse = 1; wake(); });
  addEventListener('resize', wake); if (window.ResizeObserver) new ResizeObserver(wake).observe(dock); addEventListener('hashchange', () => { pulse = .7; setTimeout(wake, 60); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else wake(); });
  wake();
})();
