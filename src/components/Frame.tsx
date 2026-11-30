import { useState, type ReactNode } from 'react';

/** Mise en page standard d'une diapo de contenu. */
export function Frame({ kicker, title, children, source }: { kicker: string; title: ReactNode; children: ReactNode; source?: string }) {
  return (
    <div className="frame">
      <div className="kicker">{kicker}</div>
      <h2>{title}</h2>
      <div className="body">{children}</div>
      {source && <div className="source">Source : {source}</div>}
    </div>
  );
}

/**
 * GIF ou vidéo de l'application. Si le fichier n'existe pas encore,
 * affiche un emplacement réservé jaune (visible, à ne pas oublier).
 */
export function Media({ src, label, width, height, video = false }: { src: string; label: string; width: number; height: number; video?: boolean }) {
  const [missing, setMissing] = useState(false);
  if (missing) {
    return (
      <div className="placeholder-media" style={{ width, height }}>
        <div>[À PRODUIRE : {label}]</div>
        <div className="mono" style={{ fontWeight: 400 }}>{src}</div>
      </div>
    );
  }
  return video ? (
    <video className="media" src={src} width={width} height={height} controls muted playsInline preload="auto" data-autoplay onError={() => setMissing(true)} style={{ objectFit: 'contain', background: '#000' }} />
  ) : (
    <img className="media" src={src} alt={label} width={width} height={height} onError={() => setMissing(true)} style={{ objectFit: 'contain' }} />
  );
}
