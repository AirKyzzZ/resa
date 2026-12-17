# Changelog

Une section par version, construite à partir des [Conventional Commits](https://www.conventionalcommits.org/fr/v1.0.0/). Les numéros suivent le [versionnage sémantique](https://semver.org/lang/fr/).

## [1.0.0](https://github.com/AirKyzzZ/resa/releases/tag/v1.0.0) — 2026-12-17

### Fonctionnalités (`feat`)

- conteneuriser l'application et la base de données ([5f45038](https://github.com/AirKyzzZ/resa/commit/5f45038))
- image Docker multi-stage avec healthcheck ([8fdbd1e](https://github.com/AirKyzzZ/resa/commit/8fdbd1e))
- recharger l'application avec `docker compose watch` ([9ad89fc](https://github.com/AirKyzzZ/resa/commit/9ad89fc))
- rendre l'interface accessible ([#34](https://github.com/AirKyzzZ/resa/pull/34))
- adapter l'interface au mobile ([#35](https://github.com/AirKyzzZ/resa/pull/35))

### Corrections (`fix`)

- refuser les réservations qui englobent un créneau existant ([#32](https://github.com/AirKyzzZ/resa/pull/32))
- valider les réservations avant de les enregistrer ([#33](https://github.com/AirKyzzZ/resa/pull/33))
- encoder la saisie dans l'URL de recherche ([#39](https://github.com/AirKyzzZ/resa/pull/39))
- prévenir quand le serveur ne répond pas ([#47](https://github.com/AirKyzzZ/resa/pull/47))

### Sécurité (`fix`)

- lire la connexion PostgreSQL depuis l'environnement ([7b5f489](https://github.com/AirKyzzZ/resa/commit/7b5f489))
- mettre à jour express et lodash vulnérables ([#28](https://github.com/AirKyzzZ/resa/pull/28))
- paramétrer la recherche de réservations (injection SQL) ([#29](https://github.com/AirKyzzZ/resa/pull/29))
- afficher les titres de réservation comme du texte (XSS) ([#30](https://github.com/AirKyzzZ/resa/pull/30))
- durcir les en-têtes HTTP et la gestion des erreurs ([#31](https://github.com/AirKyzzZ/resa/pull/31))
- autoriser une seule origine CORS avec `APP_ORIGIN` ([#45](https://github.com/AirKyzzZ/resa/pull/45))

### Documentation (`docs`)

- README démarrer en 3 commandes ([307a170](https://github.com/AirKyzzZ/resa/commit/307a170))
- présenter l'équipe ([#23](https://github.com/AirKyzzZ/resa/pull/23)) ([#24](https://github.com/AirKyzzZ/resa/pull/24))
- rédiger la Definition of Ready et la Definition of Done ([#36](https://github.com/AirKyzzZ/resa/pull/36))
- rédiger les notes de contribution ([#48](https://github.com/AirKyzzZ/resa/pull/48))

### Outillage (`chore`)

- retirer `.env` du suivi git et ajouter `.env.example` ([c3284ee](https://github.com/AirKyzzZ/resa/commit/c3284ee))
- fixer la version de Node.js à 26 ([9476042](https://github.com/AirKyzzZ/resa/commit/9476042))
- partager la configuration de l'éditeur ([7dfab2b](https://github.com/AirKyzzZ/resa/commit/7dfab2b))
- configurer le débogage de `npm run dev` dans VS Code ([0961db4](https://github.com/AirKyzzZ/resa/commit/0961db4))
- valider les messages de commit ([#25](https://github.com/AirKyzzZ/resa/pull/25))
- linter et formater les fichiers indexés ([#26](https://github.com/AirKyzzZ/resa/pull/26))
- bloquer les secrets au commit ([#27](https://github.com/AirKyzzZ/resa/pull/27))
- vérifier les pull requests avec GitHub Actions ([#41](https://github.com/AirKyzzZ/resa/pull/41))
- détecter les motifs dangereux avec eslint-plugin-security ([#43](https://github.com/AirKyzzZ/resa/pull/43))
