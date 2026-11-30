import { ORDER, PROJECTS, RADAR, RADAR_AXES } from '../data/chiffres';

/**
 * Entonnoir « 3 projets → grille de critères → 1 projet retenu ».
 * mode="context" : diapo Contexte (les projets apparaissent, la suite reste en « ? »)
 * mode="choice"  : diapo Solution retenue (grille, élimination, choix)
 */
export default function Funnel({ mode }: { mode: 'context' | 'choice' }) {
  const W = 1152;
  const cardY = [20, 170, 320];
  const totals = Object.fromEntries(ORDER.map((k) => [k, RADAR[k].reduce((a, b) => a + b, 0)]));
  const choice = mode === 'choice';

  return (
    <svg viewBox={`0 0 ${W} 450`} width={W} height={450} role="img" aria-label="Trois projets passent par une grille de critères, un seul est retenu">
      <defs>
        <marker id={`arrow-${mode}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#4a4845" />
        </marker>
      </defs>

      {/* Les trois projets */}
      {ORDER.map((k, i) => {
        const p = PROJECTS[k];
        const eliminated = choice && k !== 'xpress';
        return (
          <g key={k} className={choice ? '' : 'fragment rise'} data-fragment-index={choice ? undefined : i}>
            <g style={{ transition: 'opacity .6s' }} className={eliminated ? 'fragment custom fade-elim' : ''} data-fragment-index={eliminated ? 1 : undefined}>
              <rect x={0} y={cardY[i]} width={330} height={110} rx={16} fill="#fff" stroke={p.color} strokeWidth={3} />
              <rect x={0} y={cardY[i]} width={14} height={110} rx={7} fill={p.color} />
              <text x={34} y={cardY[i] + 48} fontSize={34} fontWeight={800}>{p.name}</text>
              <text x={34} y={cardY[i] + 86} fontSize={24} className="t-muted">
                {choice ? `${totals[k]} / 30 points` : k === 'gest' ? 'code 100 % IA' : p.stack.split(' · ')[0] + ' · Spring Boot'}
              </text>
            </g>
          </g>
        );
      })}

      {/* Flèches vers la grille */}
      <g className="fragment draw" data-fragment-index={choice ? 0 : 3}>
        {cardY.map((y, i) => (
          <path key={i} className="stroke" pathLength={1} d={`M340 ${y + 55} C 400 ${y + 55}, 400 225, 452 225`} fill="none" stroke="#4a4845" strokeWidth={3} markerEnd={`url(#arrow-${mode})`} />
        ))}
      </g>

      {/* Grille de critères */}
      <g className="fragment rise" data-fragment-index={choice ? 0 : 3}>
        <rect x={460} y={20} width={300} height={410} rx={18} fill="#fff" stroke="#d9d5cc" strokeWidth={2} />
        <text x={610} y={66} fontSize={28} fontWeight={800} textAnchor="middle">Grille</text>
        {choice ? (
          RADAR_AXES.map((a, i) => (
            <text key={a} x={486} y={118 + i * 50} fontSize={24}>
              <tspan fill="#d47200" fontWeight={800}>✓ </tspan>{a}
            </text>
          ))
        ) : (
          <>
            <text x={610} y={200} fontSize={96} fontWeight={800} textAnchor="middle" fill="#d47200">?</text>
            <text x={610} y={270} fontSize={24} textAnchor="middle" className="t-muted">critères fonctionnels</text>
            <text x={610} y={304} fontSize={24} textAnchor="middle" className="t-muted">et techniques</text>
          </>
        )}
      </g>

      {/* Sortie : un seul projet */}
      <g className="fragment draw" data-fragment-index={choice ? 2 : 4}>
        <path className="stroke" pathLength={1} d="M770 225 L 842 225" fill="none" stroke="#4a4845" strokeWidth={3} markerEnd={`url(#arrow-${mode})`} />
      </g>
      <g className="fragment rise" data-fragment-index={choice ? 2 : 4}>
        {choice ? (
          <>
            <rect x={852} y={120} width={300} height={210} rx={20} fill="#b51621" />
            <text x={1002} y={176} fontSize={24} textAnchor="middle" className="t-white" fontWeight={700}>projet retenu</text>
            <text x={1002} y={232} fontSize={40} textAnchor="middle" className="t-white" fontWeight={800}>IUT-Xpress</text>
            <text x={1002} y={286} fontSize={26} textAnchor="middle" className="t-white">{totals.xpress} / 30</text>
          </>
        ) : (
          <>
            <rect x={852} y={120} width={300} height={210} rx={20} fill="#fff" stroke="#b51621" strokeWidth={3} strokeDasharray="10 8" />
            <text x={1002} y={212} fontSize={30} textAnchor="middle" fontWeight={800}>1 projet</text>
            <text x={1002} y={252} fontSize={30} textAnchor="middle" fontWeight={800}>à reprendre</text>
          </>
        )}
      </g>
    </svg>
  );
}
