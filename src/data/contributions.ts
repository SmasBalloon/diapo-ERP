/** Ajouts de chaque membre de l'équipe A, pré-remplis depuis les commits du fork (à valider par chacun). */
export type SousDiapo = { title: string; src: string; label: string; caption: string; notes: string };

export type Contribution = {
  who: string;
  title: string;
  cards: [string, string][];
  images?: { src: string; label: string }[];
  /** Sous-diapo (↓) avec un GIF de l'application. */
  gif?: SousDiapo;
  /** Sous-diapo (↓) avec une capture d'écran de l'application. */
  capture?: SousDiapo;
};

export const CONTRIBUTIONS: Contribution[] = [
  {
    who: 'Hugo',
    title: 'Tests, sauvegarde et tutorat',
    cards: [
      ['Tests du back', 'services permissions, connexion, MCCC, ressources, fiches, SAE, compétences, mails…'],
      ['Sauvegarde de la base', 'sauvegarde et restauration de la BDD, avec ses tests'],
      ['Tutorat', 'sessions de tutorat par groupes · éditeur de texte riche'],
      ['Back-office', 'CRUD enseignants, statuts, outils, matériel · back des notes organisationnelles · logs'],
    ],
  },
  {
    who: 'Adam',
    title: 'Navigation, pages d’erreur et aide',
    cards: [
      ['Tests du back', 'RoleService · RankService · CourseHoursService · CriticalConcept'],
      ['Pages d’erreur', '404 et 403 redessinées · redirection automatique vers l’accueil'],
      ['Navigation', 'bouton « Retour » · pied de page de recherche · en-têtes prénom / nom'],
      ['Aide', 'refonte de la page /help · contacts d’aide (back)'],
    ],
  },
  {
    who: 'Adam',
    title: 'Navigation, pages d’erreur et aide',
    cards: [],
    images: [
      { src: '/assets/captures/adam-aide-page.png', label: 'Page Service d’aide' },
      { src: '/assets/captures/adam-aide-ajouter.png', label: 'Ajout d’un contact d’aide' },
      { src: '/assets/captures/adam-aide-retirer.png', label: 'Retrait d’un contact d’aide' },
    ],
  },
  {
    who: 'Mathis',
    title: 'Permissions, organigramme et notes',
    cards: [
      ['Permissions côté front', 'store de permissions · routes gardées · liens filtrés · contrôles côté back'],
      ['Organigramme', 'organigramme du département : nœuds, liens, tâches, import'],
      ['Notes organisationnelles', 'création · options filtrées (enseignants, vacataires) · back et front'],
      ['Front', 'passage à Tailwind et TypeScript · notifications et dialogues · tests JWT, PDF, MCCC'],
    ],
    gif: {
      title: "L'organigramme du département",
      src: '/assets/gif/organigramme.gif',
      label: 'GIF organigramme (node scripts/gifs.mjs organigramme)',
      caption: 'importer les tâches · les consulter par case · ajouter, relier et déplacer des cases',
      notes: `• L'organigramme du département : chaque case est un rôle (chef de département, direction des études, référents…), avec les personnes qui l'occupent.
• En lecture, un clic sur une case affiche ses tâches. Les tâches sont importées depuis un fichier Excel et rattachées aux cases par mots-clés.
• En modification : on ajoute une case, on la renomme, on choisit les enseignants, on la relie à une autre en glissant une poignée, et on la déplace. « Terminer » enregistre, « Annuler » abandonne tout.`,
    },
  },
  {
    who: 'Anton',
    title: 'CI/CD, MCCC et import/export',
    cards: [
      ['CI/CD', 'GitHub Actions · SonarQube Cloud · JaCoCo · déploiement Docker + nginx sur le VPS'],
      ['MCCC', 'coefficients par compétence (ressources, SAE) · modales · filtres année, semestre, compétence'],
      ['Import / export CSV', 'coefficients · rappels · journal d’amélioration continue'],
      ['Utilisateurs', 'compte créé à la 1re connexion CAS · vue tableau · modification en masse'],
    ],
    capture: {
      title: "Tableau d'amélioration continue",
      src: '/assets/captures/tac.png',
      label: "capture du tableau d'amélioration continue",
      caption: 'observations · filtres origine, thématique, statut · import / export Excel',
      notes: `• Le tableau d'amélioration continue regroupe les observations et dysfonctionnements remontés au département (audits, enquêtes de satisfaction, réclamations…).
• En haut, le décompte par statut : clôturées, en cours, pas d'action engagée, non renseigné.
• On filtre par origine, thématique et statut, et on change le statut directement dans le tableau.
• Import et export Excel, avec un modèle à télécharger pour préparer l'import.`,
    },
  },
  {
    who: 'Alexandre',
    title: 'Refonte graphique et responsive',
    cards: [
      ['Refonte graphique', 'connexion, accueil, en-tête, barre latérale, ressources, RGPD en Tailwind'],
      ['Responsive', 'valeurs absolues remplacées · modales retravaillées'],
      ['Notes organisationnelles', 'consultation, édition et suppression côté front'],
      ['Sauvegarde', 'pages de sauvegarde avec import / export · dialogues de confirmation'],
    ],
  },
  {
    who: 'Alexandre',
    title: 'Design de la page des associations des équipes pédagogiques',
    cards: [
    ],
    images: [
      { src: '/assets/captures/alex_note_orga.png', label: 'Page des associations des équipes pédagogiques' },
      { src: '/assets/captures/alex_note_orga_modal.png', label: 'Modal d’ajout d’une association' },
    ],
  }
];
