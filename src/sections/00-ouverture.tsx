import { Slide } from '@revealjs/react';
import { Frame } from '../components/Frame';
import { Hero } from '../components/Hero';
import { SOMMAIRE } from '../data/sommaire';
import { n } from '../lib/notes';

/** Titre */
function Titre() {
  return (
    <Slide notes={n`
ORATEUR : Hugo · 0:15 (cumul 0:15)
« Bonjour. Nous sommes l'équipe A du projet IUT-Xpress : Mathis, Anton, Hugo, Adam et Alexandre. Nous allons vous présenter où nous en sommes à mi-parcours de la SAE ERP. »
`}>
      <Hero kicker="SAE · BUT Informatique 3 · Soutenance de mi-parcours" title="IUT-Xpress">
        <h3 style={{ marginTop: 14, fontWeight: 600 }}>L'ERP de gestion pédagogique de l'IUT</h3>
        <p className="subtitle" style={{ marginTop: 48 }}>Équipe A : Mathis · Anton · Hugo · Adam · Alexandre</p>
        <p className="subtitle">IUT du Limousin · lundi 7 décembre 2026</p>
      </Hero>
    </Slide>
  );
}

/** Sommaire (contenu dans src/data/sommaire.ts) */
function Sommaire() {
  return (
    <Slide notes={n`
ORATEUR : Hugo · 0:30 (cumul 0:45)
« Voici notre déroulé : le contexte, l'analyse du besoin, les trois projets qu'on a comparés et celui qu'on a retenu, ce qu'on en a fait, notre organisation, la place de l'IA, une démonstration, puis ce qui reste à faire. Chacun présentera sa partie. »
`}>
      <Frame kicker="Sommaire" title="Notre déroulé">
        <ol className="toc">
          {SOMMAIRE.map(([part, detail], i) => (
            <li key={part}>
              <span className="toc-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="toc-part">{part}</span>
              <span className="toc-who">{detail}</span>
            </li>
          ))}
        </ol>
      </Frame>
    </Slide>
  );
}

export default function Ouverture() {
  return (
    <>
      <Titre />
      <Sommaire />
    </>
  );
}
