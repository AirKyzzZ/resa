# Résa

Application de réservation des salles du campus (Node.js, Express, PostgreSQL).

## Prérequis

- Git
- Docker et Docker Compose v2
- Node.js 26, via `nvm` (pour les hooks Git et pour développer hors conteneur)

`npm run doctor` vérifie ton poste.

## Démarrer en 3 commandes

```bash
git clone https://github.com/AirKyzzZ/resa.git
cd resa
cp .env.example .env
docker compose up --build
```

Avant le premier lancement, remplace `PGPASSWORD` dans `.env` par un mot de passe à toi (lettres et chiffres uniquement). L'application est ensuite sur <http://localhost:3000>.

## Développer sans reconstruire l'image

```bash
nvm use
npm ci
docker compose up -d db
npm run dev
```

Seule la base tourne dans Docker, publiée sur le port `PGPORT` (`5433` par défaut). `npm run dev` relance le serveur à chaque modification.

Sans Node.js sur ta machine, `docker compose watch` fait la même chose dans les conteneurs : une modification dans `src/` est copiée dans le conteneur puis l'application redémarre, une modification dans `public/` est copiée sans redémarrage, et l'image est reconstruite si `package.json` ou `package-lock.json` change.

## Tester

`npm test` lance les tests unitaires (Jest), sans base de données. `npm run lint` vérifie le code.

## Déboguer dans VS Code

Lance la base (`docker compose up -d db`), puis `F5` (configuration « npm run dev »), ou ouvre un _JavaScript Debug Terminal_ et tape `npm run dev`. Les points d'arrêt dans `src/services/bookings.service.js` se déclenchent au chargement des réservations (`listBookings`) et à la création d'une réservation (`createBooking`, `checkRules`).

## Dépannage

- **Port déjà utilisé** (`port is already allocated`, `EADDRINUSE`) : change `PORT` ou `PGPORT` dans `.env`. Si tu changes `PORT`, change aussi `APP_ORIGIN`, la seule origine autorisée par CORS.
- **Réinitialiser la base** : `docker compose down -v`, puis `docker compose up --build`. `db/init.sql` ne s'exécute que sur un volume vide, c'est aussi la marche à suivre après un changement de `PGPASSWORD` (sinon `password authentication failed`).
- **Linux, `permission denied` sur Docker** : `sudo usermod -aG docker $USER`, puis déconnecte-toi et reconnecte-toi.
- **`Variables d'environnement manquantes`** au démarrage : compare ton `.env` avec `.env.example`.

## Contribuer

`npm install` active les hooks Git (Husky). Un ticket commence quand il respecte la [Definition of Ready](docs/definition-of-ready.md) et il est terminé quand il respecte la [Definition of Done](docs/definition-of-done.md). Pour chaque ticket :

1. Pars de `main` à jour et crée une branche `type/numero-description`, par exemple `fix/14-chevauchement`.
2. Écris tes messages au format [Conventional Commits](https://www.conventionalcommits.org/fr/v1.0.0/) : `type: description`. Le hook `commit-msg` refuse les autres.
3. Ouvre une pull request par ticket, avec un titre au même format et `Closes #numero` dans la description.
4. Une fois relue, la pull request est fusionnée en _squash merge_ : son titre devient le message de commit sur `main`.

| Type       | Usage                                 |
| ---------- | ------------------------------------- |
| `feat`     | nouvelle fonctionnalité               |
| `fix`      | correction de bug ou de faille        |
| `docs`     | documentation                         |
| `test`     | ajout ou correction de tests          |
| `refactor` | changement de code sans effet visible |
| `chore`    | outillage, dépendances, configuration |

## Équipe

Nom de l'équipe : **Babarito**

- Maxime (@AirKyzzZ)
