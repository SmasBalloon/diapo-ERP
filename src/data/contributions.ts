/** Ajouts de chaque membre de l'équipe A, pré-remplis depuis les commits du fork (à valider par chacun). */
export const CONTRIBUTIONS: { who: string; title: string; cards: [string, string][] }[] = [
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
      ['Pages d’erreur', '404 et 403 redessinées · redirection automatique vers l’accueil'],
      ['Aide', 'refonte de la page /help · contacts d’aide (back)'],
      ['Navigation', 'bouton « Retour » · pied de page de recherche · en-têtes prénom / nom'],
      ['Tests du back', 'RoleService · RankService · CourseHoursService · CriticalConcept'],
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
];
