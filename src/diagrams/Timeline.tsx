/**
 * Frise du projet sur deux lignes (dates : git log du fork IUT-Xpress-A + PR GitHub).
 * 1er clic : septembre → octobre · 2e clic : novembre → mi-parcours.
 * Chaque ligne se dessine, puis ses jalons apparaissent un par un.
 */
type Milestone = { date: string; label: string; sub: string; now?: boolean; future?: boolean };

const ROWS: { title: string; items: Milestone[] }[] = [
  {
    title: 'Septembre – octobre',
    items: [
      { date: '03/09', label: 'Reprise', sub: 'code repris' },
      { date: '14/09', label: 'GitHub', sub: '+ 2 forks' },
      { date: '21/09', label: 'Tailwind', sub: 'front' },
      { date: '02/10', label: '1re fusion', sub: 'PR #1' },
      { date: '05/10', label: 'CI/CD', sub: '+ Sonar' },
      { date: '15/10', label: 'CAS', sub: 'PR #58' },
      { date: '22/10', label: 'Docker', sub: 'compose' },
    ],
  },
  {
    title: 'Novembre – décembre',
    items: [
      { date: '03/11', label: 'MCCC', sub: 'refonte' },
      { date: '12/11', label: 'Notes orga.', sub: 'PR #13' },
      { date: '13/11', label: 'Mise en prod', sub: 'tutorat, stages' },
      { date: '17/11', label: 'Import CSV', sub: 'PR #19' },
      { date: '25/11', label: 'TAC', sub: 'PR #20' },
      { date: '07/12', label: 'Mi-parcours', sub: "aujourd'hui", now: true },
      { date: '?', label: 'Fin', sub: 'à compléter', future: true },
    ],
  },
];

const X0 = 90, STEP = 162, ROW_H = 230, LINE_Y = 92;

export default function Timeline() {
  return (
    <svg viewBox="0 0 1152 440" width={1152} height={440} role="img" aria-label="Frise du projet, de la reprise à la mi-parcours">
      <defs>
        <marker id="tl-arrow" viewBox="0 0 10 10" refX={8} refY={5} markerWidth={7} markerHeight={7} orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill="#4a4845" />
        </marker>
      </defs>
      {ROWS.map((row, r) => {
        const y = r * ROW_H + LINE_Y;
        return (
          <g key={row.title}>
            <g className="fragment custom draw" data-fragment-index={r}>
              <text x={20} y={y - 62} fontSize={24} fontWeight={800} className="t-muted">{row.title}</text>
              <line className="stroke" pathLength={1} x1={20} y1={y} x2={1135} y2={y} stroke="#4a4845" strokeWidth={4} strokeLinecap="round" markerEnd={r === 0 ? 'url(#tl-arrow)' : undefined} />
            </g>
            {row.items.map((m, i) => {
              const x = X0 + i * STEP;
              return (
                <g key={m.label} className="fragment rise" data-fragment-index={r}>
                  <circle cx={x} cy={y} r={m.now ? 16 : 11} fill={m.now ? '#d47200' : m.future ? '#fff' : '#b51621'} stroke={m.future ? '#b51621' : '#fff'} strokeWidth={3} strokeDasharray={m.future ? '4 4' : undefined} style={{ transitionDelay: `${i * 0.1}s` }} />
                  <text x={x} y={y - 26} fontSize={24} fontWeight={800} textAnchor="middle" fill={m.now ? '#d47200' : '#1f1e1d'}>{m.date}</text>
                  <text x={x} y={y + 44} fontSize={24} fontWeight={700} textAnchor="middle">{m.label}</text>
                  <text x={x} y={y + 74} fontSize={24} textAnchor="middle" className="t-muted">{m.sub}</text>
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}
