import { Slide } from '@revealjs/react';
import { Card } from '../components/Card';
import { Frame } from '../components/Frame';
import { PROJECTS } from '../data/chiffres';
import { n } from '../lib/notes';

/** 06 · Utilisation de l'IA */
export default function IA() {
  return (
    <Slide notes={n`
ORATEURS : Tous · 2:00 (cumul 23:45)
[À COMPLÉTER : consignes à venir — quand, comment, pourquoi, utilité, à refaire ?]
• Le lien avec le comparatif : gest-iut a été entièrement généré par IA. Résultat : une belle interface, mais pas de tests, pas de mise en production et des fonctions inachevées. C'est une des raisons pour lesquelles on ne l'a pas retenu.
• Cette présentation a été préparée avec Claude Code : analyse du dépôt, diagrammes, enregistrements. Nous avons vérifié nous-mêmes chaque chiffre affiché, à partir du comparatif, du code et de git.
`}>
      <Frame kicker="Utilisation de l'IA" title="L'IA dans le projet">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <Card title="Quand · comment · pourquoi"><p className="todo">[À COMPLÉTER]</p></Card>
          <Card title="Utile ? À refaire ?"><p className="todo">[À COMPLÉTER]</p></Card>
          <Card reveal title="Leçon du comparatif" style={{ borderColor: PROJECTS.gest.color }}>
            gest-iut : code 100 % IA → aucun test, aucune mise en prod
          </Card>
          <Card reveal title="Cette présentation">
            préparée avec Claude Code, chiffres vérifiés par l'équipe
          </Card>
        </div>
      </Frame>
    </Slide>
  );
}
