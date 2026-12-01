/**
 * Chaîne CI/CD (GitHub Actions) puis fonctionnement du déploiement Docker.
 * Sources : .github/workflows/ci.yml, cd.yml, docker-compose.yml,
 * nginx/default.conf, erp_front/Dockerfile, erp_back/Dockerfile (dépôt IUT-Xpress-A).
 */
const INK = '#4a4845';

function Step({ x, y, w, h, title, lines, accent = false }: { x: number; y: number; w: number; h: number; title: string; lines: string[]; accent?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={14} fill={accent ? '#fbe6e7' : '#fff'} stroke={accent ? '#b51621' : '#d9d5cc'} strokeWidth={2.5} />
      <text x={x + 18} y={y + 38} fontSize={26} fontWeight={800} fill={accent ? '#96111a' : undefined}>{title}</text>
      {lines.map((l, i) => (
        <text key={l} x={x + 18} y={y + 80 + i * 34} fontSize={24} className="t-muted">{l}</text>
      ))}
    </g>
  );
}

function Box({ x, y, w, h, title, sub, dark = false }: { x: number; y: number; w: number; h: number; title: string; sub: string; dark?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={14} fill={dark ? '#1f1e1d' : '#fff'} stroke={dark ? '#1f1e1d' : '#d9d5cc'} strokeWidth={2.5} />
      <text x={x + w / 2} y={y + h / 2 - 4} fontSize={26} fontWeight={800} textAnchor="middle" className={dark ? 't-white' : ''}>{title}</text>
      <text x={x + w / 2} y={y + h / 2 + 26} fontSize={24} textAnchor="middle" className={dark ? 't-white' : 't-muted'}>{sub}</text>
    </g>
  );
}

function Arrow({ x1, y1, x2, y2, flowing = false }: { x1: number; y1: number; x2: number; y2: number; flowing?: boolean }) {
  return (
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={flowing ? '#d47200' : INK} strokeWidth={flowing ? 5 : 3} markerEnd={flowing ? 'url(#pipe-arrow-flow)' : 'url(#pipe-arrow)'} className={flowing ? 'flowing' : undefined} />
  );
}

function Label({ x, y, children }: { x: number; y: number; children: string }) {
  return <text x={x} y={y} fontSize={24} fontWeight={800} fill="#d47200" style={{ letterSpacing: '0.08em' }}>{children}</text>;
}

export default function Pipeline() {
  return (
    <svg viewBox="0 0 1152 500" width={1152} height={500} role="img" aria-label="Chaîne CI/CD GitHub Actions puis déploiement Docker Compose : nginx, frontend, backend, MariaDB">
      <defs>
        <marker id="pipe-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill={INK} />
        </marker>
        <marker id="pipe-arrow-flow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#d47200" />
        </marker>
      </defs>

      <Label x={0} y={22}>CI/CD · GITHUB ACTIONS</Label>

      {/* CI : à chaque push / PR */}
      <g className="fragment rise" data-fragment-index={0}>
        <Step x={0} y={36} w={140} h={180} title="git push" lines={['ou PR', 'master', '· dev']} />
        <Arrow x1={140} y1={126} x2={176} y2={126} />
        <Step x={180} y={36} w={380} h={180} title="CI · tests & qualité" lines={['Back : tests + JaCoCo', '→ analyse SonarQube', 'Front : lint + build']} />
      </g>

      {/* CD : master uniquement, si la CI est verte */}
      <g className="fragment rise" data-fragment-index={1}>
        <Arrow x1={560} y1={126} x2={596} y2={126} />
        <Step x={600} y={36} w={290} h={180} title="CD · master" lines={['si CI au vert', 'build images Docker', 'push → ghcr.io']} accent />
        <Arrow x1={890} y1={126} x2={926} y2={126} />
        <Step x={930} y={36} w={222} h={180} title="Déploiement" lines={['runner du VPS', 'compose pull', 'compose up -d']} accent />
      </g>

      {/* Exécution sur le VPS */}
      <g className="fragment rise" data-fragment-index={2}>
        <Arrow x1={1041} y1={216} x2={1041} y2={250} />
        <rect x={190} y={252} width={962} height={246} rx={18} fill="#faf9f5" stroke="#4a4845" strokeWidth={2} strokeDasharray="10 8" />
        <Label x={210} y={284}>VPS · DOCKER COMPOSE</Label>

        <Box x={0} y={345} w={165} h={80} title="Navigateur" sub="HTTPS" />
        <Arrow x1={165} y1={385} x2={210} y2={385} flowing />

        <Box x={214} y={330} w={200} h={110} title="gateway" sub="nginx · HTTPS" />

        <Arrow x1={414} y1={368} x2={566} y2={340} flowing />
        <text x={470} y={340} fontSize={24} fontWeight={700} className="t-mono">/</text>
        <Box x={570} y={300} w={260} h={76} title="frontend" sub="nginx · build Vue" />

        <Arrow x1={414} y1={402} x2={566} y2={442} flowing />
        <text x={452} y={456} fontSize={24} fontWeight={700} className="t-mono">/api</text>
        <Box x={570} y={404} w={260} h={76} title="backend" sub="Spring Boot · :3000" />

        <Arrow x1={830} y1={442} x2={866} y2={442} flowing />
        <Box x={870} y={404} w={270} h={76} title="MariaDB 11.4" sub="volume · healthcheck" dark />
      </g>
    </svg>
  );
}
