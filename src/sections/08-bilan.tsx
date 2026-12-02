import { Slide } from '@revealjs/react';
import { Card } from '../components/Card';
import { Frame } from '../components/Frame';
import { Hero } from '../components/Hero';
import { Media } from '../components/Media';
import { EVOLUTION, ISSUES_COMMON, SONAR_NOW } from '../data/chiffres';
import { n } from '../lib/notes';

const STATUT = { style: { padding: '12px 20px' }, titleStyle: { fontSize: 28 } };

/** Fait / en cours / à faire */
function Bilan() {
  return (
    <Slide notes={n`
ORATEUR : Anton · 1:30 (cumul 28:45)
• Fait : la connexion CAS en production, le système de permissions côté front, une grosse refonte du front, les notes organisationnelles, l'import et l'export CSV, et ${EVOLUTION.testsNow} tests côté back avec les deux équipes.
• En cours : responsive, nettoyage Sonar, import/export de toutes les données, TAC.
• À faire : faire passer la quality gate Sonar (${SONAR_NOW.newIssues} issues), écrire les premiers tests front, et durcir la transmission du jeton CAS (aujourd'hui passé dans l'URL puis dans un cookie posé par le front). Il reste ${ISSUES_COMMON.open} issues ouvertes sur le dépôt commun.
« Merci, nous sommes prêts pour vos questions. »
SOURCES : PR du fork A, GitHub Projects (statuts), capture Sonar, gh issue list (30/11).
`}>
      <Frame kicker="Bilan à mi-parcours" title="Où on en est, et la suite">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 560px', gap: 26, alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <Card reveal tone="done" title="Fait" {...STATUT}>
              CAS en prod · permissions côté front · refonte du front · notes organisationnelles · import/export CSV
            </Card>
            <Card reveal tone="doing" title="En cours" {...STATUT}>
              responsive · nettoyage Sonar · import/export de tout · TAC
            </Card>
            <Card reveal tone="todo" title="À faire" {...STATUT}>
              <p>quality gate Sonar · tests du front · jeton CAS plus sûr · {ISSUES_COMMON.open} issues ouvertes · Réparer la déconnexion CAS</p>
            </Card>
          </div>
          <div>
            <Media src="/assets/gif/utilisateur-theme.gif" label="GIF création d'utilisateur + thème sombre" width={560} height={315} />
            <p className="small muted" style={{ marginTop: 8 }}>Ergonomie retravaillée : modales, thème sombre</p>
          </div>
        </div>
      </Frame>
    </Slide>
  );
}

/** Questions */
function Questions() {
  return (
    <Slide notes={n`
TOUS · 20 min de questions. Réponses préparées : notes/questions_jury.md
`}>
      <Hero kicker="Merci de votre attention" title="Questions">
        <p className="subtitle" style={{ marginTop: 30 }}>Équipe A · IUT-Xpress · github.com/SAE-BUT-3-ERP</p>
      </Hero>
    </Slide>
  );
}

/** 08 · Ce qui reste */
export default function Fin() {
  return (
    <>
      <Bilan />
      <Questions />
    </>
  );
}
