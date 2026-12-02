import { Fragment, Slide } from '@revealjs/react';
import { Frame } from '../components/Frame';
import Bars from '../diagrams/Bars';
import Funnel from '../diagrams/Funnel';
import Radar from '../diagrams/Radar';
import { PROJECTS, RADAR } from '../data/chiffres';
import { n } from '../lib/notes';

/** Contenu des trois cartes projet : [clé, points clés, base de données] */
const CANDIDATS = [
  ['xpress', ['Fiches ressources, SAE, compétences', 'Enseignants + heures, récapitulatif', 'CAS · permissions configurables'], 'MariaDB'],
  ['gest', ['IHM agréable et adaptative', 'Code 100 % généré par IA', 'TAC inachevé, peu de contrôles'], 'PostgreSQL'],
  ['sync', ['MCCC, import CSV, export PDF', 'IHM difficile à comprendre', 'Rôles 100 % figés'], 'PostgreSQL'],
] as const;

/** Les trois projets candidats */
function Candidats() {
  return (
    <Slide notes={n`
ORATEUR : Alexandre · 1:30 (cumul 8:00)
• Les trois projets candidats.
• [clic] IUT-Xpress : Vue 3, Spring Boot, MariaDB. Fiches ressources, SAE, compétences, enseignants et heures, récapitulatif, connexion CAS et surtout un système de permissions configurable par fonctionnalité.
• [clic] gest-iut : une interface agréable et adaptative, mais un code entièrement généré par IA, sans tests et sans mise en production. Fonctions inachevées : le TAC n'est pas fini, les notifications ne sont pas vérifiables, et il y a peu de contrôle des saisies.
• [clic] Syncadia : beaucoup de fonctionnalités (import CSV, export PDF, alternances) et des tests, mais une interface difficile à comprendre et des rôles complètement figés.
SOURCES : Comparatif technique des projets.pdf (colonne « Les fonctionnalités », « Ergonomie/IHM »), précision de l'équipe sur gest-iut (100 % IA, aucune mise en prod).
`}>
      <Frame kicker="Pistes envisagées" title="Trois projets candidats" source="comparatif technique (PDF)">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22 }}>
          {CANDIDATS.map(([k, items, db]) => (
            <Fragment key={k} as="div" className="card" animation="fade-up">
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                <span className="dot" style={{ background: PROJECTS[k].color }} />
                <h3 style={{ margin: 0 }}>{PROJECTS[k].name}</h3>
              </div>
              <span className="chip" style={{ marginBottom: 10 }}>{db}</span>
              <ul>{items.map((t) => <li key={t}>{t}</li>)}</ul>
            </Fragment>
          ))}
        </div>
      </Frame>
    </Slide>
  );
}

/** Comparatif chiffré (Sonar, ZAP, tests) */
function Comparatif() {
  return (
    <Slide notes={n`
ORATEUR : Alexandre · 2:00 (cumul 10:00)
On a passé les trois projets aux mêmes outils.
• [clic] SonarQube, nombre total d'issues : 284 pour IUT-Xpress, 124 pour gest-iut, 610 pour Syncadia.
• [clic] Ce qui compte surtout, c'est la gravité : 14 High pour IUT-Xpress, contre 32 High ou pire (dont 2 Blocker) pour gest-iut et 64 (61 High, 3 Blocker) pour Syncadia. IUT-Xpress a le moins d'issues graves.
• [clic] OWASP ZAP : 6 alertes pour IUT-Xpress et gest-iut, aucune élevée. Syncadia : 8, dont 3 moyennes.
• [clic] Les tests : c'est le point faible d'IUT-Xpress, qui n'en avait aucun. Syncadia avait 59 tests, dont 5 en échec, pour 33 % de couverture. On y revient juste après.
SOURCES : Comparatif technique des projets.pdf, colonnes Sécurité, Les tests, QdC. Pour gest-iut, « 32 high (ou pire) » inclut les 2 Blocker.
`}>
      <Frame kicker="Pistes envisagées · comparatif technique" title="Les mêmes outils pour les trois projets" source="comparatif technique (PDF) — SonarQube, OWASP ZAP">
        <Bars />
      </Frame>
    </Slide>
  );
}

/** Synthèse en radar (6 critères) */
function Synthese() {
  return (
    <Slide notes={n`
ORATEUR : Alexandre · 1:00 (cumul 11:00)
• Pour synthétiser, on a noté chaque projet sur 5 pour six critères, à partir du comparatif.
• [clic] Syncadia : 11/30. Seuls les tests le sauvent ; l'ergonomie et la qualité sont très basses.
• [clic] gest-iut : 13/30. Il a la meilleure ergonomie, mais pas de tests et aucune mise en prod.
• [clic] IUT-Xpress : 17/30, le plus équilibré. Son trou, ce sont les tests.
GRILLE (notes/plan.md) :
Fonctionnalités 4/3/3 · Ergonomie 3/4/1 · Sécurité ZAP 4/4/2 · Tests 0/0/2 · Qualité Sonar 3/2/1 · Mise en prod 3/0/2 (ordre : IUT-Xpress / gest-iut / Syncadia).
La BDD n'est pas notée : le comparatif ne juge le modèle que pour IUT-Xpress (MariaDB, MCD complet).
`}>
      <Frame kicker="Pistes envisagées · synthèse" title="Six critères, notés sur 5" source="notes de l'équipe à partir du comparatif">
        <Radar />
      </Frame>
    </Slide>
  );
}

/** Solution retenue : IUT-Xpress */
function Retenu() {
  return (
    <Slide notes={n`
ORATEUR : Alexandre · 1:30 (cumul 12:30)
• [clic] On fait passer les trois projets dans la grille…
• [clic] … gest-iut et Syncadia sont écartés…
• [clic] … et on retient IUT-Xpress, avec ${RADAR.xpress.reduce((a, b) => a + b, 0)}/30.
Pourquoi, en quatre points :
  1. Les permissions configurables par fonctionnalité : exactement ce qu'il faut pour des IUT qui ne s'organisent pas tous pareil. Syncadia avait des rôles figés.
  2. La connexion CAS de l'université, déjà en place.
  3. Un MCD complet sur MariaDB.
  4. Un lancement simple (Docker pour la base) et un rapport ZAP propre.
SOURCES : PDF + grille (notes/plan.md).
`}>
      <Frame kicker="Solution retenue" title="IUT-Xpress : le plus équilibré">
        <Funnel mode="choice" />
      </Frame>
    </Slide>
  );
}

/** 03 · Projets candidats et choix */
export default function Choix() {
  return (
    <>
      <Candidats />
      <Comparatif />
      <Synthese />
      <Retenu />
    </>
  );
}
