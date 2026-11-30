import { COMMITS_PER_WEEK } from '../data/chiffres';

/**
 * Frise (dates : git + GitHub) et histogramme des commits par semaine.
 * La frise se dessine, les jalons apparaissent un par un, puis les barres montent.
 */
const MILESTONES = [
  { x: 90, date: '03/09', label: 'Reprise', sub: 'code récupéré' },
  { x: 255, date: '14/09', label: 'Organisation', sub: '+ 2 forks' },
  { x: 420, date: '15/10', label: 'CAS', sub: 'PR #58' },
  { x: 585, date: '13/11', label: 'Mise en prod', sub: 'tutorat, stages' },
  { x: 750, date: '25/11', label: 'TAC', sub: 'PR #20' },
  { x: 915, date: '07/12', label: 'Mi-parcours', sub: "aujourd'hui", now: true },
  { x: 1085, date: '?', label: 'Fin', sub: 'à compléter', future: true },
];

export default function Timeline() {
  const lineY = 70;
  const chartTop = 250, chartH = 190, barW = 56, gap = 22, cx0 = 90;
  const max = Math.max(...COMMITS_PER_WEEK.map(([, n]) => n));

  return (
    <svg viewBox="0 0 1152 500" width={1152} height={500} role="img" aria-label="Frise du projet et commits par semaine">
      <g className="fragment custom draw" data-fragment-index={0}>
        <line className="stroke" pathLength={1} x1={20} y1={lineY} x2={1130} y2={lineY} stroke="#4a4845" strokeWidth={4} strokeLinecap="round" />
      </g>
      {MILESTONES.map((m, i) => (
        <g key={m.label} className="fragment rise" data-fragment-index={0}>
          <circle cx={m.x} cy={lineY} r={m.now ? 16 : 11} fill={m.now ? '#d47200' : m.future ? '#fff' : '#b51621'} stroke={m.future ? '#b51621' : '#fff'} strokeWidth={3} strokeDasharray={m.future ? '4 4' : undefined} style={{ transitionDelay: `${i * 0.12}s` }} />
          <text x={m.x} y={lineY - 28} fontSize={24} fontWeight={800} textAnchor="middle" fill={m.now ? '#d47200' : '#1f1e1d'}>{m.date}</text>
          <text x={m.x} y={lineY + 46} fontSize={24} fontWeight={700} textAnchor="middle">{m.label}</text>
          <text x={m.x} y={lineY + 76} fontSize={24} textAnchor="middle" className="t-muted">{m.sub}</text>
        </g>
      ))}

      {/* Histogramme des commits */}
      <g className="fragment grow-y" data-fragment-index={1}>
        <text x={20} y={chartTop - 22} fontSize={24} fontWeight={800}>Commits par semaine (dépôt commun, équipes A + N)</text>
        <line x1={cx0 - 10} y1={chartTop + chartH} x2={cx0 + COMMITS_PER_WEEK.length * (barW + gap)} y2={chartTop + chartH} stroke="#bbb" strokeWidth={2} />
        {COMMITS_PER_WEEK.map(([w, n], i) => {
          const h = (n / max) * chartH;
          const x = cx0 + i * (barW + gap);
          return (
            <g key={w}>
              <rect className="bar" x={x} y={chartTop + chartH - h} width={barW} height={Math.max(h, 0)} rx={4} fill={n === max ? '#b51621' : '#d98a8f'} style={{ transitionDelay: `${i * 0.05}s` }} />
              <text x={x + barW / 2} y={chartTop + chartH + 30} fontSize={24} textAnchor="middle" className="t-muted">{w}</text>
              {(n === max || n === 0 || w === 'S43') && (
                <text x={x + barW / 2} y={chartTop + chartH - h - 10} fontSize={24} fontWeight={800} textAnchor="middle">{n}</text>
              )}
            </g>
          );
        })}
      </g>
    </svg>
  );
}
