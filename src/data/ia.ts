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
    utile: ['Oui, gros gain de temps'],
    aRefaire: ["Antigravity dès le début (pour s'adapter au code existant de lui-même)"],
  },
  {
    who: 'Adam',
    outils: ['Copilot', 'Gemini'],
    quand: ['Documentation', 'Problèmes complexes', 'Tâches simples et répétitives', 'Explicitation'],
    comment: ['Github Copilot, pour déléguer', 'Microsoft Copilot, pour se documenter', 'Gemini web, pour resoudre des problèmes complexes'],
    pourquoi: ['Monter en compétence','Peu de confiance' , 'Gagner du temps', 'Aider à la compréhension'],
    utile: ['Oui, si utilisation calculée et réfléchie'],
    aRefaire: ['Oui, pour monter en compétence', 'Non, pour gagner du temps'],
  },
  {
    who: 'Mathis',
    outils: ['Claude Opus 5.5', 'Claude Design'],
    quand: ['Maquettes', 'Refactoring Frontend'],
    comment: ['Claude Opus 5.5 pour le développement', 'Claude Design pour les maquettes', 'Claude CLI'],
    pourquoi: ['Gains de temps', 'Relecture et refactoring indispensables', 'Failles de sécurité sur le code généré'],
    utile: ['Oui, gros gain de temps'],
    aRefaire: ['Complètement'],
  },
  {
    who: 'Anton',
    outils: ['Claude Opus 5.5', 'Claude Design'],
    quand: ['Reprise du projet', 'Écriture des tests', 'Développement des CRUD', 'Maquettes'],
    comment: ['Claude Opus 5.5 pour le développement', 'Claude Design pour les maquettes'],
    pourquoi: ['Comprendre le projet plus vite', 'Prendre en main les nouvelles technologies'],
    utile: ['Oui, gros gain de temps', 'Relecture et refactoring indispensables'],
    aRefaire: ['Fournir tout le contexte du projet en détail', 'Décrire le design system'],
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
