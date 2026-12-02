/**
 * Retours individuels sur l'utilisation de l'IA (une diapo par membre).
 * Laisser une chaîne vide '' pour afficher le badge [À COMPLÉTER].
 */
export type IaRetour = {
  who: string;
  /** Outils utilisés (affiché en pastille si renseigné, ex. "Claude Code · Copilot"). */
  outils: string;
  quand: string;
  comment: string;
  pourquoi: string;
  utile: string;
  aRefaire: string;
};

export const IA_RETOURS: IaRetour[] = [
  {
    who: 'Hugo',
    outils: '',
    quand: '',
    comment: '',
    pourquoi: '',
    utile: '',
    aRefaire: '',
  },
  {
    who: 'Adam',
    outils: '',
    quand: '',
    comment: '',
    pourquoi: '',
    utile: '',
    aRefaire: '',
  },
  {
    who: 'Mathis',
    outils: '',
    quand: '',
    comment: '',
    pourquoi: '',
    utile: '',
    aRefaire: '',
  },
  {
    who: 'Anton',
    outils: '',
    quand: '',
    comment: '',
    pourquoi: '',
    utile: '',
    aRefaire: '',
  },
  {
    who: 'Alexandre',
    outils: '',
    quand: '',
    comment: '',
    pourquoi: '',
    utile: '',
    aRefaire: '',
  },
];
