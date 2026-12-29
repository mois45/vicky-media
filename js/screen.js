'use strict';
/* Écran de l'accueil : films, images, actualités et publications des membres.
   Les cartes ouvrent chaque service dans l'écran, sans quitter l'accueil. */
window.VM_SCREEN = ({ $, all, esc, icon, t, state, P, G, S, STEPS, plan, setPlan, catName, day, scene, openCraft, copyMail }) => {
  const box = $('screen'), inner = $('screenIn'), G2 = window.VM_GRAIN, GR = G2(inner), FX = window.VM_FX, calm = window.VM_FX.calm, src = p => window.VM_SITE.src(p), C = window.VM_CONFIG;
  let list = [], at = 0, filter = 'all', playing = !calm, app = null, visible = true, members = [], named = '', fmt = 'tiktok', craft = 0, step = 0, stepT = 0;
  const ytId = u => { try { const x = new URL(u), h = x.hostname.replace(/^(www|m)\./, ''); const id = h === 'youtu.be' ? x.pathname.slice(1) : /^youtube(-nocookie)?\.com$/.test(h) ? x.searchParams.get('v') || /^\/(?:shorts|embed|live)\/([\w-]+)/.exec(x.pathname)?.[1] : ''; return /^[\w-]{11}$/.test(id) ? id : null; } catch { return null; } };
  function build() {
    const x = t(), L = state.lang, news = window.VM_NEWS.slice(0, 6).map(n => ({ k: 'news', n })), i = ['fr', 'en', 'ar'].indexOf(L);
    const own = (window.VM_TEXT.fr.screenVideos || '').split('\n').map(l => { const [u, ...c] = l.split('|'), id = ytId(u.trim()); return id && { k: 'film', yt: id, title: c.join('|').trim() || 'Vicky Media' }; }).filter(Boolean);
    const film = [{ k: 'film', src: 'assets/film-studio.mp4', poster: 'assets/scene-campaign.webp', title: x.scrFilm1 }, { k: 'film', src: 'assets/film-parfum.mp4', poster: 'assets/scene-camera.webp', title: x.scrFilm2 }];
    const pics = [['scene-digital.webp', 'digital'], ['scene-article.webp', 'article'], ['scene-brand.webp', 'brand'], ['scene-film.webp', 'film']].map(([f, s]) => ({ k: 'pic', src: 'assets/' + f, title: S.find(q => q.icon === s)?.[L][0] || '', alt: window.VM_ALGO.scenes[s][i], craft: S.findIndex(q => q.icon === s) }));
    const mem = members.slice(0, 4).map(p => ({ k: 'post', p }));
    const a = [[...own, ...film], news, pics, mem], out = [];
    for (let n = 0; n < Math.max(...a.map(q => q.length)); n++) for (const q of a) if (q[n]) out.push(q[n]);
    list = out.filter(s => filter === 'all' || s.k === filter); if (named && filter === 'all') list.unshift({ k: 'name' });
    at = Math.min(at, list.length - 1);
  }
  const cap = (title, more = '') => `<div class="scr-cap"><p>${esc(title)}</p>${more}</div>`;
  const html = s => {
    const x = t();
    if (s.k === 'film') return s.yt ? `<div class="scr-yt"><img src="${src('assets/scene-film.webp')}" alt="" data-net><button type="button" class="scr-play" data-a="yt" data-id="${s.yt}">${icon('play')}<span>${esc(s.title)}</span></button><small>${x.scrYt}</small></div>` : `<video muted playsinline preload="auto" poster="${src(s.poster)}" src="${s.src}" aria-label="${esc(s.title)}"></video>${cap(s.title)}`;
    if (s.k === 'pic') return `<img class="pan" src="${src(s.src)}" alt="${esc(s.alt)}" data-net>${cap(s.title, `<button type="button" data-a="craft" data-n="${s.craft}">${x.servBtn}</button>`)}`;
    if (s.k === 'news') { const n = s.n, q = n[state.lang]; return `<div class="scr-news"><span class="big" aria-hidden="true">${icon(n.platform)}</span><div><p class="when">${icon(n.platform)}${catName(n.platform)}<time datetime="${n.date}">${day(n.date)}</time></p><h2>${esc(q.t)}</h2><p class="txt">${esc(q.d)}</p><p class="go"><a href="${esc(n.url)}" target="_blank" rel="noopener">${esc(n.src)} ${icon('ext')}</a><button type="button" data-app="news">${x.scrAllNews}</button></p></div></div>`; }
    if (s.k === 'post') return `${s.p.img ? `<img class="back" src="${C.api}/img/${s.p.id}" alt="" data-net data-post>` : ''}<div class="scr-post"><p class="when">${icon('club')}<bdi>${esc(s.p.name)}</bdi></p><h2 dir="auto">${esc(s.p.text)}</h2><p class="go"><a href="#club">${x.scrMember}</a></p></div>`;
    return `<div class="scr-name"><p>${x.scrYour}</p><h2 dir="auto">${esc(named)}</h2><p class="go"><a href="#club">${x.spellDone}</a></p></div>`;
  };
  /* Les images du serveur passent par un blob : la page n'autorise aucune image distante */
  const blobs = {}; const remote = el => all('img[data-post]', el).forEach(async im => { const u = im.getAttribute('src'); im.removeAttribute('src'); try { blobs[u] ??= URL.createObjectURL(await (await fetch(u, { credentials: 'omit' })).blob()); im.src = blobs[u]; } catch { im.remove(); } });
  const pic = (el, shade) => { const im = el.querySelector('img'); let ok = false; if (im) im.decode?.().then(() => { ok = true; }, () => { ok = im.naturalWidth > 0; }); return { moves: true, paint(c, W, H, t) { if (!im || !(ok || im.complete && im.naturalWidth)) return false; const e = Math.min(1, t / 9); G2.fit(c, im, im.naturalWidth, im.naturalHeight, W, H, 1.02 + e * .12, -.015 * e); if (shade) { c.fillStyle = `rgb(38 22 30/${shade})`; c.fillRect(0, 0, W, H); } } }; };
  const word = (c, W, H, text, font) => { let z = H * (W > H * 1.9 ? .42 : .34); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff6f4'; c.font = `600 ${z}px ${font}`; const m = c.measureText(text).width; if (m > W * .86) { z *= W * .86 / m; c.font = `600 ${z}px ${font}`; } c.direction = /[\u0600-\u06ff]/.test(text) ? 'rtl' : 'ltr'; c.fillText(text, W / 2, H * (W > H * 1.9 ? .45 : .36)); };
  function matter(s, el) {
    if (s.k === 'film' && !s.yt) { const v = el.querySelector('video'), im = new Image(); im.src = v.poster; return { moves: true, paint(c, W, H) { const a = v.readyState >= 2 ? v : im.complete && im.naturalWidth ? im : null; if (!a) return false; G2.fit(c, a, a.videoWidth || a.naturalWidth, a.videoHeight || a.naturalHeight, W, H, 1, 0, H > W); } }; }
    if (s.k === 'film') return pic(el, .55); if (s.k === 'pic') return pic(el, 0); if (s.k === 'post' && s.p.img) return pic(el, .6);
    if (s.k === 'name') { const f = getComputedStyle(el.querySelector('h2')).fontFamily; return { moves: true, paint(c, W, H, t) { G2.dusk(c, W, H, t); word(c, W, H, named, f); } }; }
    const [b, d] = window.VM_ICONS[s.k === 'news' ? s.n.platform : 'club'], path = new Path2D(d), side = document.documentElement.dir === 'rtl' ? .2 : .8;
    return { moves: true, paint(c, W, H, t) { G2.dusk(c, W, H, t); const z = H * .74 / b * (1 + Math.sin(t * .7) * .025); c.save(); c.translate(W * (W > H * 1.9 ? side : .5), H / 2); c.rotate(Math.sin(t * .5) * .05); c.scale(z, z); c.translate(-b / 2, -b / 2); c.globalAlpha = W > H * 1.9 ? .85 : .3; c.fillStyle = '#f3c6c4'; c.fill(path); c.restore(); } };
  }
  function put(markup, cls, dir = 1) {
    const old = all(':scope > .scr', inner).at(-1), el = document.createElement('div'); el.className = 'scr ' + cls; el.style.setProperty('--d', dir * (document.documentElement.dir === 'rtl' ? -1 : 1));
    el.innerHTML = markup.replace(/(<img[^>]*?)src="(https:[^"]+)"/g, '$1data-src="$2"'); all('img[data-src]', el).forEach(im => { im.setAttribute('src', im.dataset.src); }); remote(el);
    all(':scope > .scr', inner).slice(0, -1).forEach(n => n.remove()); inner.append(el);
    if (old) { old.inert = true; old.querySelector('video')?.pause(); old.querySelector('iframe')?.remove(); if (calm || GR.live) old.remove(); else { old.classList.add('bye'); setTimeout(() => old.remove(), 650); } }
    if (!calm) el.classList.add('hi'); return el;
  }
  const bar = $('screenBar'), running = () => playing && visible && !app && !document.hidden;
  function clock(sec) { bar.classList.remove('run'); bar.style.width = ''; void bar.offsetWidth; if (sec) { bar.style.animationDuration = sec + 's'; bar.classList.add('run'); } }
  bar.addEventListener('animationend', () => next(1, true));
  function sync() {
    GR.run(running());
    box.classList.toggle('held', !running()); const b = $('screenPlay'), x = t(); b.innerHTML = icon(playing && !app ? 'pause' : 'play'); b.setAttribute('aria-label', playing && !app ? x.scrPause : x.scrPlay);
    const v = inner.lastElementChild?.querySelector('video'); if (v) running() ? v.play().catch(() => { if (!bar.classList.contains('run')) clock(7); }) : v.pause();
  }
  function show(dir = 1) {
    const s = list[at]; if (!s) return; app = null; box.classList.remove('app'); all('[data-app]', $('portals')).forEach(c => c.removeAttribute('aria-current'));
    const el = put(html(s), 's-' + s.k, dir), v = el.querySelector('video'); GR.set(matter(s, el), dir * (document.documentElement.dir === 'rtl' ? -1 : 1));
    if (v) { v.muted = true; clock(0); v.addEventListener('timeupdate', () => { if (!bar.classList.contains('run') && v.duration) bar.style.width = v.currentTime / v.duration * 100 + '%'; }); v.addEventListener('ended', () => next(1, true)); v.addEventListener('error', () => clock(6)); } else clock(s.k === 'news' ? 10 : s.k === 'name' ? 12 : s.yt ? 8 : 7);
    $('screenNum').textContent = `${at + 1} / ${list.length}`; sync();
  }
  function next(d, auto) { if (app && auto) return; if (!app) at = (at + d + list.length) % list.length; show(d); }

  /* ── Services ouverts dans l'écran ── */
  const chips = (items, on, key) => `<div class="scr-chips">${items.map(([id, l, i]) => `<button type="button" data-${key}="${id}" aria-pressed="${String(id) === String(on)}">${i ? icon(i) : ''}<span>${esc(l)}</span></button>`).join('')}</div>`;
  const page = (p, l) => `<a class="btn" href="#${p}">${l}</a>`;
  const APPS = {
    formats: () => { const x = t(), p = P.find(q => q.id === fmt), r = p.w / p.h; return { h: x.fmtTitle, body: `${chips(P.map(q => [q.id, q.name, q.id]), fmt, 'fmt')}<p class="dim" dir="ltr"><b>${p.name}</b> ${p.w} × ${p.h}</p><div class="scr-row">${page('formats', x.tryOwn)}</div>`, side: `<div class="shape"><div style="aspect-ratio:${p.w}/${p.h};${r > 1.2 ? 'width:100%' : 'height:100%'}"><img src="${src('assets/scene-camera.webp')}" alt=""></div></div>` }; },
    news: () => { const x = t(); return { h: x.newsTitle, body: `<ul class="scr-list">${window.VM_NEWS.slice(0, 4).map(n => `<li><a href="${esc(n.url)}" target="_blank" rel="noopener">${icon(n.platform)}<span>${esc(n[state.lang].t)}<small>${day(n.date)}</small></span></a></li>`).join('')}</ul><div class="scr-row">${page('news', x.scrAllNews)}</div>` }; },
    planner: () => { const x = t(), m = plan(), max = Math.max(1, ...m.table.flatMap(r => r.cells)), weeks = m.table[0]?.cells.map((_, i) => m.table.reduce((a, r) => a + r.cells[i], 0)) || [], top = Math.max(1, ...weeks); return { h: x.planTitle, body: `${chips(G.map(g => [g.id, g[state.lang], g.id]), state.goal, 'goal')}<label class="scr-range">${x.weeks} <b>${state.weeks} ${x.weekUnit}</b><input type="range" min="3" max="8" value="${state.weeks}" data-weeks></label><div class="scr-row">${page('planner', x.heroCta)}</div>`, side: `<div class="bars"><p><b>${m.total}</b> ${x.total}</p><div aria-hidden="true">${weeks.map(w => `<i style="height:${Math.round(w / top * 100)}%"></i>`).join('')}</div></div>` }; },
    services: () => { const x = t(), s = S[craft]; return { h: x.servTitle, body: `${chips(S.map((q, i) => [i, q[state.lang][0], q.icon]), craft, 'craft')}<p class="txt">${esc(window.VM_CRAFT[s.icon][state.lang].intro)}</p><div class="scr-row"><button type="button" class="btn" data-a="craft" data-n="${craft}">${x.servBtn}</button></div>`, side: `<img class="fill" src="${src(`assets/scene-${s.icon}.webp`)}" alt="">` }; },
    studio: () => { const x = t(); return { h: x.studioTitle, body: `<p class="txt">${esc(x.studioText)}</p><div class="scr-row">${page('studio', x.visitStudio)}</div>`, side: `<img class="fill" src="${src('assets/horizon.jpg')}" alt="">` }; },
    club: () => { const x = t(); return { h: x.clubTitle, body: `${members.length ? `<ul class="scr-list">${members.slice(0, 3).map(p => `<li><a href="#club">${icon('club')}<span dir="auto">${esc(p.text)}<small><bdi>${esc(p.name)}</bdi></small></span></a></li>`).join('')}</ul>` : `<p class="txt">${esc(x.clubLead)}</p>`}<div class="scr-row">${page('club', x.scrJoin)}</div>` }; },
    method: () => { const x = t(), s = STEPS[step]; return { h: x.methTitle, body: `${chips(STEPS.map((q, i) => [i, q[state.lang][0], q.icon]), step, 'step')}<p class="txt big">${esc(s[state.lang][1])}</p><div class="scr-row">${page('method', x.navMethod)}</div>`, side: `<img class="fill" src="${src(`assets/scene-${['article', 'brand', 'film', 'campaign'][step % 4]}.webp`)}" alt="">` }; },
    contact: () => { const x = t(); return { h: x.conTitle, body: `<p class="txt">${esc(x.conLead)}</p><p class="dim"><a href="mailto:${esc(C.email)}" dir="ltr">${esc(C.email)}</a></p><div class="scr-row">${page('contact', x.cta)}<button type="button" class="btn line" data-a="copy">${x.copyMail}</button></div>`, side: `<img class="fill" src="${src('assets/scene-digital.webp')}" alt="">` }; }
  };
  function panel(p) { const a = APPS[p](); return `<div class="scr-app ${a.side ? 'two' : ''}"><div><h2 tabindex="-1">${esc(a.h)}</h2>${a.body}</div>${a.side ? `<div class="side">${a.side}</div>` : ''}<button type="button" class="scr-x" data-a="close" aria-label="${t().close}">${icon('plus')}</button></div>`; }
  function open(p) {
    app = p; box.classList.add('app'); clock(0); const el = put(panel(p), 's-app'); GR.off(); reveal(el); all('[data-app]', $('portals')).forEach(c => c.dataset.app === p ? c.setAttribute('aria-current', 'true') : c.removeAttribute('aria-current')); sync();
    const r = box.getBoundingClientRect(); if (r.top < 60 || r.top > innerHeight * .45) scrollTo({ top: scrollY + r.top - 84, behavior: calm ? 'auto' : 'smooth' }); el.querySelector('h2').focus({ preventScroll: true });
  }
  /* Un choix met à jour le panneau sur place et garde le curseur */
  const reveal = el => { if (calm) return; window.VM_PIX.scan(); const q = el.querySelector('.scr-app>div'); if (q) FX.form(q, { dur: 900, share: .6 }); const b = el.querySelector('.bars'); if (b) FX.form(b, { dur: 1000, share: .5 }); };
  function redo(sel) { const el = inner.lastElementChild; el.classList.remove('hi'); const sc = el.querySelector('.scr-chips')?.scrollLeft || 0, sh = el.querySelector('.shape>div')?.getBoundingClientRect(); el.innerHTML = panel(app); const c = el.querySelector('.scr-chips'); if (c) c.scrollLeft = sc; el.querySelector(sel)?.focus({ preventScroll: true });
    const n = el.querySelector('.shape>div'); if (n && sh && !calm) { const r = n.getBoundingClientRect(); n.animate([{ transform: `scale(${sh.width / r.width},${sh.height / r.height})` }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.2,.9,.3,1)' }); } window.VM_PIX.scan(); if (!calm) { const b = el.querySelector('.bars'); if (b) FX.form(b, { dur: 750, share: .6 }); } }
  box.addEventListener('click', e => {
    const b = e.target.closest('button,a'); if (!b) return; const d = b.dataset;
    if (d.fmt) { fmt = d.fmt; state.shown = fmt; redo(`[data-fmt="${fmt}"]`); } else if (d.goal) { setPlan({ goal: d.goal }); redo(`[data-goal="${d.goal}"]`); } else if (d.craft) { craft = +d.craft; redo(`[data-craft="${craft}"]`); } else if (d.step) { step = +d.step; redo(`[data-step="${step}"]`); }
    else if (d.app) open(d.app);
    else if (d.a === 'close') { const p = app; show(); $('portals').querySelector(`[data-app="${p}"]`)?.focus({ preventScroll: true }); }
    else if (d.a === 'craft') openCraft(+d.n); else if (d.a === 'copy') copyMail(b);
    else if (d.a === 'yt') { playing = false; sync(); clock(0); const f = document.createElement('iframe'); f.src = `https://www.youtube-nocookie.com/embed/${d.id}?autoplay=1&playsinline=1&rel=0`; f.allow = 'autoplay; fullscreen; encrypted-media; picture-in-picture'; f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin'; f.title = b.textContent; b.closest('.scr').replaceChildren(f); GR.off(); }
    else if (d.s === 'prev') next(-1); else if (d.s === 'next') next(1); else if (d.s === 'play') { if (app) { playing = true; show(); } else { playing = !playing; sync(); } } else if (d.s === 'wide') wide(!box.classList.contains('cine'));
    else if (d.f) { filter = d.f; at = 0; build(); all('[data-f]', box).forEach(q => q.setAttribute('aria-pressed', String(q === b))); show(); }
  });
  box.addEventListener('input', e => { if ('weeks' in e.target.dataset) { setPlan({ weeks: +e.target.value }); const m = document.createElement('div'); m.innerHTML = panel('planner'); inner.lastElementChild.querySelector('.side').innerHTML = m.querySelector('.side').innerHTML; e.target.parentElement.querySelector('b').textContent = `${state.weeks} ${t().weekUnit}`; } });
  /* Plein écran, avec repli pour iPhone */
  function wide(on) { box.classList.toggle('cine', on); document.body.classList.toggle('cinema', on); if (on) box.requestFullscreen?.().catch(() => {}); else if (document.fullscreenElement) document.exitFullscreen(); $('screenWide').setAttribute('aria-pressed', String(on)); }
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && box.classList.contains('cine')) wide(false); });
  addEventListener('hashchange', () => { if (box.classList.contains('cine')) wide(false); });
  box.addEventListener('keydown', e => { if (e.target.matches('input')) return; const rtl = document.documentElement.dir === 'rtl' ? -1 : 1; if (e.key === 'ArrowRight') next(rtl); else if (e.key === 'ArrowLeft') next(-rtl); else if (e.key === 'Escape') { e.stopPropagation(); if (box.classList.contains('cine')) wide(false); else if (app) show(); } else return; e.preventDefault(); });
  let x0 = null; inner.addEventListener('pointerdown', e => { x0 = app || e.target.closest('iframe') ? null : [e.clientX, e.clientY]; });
  inner.addEventListener('pointerup', e => { if (!x0) return; const dx = e.clientX - x0[0], dy = e.clientY - x0[1]; x0 = null; if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) next(Math.sign(-dx) * (document.documentElement.dir === 'rtl' ? -1 : 1)); });
  new IntersectionObserver(es => { visible = es[0].isIntersecting; sync(); }, { threshold: .25 }).observe(box); document.addEventListener('visibilitychange', sync);

  /* ── Cartes vivantes ── */
  const lines = { formats: () => P.map(p => `${p.name} ${p.w} × ${p.h}`), news: () => window.VM_NEWS.slice(0, 6).map(n => n[state.lang].t), planner: () => G.map(g => g[state.lang]), services: () => S.map(s => s[state.lang][0]), studio: () => [t().p1, t().p2, t().p3], club: () => members.length ? members.map(p => p.name + ' : ' + p.text) : [t().scrFree, t().scrShare], method: () => STEPS.map(s => s[state.lang][0]), contact: () => [C.email, t().cta] };
  const turn = {};
  function cards(pages, label) { $('portals').innerHTML = pages.map(p => `<a href="#${p}" data-app="${p}" class="tile"><span class="ball">${icon(p)}</span><b>${esc(t()[label[p]])}</b><span class="live" dir="auto">${esc(lines[p]()[(turn[p] = 0)])}</span></a>`).join(''); }
  $('portals').addEventListener('click', e => { const a = e.target.closest('[data-app]'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); if (app === a.dataset.app) { location.hash = app; return; } open(a.dataset.app); });
  if (!calm) {
    let k = 0; setInterval(() => { if (document.hidden || state.page !== 'home') return; const c = $('portals').children, a = c[k++ % c.length]; if (!a) return; const q = lines[a.dataset.app](), el = a.lastElementChild; el.classList.add('off'); setTimeout(() => { turn[a.dataset.app] = (turn[a.dataset.app] + 1) % q.length; el.textContent = q[turn[a.dataset.app]]; el.classList.remove('off'); }, 260); a.firstElementChild.animate([{ rotate: '0deg' }, { rotate: '-9deg' }, { rotate: '7deg' }, { rotate: '0deg' }], { duration: 900, easing: 'ease-in-out' }); }, 1500);
    if (matchMedia('(pointer:fine)').matches) { $('portals').addEventListener('pointermove', e => { const a = e.target.closest('.tile'); if (!a) return; const r = a.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height; a.style.transform = `perspective(700px) rotateY(${(px - .5) * 12}deg) rotateX(${(.5 - py) * 12}deg) translateY(-3px)`; a.style.setProperty('--lx', px * 100 + '%'); a.style.setProperty('--ly', py * 100 + '%'); }); $('portals').addEventListener('pointerout', e => { const a = e.target.closest('.tile'); if (a && !a.contains(e.relatedTarget)) a.style.transform = ''; }); }
  }
  fetch(C.api + '/posts', { credentials: 'omit' }).then(r => r.ok ? r.json() : { posts: [] }).then(r => { members = r.posts || []; if (members.length) build(); }).catch(() => {});
  return {
    render(pages, label) { const x = t(); build(); cards(pages, label); all('[data-f]', box).forEach(b => { b.textContent = x['scr_' + b.dataset.f]; b.setAttribute('aria-pressed', String(b.dataset.f === filter)); }); for (const [id, k] of [['screenPrev', 'scrPrev'], ['screenNext', 'scrNext'], ['screenWide', 'scrWide']]) $(id).setAttribute('aria-label', x[k]); app ? open.call(null, app) : show(); },
    home() { if (app) show(); else sync(); }, name(v) { named = v; filter = 'all'; at = 0; build(); all('[data-f]', box).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.f === 'all'))); show(); box.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' }); }
  };
};
