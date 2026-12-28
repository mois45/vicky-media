/* Vicky Media : comptes, publications et campagnes. Cloudflare Worker + D1.
   Aucun mot de passe : clés d'accès (WebAuthn) et connexions OAuth.
   Les secrets (PEPPER, GOOGLE_ID, GOOGLE_SECRET…) vivent dans Cloudflare, jamais ici. */
const SITE = 'https://vicky-media.com', RP = 'vicky-media.com', DAY = 86400;
const te = new TextEncoder(), now = () => Math.floor(Date.now() / 1000);
const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const un64 = s => { const t = atob(String(s).replace(/-/g, '+').replace(/_/g, '/')), u = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) u[i] = t.charCodeAt(i); return u; };
// Une adresse IPv6 compte par réseau /64 : en changer à l'intérieur ne sert à rien
const net = ip => { if (!ip.includes(':')) return ip; const [a, b] = ip.split('::'), l = a ? a.split(':') : [], r = b ? b.split(':') : []; return [...l, ...Array(b === undefined ? 0 : Math.max(0, 8 - l.length - r.length)).fill('0'), ...r].slice(0, 4).map(x => parseInt(x, 16).toString(16)).join(':'); };
const rand = (n = 32) => b64(crypto.getRandomValues(new Uint8Array(n)));
const sha = async s => new Uint8Array(await crypto.subtle.digest('SHA-256', typeof s === 'string' ? te.encode(s) : s));
const hash = async s => b64(await sha(s));
const same = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);
class Oops extends Error { constructor(code, status = 400) { super(code); this.status = status; } }
const need = (ok, code, status) => { if (!ok) throw new Oops(code, status); };

/* ── Connexions proposées : chacune s'active dès que ses deux secrets existent ── */
const OAUTH = {
  google: { auth: 'https://accounts.google.com/o/oauth2/v2/auth', token: 'https://oauth2.googleapis.com/token', me: 'https://openidconnect.googleapis.com/v1/userinfo', scope: 'openid profile', pkce: 1, who: u => [u.sub, u.given_name || u.name] },
  tiktok: { auth: 'https://www.tiktok.com/v2/auth/authorize/', token: 'https://open.tiktokapis.com/v2/oauth/token/', me: 'https://open.tiktokapis.com/v2/user/info/?fields=open_id,display_name', scope: 'user.info.basic', id: 'client_key', who: u => [u.data?.user?.open_id, u.data?.user?.display_name] },
  instagram: { auth: 'https://www.instagram.com/oauth/authorize', token: 'https://api.instagram.com/oauth/access_token', me: 'https://graph.instagram.com/me?fields=user_id,username', scope: 'instagram_business_basic', who: u => [u.user_id, u.username] },
  facebook: { auth: 'https://www.facebook.com/v23.0/dialog/oauth', token: 'https://graph.facebook.com/v23.0/oauth/access_token', me: 'https://graph.facebook.com/v23.0/me?fields=id,name', scope: 'public_profile', who: u => [u.id, u.name] },
  snapchat: { auth: 'https://accounts.snapchat.com/accounts/oauth2/auth', token: 'https://accounts.snapchat.com/accounts/oauth2/token', me: 'https://kit.snapchat.com/v1/me?query=%7Bme%7BdisplayName%20externalId%7D%7D', scope: 'https://auth.snapchat.com/oauth2/api/user.display_name https://auth.snapchat.com/oauth2/api/user.external_id', pkce: 1, who: u => [u.data?.me?.externalId, u.data?.me?.displayName] },
  linkedin: { auth: 'https://www.linkedin.com/oauth/v2/authorization', token: 'https://www.linkedin.com/oauth/v2/accessToken', me: 'https://api.linkedin.com/v2/userinfo', scope: 'openid profile', who: u => [u.sub, u.given_name || u.name] },
  x: { auth: 'https://x.com/i/oauth2/authorize', token: 'https://api.x.com/2/oauth2/token', me: 'https://api.x.com/2/users/me', scope: 'users.read tweet.read', pkce: 1, basic: 1, who: u => [u.data?.id, u.data?.name] },
  pinterest: { auth: 'https://www.pinterest.com/oauth/', token: 'https://api.pinterest.com/v5/oauth/token', me: 'https://api.pinterest.com/v5/user_account', scope: 'user_accounts:read', basic: 1, who: u => [u.id || u.username, u.username] },
  discord: { auth: 'https://discord.com/oauth2/authorize', token: 'https://discord.com/api/oauth2/token', me: 'https://discord.com/api/users/@me', scope: 'identify', pkce: 1, who: u => [u.id, u.global_name || u.username] },
  github: { auth: 'https://github.com/login/oauth/authorize', token: 'https://github.com/login/oauth/access_token', me: 'https://api.github.com/user', scope: 'read:user', pkce: 1, who: u => [u.id, u.name || u.login] }
};
const keys = (env, p) => { const U = p.toUpperCase(), id = env[U + '_ID'], secret = env[U + '_SECRET']; return id && secret ? { id, secret } : null; };
const HOSTS = { tiktok: ['tiktok.com'], instagram: ['instagram.com'], youtube: ['youtube.com', 'youtu.be'], facebook: ['facebook.com', 'fb.watch'], snapchat: ['snapchat.com'], linkedin: ['linkedin.com'], x: ['x.com', 'twitter.com'], pinterest: ['pinterest.com', 'pinterest.fr', 'pin.it'] };

/* ── Nettoyage des textes ── */
const plain = (s, max, lines) => { s = String(s ?? '').normalize('NFC').replace(lines ? /[\u0000-\u0009\u000b-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/g : /[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/g, '').replace(/[^\S\n]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim(); return [...s].slice(0, max).join(''); };
const named = s => { s = plain(s, 30); need([...s].length >= 2 && /\p{L}|\p{N}/u.test(s), 'name'); need(!/v[i1l]cky\s*-?_?m[e3]d[i1l]a|admin|mod[eé]rat|support/i.test(s.normalize('NFKC')), 'reserved'); return s; };
const tongue = l => ['fr', 'en', 'ar'].includes(l) ? l : 'fr';

async function limit(c, what, max, secs) {
  const t = now(), slot = Math.floor(t / secs), k = await hash(`${c.env.PEPPER}|${c.ip}|${what}|${slot}`);
  const r = await c.db.prepare('INSERT INTO hits VALUES(?1,1,?2) ON CONFLICT(k) DO UPDATE SET n=n+1 RETURNING n').bind(k, (slot + 1) * secs).first();
  need(r.n <= max, 'slow', 429);
}
async function ticket(c, kind, data, secs) { const id = rand(); await c.db.prepare('INSERT INTO tickets VALUES(?,?,?,?)').bind(await hash(id), kind, JSON.stringify(data), now() + secs).run(); return id; }
async function punch(c, kind, id) { need(typeof id === 'string' && id.length < 100, 'expired'); const r = await c.db.prepare('DELETE FROM tickets WHERE hash=? AND kind=? RETURNING data,exp').bind(await hash(id), kind).first(); need(r && r.exp > now(), 'expired'); return JSON.parse(r.data); }
async function open(c, uid) { const t = rand(); await c.db.prepare('INSERT INTO sessions VALUES(?,?,?)').bind(await hash(t), uid, now() + 30 * DAY).run(); return t; }
async function user(c, must = true) {
  const t = /^Bearer ([\w-]{43})$/.exec(c.req.headers.get('authorization') || '')?.[1];
  const u = t ? await c.db.prepare('SELECT u.id,u.name,u.lang,u.role FROM sessions s JOIN users u ON u.id=s.uid WHERE s.hash=? AND s.exp>?').bind(await hash(t), now()).first() : null;
  need(u || !must, 'login', 401); if (u) u.token = t; return u;
}
const self = u => ({ id: u.id, name: u.name, role: u.role });

/* ── Clés d'accès : vérification WebAuthn ── */
function client(c, raw, type, challenge) { const d = JSON.parse(new TextDecoder().decode(raw)); need(d.type === type && d.challenge === challenge && d.origin === c.origin && !d.crossOrigin, 'passkey'); }
async function authData(c, a) { need(a.length >= 37 && same(a.slice(0, 32), await sha(c.rp)), 'passkey'); need((a[32] & 5) === 5, 'passkey'); return new DataView(a.buffer, a.byteOffset).getUint32(33); }
const importKey = (spki, alg) => crypto.subtle.importKey('spki', spki, alg === -7 ? { name: 'ECDSA', namedCurve: 'P-256' } : { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
function rawSig(d) { // DER vers r||s
  const out = new Uint8Array(64); need(d[0] === 0x30, 'passkey'); let p = 2;
  for (let i = 0; i < 2; i++) { need(d[p] === 2, 'passkey'); let n = d[p + 1], v = d.slice(p + 2, p + 2 + n); p += 2 + n; while (v.length > 32 && v[0] === 0) v = v.slice(1); need(v.length <= 32, 'passkey'); out.set(v, 32 * (i + 1) - v.length); }
  return out;
}

const routes = {
  'GET /': async c => ({ ok: true, providers: Object.keys(OAUTH).filter(p => keys(c.env, p)) }),

  'POST /join/start': async c => {
    await limit(c, 'join', 12, 3600); const b = await c.body(), u = await user(c, false);
    let who; if (u) who = { uid: u.id, name: u.name, add: true }; else { need(b.agree === true, 'agree'); who = { uid: rand(16), name: named(b.name), lang: tongue(b.lang) }; }
    const id = await ticket(c, 'join', who, 300);
    return { challenge: id, rp: { id: c.rp, name: 'Vicky Media' }, user: { id: b64(te.encode(who.uid)), name: who.name } };
  },
  'POST /join/finish': async c => {
    await limit(c, 'join2', 12, 3600); const b = await c.body(), w = await punch(c, 'join', b.challenge);
    client(c, un64(b.client), 'webauthn.create', b.challenge); await authData(c, un64(b.auth)); need([-7, -257].includes(b.alg), 'passkey');
    const spki = un64(b.spki); need(spki.length < 900 && typeof b.id === 'string' && b.id.length < 1400, 'passkey'); await importKey(spki, b.alg);
    const q = []; if (!w.add) q.push(c.db.prepare("INSERT INTO users VALUES(?,?,?,'member',?)").bind(w.uid, w.name, w.lang, now()));
    q.push(c.db.prepare("INSERT INTO logins VALUES('passkey',?,?,?,?,0,?)").bind(b.id, w.uid, spki, b.alg, now()));
    try { await c.db.batch(q); } catch { throw new Oops('passkey'); }
    return { token: await open(c, w.uid), user: { id: w.uid, name: w.name, role: 'member' }, fresh: !w.add };
  },
  'POST /enter/start': async c => { await limit(c, 'enter', 40, 3600); return { challenge: await ticket(c, 'enter', {}, 300), rpId: c.rp }; },
  'POST /enter/finish': async c => {
    await limit(c, 'enter2', 40, 3600); const b = await c.body(); await punch(c, 'enter', b.challenge);
    const cd = un64(b.client), ad = un64(b.auth); client(c, cd, 'webauthn.get', b.challenge); const n = await authData(c, ad);
    const k = await c.db.prepare("SELECT l.*,u.name,u.role FROM logins l JOIN users u ON u.id=l.uid WHERE provider='passkey' AND ref=?").bind(String(b.id)).first(); need(k, 'unknown', 401);
    const h = await sha(cd), msg = new Uint8Array(ad.length + 32); msg.set(ad); msg.set(h, ad.length);
    const key = await importKey(new Uint8Array(k.spki), k.alg), sig = un64(b.sig);
    need(await crypto.subtle.verify(k.alg === -7 ? { name: 'ECDSA', hash: 'SHA-256' } : 'RSASSA-PKCS1-v1_5', key, k.alg === -7 ? rawSig(sig) : sig, msg), 'passkey', 401);
    need(!(n || k.count) || n > k.count, 'passkey', 401);
    await c.db.prepare("UPDATE logins SET count=? WHERE provider='passkey' AND ref=?").bind(n, k.ref).run();
    return { token: await open(c, k.uid), user: { id: k.uid, name: k.name, role: k.role } };
  },

  'POST /oauth/finish': async c => {
    await limit(c, 'oauth2', 30, 3600); const b = await c.body(), d = await punch(c, 'handoff', b.code);
    need(typeof b.secret === 'string' && await hash(b.secret) === d.bind, 'expired');
    const u = await c.db.prepare('SELECT id,name,role FROM users WHERE id=?').bind(d.uid).first(); need(u, 'expired');
    return { token: await open(c, u.id), user: u, fresh: d.fresh };
  },

  'GET /me': async c => {
    const u = await user(c), { results } = await c.db.prepare('SELECT p.id,p.text,p.link,p.platform,p.status,p.reason,p.created,p.campaign,p.mime IS NOT NULL AS img,(SELECT COUNT(*) FROM cheers WHERE post=p.id) AS cheers FROM posts p WHERE uid=? ORDER BY created DESC LIMIT 30').bind(u.id).all();
    const { results: via } = await c.db.prepare('SELECT DISTINCT provider FROM logins WHERE uid=?').bind(u.id).all();
    return { user: self(u), posts: results, via: via.map(v => v.provider) };
  },
  'POST /me/name': async c => { const u = await user(c), b = await c.body(), name = named(b.name); await limit(c, 'name', 10, DAY); await c.db.batch([c.db.prepare('UPDATE users SET name=? WHERE id=?').bind(name, u.id), c.db.prepare("UPDATE posts SET status='pending' WHERE uid=? AND status='live'").bind(u.id)]); return { user: { ...self(u), name } }; },
  'POST /me/delete': async c => { const u = await user(c); await c.db.batch(['cheers', 'reports', 'sessions', 'logins', 'posts'].map(t => c.db.prepare(`DELETE FROM ${t} WHERE uid=?`).bind(u.id)).concat(c.db.prepare('DELETE FROM users WHERE id=?').bind(u.id))); return { ok: true }; },
  'POST /logout': async c => { const u = await user(c), b = await c.body(); await (b.all ? c.db.prepare('DELETE FROM sessions WHERE uid=?').bind(u.id) : c.db.prepare('DELETE FROM sessions WHERE hash=?').bind(await hash(u.token))).run(); return { ok: true }; },

  'GET /posts': async c => {
    const u = await user(c, false), t = now(), off = Math.min(600, Math.max(0, parseInt(c.url.searchParams.get('from')) || 0));
    const { results } = await c.db.prepare("SELECT p.id,p.text,p.link,p.platform,p.created,p.campaign>?1 AS live,p.mime IS NOT NULL AS img,u.name,(SELECT COUNT(*) FROM cheers WHERE post=p.id) AS cheers,EXISTS(SELECT 1 FROM cheers WHERE post=p.id AND uid=?2) AS mine FROM posts p JOIN users u ON u.id=p.uid WHERE p.status='live' ORDER BY p.campaign DESC,p.created DESC LIMIT 13 OFFSET ?3").bind(t, u?.id || '', off).all();
    return { posts: results.slice(0, 12), more: results.length > 12 };
  },
  'POST /posts': async c => {
    const u = await user(c); await limit(c, 'post', 15, DAY); const b = await c.body(180000), text = plain(b.text, 280, true); need([...text].length >= 3, 'text');
    let link = null, platform = null;
    if (b.link) { let l; try { l = new URL(String(b.link).slice(0, 400)); } catch { throw new Oops('link'); } need(l.protocol === 'https:' && !l.username && !l.port, 'link'); platform = Object.keys(HOSTS).find(p => HOSTS[p].some(h => l.hostname === h || l.hostname.endsWith('.' + h))); need(platform, 'link'); link = l.href; }
    let img = null, mime = null;
    if (b.img) { img = un64(b.img); need(img.length < 130000, 'image'); mime = img[0] === 0xff && img[1] === 0xd8 && img[2] === 0xff ? 'image/jpeg' : String.fromCharCode(...img.slice(0, 4), ...img.slice(8, 12)) === 'RIFFWEBP' ? 'image/webp' : null; need(mime, 'image'); }
    const id = rand(12), r = await c.db.prepare("INSERT INTO posts(id,uid,text,link,platform,img,mime,created) SELECT ?1,?2,?3,?4,?5,?6,?7,?8 WHERE (SELECT COUNT(*) FROM posts WHERE uid=?2 AND status='pending')<3 AND (SELECT COUNT(*) FROM posts WHERE status='pending')<300").bind(id, u.id, text, link, platform, img, mime, now()).run(); need(r.meta.changes, 'waiting');
    return { id };
  },
  'GET /admin': async c => {
    const u = await user(c); need(u.role === 'admin', 'forbidden', 403);
    const { results } = await c.db.prepare("SELECT p.id,p.text,p.link,p.platform,p.status,p.created,p.reports,p.mime IS NOT NULL AS img,u.name FROM posts p JOIN users u ON u.id=p.uid WHERE p.status='pending' OR (p.status='live' AND p.reports>0) ORDER BY p.reports DESC,p.created LIMIT 40").all();
    const n = await c.db.prepare("SELECT (SELECT COUNT(*) FROM users) AS users,(SELECT COUNT(*) FROM posts WHERE status='live') AS live,(SELECT COUNT(*) FROM posts WHERE campaign>?) AS campaigns").bind(now()).first();
    return { posts: results, count: n };
  }
};
const post = {
  cheer: async (c, id) => { const u = await user(c); await limit(c, 'cheer', 200, DAY); const p = await c.db.prepare("SELECT id FROM posts WHERE id=? AND status='live'").bind(id).first(); need(p, 'gone', 404); const d = await c.db.prepare('DELETE FROM cheers WHERE post=? AND uid=?').bind(id, u.id).run(); if (!d.meta.changes) await c.db.prepare('INSERT OR IGNORE INTO cheers VALUES(?,?)').bind(id, u.id).run(); const n = await c.db.prepare('SELECT COUNT(*) AS n FROM cheers WHERE post=?').bind(id).first(); return { mine: !d.meta.changes, cheers: n.n }; },
  report: async (c, id) => { const u = await user(c); await limit(c, 'report', 20, DAY); const p = await c.db.prepare("SELECT id FROM posts WHERE id=? AND status='live'").bind(id).first(); need(p, 'gone', 404); const r = await c.db.prepare('INSERT OR IGNORE INTO reports VALUES(?,?)').bind(id, u.id).run(); if (r.meta.changes) await c.db.prepare("UPDATE posts SET reports=reports+1,status=CASE WHEN reports>=2 THEN 'pending' ELSE status END WHERE id=?").bind(id).run(); return { ok: true }; },
  delete: async (c, id) => { const u = await user(c); const r = await c.db.prepare('DELETE FROM posts WHERE id=? AND (uid=? OR ?)').bind(id, u.id, u.role === 'admin' ? 1 : 0).run(); need(r.meta.changes, 'gone', 404); return { ok: true }; },
  // Chaque publication acceptée ouvre sept jours de campagne sur le site
  judge: async (c, id) => { const u = await user(c); need(u.role === 'admin', 'forbidden', 403); const b = await c.body(), ok = b.ok === true; need(ok || plain(b.reason, 160).length > 2, 'why'); const r = await c.db.prepare(ok ? "UPDATE posts SET status='live',reason=NULL,reports=0,campaign=CASE WHEN campaign=0 THEN ? ELSE campaign END WHERE id=?" : "UPDATE posts SET status='refused',reason=?,campaign=0 WHERE id=?").bind(ok ? now() + 7 * DAY : plain(b.reason, 160), id).run(); need(r.meta.changes, 'gone', 404); return { ok: true }; }
};

async function start(c, p) {
  const o = OAUTH[p], k = o && keys(c.env, p); need(k, 'provider', 404); await limit(c, 'oauth', 30, 3600);
  const bind = c.url.searchParams.get('bind') || ''; need(/^[\w-]{43}$/.test(bind), 'expired');
  const verifier = rand(), state = await ticket(c, 'state', { p, bind, verifier, lang: tongue(c.url.searchParams.get('lang')), agree: c.url.searchParams.get('agree') === '1' }, 600), u = new URL(o.auth);
  const q = { [o.id || 'client_id']: k.id, redirect_uri: `${c.url.origin}/oauth/${p}/back`, response_type: 'code', scope: o.scope, state };
  if (o.pkce) { q.code_challenge = await hash(verifier); q.code_challenge_method = 'S256'; }
  for (const n in q) u.searchParams.set(n, q[n]);
  return new Response(null, { status: 302, headers: { location: u.href, 'referrer-policy': 'no-referrer', 'cache-control': 'no-store' } });
}
async function back(c, p) {
  const home = c.env.DEV || SITE, go = f => new Response(null, { status: 302, headers: { location: `${home}/#club${f}`, 'referrer-policy': 'no-referrer', 'cache-control': 'no-store' } });
  try {
    const o = OAUTH[p], k = o && keys(c.env, p); need(k, 'provider'); const s = await punch(c, 'state', c.url.searchParams.get('state')); need(s.p === p, 'expired');
    const code = c.url.searchParams.get('code'); need(code, 'denied');
    const f = { grant_type: 'authorization_code', code, redirect_uri: `${c.url.origin}/oauth/${p}/back` }, h = { 'content-type': 'application/x-www-form-urlencoded', accept: 'application/json', 'user-agent': 'vicky-media' };
    if (o.basic) h.authorization = 'Basic ' + btoa(`${k.id}:${k.secret}`); else { f[o.id || 'client_id'] = k.id; f.client_secret = k.secret; }
    if (o.pkce) f.code_verifier = s.verifier;
    const base = c.env.MOCK, at = x => base ? base + new URL(x).pathname : x;
    const tr = await (await fetch(at(o.token), { method: 'POST', headers: h, body: new URLSearchParams(f) })).json(), tok = tr.access_token || tr.data?.[0]?.access_token; need(tok, 'provider');
    const me = await (await fetch(at(o.me), { headers: { authorization: `Bearer ${tok}`, accept: 'application/json', 'user-agent': 'vicky-media' } })).json(); let [ref, name] = o.who(me); need(ref, 'provider'); ref = String(ref);
    let l = await c.db.prepare('SELECT uid FROM logins WHERE provider=? AND ref=?').bind(p, ref).first(), fresh = false;
    if (!l) {
      need(s.agree, 'agree'); fresh = true; try { name = named(name); } catch { name = { fr: 'Membre ', en: 'Member ', ar: 'عضو ' }[s.lang] + Math.floor(1000 + Math.random() * 9000); }
      l = { uid: rand(16) }; await c.db.batch([c.db.prepare("INSERT INTO users VALUES(?,?,?,'member',?)").bind(l.uid, name, s.lang, now()), c.db.prepare('INSERT INTO logins(provider,ref,uid,created) VALUES(?,?,?,?)').bind(p, ref, l.uid, now())]);
    }
    return go('?in=' + await ticket(c, 'handoff', { uid: l.uid, bind: s.bind, fresh }, 120));
  } catch (e) { if (!(e instanceof Oops)) console.error('oauth', p, e.message); return go('?err=' + (e instanceof Oops ? e.message : 'provider')); }
}
async function image(c, id) {
  const p = await c.db.prepare('SELECT uid,img,mime,status FROM posts WHERE id=?').bind(id).first(); need(p?.img, 'gone', 404);
  if (p.status !== 'live') { const u = await user(c); need(u.id === p.uid || u.role === 'admin', 'gone', 404); }
  return new Response(new Uint8Array(p.img), { headers: { 'content-type': p.mime, 'cache-control': p.status === 'live' ? 'public, max-age=3600' : 'private, no-store', 'content-security-policy': "default-src 'none'; sandbox" } });
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url), origin = req.headers.get('origin'), ok = env.DEV ? [env.DEV] : [SITE], cors = { 'access-control-allow-origin': ok.includes(origin) ? origin : ok[0], vary: 'Origin' };
    const c = { req, env, url, db: env.DB, origin: ok[0], rp: env.DEV ? 'localhost' : RP, ip: net(req.headers.get('cf-connecting-ip') || '-') };
    c.body = async (max = 12000) => { const t = await req.text(); need(t.length <= max, 'big', 413); try { const j = JSON.parse(t || '{}'); need(j && typeof j === 'object', 'bad'); return j; } catch { throw new Oops('bad'); } };
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...cors, 'access-control-allow-methods': 'GET, POST', 'access-control-allow-headers': 'authorization, content-type', 'access-control-max-age': '86400' } });
    let res;
    try {
      const m = url.pathname.split('/').filter(Boolean);
      if (req.method === 'GET' && m[0] === 'oauth' && m.length === 3) return await (m[2] === 'start' ? start(c, m[1]) : m[2] === 'back' ? back(c, m[1]) : Promise.reject(new Oops('gone', 404)));
      if (req.method === 'POST') need(ok.includes(origin), 'origin', 403);
      if (req.method === 'GET' && m[0] === 'img' && m.length === 2) res = await image(c, m[1]);
      else {
        const f = routes[`${req.method} ${url.pathname}`] || (req.method === 'POST' && m[0] === 'posts' && m.length === 3 && Object.hasOwn(post, m[2]) && (x => post[m[2]](x, m[1]))); need(f, 'gone', 404);
        res = Response.json(await f(c), { headers: { 'cache-control': 'no-store' } });
      }
    } catch (e) {
      const known = e instanceof Oops; if (!known) console.error(url.pathname, e.message);
      res = Response.json({ error: known ? e.message : 'server' }, { status: known ? e.status : 500, headers: { 'cache-control': 'no-store' } });
    }
    for (const n in cors) res.headers.set(n, cors[n]);
    res.headers.set('x-content-type-options', 'nosniff'); res.headers.set('cross-origin-resource-policy', 'cross-origin'); res.headers.set('strict-transport-security', 'max-age=31536000');
    return res;
  },
  // Ménage quotidien : rien de périmé n'est conservé
  async scheduled(_, env) { const t = now(); await env.DB.batch([...['tickets', 'hits', 'sessions'].map(x => env.DB.prepare(`DELETE FROM ${x} WHERE exp<?`).bind(t)), env.DB.prepare("DELETE FROM posts WHERE status='refused' AND created<?").bind(t - 30 * DAY)]); }
};
