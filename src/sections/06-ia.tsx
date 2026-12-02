import { Slide } from '@revealjs/react';
import { Frame } from '../components/Frame';
import { IA_RETOURS, type IaTexte } from '../data/ia';
import { mmss, n } from '../lib/notes';

function IaCard({ title, text, dot, brand = false }: { title: string; text: IaTexte; dot: string; brand?: boolean }) {
  const items = Array.isArray(text) ? text.filter(Boolean) : text ? [text] : [];
  return (
    <div className={brand ? 'card brand' : 'card'} style={{ padding: '18px 24px', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
        <span className="dot" style={{ background: dot }} />
        <h3 style={{ margin: 0, fontSize: 28 }}>{title}</h3>
      </div>
      {items.length === 0 ? (
        <p className="todo">[À COMPLÉTER]</p>
      ) : Array.isArray(text) ? (
        <ul style={{ margin: 0, paddingLeft: 24, display: 'flex', flexDirection: 'column', gap: 6 }}>
          {items.map((t) => <li key={t}>{t}</li>)}
        </ul>
      ) : (
        <p>{text}</p>
      )}
    </div>
  );
}

/** Logo associé à un outil (recherche par préfixe du nom, insensible à la casse). */
const LOGOS: [prefix: string, src: string][] = [['claude', '/assets/logos/claude.svg']];
const logoFor = (outil: string) => LOGOS.find(([p]) => outil.toLowerCase().startsWith(p))?.[1];

function OutilBadge({ name }: { name: string }) {
  const logo = logoFor(name);
  return (
    <span className="chip brand" style={{ fontWeight: 700, gap: 10 }}>
      {logo && <img src={logo} alt="" style={{ width: 26, height: 26, margin: 0, border: 0, boxShadow: 'none', background: 'none' }} />}
      {name}
    </span>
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
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                <span>Retour d'expérience — {m.who}</span>
                {m.outils.map((o) => <OutilBadge key={o} name={o} />)}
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
