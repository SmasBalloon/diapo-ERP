import type { ReactNode } from 'react';

/** Mise en page standard d'une diapo de contenu : sur-titre, titre, contenu. */
export function Frame({ kicker, title, children }: { kicker: string; title: ReactNode; children: ReactNode }) {
  return (
    <div className="frame">
      <div className="kicker">{kicker}</div>
      <h2>{title}</h2>
      <div className="body">{children}</div>
    </div>
  );
}
