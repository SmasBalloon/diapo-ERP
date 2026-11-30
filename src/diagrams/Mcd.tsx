/**
 * MCD simplifié — relations relevées dans erp_back/.../entity (30/11/2026).
 * 4 groupes, un par clic. Les entités ajoutées depuis (tutorat, stages…) sont citées à l'oral.
 */
type Ent = { id: string; x: number; y: number; w: number };
type Link = { a: string; b: string; label?: string };
type Group = { name: string; color: string; bg: string; x: number; y: number; w: number; h: number; ents: Ent[]; links: Link[]; note?: string };

const GROUPS: Group[] = [
  {
    name: 'Sécurité', color: '#b51621', bg: '#fbe6e7', x: 0, y: 0, w: 370, h: 240,
    ents: [
      { id: 'Connection', x: 20, y: 52, w: 150 }, { id: 'Role', x: 220, y: 52, w: 130 },
      { id: 'RolePermission', x: 160, y: 120, w: 190 }, { id: 'PermissionDefinition', x: 20, y: 188, w: 270 },
    ],
    links: [{ a: 'Connection', b: 'Role' }, { a: 'Role', b: 'RolePermission' }, { a: 'RolePermission', b: 'PermissionDefinition' }],
  },
  {
    name: 'Structure', color: '#4a4845', bg: '#efede8', x: 0, y: 260, w: 370, h: 240,
    ents: [{ id: 'Iut', x: 20, y: 60, w: 100 }, { id: 'Département', x: 170, y: 60, w: 180 }, { id: 'Path', x: 170, y: 160, w: 180 }],
    links: [{ a: 'Iut', b: 'Département' }, { a: 'Département', b: 'Path' }],
    note: 'parcours',
  },
  {
    name: 'Pédagogie', color: '#2a7bd0', bg: '#e8f1fb', x: 390, y: 0, w: 380, h: 500,
    ents: [
      { id: 'Resource', x: 20, y: 60, w: 160 }, { id: 'Skill', x: 210, y: 60, w: 150 },
      { id: 'ResourceSkill', x: 95, y: 150, w: 190 }, { id: 'ResourceSheet', x: 20, y: 250, w: 190 },
      { id: 'SaeSkill', x: 230, y: 250, w: 130 }, { id: 'Sae', x: 230, y: 350, w: 130 },
    ],
    links: [
      { a: 'Resource', b: 'ResourceSkill' }, { a: 'Skill', b: 'ResourceSkill' },
      { a: 'Resource', b: 'ResourceSheet' }, { a: 'Skill', b: 'SaeSkill' }, { a: 'SaeSkill', b: 'Sae' },
    ],
  },
  {
    name: 'MCCC & enseignants', color: '#d47200', bg: '#fff3e3', x: 790, y: 0, w: 362, h: 500,
    ents: [
      { id: 'Mccc', x: 20, y: 60, w: 120 }, { id: 'McccSkill', x: 180, y: 60, w: 160 },
      { id: 'CourseHours', x: 20, y: 170, w: 180 }, { id: 'OrganisationalNote', x: 20, y: 300, w: 260 },
      { id: 'Teacher', x: 20, y: 410, w: 140 },
    ],
    links: [
      { a: 'Mccc', b: 'McccSkill', label: 'coef.' }, { a: 'Mccc', b: 'CourseHours' },
      { a: 'OrganisationalNote', b: 'Teacher', label: 'référent ?' },
    ],
  },
];

const H = 42;

function center(g: Group, e: Ent) {
  return { cx: g.x + e.x + e.w / 2, cy: g.y + e.y + H / 2, l: g.x + e.x, r: g.x + e.x + e.w, t: g.y + e.y, b: g.y + e.y + H };
}

/** Connecteur orthogonal simple entre deux boîtes. */
function linkPath(g: Group, a: Ent, b: Ent) {
  const A = center(g, a), B = center(g, b);
  if (Math.abs(A.cy - B.cy) < 4) {
    const [x1, x2] = A.cx < B.cx ? [A.r, B.l] : [A.l, B.r];
    return { d: `M ${x1} ${A.cy} L ${x2} ${B.cy}`, mx: (x1 + x2) / 2, my: A.cy };
  }
  const [top, bot] = A.cy < B.cy ? [A, B] : [B, A];
  const x = Math.max(top.l + 20, Math.min(top.r - 20, bot.cx));
  return { d: `M ${x} ${top.b} L ${x} ${bot.t}`, mx: x, my: (top.b + bot.t) / 2 };
}

export default function Mcd() {
  return (
    <svg viewBox="0 0 1152 500" width={1152} height={500} role="img" aria-label="Modèle conceptuel simplifié en quatre groupes">
      {GROUPS.map((g, gi) => {
        const byId = Object.fromEntries(g.ents.map((e) => [e.id, e]));
        return (
          <g key={g.name} className="fragment rise" data-fragment-index={gi}>
            <rect x={g.x} y={g.y} width={g.w} height={g.h} rx={16} fill={g.bg} stroke={g.color} strokeWidth={2} />
            <text x={g.x + 18} y={g.y + 34} fontSize={24} fontWeight={800} fill={g.color} style={{ letterSpacing: '0.06em' }}>{g.name.toUpperCase()}</text>
            {g.links.map((l) => {
              const p = linkPath(g, byId[l.a], byId[l.b]);
              return (
                <g key={l.a + l.b}>
                  <path d={p.d} stroke={g.color} strokeWidth={2.5} fill="none" />
                  {l.label && <text x={p.mx + 8} y={p.my + 8} fontSize={24} fontWeight={600} className="halo" fill={g.color}>{l.label}</text>}
                </g>
              );
            })}
            {g.ents.map((e) => (
              <g key={e.id}>
                <rect x={g.x + e.x} y={g.y + e.y} width={e.w} height={H} rx={8} fill="#fff" stroke={g.color} strokeWidth={2} />
                <text x={g.x + e.x + e.w / 2} y={g.y + e.y + 29} fontSize={24} fontWeight={700} textAnchor="middle">{e.id}</text>
              </g>
            ))}
          </g>
        );
      })}
      {/* Liens entre groupes, en clair */}
      <g className="fragment rise" data-fragment-index={3}>
        <text x={1004} y={198} fontSize={24} className="t-muted">CM · TD · TP</text>
        <text x={964} y={438} fontSize={24} className="t-muted">↔ Resource</text>
      </g>
    </svg>
  );
}
