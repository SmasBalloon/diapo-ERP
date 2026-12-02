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

/** Frise et activité */
function Planning() {
  return (
    <Slide notes={n`
ORATEUR : Mathis · 1:00 (cumul 21:45)
• [clic] La frise : on a repris le code le 3 septembre, créé l'organisation GitHub le 14, fusionné la connexion CAS mi-octobre, mis en production le tutorat et les stages le 13 novembre, et le TAC le 25.
• [clic] L'activité monte fortement à partir d'octobre. Le pic de 236 commits correspond à la semaine de la mise en production. La semaine 44, sans aucun commit, correspond à [À COMPLÉTER : vacances ?]. On ne lit pas ces chiffres comme un classement : un commit ne vaut pas un autre.
[À COMPLÉTER : planning prévu au départ, pour comparer prévu / réel]
SOURCES : git log du fork IUT-Xpress-A (commits par semaine ISO depuis le 01/09/2026) ; dates des PR GitHub.
`}>
      <Frame kicker="Gestion de projet" title="Planning réel et activité" source="historique git, PR GitHub">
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
