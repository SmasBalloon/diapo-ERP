import { Deck } from '@revealjs/react';
import RevealNotes from 'reveal.js/plugin/notes';
import 'reveal.js/reveal.css';

import { playSmil } from './lib/playSmil';
import { connectTelecommande } from './lib/telecommande';

// Une section = une partie du sommaire = un fichier dans src/sections/.
// Pour modifier une diapo, ouvrir le fichier de sa partie.
import Ouverture from './sections/00-ouverture'; //    titre · sommaire
import Contexte from './sections/01-contexte'; //      entonnoir 3 projets → 1
import Analyse from './sections/02-analyse'; //        profils · maquettes · CI/CD
import Choix from './sections/03-choix'; //            candidats · comparatif · radar · retenu
import Realisation from './sections/04-realisation'; // faiblesses · reprise · contributions · MCD
import Gestion from './sections/05-gestion'; //        kanban · frise
import IA from './sections/06-ia';
import Demo from './sections/07-demo';
import Fin from './sections/08-bilan'; //              bilan · questions

// Copie de la diapo affichée dans la télécommande (remote.html) : pas de commandes, pas de transitions,
// et jamais le « mode défilement » que reveal.js active sur les petits écrans (il ignore les clics).
const MIRROR = new URLSearchParams(location.search).has('mirror');
const mirrorConfig = MIRROR
  ? { controls: false, progress: false, slideNumber: false, keyboard: false, touch: false, hash: false, transition: 'none', backgroundTransition: 'none', scrollActivationWidth: 0 } as const
  : {};

export default function App() {
  return (
    <Deck
      plugins={[RevealNotes]}
      config={{
        width: 1280,
        height: 720,
        margin: 0,
        hash: true,
        controls: true,
        progress: true,
        slideNumber: 'c/t',
        transition: 'fade',
        backgroundTransition: 'fade',
        center: false,
        showNotes: false,
        pdfSeparateFragments: true,
        navigationMode: 'linear', // → et espace passent aussi par les sous-diapos (↓)
        ...mirrorConfig,
      }}
      onReady={(deck) => {
        // Exposé pour les scripts Playwright (capture, export PDF, vérification)
        (window as unknown as { Reveal: unknown }).Reveal = deck;
        connectTelecommande(deck); // pilotage depuis le téléphone (remote.html)
      }}
      onFragmentShown={(e) => {
        const ev = e as unknown as { fragment?: Element; fragments?: Element[] };
        (ev.fragments ?? [ev.fragment]).forEach(playSmil);
      }}
    >
      <Ouverture />
      <Contexte />
      <Analyse />
      <Choix />
      <Realisation />
      <Gestion />
      <IA />
      <Demo />
      <Fin />
    </Deck>
  );
}
