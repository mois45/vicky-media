'use strict';
/* Communauté : accès sans mot de passe, publications, campagnes offertes.
   Le serveur (dossier « server ») vérifie tout ; cette page ne fait que demander. */
window.VM_CLUB_TEXT = {
  fr: { navClub: 'Communauté', clubTitle: 'Votre contenu mérite une campagne', clubLead: 'Créez votre accès en quelques secondes et proposez une publication. Une fois acceptée, elle passe à l’affiche ici pendant sept jours, gratuitement.',
    joinTitle: 'Créer mon accès', joinHow: 'Sans mot de passe ni e-mail. Votre visage, votre empreinte ou le code de votre appareil suffit.', name: 'Votre nom ou votre marque', agree: 'J’ai 15 ans ou plus et j’accepte les règles ci-dessous.', join: 'Créer mon accès', enter: 'J’ai déjà un accès', or: 'Ou avec un compte existant', with: 'Continuer avec', noKey: 'Ce navigateur ne gère pas les clés d’accès. Ouvrez vicky-media.com dans Safari ou Chrome.',
    hello: 'Bonjour', out: 'Se déconnecter', outAll: 'Fermer toutes mes sessions', addKey: 'Ajouter un appareil', keyAdded: 'Appareil ajouté.', del: 'Supprimer mon compte', delSure: 'Confirmer : tout effacer', rename: 'Changer de nom', saveName: 'Enregistrer',
    postTitle: 'Proposer une publication', postText: 'Votre message', postPh: 'Présentez votre contenu en une ou deux phrases.', postLink: 'Lien vers votre contenu (facultatif)', postImg: 'Ajouter une image', postImgOk: 'Image ajoutée. Changer', send: 'Envoyer', sent: 'Reçu. Votre publication sera relue avant d’apparaître.',
    mine: 'Mes publications', none: 'Rien pour l’instant. Votre première publication lance votre première campagne.', pending: 'En relecture', live: 'À l’affiche', past: 'Publiée', refused: 'Non retenue', until: 'jusqu’au', kit: 'Visuels de campagne', kitHow: 'Trois formats prêts à publier. Choisissez, puis partagez sur vos réseaux.', share: 'Partager', down: 'Télécharger', remove: 'Retirer', removeSure: 'Confirmer',
    wall: 'À l’affiche', wallNone: 'L’affiche est libre. La première publication acceptée prendra toute la place.', cheer: 'Applaudir', report: 'Signaler', reported: 'Signalement reçu', see: 'Voir le contenu', more: 'Voir plus', needIn: 'Créez votre accès pour applaudir ou signaler.',
    rules: 'Les règles, simplement', rulesList: ['Vous publiez seulement ce qui vous appartient, avec l’accord des personnes visibles. Pour montrer un mineur, il faut l’accord de ses parents.', 'Rien d’illégal, de haineux, de sexuel ou de trompeur. Contenu rémunéré ou offert : affichez « Publicité » ou « Collaboration commerciale ».', 'Chaque publication est relue avant d’apparaître. Trois signalements masquent un contenu jusqu’à sa relecture. Tout refus ou retrait est motivé, et vous pouvez le contester par e-mail.', 'Toute personne peut signaler un contenu illégal à contact@vicky-media.com, avec le lien et le motif. Nous répondons.', 'Chaque publication acceptée reçoit sept jours à l’affiche sur ce site et trois visuels à partager. Il n’y a ni tirage au sort ni paiement. La diffusion payante sur les réseaux n’est pas incluse.', 'Vous restez propriétaire de votre contenu et vous nous autorisez à l’afficher ici. Vous pouvez le retirer, ou supprimer votre compte, à tout moment.'],
    spell: 'Le nom de votre marque', spellGo: 'Dessiner', spellHint: 'Écrivez un nom : les particules le dessinent.', spellDone: 'Lancer sa campagne', queue: 'À relire', yes: 'Accepter', no: 'Refuser', why: 'Motif du refus', members: 'Membres :', online: 'Publications acceptées :', camp: 'Campagnes en cours :', drop: 'Retirer du site', confirmName: 'Dessin en cours :', busy: 'Un instant…', theme: 'Vu sur vicky-media.com',
    er: { why: 'Écrivez le motif, le membre le verra.', slow: 'Trop de tentatives. Réessayez un peu plus tard.', name: 'Écrivez un nom de 2 caractères ou plus.', reserved: 'Ce nom est réservé. Choisissez-en un autre.', agree: 'Cochez la case pour continuer.', passkey: 'La vérification n’a pas abouti. Réessayez.', cancel: 'La fenêtre de vérification ne s’est pas ouverte ou a été fermée. Touchez le bouton encore une fois. Si rien n’apparaît, ouvrez vicky-media.com dans Safari et vérifiez que votre appareil a un code et que le trousseau iCloud (ou votre gestionnaire de mots de passe) est activé.', unknown: 'Cet accès n’existe plus. Créez-en un nouveau.', expired: 'La demande a expiré. Réessayez.', denied: 'Connexion annulée.', provider: 'Ce service n’a pas répondu. Réessayez ou créez un accès direct.', login: 'Votre session est terminée. Reconnectez-vous.', waiting: 'Trois publications attendent déjà une relecture.', text: 'Écrivez au moins quelques mots.', link: 'Utilisez un lien https vers TikTok, Instagram, YouTube, Facebook, Snapchat, LinkedIn, X ou Pinterest.', image: 'Cette image ne peut pas être lue. Essayez un JPG ou un PNG.', net: 'Connexion impossible. Vérifiez votre réseau, puis réessayez.', server: 'Le service est momentanément indisponible. Réessayez.' } },
  en: { navClub: 'Community', clubTitle: 'Your content deserves a campaign', clubLead: 'Create your account in seconds and submit a post. Once accepted, it is featured here for seven days, free of charge.',
    joinTitle: 'Create my account', joinHow: 'No password and no email. Your face, fingerprint or device code is enough.', name: 'Your name or brand', agree: 'I am 15 or older and accept the rules below.', join: 'Create my account', enter: 'I already have an account', or: 'Or with an existing account', with: 'Continue with', noKey: 'This browser does not support passkeys. Open vicky-media.com in Safari or Chrome.',
    hello: 'Hello', out: 'Sign out', outAll: 'Close all my sessions', addKey: 'Add a device', keyAdded: 'Device added.', del: 'Delete my account', delSure: 'Confirm: erase everything', rename: 'Change name', saveName: 'Save',
    postTitle: 'Submit a post', postText: 'Your message', postPh: 'Introduce your content in a sentence or two.', postLink: 'Link to your content (optional)', postImg: 'Add an image', postImgOk: 'Image added. Change it', send: 'Send', sent: 'Received. Your post will be reviewed before it appears.',
    mine: 'My posts', none: 'Nothing yet. Your first post starts your first campaign.', pending: 'In review', live: 'Featured', past: 'Published', refused: 'Not accepted', until: 'until', kit: 'Campaign visuals', kitHow: 'Three formats ready to publish. Pick one, then share it on your networks.', share: 'Share', down: 'Download', remove: 'Remove', removeSure: 'Confirm',
    wall: 'Featured now', wallNone: 'The stage is free. The first accepted post takes all of it.', cheer: 'Applaud', report: 'Report', reported: 'Report received', see: 'See the content', more: 'Show more', needIn: 'Create an account to applaud or report.',
    rules: 'The rules, simply', rulesList: ['Only post what belongs to you, with the consent of anyone shown. Showing a minor requires their parents’ consent.', 'Nothing illegal, hateful, sexual or misleading. Paid or gifted content must show “Advertising” or “Commercial collaboration”.', 'Every post is reviewed before it appears. Three reports hide a post until it is reviewed. Every refusal or removal is explained, and you can contest it by email.', 'Anyone can report illegal content to contact@vicky-media.com, with the link and the reason. We reply.', 'Every accepted post gets seven days featured on this site and three visuals to share. There is no draw and no payment. Paid distribution on social networks is not included.', 'You keep ownership of your content and allow us to show it here. You can remove it, or delete your account, at any time.'],
    spell: 'Your brand name', spellGo: 'Draw', spellHint: 'Type a name and the particles draw it.', spellDone: 'Start its campaign', queue: 'To review', yes: 'Accept', no: 'Refuse', why: 'Reason for refusal', members: 'Members:', online: 'Accepted posts:', camp: 'Running campaigns:', drop: 'Take down', confirmName: 'Now drawing:', busy: 'One moment…', theme: 'Seen on vicky-media.com',
    er: { why: 'Write the reason. The member will see it.', slow: 'Too many attempts. Try again a little later.', name: 'Enter a name of 2 characters or more.', reserved: 'This name is reserved. Choose another.', agree: 'Tick the box to continue.', passkey: 'Verification did not complete. Try again.', cancel: 'The verification window did not open or was closed. Tap the button once more. If nothing appears, open vicky-media.com in Safari and check that your device has a passcode and that iCloud Keychain (or your password manager) is on.', unknown: 'This account no longer exists. Create a new one.', expired: 'The request expired. Try again.', denied: 'Sign-in cancelled.', provider: 'This service did not respond. Try again or create an account directly.', login: 'Your session has ended. Sign in again.', waiting: 'Three posts are already waiting for review.', text: 'Write at least a few words.', link: 'Use an https link to TikTok, Instagram, YouTube, Facebook, Snapchat, LinkedIn, X or Pinterest.', image: 'This image cannot be read. Try a JPG or PNG.', net: 'No connection. Check your network and try again.', server: 'The service is briefly unavailable. Try again.' } },
  ar: { navClub: 'المجتمع', clubTitle: 'محتواك يستحق حملة', clubLead: 'أنشئ حسابك في ثوانٍ واقترح منشورك. بعد قبوله يُعرض هنا سبعة أيام مجاناً.',
    joinTitle: 'إنشاء حسابي', joinHow: 'بلا كلمة سر ولا بريد. يكفي وجهك أو بصمتك أو رمز جهازك.', name: 'اسمك أو اسم علامتك', agree: 'عمري 15 سنة أو أكثر وأوافق على القواعد أدناه.', join: 'إنشاء حسابي', enter: 'لدي حساب', or: 'أو بحساب موجود', with: 'المتابعة عبر', noKey: 'هذا المتصفح لا يدعم مفاتيح المرور. افتح vicky-media.com في Safari أو Chrome.',
    hello: 'مرحباً', out: 'تسجيل الخروج', outAll: 'إنهاء كل جلساتي', addKey: 'إضافة جهاز', keyAdded: 'أُضيف الجهاز.', del: 'حذف حسابي', delSure: 'تأكيد: مسح كل شيء', rename: 'تغيير الاسم', saveName: 'حفظ',
    postTitle: 'اقترح منشوراً', postText: 'رسالتك', postPh: 'قدّم محتواك في جملة أو جملتين.', postLink: 'رابط محتواك (اختياري)', postImg: 'إضافة صورة', postImgOk: 'أُضيفت الصورة. تغيير', send: 'إرسال', sent: 'وصلنا منشورك، وسنراجعه قبل ظهوره.',
    mine: 'منشوراتي', none: 'لا شيء بعد. أول منشور لك يطلق أول حملة لك.', pending: 'قيد المراجعة', live: 'معروض الآن', past: 'سبق عرضه', refused: 'لم يُقبل', until: 'حتى', kit: 'تصاميم الحملة', kitHow: 'ثلاثة مقاسات جاهزة للنشر. اختر واحداً ثم شاركه على شبكاتك.', share: 'مشاركة', down: 'تنزيل', remove: 'سحب', removeSure: 'تأكيد',
    wall: 'معروض الآن', wallNone: 'المساحة خالية. أول منشور مقبول سيأخذها كلها.', cheer: 'تصفيق', report: 'إبلاغ', reported: 'وصل البلاغ', see: 'مشاهدة المحتوى', more: 'عرض المزيد', needIn: 'أنشئ حسابك لتصفّق أو تبلّغ.',
    rules: 'القواعد ببساطة', rulesList: ['انشر فقط ما تملكه، وبموافقة الأشخاص الظاهرين فيه. وإظهار قاصر يتطلب موافقة والديه.', 'يُمنع أي محتوى مخالف للقانون أو محرّض على الكراهية أو جنسي أو مضلل. والمحتوى المدفوع أو المُهدى يجب أن يحمل عبارة «إعلان» أو «تعاون تجاري».', 'يُراجع كل منشور قبل ظهوره، وثلاثة بلاغات تخفي المنشور حتى مراجعته. نوضح سبب كل رفض أو سحب، ويمكنك الاعتراض بالبريد.', 'يمكن لأي شخص الإبلاغ عن محتوى غير قانوني عبر contact@vicky-media.com مع الرابط والسبب، وسنرد عليه.', 'كل منشور مقبول يُعرض سبعة أيام على هذا الموقع مع ثلاثة تصاميم للمشاركة. لا توجد قرعة ولا دفع. والنشر المدفوع على الشبكات غير مشمول.', 'يبقى محتواك ملكاً لك، وتسمح لنا بعرضه هنا. يمكنك سحبه أو حذف حسابك في أي وقت.'],
    spell: 'اسم علامتك', spellGo: 'ارسم', spellHint: 'اكتب اسماً فترسمه الجسيمات.', spellDone: 'أطلق حملتها', queue: 'للمراجعة', yes: 'قبول', no: 'رفض', why: 'سبب الرفض', members: 'الأعضاء:', online: 'المنشورات المقبولة:', camp: 'الحملات الجارية:', drop: 'إزالة من الموقع', confirmName: 'يُرسم الآن:', busy: 'لحظة…', theme: 'شوهد على vicky-media.com',
    er: { why: 'اكتب السبب، فسيراه العضو.', slow: 'محاولات كثيرة. أعد المحاولة بعد قليل.', name: 'اكتب اسماً من حرفين أو أكثر.', reserved: 'هذا الاسم محجوز. اختر اسماً آخر.', agree: 'ضع علامة في المربع للمتابعة.', passkey: 'لم يكتمل التحقق. أعد المحاولة.', cancel: 'لم تُفتح نافذة التحقق أو أُغلقت. اضغط الزر مرة أخرى. إن لم يظهر شيء فافتح vicky-media.com في Safari وتأكد أن جهازك محمي برمز وأن سلسلة مفاتيح iCloud أو مدير كلمات السر مفعّل.', unknown: 'هذا الحساب لم يعد موجوداً. أنشئ حساباً جديداً.', expired: 'انتهت مهلة الطلب. أعد المحاولة.', denied: 'أُلغي تسجيل الدخول.', provider: 'لم تستجب هذه الخدمة. أعد المحاولة أو أنشئ حساباً مباشراً.', login: 'انتهت جلستك. سجّل الدخول من جديد.', waiting: 'لديك ثلاثة منشورات تنتظر المراجعة.', text: 'اكتب بضع كلمات على الأقل.', link: 'استعمل رابط https إلى TikTok أو Instagram أو YouTube أو Facebook أو Snapchat أو LinkedIn أو X أو Pinterest.', image: 'تعذرت قراءة الصورة. جرّب JPG أو PNG.', net: 'لا يوجد اتصال. تحقق من الشبكة ثم أعد المحاولة.', server: 'الخدمة غير متاحة مؤقتاً. أعد المحاولة.' } }
};
for (const l of ['fr', 'en', 'ar']) for (const k of ['navClub', 'clubTitle', 'clubLead', 'wall', 'wallMoreT', 'spell', 'spellGo', 'spellHint', 'spellDone']) window.VM_TEXT[l][k] = window.VM_CLUB_TEXT[l][k] || window.VM_CLUB_TEXT[l].more;

window.VM_CLUB = ({ $, all, esc, icon, FX, FIELD, lang, page, hold }) => {
  const API = window.VM_CONFIG.api, KEY = 'vm-session', NAMES = { google: 'Google', tiktok: 'TikTok', instagram: 'Instagram', facebook: 'Facebook', snapchat: 'Snapchat', linkedin: 'LinkedIn', x: 'X', pinterest: 'Pinterest', discord: 'Discord', github: 'GitHub' };
  const x = () => window.VM_CLUB_TEXT[lang()], loc = () => ({ fr: 'fr-FR', en: 'en-GB', ar: 'ar' })[lang()], box = $('clubBox'), wall = $('wall');
  const mem = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { /* stockage indisponible */ } } };
  let token = mem.get(KEY), me = null, providers = [], posts = [], more = false, picture = null, admin = null, ready = false, draftName = '';
  const enc = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), dec = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));

  async function call(path, body) {
    let r; const h = {}; if (token) h.authorization = 'Bearer ' + token; if (body) h['content-type'] = 'application/json';
    try { r = await fetch(API + path, { method: body ? 'POST' : 'GET', headers: h, body: body && JSON.stringify(body), credentials: 'omit', referrerPolicy: 'no-referrer' }); } catch { throw new Error('net'); }
    const j = await r.json().catch(() => ({ error: 'server' }));
    if (!r.ok) { if (r.status === 401 && j.error === 'login') { token = null; me = null; mem.set(KEY, null); paint(); } throw new Error(j.error || 'server'); }
    return j;
  }
  const say = (el, m, bad) => { if (el) { el.textContent = m; el.classList.toggle('bad', !!bad); } };
  const why = e => x().er[e.message] || (e.name === 'NotAllowedError' || e.name === 'AbortError' ? x().er.cancel : x().er.server);
  async function run(btn, out, work) { if (btn.disabled) return; const held = document.activeElement === btn; btn.disabled = true; say(out, x().busy); try { await work(); if (out?.textContent === x().busy) say(out, ''); } catch (e) { say(out, why(e), true); } finally { btn.disabled = false; if (held && btn.isConnected) btn.focus({ preventScroll: true }); } }
  const enter = (r, fresh) => { token = r.token; mem.set(KEY, token); return load().then(() => { if (fresh) greet(); }); };
  const greet = () => { if (me && page() === 'club') { FIELD.write(me.user.name); FIELD.burst(22); } };

  /* ── Clés d'accès ── */
  /* iOS n'ouvre Face ID que juste après un toucher : la demande est donc préparée d'avance,
     et gardée si l'ouverture échoue, pour que le toucher suivant n'attende pas le réseau. */
  const early = {};
  function prepare(kind, key, body) {
    const e = early[kind]; if (e && e.key === key && Date.now() - e.at < 240000) return e.wait;
    const n = early[kind] = { key, at: Date.now(), wait: call(kind, body) }; n.wait.then(o => { n.ready = o; }, () => { if (early[kind] === n) delete early[kind]; }); return n.wait;
  }
  const quick = (kind, key, body) => { const e = early[kind]; return e?.ready && e.key === key && Date.now() - e.at < 240000 ? e.ready : null; };
  const warmJoin = () => { const n = $('joinName')?.value.trim(); if (!me && n && n.length > 1 && $('joinOk')?.checked) prepare('/join/start', n, { name: n, agree: true, lang: lang() }).catch(() => {}); };
  const warmIn = () => { if (!me && window.PublicKeyCredential) prepare('/enter/start', '', {}).catch(() => {}); };
  async function join(name, agree) {
    name = name?.trim(); const o = quick('/join/start', name) || await prepare('/join/start', name, { name, agree, lang: lang() });
    const k = await navigator.credentials.create({ publicKey: { challenge: dec(o.challenge), rp: o.rp, user: { id: dec(o.user.id), name: o.user.name, displayName: o.user.name }, pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }], authenticatorSelection: { residentKey: 'required', requireResidentKey: true, userVerification: 'required' }, attestation: 'none', timeout: 120000 } });
    delete early['/join/start']; const r = k.response; if (!r.getPublicKey?.()) throw new Error('passkey');
    return call('/join/finish', { challenge: o.challenge, id: k.id, client: enc(r.clientDataJSON), auth: enc(r.getAuthenticatorData()), spki: enc(r.getPublicKey()), alg: r.getPublicKeyAlgorithm() });
  }
  async function signIn() {
    const o = quick('/enter/start', '') || await prepare('/enter/start', '', {});
    const k = await navigator.credentials.get({ publicKey: { challenge: dec(o.challenge), rpId: o.rpId, userVerification: 'required', timeout: 120000 } }), r = k.response; delete early['/enter/start'];
    return call('/enter/finish', { challenge: o.challenge, id: k.id, client: enc(r.clientDataJSON), auth: enc(r.authenticatorData), sig: enc(r.signature) });
  }
  async function oauth(p) { const s = enc(crypto.getRandomValues(new Uint8Array(32))); sessionStorage.setItem('vm-bind', s); const bind = enc(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s))); location.href = `${API}/oauth/${p}/start?bind=${bind}&lang=${lang()}&agree=${$('joinOk')?.checked ? 1 : 0}`; }

  /* ── Dessin ── */
  const field = (id, label, inner) => `<div class="fld"><label for="${id}">${label}</label>${inner}</div>`;
  function guest() {
    const t = x(), can = !!window.PublicKeyCredential, tick = `<label class="tick"><input type="checkbox" id="joinOk"><span>${t.agree}</span></label>`;
    return `<form id="joinForm" class="card" novalidate><h2>${t.joinTitle}</h2><p>${can ? t.joinHow : t.noKey}</p>${can ? `${field('joinName', t.name, `<input id="joinName" maxlength="30" autocomplete="nickname" value="${esc(draftName)}">`)}
${tick}<button class="btn" type="submit">${icon('key')}${t.join}</button><button class="btn line" type="button" data-do="enter">${t.enter}</button>` : ''}
      ${providers.length ? `${can ? '' : tick}<p class="or">${t.or}</p><div class="via">${providers.map(p => `<button type="button" data-oauth="${p}" aria-label="${t.with} ${NAMES[p]}">${icon(p)}<span>${NAMES[p]}</span></button>`).join('')}</div>` : ''}<p class="status" id="joinSay" role="status"></p></form>`;
  }
  const state = p => p.status === 'live' ? (p.campaign * 1000 > Date.now() ? 'live' : 'past') : p.status;
  const src = (p, net) => p.img ? `<img data-post="${p.id}" ${net ? 'data-net' : ''} alt="${esc((p.name || '') + ' : ' + p.text.slice(0, 80))}" width="800" height="600" loading="lazy">` : '';
  function member() {
    const t = x(), d = s => new Date(s * 1000).toLocaleDateString(loc(), { day: 'numeric', month: 'long' });
    return `<div class="card"><h2>${t.hello} <bdi>${esc(me.user.name)}</bdi></h2>
      <form id="postForm" novalidate><h3>${t.postTitle}</h3>${field('postText', t.postText, `<textarea id="postText" maxlength="280" rows="3" placeholder="${esc(t.postPh)}"></textarea>`)}${field('postLink', t.postLink, `<input id="postLink" type="url" inputmode="url" dir="ltr" placeholder="https://">`)}
      <div class="acts"><label class="btn line" for="postImg">${icon('picture')}<span id="postImgLab">${picture ? t.postImgOk : t.postImg}</span></label><input type="file" id="postImg" accept="image/*" class="vh"><button class="btn" type="submit">${icon('send')}${t.send}</button></div><p class="status" id="postSay" role="status"></p></form></div>
      <div class="mine"><h3>${t.mine}</h3>${me.posts.length ? me.posts.map(p => { const s = state(p); return `<article data-id="${p.id}"><div class="tagline"><span class="tag ${s}">${t[s]}</span>${s === 'live' ? `<small>${t.until} ${d(p.campaign)}</small>` : ''}${p.cheers ? `<small>${icon('clap')} ${p.cheers}</small>` : ''}</div><p dir="auto">${esc(p.text)}</p>${p.reason ? `<p class="note" dir="auto">${esc(p.reason)}</p>` : ''}<div class="row">${p.status === 'live' ? `<button type="button" data-do="kit">${icon('spark')}${t.kit}</button>` : ''}<button type="button" data-do="remove">${icon('trash')}${t.remove}</button></div></article>`; }).join('') : `<p class="note">${t.none}</p>`}</div>
      ${admin ? `<div class="mine queue"><h3>${t.queue} (${admin.posts.length})</h3><p class="note">${t.members} ${admin.count.users}. ${t.online} ${admin.count.live}. ${t.camp} ${admin.count.campaigns}.</p>${admin.posts.map(p => `<article data-id="${p.id}">${src(p, true)}<p dir="auto"><b><bdi>${esc(p.name)}</bdi></b> ${esc(p.text)}</p>${p.link ? `<p><a href="${esc(p.link)}" target="_blank" rel="noopener noreferrer nofollow" dir="ltr">${esc(p.link)}</a></p>` : ''}<input class="why" maxlength="160" placeholder="${t.why}" aria-label="${t.why}"><div class="row"><button type="button" data-do="yes">${t.yes}</button><button type="button" data-do="no">${t.no}</button></div></article>`).join('')}</div>` : ''}
      <details class="acct"><summary>${t.rename}</summary><form id="nameForm"><input id="newName" maxlength="30" value="${esc(me.user.name)}" aria-label="${t.name}"><button class="btn line" type="submit">${t.saveName}</button></form></details>
      <div class="row acct"><button type="button" data-do="out">${t.out}</button><button type="button" data-do="outAll">${t.outAll}</button>${window.PublicKeyCredential ? `<button type="button" data-do="addKey">${t.addKey}</button>` : ''}<button type="button" data-do="delete">${t.del}</button></div><p class="status" id="acctSay" role="status"></p>`;
  }
  function paint() {
    const kept = ['joinName', 'postText', 'postLink', 'newName'].map(i => [i, $(i)?.value]), ticked = $('joinOk')?.checked, at = document.activeElement?.id, open = box.querySelector('details')?.open, reasons = [...box.querySelectorAll('.why')].map(w => [w.closest('article').dataset.id, w.value]); fill();
    kept.forEach(([i, v]) => { if (v && $(i)) $(i).value = v; }); if (ticked && $('joinOk')) $('joinOk').checked = true;
    if (open && box.querySelector('details')) box.querySelector('details').open = true;
    reasons.forEach(([id, v]) => { const w = box.querySelector(`article[data-id="${id}"] .why`); if (w && v) w.value = v; });
    if (at && at !== document.activeElement?.id && box.contains($(at))) $(at).focus({ preventScroll: true });
  }
  function fill() { if (!ready && token) { box.innerHTML = `<p class="note">${x().busy}</p>`; } else box.innerHTML = me ? member() : guest(); photos(box); rules(); drawWall(); $('meBtn').innerHTML = me ? `${icon('club')}<bdi>${esc(me.user.name)}</bdi>` : `${icon('key')}<span>${x().navClub}</span>`; }
  function rules() { $('clubRules').innerHTML = `<h2 class="sub">${x().rules}</h2><ul>${x().rulesList.map(r => `<li>${r}</li>`).join('')}</ul>`; }
  function drawWall() {
    const t = x(); wall.innerHTML = posts.length ? posts.map(p => `<article data-id="${p.id}" class="${p.live ? 'top' : ''}">${p.img ? `<div class="shot">${src(p)}</div>` : ''}<div class="tagline"><b><bdi>${esc(p.name)}</bdi></b>${p.live ? `<span class="tag live">${t.live}</span>` : ''}</div><p dir="auto">${esc(p.text)}</p><div class="row">${p.link ? `<a href="${esc(p.link)}" target="_blank" rel="noopener noreferrer nofollow ugc">${icon(p.platform)}${t.see}</a>` : ''}<button type="button" data-do="cheer" aria-pressed="${!!p.mine}">${icon('clap')}${t.cheer}<b>${p.cheers || ''}</b></button><button type="button" data-do="report" aria-label="${t.report}" title="${t.report}">${icon('flag')}</button>${me?.user.role === 'admin' ? `<button type="button" data-do="drop">${icon('trash')}${t.drop}</button>` : ''}</div><p class="status" role="status"></p></article>`).join('') : `<p class="lead">${t.wallNone}</p>`;
    $('wallMore').hidden = !more; photos(wall);
  }
  /* Images : lues avec la session quand elles ne sont pas encore publiques */
  const blobs = new Map();
  function photos(root) { root.querySelectorAll('img[data-post]').forEach(async im => { const id = im.dataset.post; try { if (!blobs.has(id)) blobs.set(id, fetch(`${API}/img/${id}`, { headers: token ? { authorization: 'Bearer ' + token } : {}, credentials: 'omit' }).then(r => { if (!r.ok) throw 0; return r.blob(); }).then(b => URL.createObjectURL(b))); im.src = await blobs.get(id); } catch { blobs.delete(id); im.remove(); } }); }
  async function load() { if (token) { try { me = await call('/me'); admin = me.user.role === 'admin' ? await call('/admin') : null; } catch (e) { if (e.message === 'net') { ready = true; } } } else me = admin = null; ready = true; paint(); }
  async function feed(from = 0) { try { const r = await call('/posts?from=' + from); posts = from ? [...posts, ...r.posts.filter(p => !posts.some(q => q.id === p.id))] : r.posts; more = r.more; drawWall(); } catch { /* le mur reste tel quel */ } }

  /* ── Actions ── */
  box.addEventListener('submit', e => {
    e.preventDefault(); const b = e.target.querySelector('[type=submit]');
    if (e.target.id === 'joinForm') { if (!$('joinName')) return; draftName = $('joinName').value; if (draftName.trim().length < 2) { say($('joinSay'), x().er.name, true); $('joinName').focus(); return; } if (!$('joinOk').checked) { say($('joinSay'), x().er.agree, true); $('joinOk').focus(); return; } run(b, $('joinSay'), async () => enter(await join(draftName, true), true)); }
    if (e.target.id === 'nameForm') run(b, $('acctSay'), async () => { me.user = (await call('/me/name', { name: $('newName').value })).user; paint(); greet(); });
    if (e.target.id === 'postForm') run(b, $('postSay'), async () => { await call('/posts', { text: $('postText').value, link: $('postLink').value.trim(), img: picture }); picture = null; $('postText').value = $('postLink').value = ''; await load(); setTimeout(() => say($('postSay'), x().sent), 120); FIELD.burst(20); });
  });
  box.addEventListener('pointerdown', () => { if (!me) warmIn(); }, { passive: true });
  box.addEventListener('focusout', e => { if (e.target.id === 'joinName') warmJoin(); });
  box.addEventListener('change', async e => {
    if (e.target.id === 'joinOk') warmJoin();
    if (e.target.id !== 'postImg' || !e.target.files[0]) return;
    try { picture = await shrink(e.target.files[0]); $('postImgLab').textContent = x().postImgOk; say($('postSay'), ''); } catch { picture = null; say($('postSay'), x().er.image, true); }
  });
  // Réduit l'image et retire ses métadonnées (dont la position GPS) avant l'envoi
  async function shrink(file) {
    const im = await createImageBitmap(file, { imageOrientation: 'from-image' }), c = document.createElement('canvas');
    for (const [m, q] of [[1200, .8], [1000, .72], [800, .62], [640, .5], [480, .45]]) { const s = Math.min(1, m / Math.max(im.width, im.height)); c.width = Math.round(im.width * s); c.height = Math.round(im.height * s); const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height); const b = await new Promise(r => c.toBlob(r, 'image/jpeg', q)); if (b.size < 98000) { const u = new Uint8Array(await b.arrayBuffer()); let s2 = ''; for (let i = 0; i < u.length; i += 8192) s2 += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s2).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); } }
    im.close(); throw new Error('image');
  }
  const twice = (b, label, go) => { if (b.dataset.sure) go(); else { b.dataset.sure = 1; const old = b.innerHTML; b.textContent = label; setTimeout(() => { if (b.isConnected && !b.disabled) { delete b.dataset.sure; b.innerHTML = old; } }, 4000); } };
  box.addEventListener('click', e => {
    const o = e.target.closest('[data-oauth]'); if (o) { run(o, $('joinSay'), () => oauth(o.dataset.oauth)); return; }
    const b = e.target.closest('[data-do]'); if (!b) return; const id = b.closest('[data-id]')?.dataset.id, out = $('acctSay');
    ({
      enter: () => run(b, $('joinSay'), async () => enter(await signIn(), true)),
      out: () => run(b, out, async () => { await call('/logout', {}).catch(() => {}); token = me = admin = null; mem.set(KEY, null); paint(); FIELD.show('club'); }),
      outAll: () => run(b, out, async () => { await call('/logout', { all: true }); token = me = admin = null; mem.set(KEY, null); paint(); FIELD.show('club'); }),
      addKey: () => run(b, out, async () => { await join(); say(out, x().keyAdded); }),
      delete: () => twice(b, x().delSure, () => run(b, out, async () => { await call('/me/delete', {}); token = me = admin = null; mem.set(KEY, null); paint(); feed(); FIELD.show('club'); })),
      remove: () => twice(b, x().removeSure, () => run(b, out, async () => { await call(`/posts/${id}/delete`, {}); await load(); feed(); })),
      kit: () => kit(me.posts.find(p => p.id === id)),
      yes: () => run(b, out, async () => { await call(`/posts/${id}/judge`, { ok: true }); await load(); feed(); }),
      no: () => run(b, out, async () => { await call(`/posts/${id}/judge`, { ok: false, reason: b.closest('article').querySelector('.why').value }); await load(); feed(); })
    })[b.dataset.do]?.();
  });
  wall.addEventListener('click', e => {
    const b = e.target.closest('[data-do]'); if (!b) return; const a = b.closest('article'), p = posts.find(q => q.id === a.dataset.id), out = a.querySelector('.status');
    if (!me) { say(out, x().needIn); return; }
    if (b.dataset.do === 'cheer') run(b, null, async () => { Object.assign(p, await call(`/posts/${p.id}/cheer`, {})); b.setAttribute('aria-pressed', p.mine); b.querySelector('b').textContent = p.cheers || ''; }).catch(() => {});
    if (b.dataset.do === 'drop') { const reason = prompt(x().why); if (reason) run(b, out, async () => { await call(`/posts/${p.id}/judge`, { ok: false, reason }); await load(); feed(); }); }
    if (b.dataset.do === 'report') run(b, out, async () => { await call(`/posts/${p.id}/report`, {}); say(out, x().reported); });
  });
  $('wallMore').addEventListener('click', e => run(e.currentTarget, null, () => feed(posts.length)));

  /* ── Visuels de campagne : trois formats, composés dans le navigateur ── */
  const SIZES = [['9:16', 1080, 1920], ['4:5', 1080, 1350], ['16:9', 1920, 1080]];
  async function poster(p, [, W, H]) {
    const c = document.createElement('canvas'), g = c.getContext('2d'), ar = /[\u0600-\u06ff]/.test(p.text), wide = W > H, pad = W * (wide ? .05 : .08); c.width = W; c.height = H;
    const f = ar ? 'PlexAr, Plex' : 'Bodoni', bg = g.createLinearGradient(0, 0, W, H); [['0', '#ffffff'], ['.45', '#f6e6e8'], ['1', '#dbe4f0']].forEach(([a, b]) => bg.addColorStop(+a, b)); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    let im = null; if (p.img) { try { im = await createImageBitmap(await (await fetch(await (blobs.get(p.id) || blobs.set(p.id, fetch(`${API}/img/${p.id}`).then(r => r.blob()).then(b => URL.createObjectURL(b))).get(p.id)))).blob()); } catch { im = null; } }
    let top = H * .2, left = pad, room = W - pad * 2;
    if (im) { const w = wide ? W * .5 : W, h = wide ? H : H * .58, s = Math.max(w / im.width, h / im.height); g.save(); g.beginPath(); g.rect(0, 0, w, h); g.clip(); g.drawImage(im, (w - im.width * s) / 2, (h - im.height * s) / 2, im.width * s, im.height * s); g.restore(); if (wide) { left = W * .5 + pad; room = W * .5 - pad * 2; } else top = h + H * .045; }
    let size = Math.round(W * (wide ? .036 : im ? .062 : .082)), lines; const max = H - top - H * .16;
    do { g.font = `500 ${size}px ${f}`; lines = []; let l = ''; for (const w of p.text.split(/\s+/)) { if (g.measureText(l + ' ' + w).width > room && l) { lines.push(l); l = w; } else l = l ? l + ' ' + w : w; } lines.push(l); size -= 3; } while (size > 22 && (lines.length * size * 1.3 > max || lines.some(l => g.measureText(l).width > room)));
    g.fillStyle = '#573443'; g.direction = ar ? 'rtl' : 'ltr'; g.textAlign = ar ? 'right' : 'left'; g.textBaseline = 'top'; lines.forEach((l, i) => g.fillText(l, ar ? left + room : left, top + i * size * 1.32));
    const foot = H - pad * (wide ? 1 : 1.1), k = W * (wide ? .04 : .075); g.textBaseline = 'middle'; g.direction = 'ltr'; g.textAlign = 'left';
    const mark = new Image(); mark.src = 'assets/mark.svg'; await mark.decode(); g.drawImage(mark, left, foot - k, k, k);
    g.font = `600 ${Math.round(k * .36)}px Plex, PlexAr`; g.fillStyle = '#573443'; g.fillText(me.user.name, left + k * 1.25, foot - k * .72, room - k * 1.3); g.font = `400 ${Math.round(k * .3)}px Plex, PlexAr`; g.fillStyle = '#6c5963'; g.direction = lang() === 'ar' ? 'rtl' : 'ltr'; g.fillText(x().theme, left + k * 1.25, foot - k * .24, room - k * 1.3);
    return new Promise(r => c.toBlob(r, 'image/png'));
  }
  let kitUrls = [];
  async function kit(p) {
    const t = x(), d = $('kit'), url = 'https://vicky-media.com/#club', say2 = encodeURIComponent(p.text + ' '), u = encodeURIComponent(p.link || url); await Promise.all(['500 40px Bodoni', '600 40px Plex', '500 40px PlexAr'].map(f => document.fonts.load(f).catch(() => {})));
    kitUrls.forEach(URL.revokeObjectURL); kitUrls = []; d.innerHTML = `<h2 id="kitH">${t.kit}</h2><p>${t.kitHow}</p><div class="kits">${SIZES.map((s, i) => `<figure><div style="aspect-ratio:${s[1]}/${s[2]}"></div><figcaption dir="ltr">${s[0]}</figcaption><button type="button" class="btn line" data-k="${i}" aria-label="${t.share} ${s[0]}" disabled>${icon('share')}${t.share}</button></figure>`).join('')}</div>
      <div class="via">${[['whatsapp', 'WhatsApp', `https://wa.me/?text=${say2}${u}`], ['x', 'X', `https://x.com/intent/post?text=${say2}&url=${u}`], ['facebook', 'Facebook', `https://www.facebook.com/sharer/sharer.php?u=${u}`], ['linkedin', 'LinkedIn', `https://www.linkedin.com/sharing/share-offsite/?url=${u}`], ['pinterest', 'Pinterest', `https://www.pinterest.com/pin/create/button/?url=${u}&media=${encodeURIComponent('https://vicky-media.com/assets/og.jpg')}&description=${say2}`]].filter(q => window.VM_ICONS[q[0]]).map(([i, n, h]) => `<a href="${h}" target="_blank" rel="noopener noreferrer">${icon(i)}<span>${n}</span></a>`).join('')}</div><button type="button" class="btn" data-k="close">${window.VM_TEXT[lang()].close}</button>`;
    d.showModal(); const files = [];
    for (let i = 0; i < SIZES.length; i++) { const b = await poster(p, SIZES[i]), f = new File([b], `vicky-media-${SIZES[i][0].replace(':', 'x')}.png`, { type: 'image/png' }), q = URL.createObjectURL(b); kitUrls.push(q); files.push(f); const fig = d.querySelectorAll('figure')[i]; if (!fig) return; const im = new Image(); im.src = q; im.alt = SIZES[i][0]; im.dataset.net = ''; fig.firstChild.append(im); const btn = fig.querySelector('button'); btn.disabled = false; if (!navigator.canShare?.({ files: [f] })) btn.innerHTML = icon('down') + t.down; }
    d.onclick = async e => { const b = e.target.closest('[data-k]'); if (e.target === d || b?.dataset.k === 'close') { d.close(); return; } if (!b) return; const f = files[+b.dataset.k]; if (navigator.canShare?.({ files: [f] })) navigator.share({ files: [f], text: p.text + '\nhttps://vicky-media.com/#club' }).catch(() => {}); else { const a = document.createElement('a'); a.href = kitUrls[+b.dataset.k]; a.download = f.name; a.click(); } };
  }

  /* ── Accueil : le nom du visiteur, dessiné par les particules ── */
  $('spell').addEventListener('submit', e => { e.preventDefault(); const v = $('spellIn').value.trim(); if (!v) { $('spellIn').focus(); return; } say($('spellSay'), `${x().confirmName} ${v}`); hold(12000); FIELD.portrait(false); FIELD.write(v); FIELD.burst(20); draftName = v.slice(0, 30); $('spellGo2').hidden = false; $('orbit').scrollIntoView({ block: 'center', behavior: 'smooth' }); if (!me) paint(); });

  /* ── Retour d'une connexion externe ── */
  async function returned() {
    const m = /^#club\?(in|err)=([\w-]+)/.exec(location.hash); if (!m) return; history.replaceState(null, '', location.pathname + '#club');
    await started; const s = sessionStorage.getItem('vm-bind'); sessionStorage.removeItem('vm-bind');
    if (m[1] === 'err') { say($('joinSay'), x().er[m[2]] || x().er.provider, true); return; }
    try { const r = await call('/oauth/finish', { code: m[2], secret: s || '' }); await enter(r, true); } catch (e) { say($('joinSay'), why(e), true); }
  }
  const started = (async () => { paint(); await Promise.all([load(), feed(), call('/').then(r => { providers = r.providers.filter(p => NAMES[p]); if (!me) paint(); }).catch(() => {})]); })();
  returned();
  return { paint, open() { feed(); if (me) setTimeout(greet, 500); }, name: () => me?.user.name };
};
