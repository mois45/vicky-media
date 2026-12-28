# Vicky Media

Site de Vicky Media : https://vicky-media.com

Coordonnées et mentions légales : `js/config.js`. Actualités : `js/news.js`. Textes : `js/content.js`.

## Photos vivantes et algorithme

- `js/pix.js` : toute `<img>` de 120 px et plus posée dans une page devient des particules. Survol ou doigt posé : elle devient nette. Clic : elle reste fixée. Pour exclure une image, ajoutez `data-net`.
- `js/algo.js` : textes et sources de la section « Comment l'algorithme choisit votre publicité », vérifiés le 28 décembre 2026.
- `assets/scene-*.webp` : images de synthèse originales, créées pour ce site autour d'une marque fictive.

## Communauté (comptes, publications, campagnes)

- `js/club.js` : la page Communauté. `js/dock.js` : la barre de navigation. `server/` : le serveur (Cloudflare Worker et base D1 en Union européenne, offre gratuite).
- Connexion par clé d'accès, sans mot de passe. Les autres boutons apparaissent seuls dès que les secrets `NOM_ID` et `NOM_SECRET` existent dans Cloudflare (GOOGLE, TIKTOK, INSTAGRAM, FACEBOOK, SNAPCHAT, LINKEDIN, X, PINTEREST, DISCORD, GITHUB). Adresse de retour à déclarer chez chaque fournisseur : `https://club.vicky-media.workers.dev/oauth/nom/back`.
- Modérateur : créer un compte sur le site, puis dans la base `UPDATE users SET role='admin' WHERE id='…';`.
- Les données des membres ne sont jamais écrites dans ce dépôt, qui est public.


## Console du responsable

Adresse : `/admin/`. Entrée par clé d’accès ou par e-mail et mot de passe, réservée aux comptes `admin` ; le serveur revérifie ce droit à chaque appel.
Elle permet de relire publications et commentaires, de gérer les membres, de modifier textes, images, contacts, mentions légales et bandeau, et de coller les clés des connexions (Google, TikTok…).
Un assistant (Cloudflare Workers AI, quota gratuit) écrit le point du jour à 5 h 30 UTC et donne un avis sur chaque envoi. Il ne décide et ne modifie rien.

Nouvelle installation : exécuter `server/schema.sql`, puis `server/migration-2.sql`.
