# Plan minuté — Soutenance de mi-parcours, lundi 7 décembre 2026

**Durée :** 30 min de présentation (**29 min 30**, 30 s de marge), puis 20 min de questions. Format : oral de présentation de SAE, **sans diapo « problématique »** (décision du 30/11).
**Orateurs :** Mathis, Anton, Hugo, Adam, Alexandre (5 min 30 à 6 min 15 chacun).
**Fil rouge :** 3 projets → 1 choix argumenté → ce qu'on en a fait → démo → suite.
**Version finale :** `src/App.tsx` (21 diapos). Les notes de l'orateur (touche `S`) reprennent ce minutage.

| # | Diapo | Contenu à l'écran | Animation / média | Orateur | Durée | Cumul |
|---|---|---|---|---|---|---|
| 1 | Titre | IUT-Xpress, équipe A, IUT du Limousin, 07/12/2026 | — | Mathis | 0:30 | 0:30 |
| 2 | Contexte | Besoin de l'IUT, 3 projets existants, 2 équipes × 5 | Entonnoir, partie 1 | Mathis | 2:30 | 3:00 |
| 3 | Qui utilise l'ERP ? | Super-Admin, Administrateur, Professeur/Vacataire | Cartes + **GIF connexion selon le rôle** | Adam | 1:30 | 4:30 |
| 4 | De la maquette à l'écran | Maquette Claude Design vs écran réalisé, 3 choix fonctionnels | Apparitions | Adam | 1:30 | 6:00 |
| 5 | La fiche ressource | Besoin central | **GIF remplissage de fiche** | Adam | 0:30 | 6:30 |
| 6 | Trois projets candidats | Cartes IUT-Xpress / gest-iut / Syncadia | Apparition des 3 cartes | Alexandre | 1:30 | 8:00 |
| 7 | Comparatif chiffré | Sonar total, High ou pire, ZAP, tests | **Barres qui se remplissent**, 1 indicateur par clic | Alexandre | 2:00 | 10:00 |
| 8 | Radar | 6 critères notés sur 5 (17 / 13 / 11) | Un polygone par clic | Alexandre | 1:00 | 11:00 |
| 9 | Solution retenue | Entonnoir, partie 2 → IUT-Xpress | Élimination puis choix | Hugo | 1:30 | 12:30 |
| 10 | Faiblesses → corrections | Tests 1 → 793, Sonar en CI (102 issues restantes), responsive en review | Lignes avant/après | Hugo | 1:30 | 14:00 |
| 11 | Architecture | Navigateur → Vue 3 → REST → Spring Boot → JPA → MariaDB | **Requête animée aller-retour** | Hugo | 1:30 | 15:30 |
| 12 | Authentification CAS | Séquence navigateur / front / back / CAS | **Séquence message par message** | Anton | 1:30 | 17:00 |
| 13 | Permissions | Utilisateur → rôle → bitset (17 permissions) → menus ; Syncadia en contraste | Bits qui s'allument, menus qui apparaissent | Anton | 1:30 | 18:30 |
| 14 | Une permission, un menu | Effet réel dans l'application | **GIF permission → nouvelle tuile** | Anton | 0:30 | 19:00 |
| 15 | MCD simplifié | 4 groupes | Apparition par groupe | Anton | 1:00 | 20:00 |
| 16 | Gestion de projet | Kanban, forks + PR, rapport hebdomadaire | Cartes qui glissent vers Done | Mathis | 1:30 | 21:30 |
| 17 | Planning réel et activité | Frise + commits par semaine | Frise qui se dessine, barres | Mathis | 1:00 | 22:30 |
| 18 | Utilisation de l'IA | **[À COMPLÉTER : consignes à venir]** + leçon gest-iut + préparation avec Claude Code | — | Adam | 2:00 | 24:30 |
| 19 | Démonstration | Vidéo de 1 min 40, sans son, bandeaux 1 à 4 (`notes/script_demo.md`) | Vidéo | Hugo puis Alexandre | 3:30 | 28:00 |
| 20 | Bilan et suite | Fait / en cours / à faire | Cartes + **GIF utilisateur + thème sombre** | Anton | 1:30 | 29:30 |
| 21 | Questions | — | — | Tous | — | — |

**Temps par orateur :** Mathis 5:30 · Adam 5:30 · Alexandre 4:30 + 1:45 de démo = 6:15 · Hugo 4:30 + 1:45 de démo = 6:15 · Anton 6:00.

---

## Grille de notation du radar (sur 5) — validée le 30/11, sans le critère BDD

Règle : chaque note découle d'une phrase ou d'un chiffre du PDF. Pour Sonar et ZAP, la notation est **relative** entre les 3 projets.

| Critère | Barème | IUT-Xpress | gest-iut | Syncadia |
|---|---|---|---|---|
| **Fonctionnalités** | Couverture du besoin et finition | **4** : tout le périmètre + CAS + permissions configurables | **3** : riche, mais TAC non fini, notifications non vérifiables, peu de contrôle des saisies | **3** : large, mais suppressions cassées, rôles figés |
| **Ergonomie / IHM** | Compréhension, cohérence, responsive | **3** : bonne, mais noms et proportions à revoir, pas de responsive | **4** : agréable, adaptative, manque d'air | **1** : « infernal », sous-menus incohérents |
| **Sécurité (ZAP)** | 5 = aucune alerte ; −1 par palier de gravité | **4** : 6 alertes, aucune élevée | **4** : 6 alertes, aucune élevée | **2** : 8 alertes dont 3 moyennes |
| **Tests** | Présence, réussite, couverture | **0** : inexistants | **0** : non trouvés | **2** : 59 tests, 5 en échec, 33 % |
| **Qualité (Sonar)** | Volume et gravité des issues | **3** : 284 issues, 14 High, 0 Blocker | **2** : 124 issues, mais 2 Blocker et 32 High ou pire | **1** : 610 issues, 3 Blocker, 61 High |
| **Mise en prod** | Facilité de lancement et conteneurisation | **3** : Docker BDD, petites difficultés non bloquantes | **0** : aucune | **2** : Docker complet, mais modifications nécessaires et « vraiment complexe » |
| **Total /30** | | **17** | **13** | **11** |

Le radar a 6 axes. La BDD (MariaDB, MCD complet) reste citée à l'oral comme un atout d'IUT-Xpress.

## Décisions (30/11)

- Charte : celle de l'application (dégradé bordeaux → orange, Plus Jakarta Sans, fond clair à fort contraste).
- Maquette : on montre les noms tels quels.
- Répartition des orateurs : validée.
- Source Sonar actuelle : capture fournie (`public/assets/captures/sonar-new-code.png`), nouveau code depuis le 07/10/2026. Quality gate **Failed** (1 condition) : 102 nouvelles issues (requis : 0), couverture 81,6 % (requis ≥ 80 %, 6k lignes à couvrir), duplication 0,43 % sur 34k nouvelles lignes, 0 security hotspot (note A).
- GIF retenus (30/11) : connexion selon le rôle, permission → menu, utilisateur + thème sombre, fiche ressource. Données de démo créées dans l'interface (MCCC fictive importée), sur une base séparée.
