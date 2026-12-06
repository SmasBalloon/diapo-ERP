import { Slide } from '@revealjs/react';
import { Frame } from '../components/Frame';
import Funnel from '../diagrams/Funnel';
import { n } from '../lib/notes';

/** 01 · Contexte : entonnoir 3 projets → 1 */
export default function Contexte() {
  return (
    <Slide notes={n`
ORATEUR : Hugo · 2:15 (cumul 3:00)
- Besoin : centraliser dans un ERP unique (fiches ressources, MCCC, heures, enseignants, SAE, compétences, droits)
- [clic ×3] Reprise de l'existant : 3 projets candidats (IUT-Xpress, gest-iut, Syncadia)
- [clic] Comparaison sur grille de critères
- [clic] Choix d'un seul projet à faire évoluer
- Organisation : 2 équipes de 5 (A et N), forks séparés + fusions dans le dépôt commun (ici : équipe A)
SOURCES : sujet SAE ; dépôts SAE-BUT-3-ERP (IUT-Xpress, IUT-Xpress-A, IUT-Xpress-N).
`}>
      <Frame kicker="Contexte" title="Un ERP pour l'IUT, à partir de l'existant">
        <div style={{ display: 'flex', gap: 14, marginBottom: 16, alignItems: 'center' }}>
        </div>
        <Funnel mode="context" />
      </Frame>
    </Slide>
  );
}
