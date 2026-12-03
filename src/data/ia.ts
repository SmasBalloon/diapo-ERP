/**
 * Retours individuels sur l'utilisation de l'IA (une diapo par membre).
 * Laisser une chaîne vide '' ou un tableau vide [] pour afficher le badge [À COMPLÉTER].
 * Un tableau de chaînes est affiché en liste à puces.
 */
export type IaTexte = string | string[];

export type IaRetour = {
  who: string;
  /** Outils utilisés, un badge par outil (logo affiché si connu : Claude, Gemini, Antigravity). */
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
    outils: ['Antigravity', 'Gemini'],
    quand: ['Tests unitaires', 'Documentation', 'Refactoring', 'CRUD simples'],
    comment: [
      'Interface web · Antigravity',
      'Gemini 3.8 Flash · 3 Pro · 4 Hydrogen · 4 Neon',
      'Relecture systématique du code',
      'Tests : 1re version à la main → complétion IA',
    ],
    pourquoi: [
      'Gain de temps (code sans logique métier lourde)',
      'Éviter de se perdre dans les docs',
    ],
    utile: ['Oui'],
    aRefaire: ['Antigravity dès le début (contexte plus large)'],
  },
  {
    who: 'Adam',
    outils: [],
    quand: [],
    comment: [],
    pourquoi: [],
    utile: [],
    aRefaire: [],
  },
  {
    who: 'Mathis',
    outils: ['Claude Opus 5.5', 'Claude Design'],
    quand: ['maquettes', 'Refactoring Frontend'],
    comment: ['Claude Opus 5.5 pour le développement', 'Claude Design pour les maquettes', 'Claude CLI'],
    pourquoi: ['Gains de temps', 'Relecture et refactoring indispensables', 'Fail de sécurité sur le code généré'],
    utile: ['Oui, gros gain de temps'],
    aRefaire: ['Completement'],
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
    outils: ['Claude Sonnet 5.5'],
    quand: ['Reprise du projet', 'CRUD'],
    comment: ['Claude Sonnet 5.5 pour le développement accéléré des CRUD', 'Relecture systématique du code généré'],
    pourquoi: ['Gains de temps', 'Relecture et refactoring indispensables surtout pour le CSS'],
    utile: ['Oui, gros gain de temps'],
    aRefaire: ['Bien sûr car cela est devenu un outil indispensable'],
  },
];
