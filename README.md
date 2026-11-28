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
- Photos originales en haute qualité (les actuelles sont extraites des vidéos Instagram)
- Adresse exacte, vrais avis clients, histoire de l'agence
