import type { ReactNode } from 'react';

/** Diapo pleine page sur le dégradé de la marque (titre, questions). */
export function Hero({ kicker, title, children }: { kicker: string; title: string; children?: ReactNode }) {
  return (
    <div className="hero">
      <div className="kicker">{kicker}</div>
      <h1>{title}</h1>
      {children}
    </div>
  );
}
