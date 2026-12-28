'use strict';
/* Modifications faites depuis la console : textes, contacts, images, bandeau.
   La dernière version connue s'applique tout de suite, puis se met à jour. */
window.VM_SITE = (() => {
  const API = window.VM_CONFIG.api, KEY = 'vm-site', T = window.VM_TEXT, C = window.VM_CONFIG, base = {}, urls = {};
  const get = () => { try { return JSON.parse(localStorage.getItem(KEY)) || { set: {}, media: {} }; } catch { return { set: {}, media: {} }; } };
  C.legal.phone ??= ''; T.fr.lk.phone = 'Téléphone'; T.en.lk.phone = 'Phone'; T.ar.lk.phone = 'الهاتف';
  for (const l of ['fr', 'en', 'ar']) for (const k in T[l]) if (typeof T[l][k] === 'string') base[`text.${l}.${k}`] = T[l][k];
  for (const k in C.social) base['social.' + k] = C.social[k]; for (const k in C.legal) base['legal.' + k] = C.legal[k]; base.whatsapp = C.whatsapp;
  let now = get();
  function apply() {
    for (const k in base) { const v = now.set[k] ?? base[k], p = k.split('.'); if (p[0] === 'text') T[p[1]][p[2]] = v; else if (p[0] === 'social') C.social[p[1]] = v; else if (p[0] === 'legal') C.legal[p[1]] = v; else C.whatsapp = v; }
  }
  apply();
  const S = {
    base, off: k => now.set['on.' + k] === '0', src: path => urls[path] || path,
    banner: l => ({ text: now.set['banner.' + l] || now.set['banner.fr'] || '', link: now.set['banner.link'] || '' }), changed: null
  };
  async function pictures() {
    let any = false;
    await Promise.all(Object.entries(now.media).map(async ([slot, v]) => { const path = [...document.querySelectorAll('img')].map(i => i.getAttribute('src')).concat(['assets/portrait.jpg']).find(s => s && s.startsWith(`assets/${slot}.`)) || `assets/${slot}.${slot.startsWith('scene') ? 'webp' : 'jpg'}`; try { const r = await fetch(`${API}/media/${slot}?v=${v}`, { credentials: 'omit' }); if (r.ok) { urls[path] = URL.createObjectURL(await r.blob()); any = true; } } catch { /* l'image d'origine reste */ } }));
    if (any) { document.querySelectorAll('#view img').forEach(i => { const s = i.getAttribute('src'); if (urls[s]) i.src = urls[s]; }); S.changed?.(); }
  }
  addEventListener('load', async () => {
    try { const r = await fetch(API + '/site', { credentials: 'omit' }); if (!r.ok) return; const n = await r.json(); if (JSON.stringify(n) !== JSON.stringify(now)) { now = n; try { localStorage.setItem(KEY, JSON.stringify(n)); } catch { /* sans stockage */ } apply(); S.changed?.(); } } catch { /* hors ligne */ }
    pictures();
  });
  return S;
})();
