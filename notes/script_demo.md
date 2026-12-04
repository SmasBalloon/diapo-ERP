# Script de la démonstration — vidéo `public/assets/video/demo.mp4`

- **Durée :** 1 min 40 (1 280 × 720, sans son). Des bandeaux numérotés de 1 à 4 apparaissent en bas de l'écran.
- **Trame :** un professeur se connecte, il remplit une fiche ressource, il la relit, il la valide.
- **Commentaire en direct :** Hugo pour les étapes 1 et 2, Alexandre pour les étapes 3 et 4.
- **Environnement filmé :** application IUT-Xpress, dépôt commun, branche `dev`, profil Spring `dev` (connexion test sans CAS), **base de démonstration neuve**. Préparé hors caméra par `scripts/preparer-donnees.mjs` : MCCC **fictive** importée, enseignant de démo (Camille Martin, fictif) créé et désigné **référent** de R1.01, ce qui lui donne le droit de remplir *et* de valider la fiche.
- **Rejouer l'enregistrement :** `IUTX_DIR=../IUT-Xpress ./scripts/enregistrer-tout.sh` (voir la fin du document).

| # | Minutage | À l'écran | À dire en direct | Qui |
|---|---|---|---|---|
| 1 | 0:00 → 0:11 | Le professeur se connecte et arrive sur son accueil : Fiches ressources, MCCC, IUT et parcours | « Un professeur se connecte. En production, cette étape passe par le CAS de l'université ; ici, on est en mode développement avec un compte de test. Il ne voit que ce qui le concerne : ses fiches ressources et les MCCC. » | Hugo |
| 2 | 0:11 → 0:58 | Fiches ressources → Remplir → R1.01 : année 2026, heures CM/TD/TP/DS, contenus, retour pédagogique → « Valider la saisie » → « Sauvegarde réussie » | « Il remplit la fiche de R1.01 : les heures de CM, TD, TP et DS, avec le total calculé automatiquement, puis le contenu de chaque type d'enseignement et son bilan. Il enregistre. » | Hugo |
| 3 | 0:58 → 1:21 | Gestion des fiches ressources → R1.01 → page de consultation, qu'il fait défiler section par section | « Avant de valider, il relit sa fiche en consultation : volume horaire, contenu pédagogique, bilans. S'il voit une erreur, le bouton "Modifier la fiche" le ramène au formulaire. » | Alexandre |
| 4 | 1:21 → 1:41 | « Valider la fiche » → confirmation → badge « Fiche validée » | « Comme il est référent de la ressource, il peut la valider lui-même. Une confirmation, et la fiche passe au statut "validée" : elle n'est plus modifiable. » | Alexandre |

**Transition vers le bilan (Alexandre) :** « Voilà le parcours d'un professeur, de la connexion à la fiche validée. Anton va maintenant faire le bilan. »

## Conseils pour le jour J

- Lancez la vidéo dès l'arrivée sur la diapo (bouton ▶). Si le rythme est trop rapide, mettez en pause (espace, ou clic sur la vidéo) aux étapes 2 et 3.
- **Plan B :** si la vidéo ne se lit pas dans le navigateur, ouvrez directement `public/assets/video/demo.mp4` (ou la copie dans `dist/` après `npm run build`).
- **Questions possibles sur la démo :** voir `notes/questions_jury.md`, notamment le n° 4 (connexion sans CAS en dev) et le n° 15 (bugs rencontrés).

## Points à connaître (vus en préparant la démo)

- Les heures de la MCCC ne préremplissent pas la fiche ressource : l'enseignant les ressaisit (issue #256, ouverte).
- L'en-tête de l'application charge la liste des départements et des parcours pour tous les rôles. Sans les droits « Gestion des départements » et « Afficher les parcours », un professeur voit des notifications rouges (403) à chaque page. La base de démo donne ces deux droits au rôle Professeur (`scripts/preparer-donnees.mjs`) : c'est pourquoi la tuile « IUT et parcours » apparaît sur son accueil.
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
