import { METRICS, ORDER, PROJECTS } from '../data/chiffres';

/** Comparatif chiffré : 4 petits graphiques (un indicateur par clic), barres horizontales qui se remplissent. */
export default function Bars() {
  const PW = 560, PH = 236, GAP_X = 32, GAP_Y = 22;
  const labelW = 150, barMax = 130;

  return (
    <svg viewBox={`0 0 ${PW * 2 + GAP_X} ${PH * 2 + GAP_Y}`} width={PW * 2 + GAP_X} height={PH * 2 + GAP_Y} role="img" aria-label="Comparatif chiffré des trois projets">
      {METRICS.map((m, mi) => {
        const ox = (mi % 2) * (PW + GAP_X);
        const oy = Math.floor(mi / 2) * (PH + GAP_Y);
        const max = Math.max(...ORDER.map((k) => m.values[k]));
        return (
          <g key={m.id} transform={`translate(${ox} ${oy})`} className="fragment grow-x" data-fragment-index={mi}>
            <rect x={0} y={0} width={PW} height={PH} rx={16} fill="#fff" stroke="#ebe8e1" strokeWidth={2} />
            <text x={22} y={42} fontSize={26} fontWeight={800}>{m.title}</text>
            <text x={PW - 20} y={42} fontSize={24} textAnchor="end" className="t-muted">{m.better}</text>
            {ORDER.map((k, i) => {
              const v = m.values[k];
              const w = max === 0 ? 0 : Math.max(v === 0 ? 0 : 6, (v / max) * barMax);
              const y = 66 + i * 56;
              return (
                <g key={k}>
                  <text x={22} y={y + 30} fontSize={24} fontWeight={k === 'xpress' ? 800 : 600}>{PROJECTS[k].name}</text>
                  {/* ligne de base */}
                  <line x1={labelW + 22} x2={labelW + 22} y1={y + 2} y2={y + 42} stroke="#bbb" strokeWidth={2} />
                  <rect className="bar" x={labelW + 22} y={y + 6} width={w} height={32} rx={4} fill={PROJECTS[k].color} />
                  <text x={labelW + 34 + w} y={y + 31} fontSize={26} fontWeight={800}>
                    {v}
                    {m.notes[k] && <tspan fontSize={24} fontWeight={500} className="t-muted" dx={10}>{m.notes[k]}</tspan>}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}
