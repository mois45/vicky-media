/* ─────────────────────────────────────────────
   VICKY MEDIA : réglages du site
   Seul fichier à modifier pour les coordonnées.
   Un champ laissé vide n'apparaît pas sur le site.
   ───────────────────────────────────────────── */
window.VM_CONFIG = {
  email: 'contact@vicky-media.com',

  // Serveur des comptes et des publications (dossier « server »)
  api: 'https://club.vicky-media.workers.dev',

  // Numéro WhatsApp au format international, chiffres seuls (ex. 33612345678)
  whatsapp: '',

  // Adresses complètes des comptes officiels (https://…)
  social: {
    instagram: '',
    tiktok: '',
    youtube: '',
    facebook: '',
    snapchat: '',
    linkedin: '',
    x: '',
    pinterest: ''
  },

  // Mentions légales affichées dans la fenêtre « Mentions et confidentialité »
  legal: {
    company: 'Vicky Media',
    form: '',        // forme juridique et capital
    siren: '',       // SIREN ou SIRET
    address: '',     // siège
    director: '',    // responsable de la publication
    host: ''         // hébergeur : nom, adresse, téléphone
  }
};
