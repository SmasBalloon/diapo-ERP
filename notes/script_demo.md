# Script de la démonstration — vidéo `public/assets/video/demo.mp4`

- **Durée :** 2 min (1 280 × 720, sans son). Des bandeaux numérotés de 1 à 9 apparaissent en bas de l'écran.
- **Commentaire en direct :** Hugo pour les étapes 1 à 5 (partie administrateur), Alexandre pour les étapes 6 à 9 (partie enseignant, puis validation).
- **Environnement filmé :** application IUT-Xpress, dépôt commun, branche `dev`, profil Spring `dev` (connexion test sans CAS), **base de démonstration neuve**, MCCC **fictive** importée au préalable (`scripts/donnees-demo/mccc-demo.csv`).
- **Rejouer l'enregistrement :** `IUTX_DIR=../IUT-Xpress ./scripts/enregistrer-tout.sh` (voir la fin du document).

| # | Minutage | À l'écran | À dire en direct | Qui |
|---|---|---|---|---|
| 1 | 0:00 → 0:07 | L'administrateur se connecte et arrive sur l'accueil (6 tuiles) | « On se connecte en administrateur. En production, cette étape passe par le CAS de l'université. Ici, on est en mode développement, avec un compte de test. L'accueil propose six modules. » | Hugo |
| 2 | 0:07 → 0:23 | Gestion des utilisateurs → « Ajouter un utilisateur » → `demo.enseignant`, rôle Professeur, IUT | « Premier besoin : créer le compte d'un enseignant. On choisit son rôle, ici Professeur. Un enseignant doit obligatoirement être rattaché à un IUT, et l'application le vérifie. » | Hugo |
| 3 | 0:23 → 0:30 | Notes organisationnelles → « Ajouter un enseignant » : fiche enseignant du département | « On crée ensuite sa fiche enseignant pour le département : statut, interventions en BUT, activité par année. » | Hugo |
| 4 | 0:30 → 0:40 | Écran « Notes organisationnelles » (celui de la maquette) → équipe pédagogique de R1.01 → ajout comme **référent** | « Voici l'écran issu de notre maquette Claude Design. On rattache l'enseignant à la ressource R1.01, comme référent. C'est ce lien qui lui donnera le droit de remplir la fiche. » | Hugo |
| 5 | 0:40 → 0:50 | Gestion des rôles → Professeur → activer « Gestion des MCCC » → Enregistrer | « Et voici les permissions configurables : on donne au rôle Professeur l'accès aux MCCC, juste en cochant une case. Sans modifier le code et sans redéployer. » | Hugo |
| 6 | 0:50 → 1:04 | Connexion de l'enseignant : 2 tuiles (Fiche ressources, MCCC), puis le tableau MCCC (UE, coefficients, heures) | « L'enseignant se connecte. Il ne voit que ce qui le concerne : ses fiches et les MCCC qu'on vient de lui ouvrir. Dans les MCCC, on retrouve par UE les ressources, leurs coefficients et leurs heures. » | Alexandre |
| 7 | 1:04 → 1:26 | Fiche ressources → Remplir → R1.01 : année 2026, heures CM/TD/TP/DS, contenus, retour pédagogique → « Valider la saisie » → « Sauvegarde réussie » | « Il remplit sa fiche : les heures de CM, TD, TP et DS, avec le total calculé automatiquement, puis le contenu de chaque type d'enseignement et son bilan. Il enregistre. » | Alexandre |
| 8 | 1:26 → 1:49 | Retour de l'administrateur → Gestion des fiches ressources → R1.01 « À valider » → Valider → « Validée » → Export PDF | « Côté administration, la fiche arrive avec le statut "à valider". On la valide, puis on l'exporte en PDF : c'est le document qui sert à l'IUT. » | Alexandre |
| 9 | 1:49 → 2:00 | Paramètres → thème sombre → accueil en sombre | « Pour finir, un point d'ergonomie : l'interface existe aussi en thème sombre. » | Alexandre |

**Transition vers le bilan (Alexandre) :** « Voilà le parcours complet, de la création du compte jusqu'au PDF. Anton va maintenant faire le bilan. »

## Conseils pour le jour J

- Lancez la vidéo dès l'arrivée sur la diapo (bouton ▶). Si le rythme est trop rapide, mettez en pause (espace, ou clic sur la vidéo) aux étapes 4, 5 et 7.
- **Plan B :** si la vidéo ne se lit pas dans le navigateur, ouvrez directement `public/assets/video/demo.mp4` (ou la copie dans `dist/` après `npm run build`).
- **Questions possibles sur la démo :** voir `notes/questions_jury.md`, notamment le n° 4 (connexion sans CAS en dev) et le n° 15 (bugs rencontrés).

## Points à connaître (vus en préparant la démo)

- Les heures de la MCCC ne préremplissent pas la fiche ressource : l'enseignant les ressaisit (issue #256, ouverte).
- Le PDF journalise « MCCC introuvable pour la ressource R1.01 » et utilise des valeurs par défaut pour la partie MCCC.
- Le bandeau du département affiche parfois le mauvais IUT (Bordeaux au lieu de Limoges), ce qui correspond aux issues #279 et #280.
- Les heures et coefficients de la MCCC de démo sont **fictifs**. Seuls les codes et intitulés viennent du programme national.

## Rejouer l'enregistrement sur votre machine

```bash
cd diapo-ERP
cp .env.example .env            # puis renseigner DEMO_ADMIN_ID (= INITIAL_IDENTIFIER du back)
npm install                     # installe playwright-core
npx playwright-core install ffmpeg   # encodeur vidéo utilisé par Playwright
IUTX_DIR=../IUT-Xpress ./scripts/enregistrer-tout.sh
```

Ce script :
1. recrée un conteneur MariaDB **séparé**, `erp_db_demo`, sur le port 3307 (votre base `erp_db` sur 3306 n'est pas touchée) ;
2. relance le back avec `DB_PORT=3307`, puis le front s'il ne tourne pas ;
3. importe la MCCC fictive, enregistre la vidéo, puis les GIF dans `public/assets/`.

Pour revenir à votre base habituelle, relancez `start.sh` dans IUT-Xpress.
