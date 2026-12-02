import { Slide } from '@revealjs/react';
import { Frame } from '../components/Frame';
import Funnel from '../diagrams/Funnel';
import { n } from '../lib/notes';

/** 01 · Contexte : entonnoir 3 projets → 1 */
export default function Contexte() {
  return (
    <Slide notes={n`
ORATEUR : Hugo · 2:15 (cumul 3:00)
• Le besoin : l'IUT gère aujourd'hui les fiches ressources, les MCCC (heures, enseignants, SAE, compétences) et les droits des utilisateurs avec des outils dispersés. L'objectif de la SAE est un ERP unique pour ça.
• [clic ×3] Point de départ : on ne part pas de zéro. Trois projets d'étudiants existaient déjà : IUT-Xpress, gest-iut et Syncadia.
• [clic] Notre première tâche a été de les départager avec une grille de critères…
• [clic] … pour n'en garder qu'un, qu'on fait évoluer.
• Particularité : deux équipes de cinq (A et N) travaillent sur le même produit, chacune dans son fork, avec des fusions régulières dans un dépôt commun. Aujourd'hui, c'est l'équipe A qui présente.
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
