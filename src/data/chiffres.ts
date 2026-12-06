/**
 * Tous les chiffres affichés dans la présentation, avec leur source.
 * PDF  = « Comparatif technique des projets.pdf »
 * CODE = dépôt SAE-BUT-3-ERP/IUT-Xpress (branche dev), relevé du 30/11/2026
 * ORIG = nbillaud1/sae_erp (état au 03/09/2026, avant reprise)
 * GIT  = historique du fork SAE-BUT-3-ERP/IUT-Xpress-A
 * GH   = GitHub Projects de l'organisation SAE-BUT-3-ERP (30/11/2026)
 * SONAR = capture SonarQube fournie le 30/11/2026 (nouveau code depuis le 07/10/2026)
 * TEST  = relevé Gradle/JaCoCo du 06/12/2026 (964 tests exécutés, 0 échec, 125 fichiers de test, 8 668 / 9 724 lignes couvertes = 89,1 %)
 */

export type ProjectKey = 'xpress' | 'gest' | 'sync';

export const PROJECTS: Record<ProjectKey, { name: string; color: string; stack: string }> = {
  xpress: { name: 'IUT-Xpress', color: '#b51621', stack: 'Vue 3 · Spring Boot · MariaDB' },
  gest: { name: 'gest-iut', color: '#2a7bd0', stack: 'PostgreSQL' },
  sync: { name: 'Syncadia', color: '#5e9c2a', stack: 'Vue 3 · Spring Boot · PostgreSQL' },
};

export const ORDER: ProjectKey[] = ['xpress', 'gest', 'sync'];

/** PDF — colonnes Sécurité, Tests, QdC */
export const METRICS = [
  {
    id: 'sonar',
    title: 'Issues SonarQube (total)',
    better: 'moins = mieux',
    values: { xpress: 284, gest: 124, sync: 610 },
    notes: { xpress: '', gest: '', sync: '' },
  },
  {
    id: 'high',
    title: 'Issues High ou pire',
    better: 'moins = mieux',
    values: { xpress: 14, gest: 32, sync: 64 },
    notes: { xpress: '', gest: 'dont 2 Blocker', sync: 'dont 3 Blocker' },
  },
  {
    id: 'zap',
    title: 'Alertes OWASP ZAP',
    better: 'moins = mieux',
    values: { xpress: 6, gest: 6, sync: 8 },
    notes: { xpress: 'aucune élevée', gest: 'aucune élevée', sync: 'dont 3 moyennes' },
  },
  {
    id: 'tests',
    title: 'Tests unitaires',
    better: 'plus = mieux',
    values: { xpress: 0, gest: 0, sync: 59 },
    notes: { xpress: 'aucun', gest: 'aucun trouvé', sync: '5 échecs, 33 %' },
  },
] as const;

/** Grille validée le 30/11 (notes/plan.md) — 6 critères sur 5, BDD retirée */
export const RADAR_AXES = ['Fonctionnalités', 'Ergonomie', 'Sécurité (ZAP)', 'Tests', 'Qualité (Sonar)', 'Mise en prod'];
export const RADAR: Record<ProjectKey, number[]> = {
  xpress: [4, 3, 4, 0, 3, 3],
  gest: [3, 4, 4, 0, 2, 0],
  sync: [3, 1, 2, 2, 1, 2],
};

/** CODE vs ORIG */
export const EVOLUTION = {
  javaLinesBefore: 6909,
  javaLinesNow: 21530,
  testFilesBefore: 1,
  testFilesNow: 125,
  testsBefore: 1,
  testsNow: 964,
  entitiesBefore: 22,
  entitiesNow: 46,
  controllersBefore: 13,
  controllersNow: 32,
  vueBefore: 51,
  vueNow: 101,
  preAuthorize: 118,
  permissions: 17,
};

export const SONAR_NOW = { newIssues: 102, coverage: '89,1 %', duplication: '0,43 %', hotspots: 0, since: '07/10/2026' };

/** GIT — commits par semaine ISO, fork A (équipes A + N, historique commun), depuis le 01/09/2026 */
export const COMMITS_PER_WEEK: [string, number][] = [
  ['S36', 2], ['S37', 6], ['S38', 5], ['S39', 18], ['S40', 28], ['S41', 62], ['S42', 59],
  ['S43', 138], ['S44', 0], ['S45', 188], ['S46', 236], ['S47', 10], ['S48', 4],
];

/** GH — tableau Kanban de l'équipe A (« ERP-Alexandre ») et tableau commun */
export const KANBAN_A = [
  { col: 'Backlog', n: 4 },
  { col: 'Ready', n: 3 },
  { col: 'In progress', n: 2 },
  { col: 'In review', n: 4 },
  { col: 'Done', n: 51 },
];
export const KANBAN_COMMON = { total: 245, done: 174 };
export const ISSUES_COMMON = { open: 94, closed: 156 };
