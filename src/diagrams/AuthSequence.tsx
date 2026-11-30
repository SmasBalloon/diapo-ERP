/**
 * Séquence d'authentification CAS (profil Spring « prod »), d'après :
 * erp_front/src/services/api.js (connectWithCas), CasSecurityConfig.java,
 * CasUserProvisioningService, AuthSuccess.vue / AuthService.handleCasLogin, JwtFilter.java
 */
const COLS = [
  { x: 120, name: 'Navigateur', sub: 'utilisateur' },
  { x: 420, name: 'Front', sub: 'Vue 3' },
  { x: 730, name: 'Back', sub: 'Spring Security' },
  { x: 1030, name: 'Serveur CAS', sub: 'Université' },
];

type Msg = { from: number; to: number; label: string; dashed?: boolean; step: number; self?: boolean; color?: string };

const MSGS: Msg[] = [
  { from: 0, to: 1, label: 'clic « Connexion »', step: 0 },
  { from: 1, to: 3, label: 'redirection /login?service=…/login/cas', step: 0 },
  { from: 0, to: 3, label: 'identifiants universitaires', step: 1 },
  { from: 3, to: 2, label: '/login/cas?ticket=ST-…', step: 2 },
  { from: 2, to: 3, label: 'validation du ticket (CAS 3.0)', step: 3 },
  { from: 3, to: 2, label: 'identifiant · mail · nom', dashed: true, step: 3 },
  { from: 2, to: 2, label: 'personnel ? → crée l’utilisateur · signe un JWT', self: true, step: 4, color: '#b51621' },
  { from: 2, to: 1, label: 'redirection /success?token=JWT', step: 5 },
  { from: 1, to: 2, label: 'appels API + cookie auth_token → JwtFilter', step: 6, color: '#2e7d32' },
];

export default function AuthSequence() {
  const top = 64, gap = 49;
  const H = top + MSGS.length * gap + 12;
  return (
    <svg viewBox={`0 0 1152 ${H}`} width={1152} height={H} role="img" aria-label="Diagramme de séquence de la connexion CAS">
      <defs>
        {['#4a4845', '#b51621', '#2e7d32'].map((c) => (
          <marker key={c} id={`seq-${c.slice(1)}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill={c} />
          </marker>
        ))}
      </defs>

      {COLS.map((c) => (
        <g key={c.name}>
          <rect x={c.x - 120} y={0} width={240} height={58} rx={12} fill={c.name === 'Serveur CAS' ? '#1f1e1d' : c.name === 'Back' ? '#b51621' : '#fff'} stroke={c.name === 'Navigateur' || c.name === 'Front' ? '#d9d5cc' : 'none'} strokeWidth={2} />
          <text x={c.x} y={37} fontSize={26} fontWeight={800} textAnchor="middle" className={c.name === 'Serveur CAS' || c.name === 'Back' ? 't-white' : ''}>{c.name}</text>
          <line x1={c.x} y1={58} x2={c.x} y2={H} stroke="#cfcac0" strokeWidth={2} strokeDasharray="6 6" />
        </g>
      ))}

      {MSGS.map((m, i) => {
        const y = top + i * gap + 26;
        const x1 = COLS[m.from].x, x2 = COLS[m.to].x;
        const color = m.color ?? '#4a4845';
        const mk = `url(#seq-${color.slice(1)})`;
        if (m.self) {
          return (
            <g key={i} className="fragment rise" data-fragment-index={m.step}>
              <path d={`M ${x1} ${y - 10} h 46 v 22 h -40`} fill="none" stroke={color} strokeWidth={3} markerEnd={mk} />
              <text x={x1 - 14} y={y + 8} fontSize={24} fontWeight={700} textAnchor="end" className="halo" fill={color}>{m.label}</text>
            </g>
          );
        }
        const dir = x2 > x1 ? 1 : -1;
        const mid = (x1 + x2) / 2;
        return (
          <g key={i} className="fragment rise" data-fragment-index={m.step}>
            <line x1={x1 + dir * 4} y1={y} x2={x2 - dir * 6} y2={y} stroke={color} strokeWidth={3} strokeDasharray={m.dashed ? '8 6' : undefined} markerEnd={mk} />
            <text x={mid} y={y - 9} fontSize={24} fontWeight={600} textAnchor="middle" className="halo" fill={color === '#4a4845' ? '#1f1e1d' : color}>
              <tspan>{m.label}</tspan>
            </text>
          </g>
        );
      })}
    </svg>
  );
}
