# Changelog

Toutes les évolutions notables de Résa sont documentées ici.
Le format suit [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/) et les messages de commit suivent [Conventional Commits](https://www.conventionalcommits.org/fr/).

## [1.0.0] - 2026-12-14

### Ajouté

- feat: interface accessible (lang, sémantique HTML, labels, contrastes WCAG AA) (#16)
- feat: interface utilisable sur mobile (viewport, largeur fluide, panneaux empilés sous 600 px) (#17)
- feat: validation de `POST /api/bookings` avec codes HTTP 201 / 400 / 409 (#15)
- test: tests Jest des règles de réservation et de l'API (#14)
- chore: ESLint, Prettier et lint-staged au `pre-commit` (#8)
- chore: secretlint au `pre-commit` (#9)
- chore: commitlint au `commit-msg` et audit des dépendances au `pre-push` (#7, #10)
- docs: Definition of Ready, Definition of Done et modèle de pull request (#18)
- docs: notes de contribution individuelles (#20)
- chore: conteneurisation de l'application et de la base (Dockerfile, Docker Compose)
- chore: version de Node fixée (`.nvmrc`) et configuration partagée de l'éditeur

### Corrigé

- fix: chevauchement de réservations non détecté quand un créneau en englobe un autre (#14)
- fix: requête de recherche paramétrée, plus d'injection SQL (#11)
- fix: titres de réservation affichés comme du texte, plus de XSS (#12)
- fix: en-têtes de sécurité (helmet, CSP), CORS limité, plus de pile d'appels dans les erreurs 500 (#13)
- fix: dépendances vulnérables mises à jour, `express` 4.22.3 et `lodash` 4.18.1 (#10)
- fix: `.env` n'est plus versionné, configuration de la base par variables d'environnement
- fix: README « démarrer en 3 commandes »

[1.0.0]: https://github.com/chaudettom/resa/releases/tag/v1.0.0
