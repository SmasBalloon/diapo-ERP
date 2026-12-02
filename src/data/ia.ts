/**
 * Retours individuels sur l'utilisation de l'IA (une diapo par membre).
 * Laisser une chaîne vide '' pour afficher le badge [À COMPLÉTER].
 * Un tableau de chaînes est affiché en liste à puces.
 */
export type IaTexte = string | string[];

export type IaRetour = {
  who: string;
  /** Outils utilisés, un badge par outil (logo affiché si connu, cf. LOGOS dans 06-ia.tsx). */
  outils: string[];
  quand: IaTexte;
  comment: IaTexte;
  pourquoi: IaTexte;
  utile: IaTexte;
  aRefaire: IaTexte;
};

export const IA_RETOURS: IaRetour[] = [
  {
    who: 'Hugo',
    outils: [],
    quand: '',
    comment: '',
    pourquoi: '',
    utile: '',
    aRefaire: '',
  },
  {
    who: 'Adam',
    outils: [],
    quand: '',
    comment: '',
    pourquoi: '',
    utile: '',
    aRefaire: '',
  },
  {
    who: 'Mathis',
    outils: [],
    quand: '',
    comment: '',
    pourquoi: '',
    utile: '',
    aRefaire: '',
  },
  {
    who: 'Anton',
    outils: ['Claude Opus 5.5', 'Claude Design'],
    quand: ['Reprise du projet', 'Écriture des tests', 'Développement des CRUD', 'Maquettes'],
    comment: ['Claude Opus 5.5 pour le développement', 'Claude Design pour les maquettes'],
    pourquoi: ['Comprendre le projet plus vite', 'Prendre en main les nouvelles technologies'],
    utile: ['Oui, gros gain de temps', 'Relecture et refactoring indispensables'],
    aRefaire: ['Fournir tout le contexte du projet en détailles', 'Décrire le design système'],
  },
  {
    who: 'Alexandre',
    outils: [],
    quand: '',
    comment: '',
    pourquoi: '',
    utile: '',
    aRefaire: '',
  },
];
