# Questions probables du jury, avec des éléments de réponse

> Chaque réponse s'appuie sur une source vérifiable (PDF comparatif, code, git, GitHub).
> Les points `[À COMPLÉTER]` sont à préparer par l'équipe.

---

### 1. « Pourquoi ne pas avoir repris Syncadia, le seul projet qui avait des tests ? »
- Il avait 59 tests, mais 5 échouaient et la couverture n'était que de 33 %. Ces tests portaient seulement sur les couches hautes (PDF).
- Le reste pesait plus lourd : interface « difficile à comprendre », 610 issues Sonar dont 3 Blocker et 61 High, 3 alertes ZAP moyennes, un lancement « vraiment complexe ». Surtout, **ses rôles sont figés** : `access_rights.includes(1)`, `includes(2)`… sont écrits en dur dans le front (`multi_access_right_dashboard.vue:55-58`).
- Écrire des tests coûte moins cher que refaire une architecture de droits. La suite le confirme : nous sommes passés de 1 à 793 `@Test` côté back.

### 2. « Comment allez-vous traiter les issues Sonar (les 14 High au départ, les 102 sur le nouveau code) ? »
- Sonar tourne dans la CI GitHub Actions (`ci.yml`), et PMD et SpotBugs ont été ajoutés le 13/11 (`build.gradle`).
- Une carte « SonarQube » est en review sur le tableau de l'équipe A, assignée à tous les membres.
- La quality gate échoue encore sur une seule condition : 102 nouvelles issues pour 0 attendue. La couverture (81,6 % pour ≥ 80 % requis) et la duplication (0,43 %) sont, elles, conformes.
- Plan : traiter d'abord les Blocker et les High, puis traiter les autres par lots à chaque sprint. **[À COMPLÉTER : objectif chiffré et échéance]**

### 3. « Qu'est-ce que le CAS ? »
- CAS (Central Authentication Service) est le service d'authentification unique de l'université : on se connecte une fois avec ses identifiants ENT.
- L'ERP ne voit jamais le mot de passe. Il reçoit un **ticket**, le fait valider par le serveur CAS (protocole CAS 3.0), puis récupère l'identifiant et les attributs (mail, nom).
- Dans notre code : `CasSecurityConfig.java` (profil `prod`). Ensuite, l'ERP émet son propre JWT, porté par un cookie et vérifié par `JwtFilter`.

### 4. « Et en développement, comment vous connectez-vous sans CAS ? »
- Le profil Spring `dev` charge `SecurityConfig` à la place de `CasSecurityConfig` : la connexion se fait avec un **identifiant de test, sans mot de passe**.
- Ce profil n'est jamais actif en production : `@Profile({"dev","test"})` d'un côté, `@Profile("prod")` de l'autre, et `AUTH_MODE` dans le `.env`.
- C'est ce mode qui sert à la démonstration.

### 5. « Pourquoi MariaDB plutôt que PostgreSQL ? »
- Le projet repris utilisait déjà MariaDB, avec un MCD complet. Changer de SGBD n'apportait rien au besoin et aurait pris du temps.
- MariaDB est libre et répandue, et elle tourne en conteneur Docker (`mariadb:11.4`, avec healthcheck) dans `docker-compose.yml`.
- JPA/Hibernate isole le code du SGBD : la variable `SGBD` est paramétrée dans l'URL JDBC.

### 6. « Le projet IUT-Xpress venait d'un membre de votre équipe. N'y a-t-il pas eu un biais ? »
- Le choix repose sur une grille et sur des outils objectifs (SonarQube, OWASP ZAP), appliqués de la même façon aux trois projets.
- Nous travaillons avec l'équipe N, qui compte un ancien contributeur de Syncadia : les deux projets les mieux équipés avaient chacun un représentant.
- Le comparatif reconnaît aussi les faiblesses d'IUT-Xpress : 0 test, 284 issues, pas de responsive.

### 7. « Comment fonctionne le système de permissions ? »
- Utilisateur → rôle → `RolePermission` stocke un **bitset** ; chaque bit correspond à une `PermissionDefinition` (17 actives, index 0 à 19).
- Côté back, 118 annotations `@PreAuthorize("@securityService.hasPermission('…')")`. Côté front, `router.beforeEach` redirige vers `/denied`, et les menus sont filtrés.
- Le rôle d'id 1 (Super-Admin) a tous les droits.
- Un second niveau existe : le droit de remplir une fiche dépend du lien enseignant ↔ ressource (note organisationnelle, enseignant référent). On le voit dans la démo : l'enseignant n'a aucune permission de rôle, mais il accède à la fiche de R1.01.

### 8. « Pourquoi un bitset plutôt qu'une table de jointure rôle ↔ permission ? »
- C'était le choix du projet repris : c'est compact, une seule ligne par rôle, et la vérification est rapide (`BitSet.get(index)`).
- Limite : les index doivent rester stables. Nous avons d'ailleurs repéré un risque de collision d'index (point 15).

### 9. « Comment travaillez-vous à 10, en deux équipes ? »
- Un dépôt commun `SAE-BUT-3-ERP/IUT-Xpress`, et un fork par équipe (A et N). On fusionne par pull request.
- Kanban sur GitHub Projects : un tableau commun (245 cartes, 174 terminées) et un tableau par équipe (équipe A : 64 cartes, 51 terminées).
- Un rapport d'avancement chaque semaine. **[À COMPLÉTER : réunions, outil de communication, rôles dans l'équipe]**

### 10. « Quelle a été votre utilisation de l'IA ? »
- **[À COMPLÉTER selon vos consignes]**
- Le lien avec le comparatif : gest-iut, généré à 100 % par IA, n'avait ni tests ni mise en production, et ses fonctions étaient inachevées. Cela a pesé dans notre choix.
- Cette présentation a été préparée avec Claude Code : analyse du dépôt, diagrammes, scripts d'enregistrement. Nous avons vérifié chaque chiffre (sources dans les notes de l'orateur).

### 11. « Qu'avez-vous fait concrètement, vous, l'équipe A ? »
- PR du fork A : refonte du front (une dizaine de PR), refonte du back, page de refus d'accès, notes organisationnelles, tests unitaires (McccService, ResourceService…), import/export CSV, TAC (PR #20, 25/11).
- Dans le dépôt commun : la connexion CAS (PR #58 et #75), la fusion de la refonte du front, l'implémentation du menu tutorat (issue #237, toute l'équipe A).
- **[À COMPLÉTER : qui a fait quoi, une ligne par personne]**

### 12. « L'application est-elle responsive maintenant ? »
- Pas encore entièrement : la carte « Responsive design » est en review sur notre tableau. C'est une faiblesse relevée dès le comparatif.

### 13. « Comment déployez-vous ? »
- `docker-compose.yml` déclare une passerelle Nginx, le front, le back (images GHCR) et MariaDB. Le workflow `cd.yml` construit et publie les images.
- En local : `start.sh` lance la base en Docker, le back (Gradle) et le front (Vite).
- **[À COMPLÉTER : serveur de production de l'IUT ?]**

### 14. « Quelles sont les limites de sécurité connues ? »
- En prod, le JWT transite dans l'URL (`/success?token=…`), puis le front le pose dans un cookie **non httpOnly** (`AuthService.js`). Piste : laisser le back poser directement un cookie httpOnly, comme il le fait déjà en dev.
- Une analyse ZAP de la version actuelle reste à refaire, pour la comparer aux 6 alertes de départ.

### 15. « Avez-vous trouvé des bugs en préparant la démo ? »
Oui, et c'est une bonne occasion de le montrer :
- Le menu « Compétences » pointe vers `/skill-creating`, qui renvoie une page 404 (la route existante est `/skill-management`).
- `PermissionDefinitionLoader` : `TUTORING` est enregistrée avec l'index 18, déjà pris par `STUDENT_MANAGEMENT`. L'appel est en plus placé dans `clearBitOnAllRoles`.
- Les heures de la MCCC ne préremplissent pas la fiche ressource (issue #256, déjà ouverte), et le PDF signale « MCCC introuvable » pour R1.01.
- Avec une base créée par une ancienne version, la colonne `connectionID` de `OrganisationalNote` bloque l'ajout d'un référent : `ddl-auto=update` ne supprime pas les anciennes colonnes. Il faut une migration (Flyway/Liquibase) ou une base neuve.
