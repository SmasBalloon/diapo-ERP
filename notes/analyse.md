# Analyse — Soutenance de mi-parcours SAE ERP

> Synthèse à relire avant la rédaction des diapos. Chaque chiffre indique sa source.
> Analyse faite le 30/11/2026.

## 0. Sources utilisées et points d'attention

| Source | Emplacement | État |
|---|---|---|
| Comparatif technique | `Comparatif technique des projets.pdf` | Lu en entier (1 tableau, 7 colonnes, 3 remarques) |
| IUT-Xpress d'origine (le projet retenu, tel qu'il nous a été remis) | `sources/iut-xpress-origine` (clone de `nbillaud1/sae_erp`) | 1 252 commits, du 13/10/2025 au 03/09/2026 |
| IUT-Xpress, dépôt commun de l'organisation | `/home/mathis/Document/Devellopement/IUT-Xpress` (`SAE-BUT-3-ERP/IUT-Xpress`, branche `dev`) | Non modifié |
| Notre fork (équipe A) | `sources/iut-xpress-A` (`SAE-BUT-3-ERP/IUT-Xpress-A`) | 20 PR fusionnées, issues désactivées |
| Syncadia | `sources/syncadia` (`mgorce4/sae_A2`) | 666 commits |
| gest-iut | `MalikMoussaoui/SAE_ERP` | **Inaccessible** : le dépôt est introuvable, même avec ton compte `gh` (supprimé ou passé en privé). Seul le PDF sert de source pour ce projet. |

**Décisions prises (30/11) :**

1. Le projet s'appelle simplement **gest-iut**. Son code a été entièrement généré par IA, sans intervention humaine, et il n'a **aucune mise en prod**. Dans les diapos, la colonne « Mise en prod » indique « aucune ».
2. On ne soulève pas la question du biais (Hugo a contribué à IUT-Xpress). Si le jury la pose, on rappelle que l'équipe N, avec qui nous travaillons, compte un ancien contributeur de Syncadia : les deux projets les mieux classés avaient chacun « leur » représentant. Cette réponse ira dans `questions_jury.md`.
3. Il faut distinguer ce qu'a fait l'équipe A (nous) de ce qu'a fait l'équipe N.

## 1. Le comparatif (PDF)

| Critère | IUT-Xpress | gest-iut | Syncadia |
|---|---|---|---|
| Fonctionnalités | Fiches ressources, SAE, compétences, enseignants + heures, récapitulatif, CAS, permissions configurables par fonctionnalité | Connexion, langue/thème, formation/UE, utilisateurs, fiche ressource, fiche M3C ; notifications non vérifiables ; TAC pas fini ; peu de contrôle des saisies | Utilisateurs + rôles, MCCC, import CSV, fiches ressources, PDF, parcours (suppressions cassées ?), établissements, alternances ; **rôles 100 % figés** |
| IHM | Bonne, noms et proportions à revoir, pas de responsive | Agréable, adaptative, manque « d'air » | « Infernal / difficile à comprendre », sous-menus incohérents |
| BDD | MariaDB, MCD complet | PostgreSQL | PostgreSQL |
| Sécurité (ZAP) | 6 alertes, aucune élevée ni bloquante | 6 alertes, aucune élevée ni bloquante | 8 alertes, dont 3 moyennes |
| Tests | Inexistants | Non trouvés | 59 tests unitaires (couches hautes), 5 en échec, couverture lignes 33 % |
| Qualité (Sonar) | 284 issues, dont 14 High | 124 issues, 2 Blocker, 32 High ou pire | 610 issues, 3 Blocker, 61 High |
| Mise en prod | Docker Compose fonctionnel pour la BDD | Aucune | Docker BDD/back/front fonctionnel après modifications, « vraiment complexe à lancer » |

Remarques du PDF : gest-iut a des « commentaires complètement IA présents un peu partout ». Syncadia est « vraiment complexe à lancer », avec peu de tests et une faible couverture. IUT-Xpress pose « quelques petites difficultés au lancement, rien de bloquant ».

**Constat vérifié dans le code de Syncadia :** les droits sont des entiers en dur, et le front teste `access_rights.includes(1)` (enseignant), `includes(2)` (administration), `includes(3)` (admin), `includes(4)` (multi). Voir `Front/src/pages/multi_access_right_dashboard.vue:55-58` et `admin_user.vue:120`. Côté back, la permission devient `"ROLE_" + accessRight` (`UserDetailsImpl.java:36`). Ajouter un rôle ou un droit oblige donc à modifier le code. Ce sera le contraste de la diapo Permissions.

## 2. Stack réelle (vérifiée)

Le prompt de départ annonçait « Vue 3 + Vite + vue-router + axios » et « Spring Boot 3.5 ». Le code actuel est plus riche :

- **Front (`erp_front`)** : Vue 3.5, Vite 6, vue-router 4, axios. Depuis la reprise, s'ajoutent **TypeScript** (une partie des composants passés en `<script setup lang="ts">`), **Tailwind CSS 4**, Tiptap (éditeur riche pour le tutorat), lucide (icônes), vue3-toastify, ESLint et Vitest (installé, mais **0 fichier de test front** trouvé).
- **Back (`erp_back`)** : Spring Boot **3.5.6**, Java **17**, Spring Web, Data JPA, **Security + CAS** (`spring-security-cas`), JWT (jjwt 0.11.5), Mail, **iText 9** (PDF), Apache POI (Excel), mysql-backup4j (sauvegardes), H2 pour les tests.
- **Qualité** : plugins Gradle **SonarQube, JaCoCo, PMD, SpotBugs** (PMD et SpotBugs ajoutés le 13/11/2026 par `hbequet`).
- **CI/CD** : GitHub Actions. `ci.yml` lance les tests, JaCoCo et l'analyse Sonar, puis le build du front. `cd.yml` gère le déploiement : images GHCR + Nginx en passerelle dans `docker-compose.yml`.
- **BDD** : MariaDB 11.4 (Docker, healthcheck).

## 3. Évolution depuis la reprise (origine → aujourd'hui)

Mesures faites sur `sources/iut-xpress-origine` et sur le dépôt commun (branche `dev`) :

| Indicateur | Origine (03/09/2026) | Aujourd'hui | Commentaire |
|---|---|---|---|
| Lignes Java (main) | 6 909 | 21 530 | ×3,1 |
| Fichiers de test back / `@Test` | 1 / 1 | **107 / 793** | Le point faible « 0 test » est traité |
| Fichiers de test front | 0 | 0 | Reste à faire |
| Entités JPA | 22 | 46 | Tutorat, stages, étudiants, groupes, aménagements, notes d'organisation… |
| Controllers | 13 | 32 | |
| Composants `.vue` | 51 | 101 | |
| `@PreAuthorize` dans les controllers | — | 118 | Contrôle des permissions côté back |

⚠️ Ces chiffres couvrent le travail **des deux équipes (A + N)**. Il faudra faire tourner Sonar et ZAP sur la version actuelle pour avoir un « avant / après » chiffré. **Sonar actuel** (capture du 30/11, nouveau code depuis le 07/10/2026) : quality gate Failed, 102 nouvelles issues, **couverture 81,6 %**, duplication 0,43 %, 0 hotspot.

## 4. Architecture du back

Package `fr.iut_unilim.erp_back` : architecture en couches classique.

```
controllers (32)  →  service (43)  →  repository (42, Spring Data JPA)  →  entity (46)  →  MariaDB
      ↕ dto (70)                         configuration/ (sécurité, JWT, CAS)  filter/JwtFilter
loaders (8) : données initiales (rôles, permissions, menus, IUT, départements, parcours…)
csv/ (import-export MCCC, rôles, étudiants, utilisateurs, fiches)   pdf/ (génération iText)
```

## 5. Modèle de données (MCD simplifié, à animer par groupes)

1. **Sécurité** : `Connection` (utilisateur) → `Role` → `RolePermission` (bitset `routePermission`) ↔ `PermissionDefinition` (clé + index de bit). Plus `AvailableMenu`, avec une clé de permission et un menu parent.
2. **Structure** : `Iut`, `UniversityDepartment`, `Path` (parcours).
3. **Pédagogie** : `Resource`, `ResourceSheet`, `Sae`, `Skill`, `ResourceSkill`, `SaeSkill`, `CriticalConcept`, `EducationalContent`, `Material`.
4. **MCCC** : `Mccc` (clé composite `McccId`), `McccSkill`, `CourseHours`, `ClassType`, `Teacher`, `TeacherStatus`.
5. **Ajouts récents** (hors diapo MCD ou en « 2ᵉ vague ») : `Student`, `Group`, `Accommodation`, `Tutoring`, `TutoringRdv`, `InternStatus`, `OrganisationalNote`, `OrganisationalChart`…

## 6. Système rôles → permissions → menus (le point fort retenu)

- **17 permissions actives** dans `PermissionDefinitionLoader` (bits 0 à 19, les index 4, 8 et 10 sont libres) : `USER_MANAGEMENT` (0), `SAE_MANAGEMENT` (1), `PERM_MANAGEMENT` (2), `MCCC_MANAGEMENT` (3), `RESOURCE_MANAGEMENT` (5), `SKILL_MANAGEMENT` (6), `DEPARTMENT_MANAGEMENT` (7), `RESOURCE_SHEET_HISTORY` (9), `RECALL_MANAGEMENT` (11), `ORGANISATIONAL_NOTE_MANAGEMENT` (12), `PATH_HISTORY` (13), `PATH_MANAGEMENT` (14), `DATABASE_BACKUP` (15), `IUT_MANAGEMENT` (16), `ORG_CHART_MANAGEMENT` (17), `STUDENT_MANAGEMENT` (18), `INTERN_MANAGEMENT` (19).
- `FILL_RESOURCE_SHEET`, `VALIDATE_RESOURCE_SHEET` et `RESOURCE_SHEET_MANAGEMENT` sont **obsolètes** et supprimées au démarrage (13/11, krousseau19). Le droit de remplir ou de valider une fiche découle maintenant de la **note organisationnelle** : l'enseignant est lié à la ressource, avec un statut de référent (`isManager`). C'est un **second niveau de droits, par ressource**.
- ⚠️ **Bug repéré, à signaler à l'équipe (pas dans les diapos)** : dans `PermissionDefinitionLoader.clearBitOnAllRoles`, la ligne `savePermissionDefinition(18, "Suivi des étudiants tutorés", "TUTORING")` semble mal placée. Elle ne s'exécute que lorsqu'une permission obsolète est trouvée, et elle réutilise l'index **18**, déjà pris par `STUDENT_MANAGEMENT`. Les deux permissions partageraient donc le même bit.
- Les menus du `AvailableMenuLoader` font aussi référence à `FILL_RESOURCE_SHEET` (« Remplir une fiche ressource »), qui n'existe plus. C'est à vérifier.
- **Rôles initiaux** (`RoleLoader`) : Super-Admin, Professeur, Vacataire, Administrateur. Ils sont **modifiables et extensibles** depuis l'écran `RoleManagement`.
- **Stockage** : chaque rôle a un **bitset**, le bit *n* correspondant à la `PermissionDefinition` d'index *n* (`PermissionService.hasPrivilege`, l.118-128). Le rôle d'id 1 (Super-Admin) a tous les droits (l.107).
- **Contrôle côté back** : `@PreAuthorize("@securityService.hasPermission('USER_MANAGEMENT')")`, 118 occurrences.
- **Contrôle côté front** : `router.beforeEach` (`erp_front/src/index.js:412`) charge le `permissionStore`, puis compare `GATED_ROUTES[path]` ou `meta.gate` aux permissions. Si elles ne suffisent pas, redirection vers `/denied`. Les menus (`AvailableMenu`) n'affichent que les entrées autorisées.
- **Contraste avec Syncadia** : 4 droits entiers en dur (voir §1).

## 7. Authentification (deux profils Spring)

**Profil `prod` → CAS** (`CasSecurityConfig.java`) :
1. Le navigateur appelle une route protégée → `CasAuthenticationEntryPoint` → redirection vers `cas.server/login?service=<back>/login/cas`.
2. L'utilisateur se connecte sur le CAS de l'université, qui redirige vers `/login/cas?ticket=ST-…`.
3. `CasAuthenticationFilter` valide le ticket (`Cas30ServiceTicketValidator`). `CasUserProvisioningService.loadOrCreateUser` crée l'utilisateur s'il fait partie du personnel, sinon il refuse (ajout d'Anton le 12/11/2026).
4. Le succès met à jour le mail et le nom à partir des attributs CAS, génère un **JWT**, puis redirige vers `front/success?token=…`.
5. `AuthSuccess.vue` → `AuthService.handleCasLogin` pose le cookie `auth_token`, puis charge `/auth/user-info-and-role/{id}` → `/home`.
6. Chaque requête suivante passe par `JwtFilter`, qui lit le cookie `auth_token` et alimente le `SecurityContext`.
7. Déconnexion : `/api/logout` → URL de logout CAS.

**Profils `dev` / `test` → login local** (`SecurityConfig.java`) : `POST /api/auth/login` avec un **identifiant seul**. Le provider ne vérifie **aucun mot de passe** (l.38-48). Le back renvoie un cookie `auth_token` httpOnly + secure. **C'est le « login test » de la démo.**

**Remarques à anticiper (sans les mettre en avant à l'oral) :**
- En dev, la connexion sans mot de passe est acceptable seulement parce que le profil `prod` ne charge pas cette configuration. Il faut pouvoir l'expliquer.
- En prod, le JWT transite dans l'URL (`?token=`), puis le front le pose dans un cookie **non httpOnly** (`AuthService.js:37`). Piste d'amélioration crédible pour la suite.
- CORS `*` avec credentials en dev, mais restreint à `frontendUrl` en prod. OK.

## 8. Écrans front (101 composants)

- `App/` : Login, Home, Header, Settings (thème), DepartmentSelector, pages légales/RGPD, Help, PermDenied
- `Admin/` : Users, Roles, Resources, SAE, Skills, Backup, Recall, Students, Groups, Accommodations, Intern(+Tutor), Status
- `Mccc/` : menu, ressource, heures (`McccFillHour`), SAE, compétences, récapitulatif (`McccSummary`)
- `ResourceSheet/` : remplissage, historique, validation
- `Tutorat/`, `OrganisationalNote/`, `Path/`, `Internship/`, et 19 modales

## 9. Historique git et gestion de projet (données brutes)

- **Activité par semaine** (fork A, depuis le 01/09/2026, toutes équipes confondues) : S36 : 2, S37 : 6, S38 : 5, S39 : 18, S40 : 28, S41 : 62, S42 : 59, S43 : 138, **S44 : 0 (vacances ?)**, S45 : 188, **S46 : 236** (pic, semaine du 13/11 avec beaucoup de fusions), S47 : 10, S48 : 4.
- **Commits de l'équipe A** depuis septembre (fork A) : Mathis (SmasBalloon + Mathis Sauvage) 209, Anton 122, Hugo (hbequet) 84, Adam (Psychaine) 53, Alexandre (LightNight6423) 33. ⚠️ Le nombre de commits ne mesure pas la contribution : je ne l'afficherai pas comme un classement.
- **Commits sur les tests** (`erp_back/src/test`) : hbequet 37, krousseau19 35, Anton 30, GiaBaoGiang 29, Psychaine 14…
- **PR du fork A (20)** : refacto front (×9), refacto back, page de refus d'accès, notes d'organisation, tests unitaires (McccService, ResourceService…), import/export CSV, TAC (25/11).
- **Fusions vers le dépôt commun** : 15/10 « Login CAS », 19/10 « resolve CAS login », 22/10 et 04/11 « merge IUT-XPRESS-A », 12-13/11 « Mise en prod tutorat suivi stage », 13/11 « fix SonarQube issues ».
- **Issues** (dépôt commun) : environ 280 numéros, beaucoup créés et assignés le 12-16/11, ce qui ressemble à du Kanban ou à des issues comme backlog. Ex. #237 « Implémentation menu tutorat », assignée à Anton, Mathis, Alexandre, Adam et Hugo.
- **GitHub Projects : méthode Kanban**, colonnes Backlog → Ready → In progress → In review → Done. Le champ « Size » (XS…XL) existe mais n'est jamais rempli, et aucune itération ni date n'est utilisée.
  - Tableau commun « IUT'Xpress Project » (les 2 équipes) : **245 cartes**, dont 174 Done, 22 In review, 11 In progress, 21 Ready et 17 Backlog.
  - Tableau de l'équipe A (« ERP-Alexandre ») : **64 cartes**, dont 51 Done, 4 In review, 2 In progress, 3 Ready et 4 Backlog. Cartes assignées par membre : Alexandre 21, Hugo 18, Anton 17, Adam 16, Mathis 14. Exemples : « Système de permission dans le front » (Done), « Responsive design » (In review), « SonarQube » (In review, les 10 membres), « Faire import export pour l'ensemble des données » (In progress).
  - Le flux passe par des PR : fork d'équipe → PR vers le dépôt commun.
- **Rapport d'avancement chaque semaine.** **[À COMPLÉTER : outil de communication, planning prévu au départ]**

## 10. Maquettes

Maquette réalisée avec **Claude Design** : `sources/maquette/MCCC – Équipe pédagogique par UE.html`. Écran « Notes organisationnelle » : filtres UE / ressource / enseignant, puis tableau UE → ressource → enseignant référent → équipe pédagogique. Capture : `public/assets/maquettes/mccc-equipe-ue.png`. Charte : en-tête en dégradé bordeaux → orange, police Plus Jakarta Sans.
⚠️ La maquette contient de **vrais noms d'enseignants**. Faut-il les flouter sur la diapo ?
L'issue #241 « reproduire la maquette du suivi de stage » montre qu'une autre maquette a servi (équipe N ?).

## 11. Ce qu'il me manque pour la suite

1. Rythme et outils de communication de l'équipe (§9).
2. Faut-il flouter les noms dans la maquette ? (§10)
3. D'autres maquettes ?
4. La partie IA : tu m'as dit que tu me donnerais les consignes plus tard.
5. Un rapport Sonar ou ZAP récent, si vous voulez un « avant / après ».
6. ~~Date de soutenance~~ → **lundi 7 décembre 2026**.

**Prochaine étape après ta relecture :** `notes/plan.md`, le plan minuté pour 30 min et 5 orateurs (Mathis, Anton, Hugo, Adam, Alexandre).
