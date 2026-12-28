'use strict';
{
const C = window.VM_CONFIG, T = window.VM_TEXT, P = window.VM_PLATFORMS, G = window.VM_GOALS, K = window.VM_KINDS, S = window.VM_SERVICES, STEPS = window.VM_STEPS, FX = window.VM_FX, FIELD = FX.FIELD;
const $ = id => document.getElementById(id);
const all = (q, r = document) => [...r.querySelectorAll(q)];
const icon = n => { const [box, d] = window.VM_ICONS[n]; return `<svg class="ic" viewBox="0 0 ${box} ${box}" aria-hidden="true"><path d="${d}"/></svg>`; };
const calm = FX.calm;
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const pressed = (b, on) => b.setAttribute('aria-pressed', String(on));
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* stockage indisponible */ } }
};

/* Espaces insécables de la typographie française */
const nb = s => s.replace(/ ([:»])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/ ([;?!])/g, '\u202f$1').replace(/(\d) (\d{3})\b/g, '$1\u202f$2');
const fine = (o, inside) => { for (const k in o) { const on = inside || k === 'fr'; if (typeof o[k] === 'string') { if (on) o[k] = nb(o[k]); } else if (o[k] && typeof o[k] === 'object') fine(o[k], on); } };
for (const o of [T, G, K, S, STEPS, window.VM_SPECS, window.VM_CRAFT, window.VM_FAQ, window.VM_GLOSSARY, window.VM_NOTICE, window.VM_ALGO.steps, window.VM_ALGO.platforms, window.VM_NEWS]) fine(o, false);

/* ── État ── */
const saved = store.get('vm3') || {};
const ids = P.map(p => p.id);
const state = {
  lang: T[saved.lang] ? saved.lang : 'fr',
  shown: 'tiktok', visual: 0, page: 'home', cat: 'all', count: 10, craft: 0,
  goal: G.some(g => g.id === saved.goal) ? saved.goal : 'launch',
  picks: Array.isArray(saved.picks) ? saved.picks.filter(x => ids.includes(x)) : [...G[1].on],
  weeks: Math.min(8, Math.max(3, +saved.weeks || 6)),
  rhythm: [0, 1, 2].includes(saved.rhythm) ? saved.rhythm : 1,
  attached: !!saved.attached
};
const t = () => T[state.lang];
const fields = ['f-name', 'f-email', 'f-service', 'f-message'];
let restored = false;
const save = () => restored && store.set('vm3', { lang: state.lang, goal: state.goal, picks: state.picks, weeks: state.weeks, rhythm: state.rhythm, attached: state.attached, draft: fields.map(f => $(f).value) });

/* ── Scène : le cadre prend le format de la plateforme ── */
const VISUALS = [
  { get src() { return window.VM_SITE.src('assets/portrait.jpg'); }, w: 1098, h: 1488, fx: .72, fy: .40, wy: .33, zoom: 1.3 },
  { get src() { return window.VM_SITE.src('assets/horizon.jpg'); },  w: 1110, h: 1243, fx: .56, fy: .42, wy: .36, zoom: 1.02 },
  { get src() { return window.VM_SITE.src('assets/scene-camera.webp'); }, w: 1280, h: 960, fx: .5, fy: .5, wy: .5, zoom: 1.05 }
];
const uiFor = p => {
  const x = t(), who = `<div class="who"><img src="assets/mark.svg" alt="">${x.adName}</div>`, cap = `<div class="cap"><b>${x.adText}</b></div>`;
  const pill = `<span class="pill">${x.adBtn}</span>`;
  const side = `<div class="side">${icon('heart')}${icon('comment')}${icon('share')}</div>`;
  const body = {
    vertical: `${who}<div class="cap"><b>${x.adText}</b>${pill}</div>${side}`,
    story: `<div><div class="prog"><i></i></div><div class="who" style="margin-top:10px">${who.slice(17, -6)}</div></div><div class="cap" style="max-width:100%"><b>${x.adText}</b>${pill}</div>`,
    feed: `${who}<div>${cap}<div class="row">${icon('heart')}${icon('comment')}${icon('share')}${icon('save')}</div></div>`,
    video: `${who}<span class="big">${icon('play')}</span><div>${cap}<div class="prog" style="margin-top:10px"><i></i></div></div>`,
    link: `${who}<div class="cap" style="max-width:100%"><b>${x.adText}</b>${pill}</div>`,
    plain: `<div style="margin-inline-start:auto;font-size:20px">${icon('save')}</div><div class="cap"><b>${x.adText}</b></div>`
  }[p.ui];
  return `<div class="ui" dir="${state.lang === 'ar' ? 'rtl' : 'ltr'}">${body}</div>`;
};
const frame = $('frame'), tilt = $('tilt');
frame.innerHTML = '<img alt=""><div class="shade"></div>';

function layoutStage() {
  const p = P.find(q => q.id === state.shown), v = VISUALS[state.visual];
  const r = p.w / p.h, W = tilt.clientWidth, H = tilt.clientHeight;
  // Surface comparable d'un format à l'autre, sans dépasser la scène
  const area = W * H * (W < 480 ? .6 : .5);
  let h = Math.min(H, Math.sqrt(area / r)); let w = h * r;
  if (w > W * .98) { w = W * .98; h = w / r; }
  const s = Math.max(w / v.w, h / v.h) * (r > 1 ? Math.min(v.zoom, 1.12) : v.zoom), iw = v.w * s, ih = v.h * s;
  const fy = r > 1 ? v.wy : v.fy, clamp = (x, lo) => Math.min(0, Math.max(lo, x));
  const left = clamp(w / 2 - v.fx * iw, w - iw), top = clamp(h * .44 - fy * ih, h - ih);
  if (!W) return;
  for (const b of [frame]) {
    b.style.width = w + 'px'; b.style.height = h + 'px';
    const im = b.querySelector('img');
    if (im.getAttribute('src') !== v.src) im.src = v.src;
    Object.assign(im.style, { width: iw + 'px', height: ih + 'px', left: left + 'px', top: top + 'px' });
  }
}
function showPlatform() {
  const p = P.find(q => q.id === state.shown);
  frame.querySelector('.ui')?.remove();
  frame.insertAdjacentHTML('beforeend', uiFor(p));
  const x = t(), L = state.lang, s = window.VM_SPECS[p.id];
  $('specBox').innerHTML = `<h2 dir="ltr">${p.name}</h2><h3>${x.specTitle}</h3><ul>${s.placements.map(q => `<li><b>${q.url ? `<a href="${esc(q.url)}" target="_blank" rel="noopener">${esc(q[L])}</a>` : esc(q[L])}</b><span class="num" dir="ltr">${q.w} × ${q.h}</span><span>${esc(q.len[L]) || x.still}</span><span dir="ltr">${q.ratio}</span></li>`).join('')}</ul><a class="src" href="${esc(s.url)}" target="_blank" rel="noopener">${x.specSrc} ${icon('ext')}</a>`;
  all('button', $('rail')).forEach(b => pressed(b, b.dataset.p === state.shown));
  all('button', $('thumbs')).forEach(b => pressed(b, +b.dataset.v === state.visual));
  layoutStage();
}
$('rail').innerHTML = P.map(p => `<button type="button" data-p="${p.id}" aria-label="${p.name}">${icon(p.id)}<span>${p.name}</span></button>`).join('');
const reframe = change => { FX.swap(frame.parentElement, () => { change(); showPlatform(); }, { dur: 900, share: .7 }); };
$('rail').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.dataset.p === state.shown) return; reframe(() => { state.shown = b.dataset.p; }); FIELD.show(state.shown); });
$('thumbs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || +b.dataset.v === state.visual) return; reframe(() => { state.visual = +b.dataset.v; }); });
/* Image du visiteur : lue sur l'appareil, jamais transmise */
let ownUrl = '';
$('own').addEventListener('change', async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  const url = URL.createObjectURL(f), im = new Image(); im.src = url;
  try { if (!/^image\/(jpeg|png|webp)$/.test(f.type)) throw 0; await im.decode(); } catch { URL.revokeObjectURL(url); $('ownStatus').textContent = t().badFile; return; }
  $('ownStatus').textContent = '';
  const old = ownUrl; ownUrl = url;
  $('mine').hidden = false; $('mine').firstElementChild.src = url;
  frame.querySelector('img').removeAttribute('src');
  VISUALS[3] = { src: url, w: im.naturalWidth, h: im.naturalHeight, fx: .5, fy: .42, wy: .42, zoom: 1 };
  frame.querySelector('img').src = url; await frame.querySelector('img').decode().catch(() => {});
  reframe(() => { state.visual = 3; }); if (old) URL.revokeObjectURL(old);
});

/* ── Actualités ── */
const N = window.VM_NEWS, CATS = [...new Set(N.map(n => n.platform))].sort((a, b) => N.filter(n => n.platform === b).length - N.filter(n => n.platform === a).length || (a < b ? -1 : 1));
const catName = c => t().cats[c] || { tiktok: 'TikTok', youtube: 'YouTube', linkedin: 'LinkedIn', whatsapp: 'WhatsApp' }[c] || c[0].toUpperCase() + c.slice(1);
const day = d => { const [y, m, j] = d.split('-').map(Number); return new Date(y, m - 1, j).toLocaleDateString({ fr: 'fr-FR', en: 'en-GB', ar: 'ar-SD-u-nu-latn' }[state.lang], { day: 'numeric', month: 'long', year: 'numeric' }); };
function drawNews() {
  const x = t(), L = state.lang, list = N.filter(n => state.cat === 'all' || n.platform === state.cat);
  $('checked').textContent = `${x.checked} ${day(window.VM_NEWS_DATE)}${L === 'ar' ? '' : '.'}`;
  $('chips').innerHTML = `<button type="button" data-c="all" aria-pressed="${state.cat === 'all'}">${icon('all')}${x.all}</button>` + CATS.map(c => `<button type="button" data-c="${c}" aria-pressed="${state.cat === c}">${icon(c)}${catName(c)}</button>`).join('');
  $('feed').innerHTML = list.slice(0, state.count).map((n, i) => `<article class="${i ? '' : 'first'}"><div class="meta">${icon(n.platform)}<span>${catName(n.platform)}</span><time datetime="${n.date}">${day(n.date)}</time></div><h2>${esc(n[L].t)}</h2><p>${esc(n[L].d)}</p><a class="src" href="${esc(n.url)}" target="_blank" rel="noopener" aria-label="${esc(`${x.read}: ${n.src}`)}">${esc(n.src)} ${icon('ext')}</a></article>`).join('');
  $('more').parentElement.hidden = list.length <= state.count;
}
$('chips').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || b.dataset.c === state.cat) return;
  const c = b.dataset.c, left = $('chips').scrollLeft;
  FX.swap($('feed'), () => { state.cat = c; state.count = 10; drawNews(); $('chips').scrollLeft = left; }, { dur: 950 });
  $('chips').querySelector(`[data-c=${c}]`).focus({ preventScroll: true }); FIELD.show(c === 'all' ? 'news' : c);
});
$('more').addEventListener('click', () => { const from = $('feed').children.length; state.count += 12; drawNews(); reveal([...$('feed').children].slice(from)); $('feed').children[from]?.querySelector('a').focus({ preventScroll: true }); });

/* ── Simulateur ── */
function plan() {
  const g = G.find(x => x.id === state.goal), rows = P.filter(p => state.picks.includes(p.id));
  const live = state.weeks - 1, mix = { vvideo: 0, lvideo: 0, image: 0, post: 0 };
  const table = rows.map(p => {
    const cells = Array.from({ length: live }, (_, i) => Math.max(1, Math.round(p.base[state.rhythm] * g.curve(live > 1 ? i / (live - 1) : 0))));
    mix[p.kind] += cells.reduce((a, b) => a + b, 0);
    return { p, cells };
  });
  return { g, table, mix, total: Object.values(mix).reduce((a, b) => a + b, 0) };
}
const planLine = () => {
  const x = t(), m = plan();
  const c = state.lang === 'ar' ? '، ' : ', ';
  return `${m.g[state.lang]}${c}${state.weeks} ${x.weekUnit}${c}${x.rhythms[state.rhythm]}. ${m.table.map(r => `${r.p.name} (${r.cells.reduce((a, b) => a + b, 0)})`).join(c)}. ${m.total} ${x.total}.`;
};
const replan = change => FX.swap($('grid'), () => { change(); drawPlan(); }, { dur: 620, share: .2, amp: 70 });
function drawPlan() {
  const x = t(), m = plan();
  all('button', $('goals')).forEach(b => pressed(b, b.dataset.g === state.goal));
  all('button', $('picks')).forEach(b => pressed(b, state.picks.includes(b.dataset.p)));
  all('button', $('rhythm')).forEach(b => pressed(b, +b.dataset.r === state.rhythm));
  $('weeks').value = state.weeks; $('weeksOut').textContent = `${state.weeks} ${x.weekUnit}`;
  $('total').textContent = m.total;
  $('planSend').disabled = !m.table.length; $('planSend').style.opacity = m.table.length ? 1 : .4;
  if (!m.table.length) $('grid').innerHTML = `<p class="blank">${x.empty}</p>`;
  else {
    const max = Math.max(...m.table.flatMap(r => r.cells)), wide = matchMedia('(min-width:641px)').matches;
    const mixc = n => { const k = .22 + .78 * n / max; const mix = [[142, 242], [77, 230], [97, 234]].map(([a, b]) => Math.round(b + (a - b) * k)); return `background:rgb(${mix});color:${k > .84 ? '#fff' : '#140b0f'}`; };
    $('grid').innerHTML = `<div class="gr" role="table" aria-label="${x.calendar}" style="grid-template-columns:${wide ? '118px' : '30px'} repeat(${state.weeks},minmax(0,1fr))"><div role="row" class="tr"><span class="wk" role="cell"></span>${Array.from({ length: state.weeks }, (_, i) => `<span class="wk" role="columnheader">${x.week}${i + 1}</span>`).join('')}</div>${m.table.map(r => `<div role="row" class="tr"><span class="pf" role="rowheader" aria-label="${r.p.name}">${icon(r.p.id)}<span>${r.p.name}</span></span><span class="cell pre" role="cell" aria-label="${x.prep}">${icon('film')}</span>${r.cells.map(n => `<span class="cell" role="cell" style="${mixc(n)}">${n}</span>`).join('')}</div>`).join('')}</div>`;
  }
  $('mix').innerHTML = Object.entries(m.mix).map(([k, n]) => `<li ${n ? '' : 'data-off'}>${icon(k)}<b>${n}</b> ${K[k][state.lang]}</li>`).join('');
  $('attach').hidden = !(state.attached && m.table.length);
  $('attachText').textContent = m.table.length ? planLine() : '';
  save();
}
$('goals').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; replan(() => { state.goal = b.dataset.g; state.picks = [...G.find(g => g.id === state.goal).on]; }); FIELD.show(b.dataset.g); });
$('picks').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const i = b.dataset.p; replan(() => { state.picks = state.picks.includes(i) ? state.picks.filter(y => y !== i) : [...state.picks, i]; }); if (state.picks.includes(i)) FIELD.show(i); });
$('rhythm').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; replan(() => { state.rhythm = +b.dataset.r; }); });
$('weeks').addEventListener('input', e => { state.weeks = +e.target.value; drawPlan(); });
const goForm = () => { location.hash = 'contact'; };
$('planSend').addEventListener('click', () => { state.attached = true; if (!$('f-service').value) $('f-service').value = '5'; drawPlan(); goForm(); });
$('detach').addEventListener('click', () => { state.attached = false; drawPlan(); $('f-message').focus(); });

/* ── Images de campagne ── */
const scene = n => `<img class="scene" src="${window.VM_SITE.src(`assets/scene-${n}.webp`)}" alt="${esc(window.VM_ALGO.scenes[n][['fr', 'en', 'ar'].indexOf(state.lang)])}" width="1280" height="960">`;

/* ── Expertises ── */
function drawCraft() {
  const x = t(), L = state.lang, s = S[state.craft], c = window.VM_CRAFT[s.icon][L];
  $('tabs').innerHTML = S.map((q, i) => `<button type="button" role="tab" id="tab${i}" aria-controls="craft" aria-selected="${i === state.craft}" tabindex="${i === state.craft ? 0 : -1}" data-n="${i}">${icon(q.icon)}${q[L][0]}</button>`).join('');
  $('craft').setAttribute('aria-labelledby', 'tab' + state.craft);
  $('craft').innerHTML = `<div>${scene(s.icon)}<h2>${s[L][0]}</h2><p class="lead">${esc(c.intro)}</p><h3>${x.prepare}</h3><ul class="ticks">${c.prepare.map(q => `<li>${icon('check')}${esc(q)}</li>`).join('')}</ul><button type="button" class="btn" data-s="${state.craft}">${x.servBtn}</button></div><ol>${c.steps.map(q => `<li><b>${esc(q.t)}</b>${esc(q.d)}</li>`).join('')}</ol>`;
}
const pickCraft = i => { if (i === state.craft) return; FX.swap($('craft'), () => { state.craft = i; $('servEmblem').dataset.icon = S[i].icon; drawCraft(); }, { dur: 950 }); $('tab' + i).focus({ preventScroll: true }); FIELD.show(S[i].icon); };
$('tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) pickCraft(+b.dataset.n); });
$('tabs').addEventListener('keydown', e => { const end = { Home: 0, End: S.length - 1 }[e.key]; if (end !== undefined) { e.preventDefault(); pickCraft(end); return; }
  const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); pickCraft((state.craft + (document.documentElement.dir === 'rtl' ? -d : d) + S.length) % S.length); });

/* ── Pages ── */
let CLUB = null;
const PAGES = ['home', 'formats', 'news', 'planner', 'services', 'studio', 'club', 'method', 'contact'];
const LABEL = { home: 'navHome', formats: 'navFormats', news: 'navNews', planner: 'navPlan', services: 'navServices', studio: 'navStudio', club: 'navClub', method: 'navMethod', contact: 'navContact' };
const view = $('view'), pageEl = p => view.querySelector(`[data-page="${p}"]`);
function meta() { const s = window.VM_SEO[state.page][state.lang]; document.title = s.title; document.querySelector('meta[name=description]').content = s.desc; }
function anchor() { const el = pageEl(state.page).querySelector('[data-emblem]'); FIELD.at(el); if (el) FIELD.show(el.dataset.icon); if (state.page === 'club') CLUB?.open(); }
function mount(p) {
  state.page = p;
  all('.page', view).forEach(s => { s.hidden = s.dataset.page !== p; });
  document.body.classList.toggle('at-home', p === 'home');
  all('a', $('dock')).forEach(a => { a.hash === '#' + p ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  scrollTo(0, 0); meta(); if (p === 'formats') showPlatform(); window.VM_PIX.scan();
}
function go(p, first) {
  FIELD.portrait(false);
  if (p === state.page && !first) { scrollTo(0, 0); return; }
  if ($('legal').open) $('legal').close();
  all('*', view).forEach(el => el._run && FX.stop(el));
  FX.swap(view, () => { mount(p); arm(pageEl(p)); }, { dur: 1150 });
  FIELD.burst(p === 'home' ? 26 : 18); anchor();
  if (!first) { const h = pageEl(p).querySelector('h1'); h.tabIndex = -1; h.focus({ preventScroll: true }); }
}
const route = () => { const p = location.hash.slice(1); return PAGES.includes(p) ? p : 'home'; };
addEventListener('hashchange', () => { if (location.hash === '#view') return; go(route()); });
$('skip').addEventListener('click', e => { e.preventDefault(); view.focus(); });
$('dock').addEventListener('click', e => { const a = e.target.closest('a'); if (a && a.hash === '#' + state.page) scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); });
/* Survol d'une icône : l'emblème central en prend la forme */
for (const [on, off] of [['pointerover', 'pointerleave'], ['focusin', 'focusout']]) {
  $('portals').addEventListener(on, e => { const a = e.target.closest('a'); if (a) { FIELD.portrait(false); FIELD.show(a.dataset.to); idle = performance.now(); } });
  $('portals').addEventListener(off, () => FIELD.show('mark'));
}
let idle = performance.now() - 4000;
CLUB = window.VM_CLUB({ $, all, esc, icon, FX, FIELD, lang: () => state.lang, page: () => state.page, hold: ms => { idle = performance.now() + ms - 4000; } });
/* Au repos : le monogramme se forme, le portrait apparaît derrière lui, tous deux se dispersent vers une plateforme */
let beat = 0, turnOf = 0;
FIELD.portrait(false);
if (!calm) (function scene() {
  let wait = 3400;
  if (state.page === 'home' && scrollY < innerHeight * .8 && !document.hidden && performance.now() - idle >= 4000) {
    if (beat === 0) { FIELD.show('mark'); FIELD.portrait(false); wait = 6400; }
    else if (beat === 1) { FIELD.show('mark'); if (FIELD.portrait(true)) wait = 8200; else beat = 0; }
    else { FIELD.portrait(false); FIELD.show(P[turnOf++ % P.length].id); wait = 3000; }
    beat = (beat + 1) % 3;
  } else if (state.page !== 'home') beat = 0;
  setTimeout(scene, wait);
})();

/* Apparition en particules des blocs situés plus bas */
const BLOCKS = '.feed article, .gloss div, .faq details, .steps li, .sub, .board, .craft ol li, .points div';
const seen = calm ? null : new IntersectionObserver(es => { const on = es.filter(e => e.isIntersecting); on.forEach(e => { seen.unobserve(e.target); if (e.target.classList.contains('wait')) FX.form(e.target, { share: .3 / on.length }); }); }, { rootMargin: '0px 0px -6% 0px' });
function reveal(list) { if (!seen || !FX.live()) return; list.forEach(el => { if (el.getBoundingClientRect().top > innerHeight * .94) { el.classList.add('wait'); seen.observe(el); } }); }
function arm(root) { reveal(all(BLOCKS, root)); }

/* ── Accueil : l'algorithme expliqué ── */
const A = window.VM_ALGO; let algoP = 'tiktok', algoStep = 0;
$('algoRail').innerHTML = P.map(p => `<button type="button" data-p="${p.id}" aria-label="${p.name}">${icon(p.id)}<span>${p.name}</span></button>`).join('');
function drawAlgo() {
  const x = t(), a = A.platforms[algoP], [keys, line] = a[state.lang], name = P.find(p => p.id === algoP).name;
  all('button', $('algoRail')).forEach(b => pressed(b, b.dataset.p === algoP));
  $('algoNote').innerHTML = `<div><h3><bdi>${name}</bdi></h3><ul>${keys.map(k => `<li>${k}</li>`).join('')}</ul></div><div><p>${esc(line)}</p><p class="algo-links"><a class="src" href="#formats" data-fmt="${algoP}">${x.algoFmt}</a><a class="src" href="${a.src}" target="_blank" rel="noopener">${x.algoSrc} ${icon('ext')}</a><a class="src" href="${a.ads}" target="_blank" rel="noopener">${x.algoAds} ${icon('ext')}</a></p></div>`;
}
const stageShow = () => window.VM_STAGE.set(algoStep, algoP);
$('algoRail').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.dataset.p === algoP) return; FX.swap($('algoNote'), () => { algoP = b.dataset.p; drawAlgo(); }, { dur: 800, share: .35, amp: 70 }); stageShow(); });
$('algoNote').addEventListener('click', e => { const a = e.target.closest('[data-fmt]'); if (a) state.shown = a.dataset.fmt; });
const stepIO = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; algoStep = +e.target.dataset.n; all('li', $('algoSteps')).forEach(l => l.classList.toggle('on', l === e.target)); stageShow(); }), { rootMargin: matchMedia('(max-width:980px)').matches ? '-68% 0px -31% 0px' : '-49% 0px -50% 0px' });
/* La barre des pages revient dès que l'accueil défile */
const homeBar = () => document.body.classList.toggle('at-home', state.page === 'home' && scrollY < innerHeight * .55);
addEventListener('scroll', homeBar, { passive: true });

/* ── Langue ── */
function render() {
  const x = t(), L = state.lang, root = document.documentElement;
  root.lang = L; root.dir = L === 'ar' ? 'rtl' : 'ltr'; meta();
  all('[data-t]').forEach(e => { e.textContent = x[e.dataset.t]; });
  all('[data-label]').forEach(e => { e.setAttribute('aria-label', x[e.dataset.label]); });
  all('button', $('langs')).forEach(b => pressed(b, b.dataset.lang === L));
  $('goals').innerHTML = G.map(g => `<button type="button" data-g="${g.id}">${icon(g.id)}${g[L]}</button>`).join('');
  $('picks').innerHTML = P.map(p => `<button type="button" data-p="${p.id}">${icon(p.id)}${p.name}</button>`).join('');
  $('rhythm').innerHTML = x.rhythms.map((r, i) => `<button type="button" data-r="${i}">${r}</button>`).join('');
  $('portals').innerHTML = PAGES.slice(1).map((p, i) => { const g = -Math.PI / 2 + i / (PAGES.length - 1) * Math.PI * 2; return `<a href="#${p}" data-to="${p}" style="--x:${Math.cos(g).toFixed(4)};--y:${Math.sin(g).toFixed(4)}"><span class="orb">${icon(p)}</span>${x[LABEL[p]]}</a>`; }).join('');
  $('dock').innerHTML = PAGES.map(p => `<a href="#${p}" aria-label="${x[LABEL[p]]}" title="${x[LABEL[p]]}" ${p === state.page ? 'aria-current="page"' : ''}>${icon(p)}<span>${x[LABEL[p]]}</span></a>`).join('');
  $('steps').innerHTML = STEPS.map(s => `<li><span class="orb">${icon(s.icon)}</span><h2>${s[L][0]}</h2><p>${s[L][1]}</p></li>`).join('');
  $('faq').innerHTML = window.VM_FAQ.map(q => `<details><summary>${esc(q[L].q)}${icon('plus')}</summary><p>${esc(q[L].a)}</p></details>`).join('');
  $('gloss').innerHTML = window.VM_GLOSSARY.map(g => `<div><dt>${esc(typeof g.term === 'string' ? g.term : g.term[L])}</dt><dd>${esc(g[L])}</dd></div>`).join('');
  $('notice').textContent = window.VM_NOTICE[L];
  drawCraft(); drawNews(); drawAlgo();
  $('algoSteps').innerHTML = A.steps.map((s, i) => `<li data-n="${i}" class="${i === algoStep ? 'on' : ''}"><h3>${s[L][0]}</h3><p>${s[L][1]}</p></li>`).join('');
  stepIO.disconnect(); all('li', $('algoSteps')).forEach(l => stepIO.observe(l)); stageShow();
  $('gallery').innerHTML = S.map(s => `<figure>${scene(s.icon)}<figcaption>${s[L][0]}</figcaption></figure>`).join('');
  all('[data-scene]').forEach(im => { im.alt = A.scenes[im.dataset.scene][['fr', 'en', 'ar'].indexOf(L)]; });
  window.VM_PIX.label(x.pinLabel);
  const sel = $('f-service'), keep = sel.value;
  sel.innerHTML = `<option value="">${x.choose}</option>` + S.map((s, i) => `<option value="${i}">${s[L][0]}</option>`).join('') + `<option value="all">${x.other}</option>`;
  sel.value = keep;
  $('status').textContent = $('ownStatus').textContent = '';
  const info = $('legalList'); info.textContent = '';
  for (const [k, v] of Object.entries({ ...C.legal, email: C.email })) if (v) {
    const row = document.createElement('div'), a = document.createElement('dt'), b = document.createElement('dd');
    a.textContent = x.lk[k]; b.textContent = v; row.append(a, b); info.append(row);
  }
  showPlatform(); drawPlan(); $('spellIn').placeholder = x.spell; CLUB?.paint(); banner(); contacts();
}
function banner() { const b = window.VM_SITE.banner(state.lang), el = $('banner'); el.hidden = !b.text; el.textContent = b.text; if (b.link) el.href = b.link; else el.removeAttribute('href'); }
window.VM_SITE.changed = () => { for (const k of ['fr']) for (const n in T[k]) if (typeof T[k][n] === 'string') T[k][n] = nb(T[k][n]); render(); };
$('langs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.lang === state.lang) return; FX.swap(view, () => { state.lang = b.dataset.lang; render(); }, { dur: 1100 }); });
$('craft').addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (!b) return; $('f-service').value = b.dataset.s; save(); goForm(); });

/* ── Contact ── */
$('mail').textContent = C.email; $('mail').href = 'mailto:' + C.email;
function contacts() {
$('social').textContent = '';
const links = Object.entries(C.social).filter(([k, u]) => window.VM_ICONS[k] && /^https:\/\//.test(u));
if (/^\d{8,15}$/.test(C.whatsapp)) links.unshift(['whatsapp', 'https://wa.me/' + C.whatsapp]);
for (const [k, u] of links) { const a = document.createElement('a'); a.href = u; a.target = '_blank'; a.rel = 'noopener'; a.ariaLabel = k; a.innerHTML = icon(k); $('social').append(a); }
}

const copy = async (text, el) => {
  const label = el.querySelector('span'), key = label.dataset.t;
  try { await navigator.clipboard.writeText(text); label.textContent = t().copied; } catch { $('status').textContent = t().copyFail; return; }
  setTimeout(() => { label.textContent = t()[key]; }, 1800);
};
$('copyMail').addEventListener('click', e => copy(C.email, e.currentTarget));
const form = $('form');
const brief = () => {
  const x = t(), v = id => $(id).value.trim(), sel = $('f-service');
  const out = [`${x.name}: ${v('f-name')}`, `${x.email}: ${v('f-email')}`, `${x.service}: ${sel.selectedOptions[0].textContent}`, '', v('f-message')];
  if (!$('attach').hidden) out.push('', `${x.attached}: ${planLine()}`);
  return out.join('\n');
};
const valid = () => {
  for (const id of ['f-name', 'f-message']) if (!$(id).value.trim()) $(id).value = '';
  form.classList.add('tried');
  if (form.checkValidity()) return true;
  $('status').textContent = t().missing; form.querySelector(':invalid').focus(); return false;
};
form.addEventListener('submit', e => {
  e.preventDefault(); if (!valid()) return;
  const link = body => `mailto:${C.email}?subject=${encodeURIComponent(t().subject)}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`;
  const full = link(brief());
  // Certaines messageries coupent les liens de plus de 2000 caractères : le texte passe alors par le presse-papiers
  if (full.length <= 1900) { location.href = full; $('status').textContent = `${t().sent} ${C.email}`; return; }
  navigator.clipboard.writeText(brief()).then(() => { $('status').textContent = t().longSent; location.href = link(t().paste); }, () => { location.href = full; $('status').textContent = `${t().sent} ${C.email}`; });
});
$('copyBrief').addEventListener('click', e => { if (valid()) { $('status').textContent = ''; copy(brief(), e.currentTarget); } });
form.addEventListener('input', save);

/* ── Mentions ── */
$('legalOpen').addEventListener('click', () => $('legal').showModal());
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('legal').open && state.page !== 'home' && !e.target.closest?.('input,textarea,select')) location.hash = 'home'; });
$('legalClose').addEventListener('click', () => $('legal').close());
$('legal').addEventListener('click', e => { if (e.target === $('legal')) $('legal').close(); });

/* ── Démarrage ── */
all('i[data-i]').forEach(e => { e.innerHTML = icon(e.dataset.i); });
$('year').textContent = new Date().getFullYear();
render();
if (Array.isArray(saved.draft)) fields.forEach((f, i) => { $(f).value = saved.draft[i] || ''; });
restored = true;
const stageRO = new ResizeObserver(layoutStage); stageRO.observe(tilt);
matchMedia('(min-width:641px)').addEventListener('change', drawPlan);

/* ── Mouvement et entrée ── */
if (!calm && matchMedia('(pointer:fine)').matches) {
  const stage = $('stage');
  stage.addEventListener('pointermove', e => { if (tilt._run) return; const r = stage.getBoundingClientRect(); tilt.style.transform = `rotateY(${((e.clientX - r.left) / r.width - .5) * 11}deg) rotateX(${(.5 - (e.clientY - r.top) / r.height) * 7}deg)`; });
  stage.addEventListener('pointerleave', () => { tilt.style.transform = ''; });
}
mount(route());
const fonts = Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1200))]);
view.classList.add('wait');
fonts.then(() => { layoutStage(); anchor(); arm(pageEl(state.page)); view.classList.remove('wait'); FX.form(view, { dur: 1700, share: 1, amp: Math.max(innerWidth, innerHeight) * .32 }); });
}
