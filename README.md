# Agence Immobilière Marrakech — maquette du site

Site vitrine multi-pages en HTML / CSS / JavaScript (sans framework).

## Pages
- `index.html` — Accueil (hero, recherche, logements, villa, atouts, galerie, étapes, avis, CTA)
- `logements.html` — Liste des logements avec filtres
- `logement.html?id=...` — Fiche logement (galerie + lightbox, équipements, carte, réservation WhatsApp avec calcul du total)
- `services.html` — Services + FAQ
- `apropos.html` — L'agence
- `reservation.html` — Formulaire de réservation (ouvre WhatsApp avec le message pré-rempli)
- `contact.html` — Coordonnées, formulaire, carte
- `404.html`

## Modifier le contenu
- Logements, prix, photos : `js/data.js` (`LOGEMENTS`)
- Téléphone, WhatsApp, e-mail : `js/data.js` (`AGENCE`)
- Couleurs / polices : variables en haut de `css/style.css`

## À compléter
- Prix des appartements et du studio (affichés « Prix sur demande »)
- Photos : la maquette utilise des photos Unsplash (licence gratuite, chargées en ligne). Les remplacer par les vraies photos du client dans `js/data.js` et les pages HTML. Les images extraites des vidéos Instagram sont dans `images/instagram/`.
- Adresse exacte, vrais avis clients, histoire de l'agence
