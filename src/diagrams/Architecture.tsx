/**
 * Architecture en couches. Les étages apparaissent un par un, puis une requête
 * descend jusqu'à MariaDB et la réponse remonte (SMIL animateMotion, déclenché
 * par App.tsx à l'affichage du fragment).
 */
function Box({ x, y, w, h, title, sub, fill = '#fff', stroke = '#d9d5cc', dark = false }: { x: number; y: number; w: number; h: number; title: string; sub?: string; fill?: string; stroke?: string; dark?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={14} fill={fill} stroke={stroke} strokeWidth={2.5} />
      <text x={x + w / 2} y={y + (sub ? h / 2 - 4 : h / 2 + 9)} fontSize={26} fontWeight={800} textAnchor="middle" className={dark ? 't-white' : ''}>{title}</text>
      {sub && <text x={x + w / 2} y={y + h / 2 + 26} fontSize={24} textAnchor="middle" className={dark ? 't-white' : 't-muted'}>{sub}</text>}
    </g>
  );
}

const DOWN = 'M 330 40 L 330 165 L 330 318 L 630 318 L 970 318 L 970 458 L 560 458';
const UP = 'M 560 458 L 970 458 L 970 318 L 630 318 L 330 318 L 330 165 L 330 40';

export default function Architecture() {
  const tiers = [
    { y: 0, label: 'Client' },
    { y: 125, label: 'Front' },
    { y: 250, label: 'Back' },
    { y: 418, label: 'Données' },
  ];
  return (
    <svg viewBox="0 0 1152 500" width={1152} height={500} role="img" aria-label="Architecture : navigateur, Vue 3, API REST, Spring Boot, JPA, MariaDB">
      <defs>
        <marker id="arch-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#4a4845" />
        </marker>
      </defs>

      {tiers.map((t) => (
        <text key={t.label} x={0} y={t.y + 48} fontSize={24} fontWeight={800} fill="#d47200" style={{ letterSpacing: '0.08em' }}>{t.label.toUpperCase()}</text>
      ))}

      {/* Tracés de la requête, dessinés sous les boîtes */}
      <g className="fragment" data-fragment-index={3}>
        <g className="fragment fade-out" data-fragment-index={4}>
          <path d={DOWN} fill="none" stroke="#d47200" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" className="flowing" />
        </g>
      </g>
      <g className="fragment" data-fragment-index={4}>
        <path d={UP} fill="none" stroke="#2e7d32" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" className="flowing" />
      </g>

      {/* Client */}
      <g className="fragment rise" data-fragment-index={0}>
        <Box x={200} y={0} w={260} h={80} title="Navigateur" />
      </g>

      {/* Front */}
      <g className="fragment rise" data-fragment-index={0}>
        <line x1={330} y1={80} x2={330} y2={122} stroke="#4a4845" strokeWidth={3} markerEnd="url(#arch-arrow)" />
        <Box x={200} y={125} w={500} h={80} title="Vue 3 · Vite" sub="vue-router · axios · Tailwind" />
      </g>

      {/* Back */}
      <g className="fragment rise" data-fragment-index={1}>
        <line x1={330} y1={205} x2={330} y2={280} stroke="#4a4845" strokeWidth={3} markerEnd="url(#arch-arrow)" />
        <text x={350} y={240} fontSize={24} fontWeight={700}>REST / JSON <tspan className="t-muted" fontWeight={500}>· cookie JWT</tspan></text>
        <rect x={190} y={250} width={962} height={128} rx={18} fill="#fbe6e7" stroke="#b51621" strokeWidth={2.5} />
        <text x={1136} y={276} fontSize={24} fontWeight={800} textAnchor="end" fill="#96111a">Spring Boot 3.5 · Java 17</text>
        <Box x={210} y={286} w={240} h={66} title="Controller" />
        <Box x={510} y={286} w={240} h={66} title="Service" />
        <Box x={850} y={286} w={240} h={66} title="Repository" />
        <line x1={450} y1={319} x2={506} y2={319} stroke="#4a4845" strokeWidth={3} markerEnd="url(#arch-arrow)" />
        <line x1={750} y1={319} x2={846} y2={319} stroke="#4a4845" strokeWidth={3} markerEnd="url(#arch-arrow)" />
      </g>

      {/* Données */}
      <g className="fragment rise" data-fragment-index={2}>
        <line x1={970} y1={352} x2={970} y2={416} stroke="#4a4845" strokeWidth={3} markerEnd="url(#arch-arrow)" />
        <Box x={850} y={420} w={240} h={76} title="JPA / Hibernate" />
        <line x1={850} y1={458} x2={734} y2={458} stroke="#4a4845" strokeWidth={3} markerEnd="url(#arch-arrow)" />
        <Box x={430} y={420} w={300} h={76} title="MariaDB 11.4" sub="conteneur Docker" fill="#1f1e1d" stroke="#1f1e1d" dark />
      </g>

      {/* Paquet aller (disparaît quand la réponse part) */}
      <g className="fragment req" data-fragment-index={3}>
        <g className="fragment fade-out" data-fragment-index={4}>
          <rect x={-92} y={-20} width={184} height={40} rx={20} fill="#d47200" />
          <text x={0} y={9} fontSize={24} fontWeight={800} textAnchor="middle" className="t-white t-mono">GET /api/…</text>
          <animateMotion dur="3.2s" begin="indefinite" fill="freeze" path={DOWN} calcMode="paced" />
        </g>
      </g>

      {/* Paquet retour */}
      <g className="fragment req" data-fragment-index={4}>
        <rect x={-92} y={-20} width={184} height={40} rx={20} fill="#2e7d32" />
        <text x={0} y={9} fontSize={24} fontWeight={800} textAnchor="middle" className="t-white t-mono">200 JSON</text>
        <animateMotion dur="3.2s" begin="indefinite" fill="freeze" path={UP} calcMode="paced" />
      </g>
    </svg>
  );
}
