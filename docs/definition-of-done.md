# Definition of Done

Un ticket est **Done** quand sa pull request est fusionnée sur `main` et que tous ces points sont vrais.

## Fonctionnel

- [ ] tous les critères d'acceptation du ticket sont vérifiés
- [ ] l'application démarre avec `docker compose up --build` et le changement y a été testé

## Qualité

- [ ] `npm test` passe, et une règle métier ajoutée ou un bug corrigé a son test
- [ ] `npm run lint` ne signale rien et le code est formaté avec Prettier
- [ ] une modification de l'interface garde un score Accessibilité Lighthouse d'au moins 90 et reste utilisable sous 600 px
- [ ] le README est à jour si l'installation ou l'utilisation change

## Sécurité

- [ ] `npm audit --audit-level=high` ne signale rien
- [ ] aucun secret dans le code ni dans l'historique de la branche
- [ ] les entrées utilisateur sont validées côté serveur, passées en paramètres dans le SQL et affichées comme du texte

## Revue

- [ ] la pull request a un titre Conventional Commits et `Closes #numero` dans sa description
- [ ] le diff a été relu par un·e coéquipier·e ; dans une équipe d'une personne, l'auteur·e relit son diff complet sur GitHub avant de fusionner
