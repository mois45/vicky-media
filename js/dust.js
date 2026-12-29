'use strict';
/* Poussière de particules, pour les pages simples */
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cv = document.createElement('canvas'), c = cv.getContext('2d'), C = ['#a2586a', '#c98f9b', '#b08d7c', '#8ea6d8']; cv.setAttribute('aria-hidden', 'true'); cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none'; document.body.prepend(cv);
  let W, H, mx = -999, my = -999, last = 0; const D = Array.from({ length: innerWidth < 600 ? 90 : 190 }, (_, i) => ({ x: Math.random(), y: Math.random(), v: .004 + Math.random() * .012, r: .6 + Math.random() * 1.5, g: Math.random() * 6.3, c: C[i % 4] }));
  const fit = () => { const k = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * k; cv.height = H * k; c.setTransform(k, 0, 0, k, 0, 0); }; fit(); addEventListener('resize', fit); addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
  (function draw(t) { requestAnimationFrame(draw); if (document.hidden || t - last < 30) return; const dt = Math.min(.1, (t - last) / 1000); last = t; c.clearRect(0, 0, W, H); for (const d of D) { d.y -= d.v * dt; if (d.y < -.02) { d.y = 1.02; d.x = Math.random(); } let x = d.x * W + Math.sin(t / 2600 + d.g) * 14, y = d.y * H; const a = x - mx, b = y - my, l = Math.hypot(a, b); if (l < 110) { x += a / l * (110 - l) * .4; y += b / l * (110 - l) * .4; } c.globalAlpha = .28 + .3 * Math.sin(t / 1100 + d.g * 4) ** 2; c.fillStyle = d.c; c.beginPath(); c.arc(x, y, d.r, 0, 6.283); c.fill(); } })(0);
})();
