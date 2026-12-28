'use strict';
/* Le mot de passe ne quitte jamais l'appareil : il est étiré ici, et seul le résultat part */
window.VM_KEY = async (email, password) => {
  const e = new TextEncoder(), k = await crypto.subtle.importKey('raw', e.encode(password.normalize('NFKC')), 'PBKDF2', false, ['deriveBits']);
  const b = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', iterations: 600000, salt: e.encode('vicky-media.com|' + email.trim().toLowerCase()) }, k, 256);
  return btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};
window.VM_WEAK = (email, p) => p.length < 10 || new Set(p).size < 6 || p.toLowerCase().includes(email.split('@')[0].toLowerCase()) || /^(password|motdepasse|azerty|qwerty|12345)/i.test(p);
