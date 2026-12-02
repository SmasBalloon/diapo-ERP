import { Slide } from '@revealjs/react';
import { Frame } from '../components/Frame';
import { IA_RETOURS } from '../data/ia';
import { mmss, n } from '../lib/notes';

function IaCard({ title, text, dot, brand = false }: { title: string; text: string; dot: string; brand?: boolean }) {
  return (
    <div className={brand ? 'card brand' : 'card'} style={{ padding: '18px 24px', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
        <span className="dot" style={{ background: dot }} />
        <h3 style={{ margin: 0, fontSize: 28 }}>{title}</h3>
      </div>
      {text ? <p>{text}</p> : <p className="todo">[À COMPLÉTER]</p>}
    </div>
  );
}

/** 06 · Utilisation de l'IA — une diapo par membre (contenu dans src/data/ia.ts) */
export default function IA() {
  return (
    <>
      {IA_RETOURS.map((m, i) => (
        <Slide
          key={m.who}
          notes={n`
ORATEUR : ${m.who} · 0:30 (cumul ${mmss(21 * 60 + 45 + 30 * (i + 1))})
Retour individuel de ${m.who} sur l'utilisation de l'IA :
• Quand · Comment · Pourquoi
• Est-ce utile ? · À refaire ?
[À COMPLÉTER dans src/data/ia.ts]
`}
        >
          <Frame
            kicker={`Utilisation de l'IA · ${m.who}`}
            title={
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 18 }}>
                <span>Retour d'expérience — {m.who}</span>
                {m.outils && <span className="chip brand" style={{ fontWeight: 700 }}>{m.outils}</span>}
              </span>
            }
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20, height: '100%' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, flex: 1 }}>
                <IaCard title="Quand ?" text={m.quand} dot="var(--orange)" />
                <IaCard title="Comment ?" text={m.comment} dot="var(--orange)" />
                <IaCard title="Pourquoi ?" text={m.pourquoi} dot="var(--orange)" />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, flex: 1 }}>
                <IaCard title="Est-ce utile ?" text={m.utile} dot="var(--ok)" />
                <IaCard title="À refaire ?" text={m.aRefaire} dot="var(--brand)" brand />
              </div>
            </div>
          </Frame>
        </Slide>
      ))}
    </>
  );
}
