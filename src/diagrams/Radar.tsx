import { ORDER, PROJECTS, RADAR, RADAR_AXES } from '../data/chiffres';

/** Radar 6 critères (notes sur 5). Un polygone par clic : Syncadia, gest-iut, puis IUT-Xpress. */
export default function Radar() {
  const cx = 400, cy = 250, R = 175;
  const n = RADAR_AXES.length;
  const pt = (i: number, v: number) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    return [cx + Math.cos(a) * R * (v / 5), cy + Math.sin(a) * R * (v / 5)];
  };
  const order: typeof ORDER = ['sync', 'gest', 'xpress'];
  const total = (k: keyof typeof RADAR) => RADAR[k].reduce((a, b) => a + b, 0);

  return (
    <svg viewBox="0 0 1152 500" width={1152} height={500} role="img" aria-label="Radar des six critères pour les trois projets">
      {/* grille */}
      {[1, 2, 3, 4, 5].map((lv) => (
        <polygon key={lv} points={RADAR_AXES.map((_, i) => pt(i, lv).join(',')).join(' ')} fill="none" stroke={lv === 5 ? '#bbb' : '#e4e0d8'} strokeWidth={lv === 5 ? 2 : 1.5} />
      ))}
      {RADAR_AXES.map((a, i) => {
        const [x, y] = pt(i, 5);
        const [lx, ly] = pt(i, 6.1);
        const anchor = Math.abs(lx - cx) < 10 ? 'middle' : lx > cx ? 'start' : 'end';
        return (
          <g key={a}>
            <line x1={cx} y1={cy} x2={x} y2={y} stroke="#e4e0d8" strokeWidth={1.5} />
            <text x={lx} y={ly + 9} fontSize={24} fontWeight={700} textAnchor={anchor}>{a}</text>
          </g>
        );
      })}

      {order.map((k, idx) => {
        const pts = RADAR[k].map((v, i) => pt(i, v).join(',')).join(' ');
        return (
          <g key={k} className="fragment custom" data-fragment-index={idx}>
            <g className="radar-poly" style={{ transformOrigin: `${cx}px ${cy}px` }}>
              <polygon points={pts} fill={PROJECTS[k].color} fillOpacity={k === 'xpress' ? 0.22 : 0.1} stroke={PROJECTS[k].color} strokeWidth={k === 'xpress' ? 4 : 2.5} strokeLinejoin="round" />
              {RADAR[k].map((v, i) => {
                const [x, y] = pt(i, v);
                return <circle key={i} cx={x} cy={y} r={6} fill={PROJECTS[k].color} stroke="#fff" strokeWidth={2} />;
              })}
            </g>
          </g>
        );
      })}

      {/* Légende + totaux (identité jamais portée par la couleur seule) */}
      <g transform="translate(790 80)">
        <text x={0} y={0} fontSize={26} fontWeight={800}>Score sur 30</text>
        {order.slice().reverse().map((k, i) => (
          <g key={k} className="fragment custom fade-legend" data-fragment-index={order.indexOf(k)} transform={`translate(0 ${50 + i * 74})`}>
            <rect x={0} y={0} width={30} height={30} rx={6} fill={PROJECTS[k].color} />
            <text x={46} y={25} fontSize={28} fontWeight={k === 'xpress' ? 800 : 600}>{PROJECTS[k].name}</text>
            <text x={360} y={25} fontSize={32} fontWeight={800} textAnchor="end">{total(k)}</text>
          </g>
        ))}
        <text x={0} y={300} fontSize={24} className="t-muted">Notes /5 tirées du comparatif</text>
        <text x={0} y={332} fontSize={24} className="t-muted">(grille dans les notes orateur)</text>
      </g>
    </svg>
  );
}
