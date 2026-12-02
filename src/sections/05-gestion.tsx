import { Slide } from '@revealjs/react';
import { Frame } from '../components/Frame';
import Kanban from '../diagrams/Kanban';
import Timeline from '../diagrams/Timeline';
import { n } from '../lib/notes';

/** Kanban, forks et pull requests */
function Organisation() {
  return (
    <Slide notes={n`
ORATEUR : Mathis · 1:30 (cumul 20:45)
• On travaille en Kanban sur GitHub Projects : Backlog, Ready, In progress, In review, Done.
• [clic] Sur le tableau de l'équipe A : 64 cartes, dont 51 terminées. Il reste 2 cartes en cours, 4 en review, et 7 en attente (Ready et Backlog).
• [clic] Chaque équipe travaille dans son fork, puis ouvre une pull request vers le dépôt commun. Le tableau commun aux deux équipes compte 245 cartes, dont 174 terminées. On fait un rapport d'avancement chaque semaine.
[À COMPLÉTER : outil de communication, fréquence des réunions, rôles dans l'équipe]
SOURCES : GitHub Projects SAE-BUT-3-ERP « ERP-Alexandre » et « IUT'Xpress Project » (30/11/2026) ; PR des forks.
`}>
      <Frame kicker="Gestion de projet" title="Kanban, forks et pull requests" source="GitHub Projects, 30/11/2026">
        <Kanban />
      </Frame>
    </Slide>
  );
}

/** Frise du projet */
function Planning() {
  return (
    <Slide notes={n`
ORATEUR : Mathis · 1:00 (cumul 21:45)
• [clic] Septembre – octobre, la mise en place : reprise du code le 3/09, organisation GitHub et forks le 14, passage du front à Tailwind le 21, première fusion dans le dépôt commun le 2/10 (import/export CSV, parcours), CI/CD avec Sonar le 5, connexion CAS fusionnée le 15 (PR #58), docker compose le 22.
• [clic] Novembre, les fonctionnalités : refonte de la MCCC le 3/11, notes organisationnelles le 12 (PR #13), mise en production du tutorat et des stages le 13, import/export CSV le 17 (PR #19), TAC le 25 (PR #20). Aujourd'hui, la mi-parcours ; la date de fin reste à fixer.
[À COMPLÉTER : planning prévu au départ, pour comparer prévu / réel · date de fin]
SOURCES : git log du fork IUT-Xpress-A (1er commit ou fusion de chaque sujet, équipes A + N) ; dates des PR GitHub. Docker : docker-compose.yml ajouté le 22/10 (nginx dès le 07/10).
`}>
      <Frame kicker="Gestion de projet" title="Planning réel" source="historique git, PR GitHub">
        <Timeline />
      </Frame>
    </Slide>
  );
}

/** 05 · Gestion de projet */
export default function Gestion() {
  return (
    <>
      <Organisation />
      <Planning />
    </>
  );
}
