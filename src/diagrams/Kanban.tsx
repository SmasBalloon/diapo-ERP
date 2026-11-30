import { KANBAN_A } from '../data/chiffres';

/**
 * Tableau Kanban de l'équipe A (GitHub Projects « ERP-Alexandre », 64 cartes, 30/11/2026)
 * + flux fork → PR → dépôt commun.
 */
export default function Kanban() {
  const colW = 210, gap = 14, x0 = 0;
  return (
    <svg viewBox="0 0 1152 470" width={1152} height={470} role="img" aria-label="Tableau Kanban de l'équipe et flux de fusion">
      {/* Colonnes */}
      {KANBAN_A.map((c, i) => {
        const x = x0 + i * (colW + gap);
        const done = c.col === 'Done';
        const shown = Math.min(c.n, done ? 9 : c.n);
        return (
          <g key={c.col}>
            <rect x={x} y={0} width={colW} height={300} rx={14} fill={done ? '#e6f2e7' : '#fff'} stroke={done ? '#2e7d32' : '#ebe8e1'} strokeWidth={2} />
            <text x={x + 16} y={36} fontSize={24} fontWeight={800}>{c.col}</text>
            <text x={x + colW - 16} y={36} fontSize={26} fontWeight={800} textAnchor="end" fill={done ? '#1b5e20' : '#4a4845'}>{c.n}</text>
            <g className={done ? 'fragment custom kanban-fill' : ''} data-fragment-index={done ? 0 : undefined}>
              {Array.from({ length: shown }, (_, k) => {
                const cols = done ? 3 : 1;
                const cw = done ? 56 : colW - 32;
                const cx = x + 16 + (k % cols) * (cw + 9);
                const cy = 56 + Math.floor(k / cols) * (done ? 58 : 50);
                return <rect key={k} className="kcard" x={cx} y={cy} width={cw} height={done ? 48 : 40} rx={8} fill={done ? '#2e7d32' : '#f1eee8'} stroke={done ? 'none' : '#d9d5cc'} style={{ transitionDelay: `${k * 0.04}s` }} />;
              })}
            </g>
            {done && <text className="fragment" data-fragment-index={0} x={x + colW / 2} y={276} fontSize={24} fontWeight={700} textAnchor="middle" fill="#1b5e20">… 51 cartes</text>}
          </g>
        );
      })}

      {/* Flux de fusion */}
      <g className="fragment rise" data-fragment-index={1}>
        <rect x={0} y={330} width={270} height={64} rx={12} fill="#fbe6e7" stroke="#b51621" strokeWidth={2} />
        <text x={135} y={372} fontSize={26} fontWeight={800} textAnchor="middle" fill="#96111a">IUT-Xpress-A</text>
        <rect x={0} y={404} width={270} height={64} rx={12} fill="#efede8" stroke="#4a4845" strokeWidth={2} />
        <text x={135} y={446} fontSize={26} fontWeight={800} textAnchor="middle">IUT-Xpress-N</text>
        <path d="M 272 362 C 360 362, 360 400, 446 400" fill="none" stroke="#b51621" strokeWidth={4} className="flowing" />
        <path d="M 272 436 C 360 436, 360 400, 446 400" fill="none" stroke="#4a4845" strokeWidth={4} className="flowing" />
        <text x={318} y={352} fontSize={24} fontWeight={800} className="halo" fill="#4a4845">PR</text>
        <rect x={450} y={366} width={300} height={68} rx={12} fill="#1f1e1d" />
        <text x={600} y={409} fontSize={26} fontWeight={800} textAnchor="middle" className="t-white">IUT-Xpress (commun)</text>
        <text x={790} y={392} fontSize={24} fontWeight={700}>245 cartes · 174 Done</text>
        <text x={790} y={424} fontSize={24} className="t-muted">rapport chaque semaine</text>
      </g>
    </svg>
  );
}
