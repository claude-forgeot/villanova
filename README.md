# VillaNova

Projet école : une application web pour afficher les événements culturels d'une ville fictive (« VilleNova »). Le but est de centraliser les concerts, expos et ateliers sur une page accessible et responsive.

## Pages

- `index.html` : accueil avec la liste des événements, filtres par catégorie et recherche par titre
- `event-detail.html` : fiche détaillée d'un événement

## Stack

- HTML5
- SASS (compilé avec `npx sass`)
- JavaScript vanilla, modules ES, pas de framework
- API OpenAgenda v2 (avec fallback sur un JSON local si l'API ne répond pas)

## Lancer en local

Les modules JS ne marchent pas en `file://`, il faut un serveur HTTP :

```bash
python3 -m http.server 8765
```

Puis ouvrir http://127.0.0.1:8765/

## Compiler le SASS

```bash
npx sass scss/main.scss styles.css
```

Ou avec `--watch` pendant le développement.

## Clé API OpenAgenda

Pour utiliser l'API en live, copier `assets/config.local.example.js` en `assets/config.local.js` et y mettre votre clé. Sans ce fichier, l'app charge la fixture locale `assets/events.json`.

## Accessibilité

Le site vise WCAG AA : contrastes vérifiés, navigation au clavier, skip-link, attributs ARIA sur les éléments interactifs.
