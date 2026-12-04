# Elite Mob — vitrine

Site vitrine statique en français. Ouvrir `index.html` dans un navigateur pour le consulter, ou publier le dossier du projet sur un hébergement de sites statiques.

## Coordonnées à compléter

Modifier `config.js` avant la mise en ligne :

- `whatsappNumber` : numéro au format international, chiffres uniquement, sans `+` ni espaces (ex. `212600000000` comme exemple de format) ;
- `showroomAddress` et `showroomHours` : adresse et horaires confirmés ;
- `phone` et `email` : coordonnées de l’entreprise.

Sans numéro WhatsApp valide, le formulaire ne prétend pas avoir transmis la demande et affiche une explication. Une photo ajoutée au formulaire devra être jointe manuellement dans WhatsApp.

## Publication avec GitHub Pages

Dans les réglages du dépôt, ouvrir **Settings → Pages** et choisir **GitHub Actions** comme source de publication. Le workflow `.github/workflows/deploy-pages.yml` publiera ensuite automatiquement le site à chaque mise à jour de `main`.

Une fois le premier déploiement terminé, le site sera disponible à l’adresse `https://jadlm.github.io/EliteMob/`.

Les réalisations présentées sont les versions web optimisées dans `public/images/portfolio/`. Leurs fichiers photo d’origine et leurs noms restent disponibles dans `public/images/`.
