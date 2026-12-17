# Contribution de Maxime Mansiet (@AirKyzzZ)

Équipe Babarito, une seule personne.

## Tickets et pull requests

| Sujet                          | Ticket                                            | Livré dans                                                                                                                                                                         |
| ------------------------------ | ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| README démarrer en 3 commandes | [#1](https://github.com/AirKyzzZ/resa/issues/1)   | [307a170](https://github.com/AirKyzzZ/resa/commit/307a170)                                                                                                                         |
| Version de Node.js             | [#2](https://github.com/AirKyzzZ/resa/issues/2)   | [9476042](https://github.com/AirKyzzZ/resa/commit/9476042)                                                                                                                         |
| `.env` et secrets              | [#3](https://github.com/AirKyzzZ/resa/issues/3)   | [c3284ee](https://github.com/AirKyzzZ/resa/commit/c3284ee), [7b5f489](https://github.com/AirKyzzZ/resa/commit/7b5f489)                                                             |
| Conteneurs                     | [#4](https://github.com/AirKyzzZ/resa/issues/4)   | [5f45038](https://github.com/AirKyzzZ/resa/commit/5f45038), [8fdbd1e](https://github.com/AirKyzzZ/resa/commit/8fdbd1e), [9ad89fc](https://github.com/AirKyzzZ/resa/commit/9ad89fc) |
| Configuration de l'éditeur     | [#5](https://github.com/AirKyzzZ/resa/issues/5)   | [7dfab2b](https://github.com/AirKyzzZ/resa/commit/7dfab2b), [0961db4](https://github.com/AirKyzzZ/resa/commit/0961db4)                                                             |
| Protection de `main`           | [#6](https://github.com/AirKyzzZ/resa/issues/6)   | ruleset GitHub                                                                                                                                                                     |
| Section Équipe                 | [#21](https://github.com/AirKyzzZ/resa/issues/21) | [#23](https://github.com/AirKyzzZ/resa/pull/23)                                                                                                                                    |
| Nom de l'équipe                | [#22](https://github.com/AirKyzzZ/resa/issues/22) | [#24](https://github.com/AirKyzzZ/resa/pull/24)                                                                                                                                    |
| Messages de commit             | [#7](https://github.com/AirKyzzZ/resa/issues/7)   | [#25](https://github.com/AirKyzzZ/resa/pull/25)                                                                                                                                    |
| Lint et formatage              | [#8](https://github.com/AirKyzzZ/resa/issues/8)   | [#26](https://github.com/AirKyzzZ/resa/pull/26)                                                                                                                                    |
| Blocage des secrets            | [#9](https://github.com/AirKyzzZ/resa/issues/9)   | [#27](https://github.com/AirKyzzZ/resa/pull/27)                                                                                                                                    |
| Dépendances vulnérables        | [#10](https://github.com/AirKyzzZ/resa/issues/10) | [#28](https://github.com/AirKyzzZ/resa/pull/28)                                                                                                                                    |
| Injection SQL                  | [#11](https://github.com/AirKyzzZ/resa/issues/11) | [#29](https://github.com/AirKyzzZ/resa/pull/29)                                                                                                                                    |
| XSS                            | [#12](https://github.com/AirKyzzZ/resa/issues/12) | [#30](https://github.com/AirKyzzZ/resa/pull/30)                                                                                                                                    |
| En-têtes HTTP et erreurs       | [#13](https://github.com/AirKyzzZ/resa/issues/13) | [#31](https://github.com/AirKyzzZ/resa/pull/31)                                                                                                                                    |
| Chevauchement                  | [#14](https://github.com/AirKyzzZ/resa/issues/14) | [#32](https://github.com/AirKyzzZ/resa/pull/32)                                                                                                                                    |
| Validation des entrées         | [#15](https://github.com/AirKyzzZ/resa/issues/15) | [#33](https://github.com/AirKyzzZ/resa/pull/33)                                                                                                                                    |
| Accessibilité                  | [#16](https://github.com/AirKyzzZ/resa/issues/16) | [#34](https://github.com/AirKyzzZ/resa/pull/34)                                                                                                                                    |
| Mobile                         | [#17](https://github.com/AirKyzzZ/resa/issues/17) | [#35](https://github.com/AirKyzzZ/resa/pull/35)                                                                                                                                    |
| DoR et DoD                     | [#18](https://github.com/AirKyzzZ/resa/issues/18) | [#36](https://github.com/AirKyzzZ/resa/pull/36)                                                                                                                                    |
| Recherche avec `&` et `#`      | [#38](https://github.com/AirKyzzZ/resa/issues/38) | [#39](https://github.com/AirKyzzZ/resa/pull/39)                                                                                                                                    |
| CI GitHub Actions              | [#40](https://github.com/AirKyzzZ/resa/issues/40) | [#41](https://github.com/AirKyzzZ/resa/pull/41)                                                                                                                                    |
| eslint-plugin-security         | [#42](https://github.com/AirKyzzZ/resa/issues/42) | [#43](https://github.com/AirKyzzZ/resa/pull/43)                                                                                                                                    |
| Origine CORS                   | [#44](https://github.com/AirKyzzZ/resa/issues/44) | [#45](https://github.com/AirKyzzZ/resa/pull/45)                                                                                                                                    |
| SonarQube for IDE              | [#46](https://github.com/AirKyzzZ/resa/issues/46) | [#47](https://github.com/AirKyzzZ/resa/pull/47)                                                                                                                                    |

## Ce que j'ai fait

J'ai mis en place l'environnement du projet : l'application et PostgreSQL dans Docker Compose, la configuration sortie du code vers `.env` avec un `.env.example` partagé, et le ruleset GitHub qui protège `main`. On clone le dépôt, on copie `.env.example` et tout démarre en trois commandes.

J'ai ensuite piloté les tickets de qualité, de sécurité, de métier et d'interface listés plus haut. Le code de ces tickets a été écrit en grande partie par un agent IA, je l'explique plus bas.

## Une difficulté et comment je l'ai résolue

La mise en place de SonarQube m'a posé problème. Je suis passé par l'extension SonarQube for IDE dans Cursor, et l'agent IA a lancé son moteur d'analyse en ligne de commande sur le projet. Pour être sûr qu'un résultat vide ne cachait pas une analyse en panne, un fichier contenant des erreurs connues a servi de témoin.

L'analyse a trouvé cinq problèmes dans `src/` et `public/`, tous corrigés dans [#47](https://github.com/AirKyzzZ/resa/pull/47). Le plus utile : serveur coupé, la page restait vide sans rien expliquer. Elle affiche maintenant un message.

## Ce que j'ai appris

Un outil qui ne signale rien ne prouve rien. Avec SonarQube, j'ai d'abord vérifié sur un fichier témoin que l'analyse fonctionnait avant de faire confiance à un résultat vide.

« Terminé » se définit avant de commencer. La Definition of Ready et la Definition of Done m'ont appris qu'un ticket est fini quand ses critères sont remplis, pas quand le code a l'air de marcher.

Les failles sont souvent dans le code existant. L'injection SQL, le XSS et les dépendances vulnérables étaient déjà dans le projet de départ. Les corriger avec des requêtes paramétrées, `textContent` et `npm audit` m'a appris à les repérer.

## Utilisation de l'IA

J'ai développé la plus grande partie du projet avec l'IA, en orchestration agentique avec Claude Code. L'agent a écrit l'essentiel du code, des tests et des descriptions de pull requests, et a mis en forme cette note à partir de mes réponses. Je fixais les objectifs et les règles, et je donnais mon accord avant les fusions.

L'autre partie du travail est le cadre autour de l'agent, ce qu'on appelle le harness engineering : une branche et une pull request par ticket dès que `main` a été protégée (les tickets #1 à #5 ont été commités directement avant), des hooks qui bloquent un secret ou un message de commit invalide, des tests avant chaque push et une CI obligatoire sur `main`. Ces contrôles s'appliquent de la même façon au code de l'agent et au mien.

Limite : je suis seul dans l'équipe, donc aucune autre personne n'a relu les pull requests avant leur fusion.
