import { Slide } from '@revealjs/react';
import { Frame } from '../components/Frame';
import { Media } from '../components/Media';
import { n } from '../lib/notes';

/** 07 · Démonstration (vidéo : scripts/enregistrer-tout.sh) */
export default function Demo() {
  return (
    <Slide notes={n`
ORATEUR : Adam · 3:30 (cumul 27:15)
La vidéo dure 2 min, sans son : on la commente en direct. Des bandeaux numérotés (1 à 9) indiquent chaque étape. Le déroulé minuté et le texte sont dans notes/script_demo.md.
Si la vidéo ne se lance pas : cliquer sur ▶ ; elle est aussi disponible dans export/.
`}>
      <Frame kicker="Démonstration" title="Un scénario de bout en bout">
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <Media src="/assets/video/demo.mp4" label="vidéo de démonstration (2 min)" width={924} height={520} video />
        </div>
      </Frame>
    </Slide>
  );
}
