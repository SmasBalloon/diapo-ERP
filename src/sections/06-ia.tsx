import { Slide } from '@revealjs/react';
import { Frame } from '../components/Frame';
import { IA_RETOURS, type IaTexte } from '../data/ia';
import { mmss, n } from '../lib/notes';

function GeminiIcon() {
  return (
    <svg width={24} height={24} viewBox="0 0 24 24" aria-hidden="true" style={{ flex: 'none', fill: '#8b5cf6' }}>
      <path
        d="M12 0.5C12 6.85 17.15 12 23.5 12C17.15 12 12 17.15 12 23.5C12 17.15 6.85 12 0.5 12C6.85 12 12 6.85 12 0.5Z"
      />
    </svg>
  );
}

function CopilotIcon() {
  return (
    <svg width={24} height={24} viewBox="0 0 24 24" aria-hidden="true" style={{ flex: 'none' }}>
      <defs>
        <linearGradient id="copilot-grad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#00a4ef" />
          <stop offset="50%" stopColor="#7f4fff" />
          <stop offset="100%" stopColor="#ff5c8a" />
        </linearGradient>
      </defs>
      <path
        d="M7.1 3.5c-2.5 0-4.2 2.5-3.3 4.9l3.2 8.8c.5 1.4 1.8 2.3 3.3 2.3h1.3l2.1-5.8-2.9-8a3.4 3.4 0 0 0-3.7-2.2Zm9.8 0c-1.5 0-2.8.9-3.3 2.3l-2.1 5.8 2.9 8h1.3c1.5 0 2.8-.9 3.3-2.3l3.2-8.8c.9-2.4-.8-5-3.3-5h-2Z"
        fill="url(#copilot-grad)"
      />
    </svg>
  );
}

function AntigravityIcon() {
  return (
    <svg width={24} height={24} viewBox="0 0 24 24" aria-hidden="true" style={{ flex: 'none' }}>
      <defs>
        <linearGradient id="ag-grad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#4285f4" />
          <stop offset="40%" stopColor="#34a853" />
          <stop offset="72%" stopColor="#fbbc05" />
          <stop offset="100%" stopColor="#ea4335" />
        </linearGradient>
      </defs>
      <path
        d="M12 2.5C9.9 2.5 8.5 4.4 7.1 7.7L2.6 18.6C2.1 19.8 3.2 21 4.4 20.4C6.8 19.2 9.2 15.8 12 15.8C14.8 15.8 17.2 19.2 19.6 20.4C20.8 21 21.9 19.8 21.4 18.6L16.9 7.7C15.5 4.4 14.1 2.5 12 2.5Z"
        fill="url(#ag-grad)"
      />
    </svg>
  );
}

type BadgeTheme = { bg: string; color: string; border: string };

const PROVIDER_THEME: Record<'anthropic' | 'google' | 'openai' | 'copilot' | 'mistral', BadgeTheme> = {
  anthropic: { bg: '#fbe6e7', color: '#96111a', border: '#f1c4c6' },
  google: { bg: '#ffffff', color: '#1f1e1d', border: 'var(--line-soft)' },
  openai: { bg: '#e6f4ef', color: '#0f5132', border: '#b8dfd0' },
  copilot: { bg: '#eef2f8', color: '#1f2937', border: '#cfd8e6' },
  mistral: { bg: '#fff0dc', color: '#8a4500', border: '#f5cf9b' },
};

type OutilSpec = {
  prefixes: string[];
  theme: BadgeTheme;
  imgSrc?: string;
  icon?: () => React.JSX.Element;
};

/** Logo et couleur associés à un outil selon son éditeur (recherche par préfixe, insensible à la casse). */
const OUTIL_SPECS: OutilSpec[] = [
  { prefixes: ['claude'], theme: PROVIDER_THEME.anthropic, imgSrc: '/assets/logos/claude.svg' },
  { prefixes: ['gemini'], theme: PROVIDER_THEME.google, icon: GeminiIcon },
  { prefixes: ['antigravity'], theme: PROVIDER_THEME.google, icon: AntigravityIcon },
  { prefixes: ['copilot', 'github'], theme: PROVIDER_THEME.copilot, icon: CopilotIcon },
  { prefixes: ['chatgpt', 'openai', 'gpt', 'codex'], theme: PROVIDER_THEME.openai },
  { prefixes: ['mistral', 'le chat'], theme: PROVIDER_THEME.mistral },
];

function OutilBadge({ name }: { name: string }) {
  const lower = name.toLowerCase();
  const spec = OUTIL_SPECS.find((s) => s.prefixes.some((p) => lower.startsWith(p)));
  const Icon = spec?.icon;
  return (
    <span
      className="chip"
      style={{
        fontWeight: 700,
        gap: 10,
        padding: '4px 14px',
        background: spec?.theme.bg ?? 'var(--line-soft)',
        color: spec?.theme.color ?? 'var(--ink)',
        border: `2px solid ${spec?.theme.border ?? 'transparent'}`,
      }}
    >
      {spec?.imgSrc && (
        <img src={spec.imgSrc} alt="" style={{ width: 26, height: 26, margin: 0, border: 0, boxShadow: 'none', background: 'none' }} />
      )}
      {!spec?.imgSrc && Icon && <Icon />}
      {name}
    </span>
  );
}

function IaCard({ title, text, dot, brand = false }: { title: string; text: IaTexte; dot: string; brand?: boolean }) {
  const items = Array.isArray(text) ? text.filter(Boolean) : text ? [text] : [];
  return (
    <div className={brand ? 'card brand' : 'card'} style={{ padding: '16px 22px', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
        <span className="dot" style={{ background: dot }} />
        <h3 style={{ margin: 0, fontSize: 26 }}>{title}</h3>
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

const fmt = (text: IaTexte) => {
  const items = Array.isArray(text) ? text.filter(Boolean) : text ? [text] : [];
  return items.length ? items.join(' · ') : '[À COMPLÉTER]';
};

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
• Quand : ${fmt(m.quand)}
• Comment : ${fmt(m.comment)}
• Pourquoi : ${fmt(m.pourquoi)}
• Est-ce utile ? : ${fmt(m.utile)}
• À refaire ? : ${fmt(m.aRefaire)}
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18, height: '100%' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '0.85fr 1.35fr 1fr', gap: 18, flex: 1.3 }}>
                <IaCard title="Quand ?" text={m.quand} dot="var(--orange)" />
                <IaCard title="Comment ?" text={m.comment} dot="var(--orange)" />
                <IaCard title="Pourquoi ?" text={m.pourquoi} dot="var(--orange)" />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, flex: 0.7 }}>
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
