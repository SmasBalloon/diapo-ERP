import type { ReactNode } from 'react';

/** Mise en page standard d'une diapo de contenu : sur-titre, titre, contenu, source en bas. */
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
