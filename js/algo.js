'use strict';
/* Accueil : comment une plateforme choisit une publicité.
   Textes vérifiés le 28 décembre 2026 sur les pages officielles citées dans « src ». */
window.VM_ALGO = {
  text: {
    fr: { algoTitle: 'Comment l’algorithme choisit votre publicité', algoLead: 'Choisissez une plateforme, puis faites défiler. Les particules dessinent chaque étape.', algoSrc: 'Source officielle', algoAds: 'Gestionnaire de publicités', algoFmt: 'Voir les formats',
      pinHint: 'Touchez une image pour la fixer.', pinLabel: 'Fixer ou libérer l’image', craft3d: 'Images de synthèse créées pour ce site, autour d’une marque fictive.', bandTitle: 'La même idée, de l’écran à la rue', bandText: 'Un visuel fort se reconnaît partout : sur un téléphone, dans un magazine ou au-dessus d’une avenue. Nous le concevons une fois, puis nous l’adaptons à chaque support.', bandCta: 'Voir nos expertises', galTitle: 'Une campagne, six savoir-faire', stage: 'Schéma animé de l’étape en cours', visualP: 'Visuel produit' },
    en: { algoTitle: 'How the algorithm chooses your ad', algoLead: 'Pick a platform, then scroll. The particles draw each step.', algoSrc: 'Official source', algoAds: 'Ads manager', algoFmt: 'See the formats',
      pinHint: 'Tap an image to hold it still.', pinLabel: 'Hold or release the image', craft3d: 'Computer-generated images made for this site, around a fictional brand.', bandTitle: 'The same idea, from screen to street', bandText: 'A strong visual is recognised anywhere: on a phone, in a magazine or above an avenue. We design it once, then adapt it to each medium.', bandCta: 'See our expertise', galTitle: 'One campaign, six crafts', stage: 'Animated diagram of the current step', visualP: 'Product visual' },
    ar: { algoTitle: 'كيف تختار الخوارزمية إعلانك', algoLead: 'اختر منصة ثم مرّر الصفحة، وسترسم الجسيمات كل خطوة أمامك.', algoSrc: 'المصدر الرسمي', algoAds: 'مدير الإعلانات', algoFmt: 'شاهد المقاسات',
      pinHint: 'المس أي صورة لتثبيتها.', pinLabel: 'تثبيت الصورة أو تحريرها', craft3d: 'صور ثلاثية الأبعاد صُممت لهذا الموقع حول علامة تجارية خيالية.', bandTitle: 'الفكرة نفسها، من الشاشة إلى الشارع', bandText: 'الصورة القوية تُعرف في أي مكان: على الهاتف أو في مجلة أو فوق شارع كبير. نصممها مرة واحدة ثم نكيّفها مع كل وسيط.', bandCta: 'شاهد خبراتنا', galTitle: 'حملة واحدة وستة تخصصات', stage: 'رسم متحرك للخطوة الحالية', visualP: 'صورة منتج' }
  },
  steps: [
    { fr: ['Vous fixez un objectif', 'Se faire connaître, attirer des visites, vendre. La plateforme cherche ensuite les personnes les plus susceptibles de faire cette action, dans le budget que vous avez décidé.'],
      en: ['You set a goal', 'Get known, bring visits, sell. The platform then looks for the people most likely to take that action, within the budget you decide.'],
      ar: ['تحدد هدفك', 'التعريف بعلامتك أو جلب الزيارات أو البيع. بعدها تبحث المنصة عن الأشخاص الأقرب إلى القيام بهذا الفعل، ضمن الميزانية التي تقررها.'] },
    { fr: ['Une enchère s’ouvre à chaque affichage', 'Dès qu’un emplacement se libère, les annonces qui visent cette personne entrent en concurrence. La plateforme désigne une gagnante, puis recommence pour l’affichage suivant.'],
      en: ['An auction opens for each impression', 'When a slot becomes free, the ads aimed at that person compete for it. The platform picks a winner, then starts again for the next impression.'],
      ar: ['مزاد جديد مع كل ظهور', 'عندما تتوفر مساحة، تتنافس عليها الإعلانات الموجهة إلى ذلك الشخص. تختار المنصة إعلاناً فائزاً، ثم تبدأ من جديد مع الظهور التالي.'] },
    { fr: ['L’algorithme estime la pertinence', 'Il prévoit la probabilité que chaque personne réagisse et tient compte de la qualité de l’annonce. Une publicité pertinente peut ainsi l’emporter sur une offre plus élevée.'],
      en: ['The algorithm estimates relevance', 'It predicts how likely each person is to respond and takes the quality of the ad into account. A relevant ad can therefore beat a higher bid.'],
      ar: ['الخوارزمية تقدّر الملاءمة', 'تتوقع احتمال تفاعل كل شخص وتأخذ جودة الإعلان في الحسبان. لذلك قد يفوز إعلان ملائم على عرض أعلى سعراً.'] },
    { fr: ['La campagne apprend', 'Les premiers résultats varient, le temps que le système repère le bon public. Nous évitons de tout modifier pendant cette période, car certains changements relancent l’apprentissage.'],
      en: ['The campaign learns', 'Early results vary while the system finds the right audience. We avoid changing everything during this period, because some edits restart the learning.'],
      ar: ['الحملة تتعلم', 'تتقلب النتائج الأولى ريثما يعثر النظام على الجمهور المناسب. نتجنب تغيير كل شيء في هذه الفترة، لأن بعض التعديلات تعيد التعلم من البداية.'] },
    { fr: ['Nous relions les plateformes et nous ajustons', 'Nous lisons les résultats de chaque réseau côte à côte. Le budget va vers ce qui fonctionne, et les visuels qui s’essoufflent sont remplacés.'],
      en: ['We connect the platforms and adjust', 'We read the results of every network side by side. Budget moves to what works, and tired visuals are replaced.'],
      ar: ['نربط المنصات ونضبط الحملة', 'نقرأ نتائج كل الشبكات جنباً إلى جنب. تتجه الميزانية إلى ما ينجح، ونستبدل الصور التي فقدت تأثيرها.'] }
  ],
  platforms: {
    tiktok: { ads: 'https://ads.tiktok.com/', src: 'https://ads.tiktok.com/help/article/learning-phase',
      fr: [['Enchère', 'Pertinence', 'Apprentissage'], 'TikTok classe les annonces selon l’enchère et leur pertinence pour chaque personne. Les variations diminuent en général après environ 25 résultats ou 7 jours.'],
      en: [['Bid', 'Relevance', 'Learning'], 'TikTok ranks ads by bid and by how relevant they are to each person. Swings usually ease after about 25 results or 7 days.'],
      ar: [['العرض', 'الملاءمة', 'التعلم'], 'يرتب TikTok الإعلانات حسب العرض ومدى ملاءمتها لكل شخص. ويقل التقلب عادةً بعد نحو 25 نتيجة أو 7 أيام.'] },
    instagram: { ads: 'https://adsmanager.facebook.com/', src: 'https://help.instagram.com/119516847899397',
      fr: [['Enchère', 'Taux d’action estimé', 'Qualité'], 'Instagram calcule une valeur totale à partir de ces trois éléments. L’annonce qui propose le prix le plus haut ne gagne donc pas toujours.'],
      en: [['Bid', 'Estimated action rate', 'Quality'], 'Instagram works out a total value from these three elements, so the ad with the highest price does not always win.'],
      ar: [['العرض', 'معدل التفاعل المتوقع', 'الجودة'], 'يحسب Instagram قيمة إجمالية من هذه العناصر الثلاثة، ولذلك لا يفوز دائماً الإعلان صاحب السعر الأعلى.'] },
    youtube: { ads: 'https://ads.google.com/', src: 'https://support.google.com/youtube/answer/3013684',
      fr: [['Enchère', 'Taux de vue', 'Ciblage'], 'Une vidéo que le public choisit de regarder remporte en général plus d’enchères et paie sa vue moins cher. Les premières secondes comptent donc beaucoup.'],
      en: [['Bid', 'View rate', 'Targeting'], 'A video people choose to watch generally wins more auctions and pays less per view, so the first seconds matter a great deal.'],
      ar: [['العرض', 'معدل المشاهدة', 'الاستهداف'], 'الفيديو الذي يختار الجمهور مشاهدته يفوز عموماً بمزادات أكثر ويدفع أقل لكل مشاهدة، ولهذا تهم الثواني الأولى كثيراً.'] },
    facebook: { ads: 'https://adsmanager.facebook.com/', src: 'https://developers.facebook.com/documentation/ads-commerce/marketing-api/bidding/overview',
      fr: [['Stratégie d’enchère', 'Montant', 'Probabilité'], 'Meta réunit ces trois données dans une enchère effective. Votre annonce est ainsi diffusée quand l’action visée a de bonnes chances de se produire.'],
      en: [['Bid strategy', 'Amount', 'Probability'], 'Meta turns these three inputs into an effective bid, so your ad is delivered when the action you want is likely to happen.'],
      ar: [['استراتيجية العرض', 'المبلغ', 'الاحتمال'], 'تجمع Meta هذه المعطيات الثلاثة في عرض فعلي، فيظهر إعلانك عندما يكون الفعل المطلوب مرجحاً.'] },
    snapchat: { ads: 'https://ads.snapchat.com/', src: 'https://eng.snap.com/machine-learning-snap-ad-ranking',
      fr: [['Prédiction', 'Enchère', 'Budget restant'], 'Des modèles estiment d’abord les réactions possibles. L’enchère combine ensuite ces prévisions, votre offre et votre budget pour retenir l’annonce de plus forte valeur.'],
      en: [['Prediction', 'Bid', 'Remaining budget'], 'Models first estimate the likely reactions. The auction then combines those predictions, your bid and your budget to keep the ad with the highest value.'],
      ar: [['التوقع', 'العرض', 'الميزانية المتبقية'], 'تقدّر النماذج أولاً ردود الفعل المحتملة، ثم يجمع المزاد بين هذه التوقعات وعرضك وميزانيتك لاختيار الإعلان الأعلى قيمة.'] },
    linkedin: { ads: 'https://www.linkedin.com/campaignmanager', src: 'https://business.linkedin.com/marketing-solutions/blog/linkedin-b2b-marketing/2020/how-the-linkedin-ads-auction-works---and-how-you-can-benefit',
      fr: [['Enchère', 'Score de pertinence'], 'LinkedIn associe votre offre à un score qui reflète la probabilité de réaction des membres visés. Un message précis pour un métier précis part avec un avantage.'],
      en: [['Bid', 'Relevance score'], 'LinkedIn pairs your bid with a score that reflects how likely the targeted members are to respond. A precise message for a precise profession starts with an advantage.'],
      ar: [['العرض', 'درجة الملاءمة'], 'يجمع LinkedIn بين عرضك ودرجة تعكس احتمال تفاعل الأعضاء المستهدفين. والرسالة الدقيقة لمهنة محددة تبدأ بأفضلية.'] },
    x: { ads: 'https://ads.x.com/', src: 'https://help.x.com/en/business-and-advertising/bidding-and-auctions-faqs',
      fr: [['Résonance', 'Pertinence', 'Fraîcheur'], 'Ces trois critères forment le score de qualité, que X combine à votre enchère. Le prix payé se situe juste au-dessus de ce qu’il fallait pour dépasser le deuxième.'],
      en: [['Resonance', 'Relevance', 'Recency'], 'These three criteria make up the quality score, which X combines with your bid. The price paid sits just above what was needed to pass the runner-up.'],
      ar: [['التفاعل', 'الملاءمة', 'الحداثة'], 'تكوّن هذه المعايير الثلاثة درجة الجودة التي يجمعها X مع عرضك. والسعر المدفوع يزيد قليلاً فقط عما يلزم لتجاوز صاحب المركز الثاني.'] },
    pinterest: { ads: 'https://ads.pinterest.com/', src: 'https://help.pinterest.com/en/business/article/ad-delivery',
      fr: [['Probabilité d’action', 'Valeur de l’action', 'Page d’arrivée'], 'Pinterest évalue la chance d’obtenir l’action voulue et ce qu’elle vaut pour vous. Vous payez seulement le montant nécessaire pour devancer l’annonce suivante.'],
      en: [['Chance of action', 'Value of the action', 'Landing page'], 'Pinterest weighs the chance of getting the action you want and what it is worth to you. You pay only the amount needed to pass the next ad.'],
      ar: [['احتمال الفعل', 'قيمة الفعل', 'صفحة الوصول'], 'يقيّم Pinterest فرصة حدوث الفعل المطلوب وقيمته بالنسبة إليك، ولا تدفع إلا المبلغ اللازم لتجاوز الإعلان التالي.'] }
  },
  scenes: {
    film: ['Caméra de cinéma, boîte à lumière et clap dans un studio clair', 'Cinema camera, softbox and clapperboard in a bright studio', 'كاميرا سينمائية وإضاءة ولوح تصوير في استوديو مضيء'],
    camera: ['Flacon de parfum posé sur des socles roses et blancs', 'Perfume bottle on pink and white plinths', 'زجاجة عطر على قواعد وردية وبيضاء'],
    article: ['Magazine ouvert sur une photo de campagne, lunettes et café', 'Magazine open on a campaign photo, with glasses and coffee', 'مجلة مفتوحة على صورة الحملة مع نظارة وقهوة'],
    brand: ['Papeterie de marque : lettre, enveloppe, cartes et nuancier', 'Brand stationery: letterhead, envelope, cards and colour swatches', 'مطبوعات الهوية: رسالة ومغلف وبطاقات ودليل ألوان'],
    digital: ['Trois téléphones affichant la même campagne', 'Three phones showing the same campaign', 'ثلاثة هواتف تعرض الحملة نفسها'],
    campaign: ['Grand panneau publicitaire éclairé dans une ville au crépuscule', 'Large lit billboard in a city at dusk', 'لوحة إعلانية كبيرة مضيئة في مدينة وقت الغروب']
  }
};
for (const l of ['fr', 'en', 'ar']) Object.assign(window.VM_TEXT[l], window.VM_ALGO.text[l]);

/* ── La scène : chaque étape est un dessin, que les particules viennent habiter ── */
window.VM_STAGE = (() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, small = Math.min(innerWidth, innerHeight) < 600;
  const cv = document.getElementById('algoStage'), S = 640, TAU = Math.PI * 2;
  const pic = document.createElement('canvas'); pic.width = pic.height = S; const x = pic.getContext('2d', { willReadFrequently: true });
  const PLUM = '#573443', ROSE = '#a2586a', POWDER = '#cf9da6', MIST = '#7f98bd', PALE = '#d9c3cb';
  const NAMES = ['tiktok', 'instagram', 'youtube', 'facebook', 'snapchat', 'linkedin', 'x', 'pinterest'];
  const MARK = ['M22 30H43L65 73 88 30H107V33H101V95H108V98H82V95H89V44L64 88H61L36 42V95H43V98H20V95H27V33H22Z', 'M16 21H47V24H39L65 83 92 24H82V21H112V24H103L67 108H62L27 24H16Z'];
  let flows = [];
  const glyph = (n, cx, cy, s, col) => {
    x.save(); x.translate(cx - s / 2, cy - s / 2); x.fillStyle = col;
    if (n === 'mark') { x.scale(s / 100, s / 100); x.translate(-14, -14.5); x.fill(new Path2D(MARK[0])); x.fill(new Path2D(MARK[1])); }
    else { const [b, d] = window.VM_ICONS[n]; x.scale(s / b, s / b); const p = new Path2D(d); x.fill(p); if (b === 256) { x.lineWidth = 5; x.strokeStyle = col; x.stroke(p); } }
    x.restore();
  };
  const ring = (cx, cy, r, w, col) => { x.strokeStyle = col; x.lineWidth = w; x.beginPath(); x.arc(cx, cy, r, 0, TAU); x.stroke(); };
  const card = (cx, cy, w, h, col, fill) => { x.beginPath(); x.roundRect ? x.roundRect(cx - w / 2, cy - h / 2, w, h, 14) : x.rect(cx - w / 2, cy - h / 2, w, h); if (fill) { x.fillStyle = col; x.fill(); } else { x.strokeStyle = col; x.lineWidth = 5; x.stroke(); } };
  const person = (cx, cy, s, col) => { x.fillStyle = col; x.beginPath(); x.arc(cx, cy - s * .3, s * .22, 0, TAU); x.fill(); x.beginPath(); x.ellipse(cx, cy + s * .42, s * .4, s * .4, 0, Math.PI, TAU); x.fill(); };
  const SCENES = [
    p => { // objectif : la cible et ses trois buts
      ring(320, 330, 250, 5, PALE); ring(320, 330, 178, 7, POWDER); ring(320, 330, 106, 9, ROSE); glyph(p, 320, 330, 112, PLUM);
      [['eye', -90], ['sales', 30], ['launch', 150]].forEach(([n, a]) => { a *= Math.PI / 180; const X = 320 + Math.cos(a) * 250, Y = 330 + Math.sin(a) * 250; x.clearRect(X - 46, Y - 46, 92, 92); glyph(n, X, Y, 70, MIST); flows.push([X, Y, 320 + Math.cos(a) * 80, 330 + Math.sin(a) * 80, ROSE]); });
    },
    p => { // enchère : cinq annonces, un emplacement
      card(320, 178, 196, 300, PLUM); glyph(p, 320, 170, 112, ROSE);
      [.42, .6, .86, .5, .7].forEach((v, i) => { const X = 72 + i * 124, w = i === 2; card(X, 470, 84, 84, w ? ROSE : PALE, true); x.fillStyle = PALE; x.fillRect(X - 42, 548, 84, 12); x.fillStyle = w ? ROSE : MIST; x.fillRect(X - 42, 548, 84 * v, 12); flows.push([X, 420, 320 + (X - 320) * .3, 340, w ? ROSE : MIST, w ? 3 : 1]); });
    },
    p => { // pertinence : dans la foule, les personnes susceptibles de réagir
      const yes = new Set([9, 11, 16, 19, 24, 30, 32, 38]);
      for (let i = 0; i < 42; i++) { const X = 62 + (i % 7) * 86, Y = 82 + (i / 7 | 0) * 96; if (Math.hypot(X - 320, Y - 322) < 84) continue; const on = yes.has(i); person(X, Y, 62, on ? ROSE : PALE); if (on) flows.push([320, 322, X, Y, ROSE]); }
      glyph(p, 320, 322, 118, PLUM);
    },
    p => { // apprentissage : la courbe s'apaise
      const f = t => 330 + Math.sin(t * 26) * 190 * Math.pow(1 - t, 2.1) * Math.cos(t * 7) - t * 30, P = []; for (let i = 0; i <= 120; i++) P.push([40 + i / 120 * 430, f(i / 120)]);
      x.strokeStyle = PALE; x.lineWidth = 5; x.beginPath(); x.moveTo(40, 70); x.lineTo(40, 570); x.lineTo(610, 570); x.stroke();
      x.fillStyle = 'rgba(207,157,166,.6)'; x.beginPath(); P.forEach(([a, b], i) => { const w = 14 + 74 * Math.pow(1 - i / 120, 1.4); i ? x.lineTo(a, b - w) : x.moveTo(a, b - w); }); [...P].reverse().forEach(([a, b], i) => x.lineTo(a, b + 14 + 74 * Math.pow(i / 120, 1.4))); x.fill();
      x.strokeStyle = ROSE; x.lineWidth = 10; x.lineJoin = 'round'; x.beginPath(); P.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.stroke();
      glyph(p, 552, 300, 110, PLUM); for (let i = 0; i < 120; i += 6) flows.push([...P[i], ...P[i + 6], PLUM]);
    },
    () => { // toutes les plateformes reliées à la campagne
      ring(320, 320, 96, 6, ROSE); glyph('mark', 320, 320, 104, PLUM);
      NAMES.forEach((n, i) => { const a = -Math.PI / 2 + i / 8 * TAU, c = Math.cos(a), s = Math.sin(a), X = 320 + c * 252, Y = 320 + s * 252; glyph(n, X, Y, 68, i % 2 ? ROSE : PLUM); x.strokeStyle = PALE; x.lineWidth = 3; x.beginPath(); x.moveTo(320 + c * 106, 320 + s * 106); x.lineTo(320 + c * 200, 320 + s * 200); x.stroke(); flows.push([X - c * 48, Y - s * 48, 320 + c * 104, 320 + s * 104, i % 2 ? ROSE : MIST]); });
    }
  ];
  function draw(step, p) { x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, S, S); flows = []; SCENES[step](p); }

  let gl = calm ? null : cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false }), step = -1, plat = '';
  const N = small ? 15000 : 34000, FL = N * .1 | 0, L = 9;
  const data = new Float32Array(N * L), bytes = new Uint8Array(data.buffer), cache = {};
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  function cloud(st, p) {
    const key = st + p; if (cache[key]) return cache[key];
    draw(st, p); const px = x.getImageData(0, 0, S, S).data, on = [];
    for (let i = 3; i < px.length; i += 4) if (px[i] > 90) on.push(i >> 2);
    const c = new Float32Array(N * 4), col = new Uint8Array(N * 4), pool = flows.flatMap(f => Array(f[5] || 1).fill(f));
    for (let i = 0; i < N; i++) {
      if (i < FL && pool.length) { const f = pool[i % pool.length], j = () => (Math.random() - .5) * 13; c.set([(f[0] + j()) / S, (f[1] + j()) / S, (f[2] + j()) / S, (f[3] + j()) / S], i * 4); col.set([...hex(f[4]), 255], i * 4); }
      else { const q = on[Math.random() * on.length | 0], X = (q % S + Math.random()) / S, Y = ((q / S | 0) + Math.random()) / S; c.set([X, Y, X, Y], i * 4); col.set([px[q * 4], px[q * 4 + 1], px[q * 4 + 2], px[q * 4 + 3]], i * 4); }
    }
    return (cache[key] = { c, col });
  }
  const VS = `attribute vec2 a; attribute vec4 b; attribute vec4 ca; attribute vec4 cb; attribute float r; uniform float p, s, k, dot, wide; varying vec4 c;
  void main(){ float t = clamp((p - r * .35) / .65, 0., 1.), e = t * t * t * (t * (t * 6. - 15.) + 10.), m = sin(3.14159 * e);
    float run = step(.0001, abs(b.x - b.z) + abs(b.y - b.w)), f = fract(s * .16 + r * 7.31), g = r * 6.2832 * 13.;
    vec2 home = mix(b.xy, b.zw, f * run);
    vec2 q = mix(a, home, e) + vec2(cos(g + s * .5), sin(g + s * .6)) * (.0016 + m * .1 * (.3 + r));
    c = vec4(mix(ca.rgb, cb.rgb, e), mix(ca.a, cb.a, e) * mix(.9, sin(3.14159 * f), run) * (1. - m * .35));
    gl_Position = vec4((q.x * 2. - 1.) * wide, 1. - q.y * 2., 0., 1.); gl_PointSize = max(1.2, dot * k * (.75 + r * .5 + run * .5)); }`;
  const FS = `precision mediump float; varying vec4 c; void main(){ float s = 1. - smoothstep(.3, .5, length(gl_PointCoord - .5)); gl_FragColor = vec4(c.rgb, 1.) * c.a * s; }`;
  let u = {}, buf, p = 0, seen = false, raf = 0, last = 0, cur = null, prev = null;
  function init() {
    const g = gl.createProgram(); for (const [t, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const sh = gl.createShader(t); gl.shaderSource(sh, src); gl.compileShader(sh); if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh)); gl.attachShader(g, sh); }
    gl.linkProgram(g); gl.useProgram(g); for (const n of ['p', 's', 'k', 'dot', 'wide']) u[n] = gl.getUniformLocation(g, n);
    buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    for (const [n, c, t, norm, off] of [['a', 2, gl.FLOAT, false, 0], ['b', 4, gl.FLOAT, false, 8], ['ca', 4, gl.UNSIGNED_BYTE, true, 24], ['cb', 4, gl.UNSIGNED_BYTE, true, 28], ['r', 1, gl.FLOAT, false, 32]]) { const l = gl.getAttribLocation(g, n); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, c, t, norm, 36, off); }
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  }
  if (gl) { try { init(); } catch (e) { console.warn(e); gl = null; } }
  for (let i = 0; i < N; i++) { data[i * L] = Math.random(); data[i * L + 1] = Math.random(); data[i * L + 8] = Math.random(); }
  function fit() { const k = Math.min(devicePixelRatio || 1, small ? 2.5 : 2), w = cv.clientWidth, h = cv.clientHeight; if (w && (cv.width !== Math.round(w * k) || cv.height !== Math.round(h * k))) { cv.width = Math.round(w * k); cv.height = Math.round(h * k); gl?.viewport(0, 0, cv.width, cv.height); return true; } }
  function flat() { const c = cv.getContext('2d'); if (!c || !cv.clientWidth) return; fit(); draw(Math.max(0, step), plat); const s = Math.min(cv.width, cv.height); c.clearRect(0, 0, cv.width, cv.height); c.drawImage(pic, (cv.width - s) / 2, 0, s, s); }
  function send() { gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW); }
  function set(st, name) {
    if (st === step && name === plat) return; step = st; plat = name;
    if (!gl) { flat(); return; }
    prev = cur; cur = cloud(st, name);
    const e = Math.min(1, p) , s = performance.now() / 1000;
    for (let i = 0; i < N; i++) {
      const o = i * L, q = i * 4;
      if (prev) { const r = data[o + 8], f = i < FL ? (s % 1000 * .16 + r * 7.31) % 1 : 0, X = prev.c[q] + (prev.c[q + 2] - prev.c[q]) * f, Y = prev.c[q + 1] + (prev.c[q + 3] - prev.c[q + 1]) * f; data[o] += (X - data[o]) * e; data[o + 1] += (Y - data[o + 1]) * e; for (let j = 0; j < 4; j++) bytes[o * 4 + 24 + j] = prev.col[q + j]; }
      for (let j = 0; j < 4; j++) { data[o + 2 + j] = cur.c[q + j]; bytes[o * 4 + 28 + j] = cur.col[q + j]; }
    }
    p = 0; send(); wake();
  }
  function wake() { if (gl && seen && !raf && !document.hidden) { last = 0; raf = requestAnimationFrame(tick); } }
  function tick(now) {
    raf = 0; if (!seen || document.hidden || gl.isContextLost()) return;
    const dt = Math.min(50, last ? now - last : 16) / 1000; last = now; fit(); p = Math.min(1, p + dt / 1.5);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(u.p, p); gl.uniform1f(u.s, now / 1000 % 1000); gl.uniform1f(u.k, cv.width / cv.clientWidth); gl.uniform1f(u.dot, Math.max(1.3, cv.clientHeight / 640 * 2.3)); gl.uniform1f(u.wide, cv.height / cv.width);
    gl.drawArrays(gl.POINTS, 0, N); raf = requestAnimationFrame(tick);
  }
  cv.addEventListener('webglcontextlost', e => e.preventDefault());
  cv.addEventListener('webglcontextrestored', () => { init(); if (cur) send(); wake(); });
  new IntersectionObserver(es => { seen = es[0].isIntersecting; if (seen && !gl) flat(); wake(); }).observe(cv);
  document.addEventListener('visibilitychange', wake); if (!gl) addEventListener('resize', flat);
  return { set };
})();
