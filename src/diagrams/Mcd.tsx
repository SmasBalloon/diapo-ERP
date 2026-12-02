/**
 * Modèle logique de données (MLD / UML-BD) — attributs minimaux (PK, FK, UK)
 * et cardinalités relevés dans erp_back/src/main/java/.../entity/.
 * 3 groupes, un par clic : Pédagogie · MCCC · Note organisationnelle.
 */

type AttrKind = 'PK' | 'FK' | 'PF' | '';
type Attr = { kind: AttrKind; name: string; tag?: string };
type TableSpec = { id: string; x: number; y: number; w: number; attrs: Attr[] };
type Relation = {
  d: string;
  c1: { x: number; y: number; text: string; anchor?: 'start' | 'middle' | 'end' };
  c2: { x: number; y: number; text: string; anchor?: 'start' | 'middle' | 'end' };
  color: string;
};

const HEADER_H = 26;
const ROW_H = 19;
const PAD_B = 8;

const BADGE_STYLE: Record<Exclude<AttrKind, ''>, { bg: string; fg: string }> = {
  PK: { bg: '#fbe6e7', fg: '#96111a' },
  FK: { bg: '#e8f1fb', fg: '#1d5fa7' },
  PF: { bg: '#fff0dc', fg: '#8a4500' },
};

function tableHeight(t: TableSpec) {
  return HEADER_H + t.attrs.length * ROW_H + PAD_B;
}

function TableBox({ t, color }: { t: TableSpec; color: string }) {
  const h = tableHeight(t);
  return (
    <g>
      <rect x={t.x} y={t.y} width={t.w} height={h} rx={8} fill="#ffffff" stroke={color} strokeWidth={1.8} />
      {/* En-tête de la table */}
      <path
        d={`M ${t.x} ${t.y + HEADER_H} L ${t.x} ${t.y + 8} Q ${t.x} ${t.y} ${t.x + 8} ${t.y} L ${t.x + t.w - 8} ${t.y} Q ${t.x + t.w} ${t.y} ${t.x + t.w} ${t.y + 8} L ${t.x + t.w} ${t.y + HEADER_H} Z`}
        fill={color}
      />
      <text x={t.x + 10} y={t.y + 18} fontSize={15} fontWeight={800} className="t-white">
        {t.id}
      </text>

      {/* Attributs */}
      {t.attrs.map((a, i) => {
        const ry = t.y + HEADER_H + 15 + i * ROW_H;
        const badge = a.kind ? BADGE_STYLE[a.kind] : null;
        return (
          <g key={a.name}>
            {badge ? (
              <>
                <rect x={t.x + 8} y={ry - 11} width={26} height={14} rx={4} fill={badge.bg} />
                <text x={t.x + 21} y={ry - 1} fontSize={10.5} fontWeight={800} textAnchor="middle" fill={badge.fg} className="t-mono">
                  {a.kind}
                </text>
              </>
            ) : (
              <circle cx={t.x + 21} cy={ry - 4} r={2.2} fill="#9c978e" />
            )}
            <text
              x={t.x + 40}
              y={ry}
              fontSize={12.5}
              fontWeight={a.kind === 'PK' || a.kind === 'PF' ? 700 : 400}
              className="t-mono"
              fill="#1f1e1d"
            >
              {a.name}
            </text>
            {a.tag && (
              <text x={t.x + t.w - 8} y={ry} fontSize={11} fontWeight={700} textAnchor="end" fill="#7a766f">
                {a.tag}
              </text>
            )}
          </g>
        );
      })}
    </g>
  );
}

function RelationPath({ rel }: { rel: Relation }) {
  return (
    <g>
      <path d={rel.d} stroke={rel.color} strokeWidth={2.2} fill="none" strokeLinejoin="round" />
      <text
        x={rel.c1.x}
        y={rel.c1.y}
        fontSize={12.5}
        fontWeight={800}
        textAnchor={rel.c1.anchor ?? 'middle'}
        fill={rel.color}
        className="halo"
      >
        {rel.c1.text}
      </text>
      <text
        x={rel.c2.x}
        y={rel.c2.y}
        fontSize={12.5}
        fontWeight={800}
        textAnchor={rel.c2.anchor ?? 'middle'}
        fill={rel.color}
        className="halo"
      >
        {rel.c2.text}
      </text>
    </g>
  );
}

const PEDAGOGIE_TABLES: TableSpec[] = [
  {
    id: 'Skill',
    x: 16, y: 42, w: 248,
    attrs: [
      { kind: 'PK', name: 'skillID' },
      { kind: 'FK', name: 'universityDepartmentID' },
      { kind: '', name: 'skillNum' },
      { kind: '', name: 'skillName' },
    ],
  },
  {
    id: 'ResourceSkill',
    x: 318, y: 42, w: 256,
    attrs: [
      { kind: 'PF', name: 'resourceID' },
      { kind: 'PF', name: 'skillID' },
      { kind: 'PK', name: 'academicYearStart' },
      { kind: '', name: 'coefficient' },
    ],
  },
  {
    id: 'SaeSkill',
    x: 16, y: 190, w: 248,
    attrs: [
      { kind: 'PF', name: 'saeID' },
      { kind: 'PF', name: 'skillID' },
      { kind: 'PK', name: 'academicYearStart' },
      { kind: '', name: 'coefficient' },
    ],
  },
  {
    id: 'Resource',
    x: 318, y: 190, w: 256,
    attrs: [
      { kind: 'PK', name: 'resourceID' },
      { kind: 'FK', name: 'universityDepartmentID' },
      { kind: '', name: 'code · resourceNum' },
      { kind: '', name: 'resourceName · semester' },
    ],
  },
  {
    id: 'Sae',
    x: 16, y: 342, w: 248,
    attrs: [
      { kind: 'PK', name: 'saeID' },
      { kind: 'FK', name: 'courseHoursID', tag: '1..1' },
      { kind: 'FK', name: 'universityDepartmentID' },
      { kind: '', name: 'code · saeNum · saeTitle' },
    ],
  },
  {
    id: 'ResourceSheet',
    x: 318, y: 336, w: 256,
    attrs: [
      { kind: 'PK', name: 'resourceSheetID' },
      { kind: 'FK', name: 'resourceID' },
      { kind: 'FK', name: 'courseHoursID', tag: '1..1' },
      { kind: 'FK', name: 'mcccID' },
      { kind: '', name: 'academicYearStart' },
      { kind: '', name: 'isValidate' },
    ],
  },
];

const PEDAGOGIE_RELS: Relation[] = [
  // Skill (1) — (0..*) ResourceSkill
  {
    d: 'M 264 97 L 318 97',
    c1: { x: 274, y: 90, text: '1', anchor: 'start' },
    c2: { x: 312, y: 90, text: '0..*', anchor: 'end' },
    color: '#2a7bd0',
  },
  // Skill (1) — (0..*) SaeSkill
  {
    d: 'M 140 152 L 140 190',
    c1: { x: 152, y: 165, text: '1', anchor: 'start' },
    c2: { x: 152, y: 184, text: '0..*', anchor: 'start' },
    color: '#2a7bd0',
  },
  // Sae (1) — (0..*) SaeSkill
  {
    d: 'M 140 300 L 140 342',
    c1: { x: 152, y: 314, text: '0..*', anchor: 'start' },
    c2: { x: 152, y: 335, text: '1', anchor: 'start' },
    color: '#2a7bd0',
  },
  // Resource (1) — (0..*) ResourceSkill
  {
    d: 'M 446 152 L 446 190',
    c1: { x: 458, y: 165, text: '0..*', anchor: 'start' },
    c2: { x: 458, y: 184, text: '1', anchor: 'start' },
    color: '#2a7bd0',
  },
  // Resource (1) — (0..*) ResourceSheet
  {
    d: 'M 446 300 L 446 336',
    c1: { x: 458, y: 313, text: '1', anchor: 'start' },
    c2: { x: 458, y: 330, text: '0..*', anchor: 'start' },
    color: '#2a7bd0',
  },
];

const MCCC_TABLES: TableSpec[] = [
  {
    id: 'McccSkill',
    x: 642, y: 38, w: 244,
    attrs: [
      { kind: 'PK', name: 'id' },
      { kind: 'FK', name: 'mcccID', tag: 'UK' },
      { kind: 'FK', name: 'skillID', tag: 'UK' },
      { kind: '', name: 'coefficient' },
    ],
  },
  {
    id: 'Mccc',
    x: 642, y: 176, w: 244,
    attrs: [
      { kind: 'PK', name: 'mcccID' },
      { kind: 'FK', name: 'resourceID', tag: 'UK' },
      { kind: 'FK', name: 'courseHoursID', tag: '1..1' },
      { kind: 'FK', name: 'pathID', tag: 'UK' },
      { kind: '', name: 'academicYearStart', tag: 'UK' },
    ],
  },
  {
    id: 'CourseHours',
    x: 924, y: 176, w: 212,
    attrs: [
      { kind: 'PK', name: 'courseHoursID' },
      { kind: '', name: 'nbMinCM · TD · TP' },
      { kind: '', name: 'nbMinDS · DSTP' },
      { kind: '', name: 'nbMinProject · …Alt' },
    ],
  },
];

const MCCC_RELS: Relation[] = [
  // Mccc (1) — (0..*) McccSkill
  {
    d: 'M 764 148 L 764 176',
    c1: { x: 776, y: 160, text: '0..*', anchor: 'start' },
    c2: { x: 776, y: 173, text: '1', anchor: 'start' },
    color: '#d47200',
  },
  // Mccc (1) — (1) CourseHours
  {
    d: 'M 886 231 L 924 231',
    c1: { x: 894, y: 224, text: '1', anchor: 'start' },
    c2: { x: 917, y: 224, text: '1', anchor: 'end' },
    color: '#d47200',
  },
  // Inter-groupe : Resource (1) — (0..*) Mccc
  {
    d: 'M 574 228 L 642 228',
    c1: { x: 582, y: 221, text: '1', anchor: 'start' },
    c2: { x: 636, y: 221, text: '0..*', anchor: 'end' },
    color: '#d47200',
  },
];

const NOTE_TABLES: TableSpec[] = [
  {
    id: 'OrganisationalNote',
    x: 642, y: 364, w: 248,
    attrs: [
      { kind: 'PK', name: 'organisationalNoteID' },
      { kind: 'FK', name: 'resourceID', tag: 'UK' },
      { kind: 'FK', name: 'teacherID', tag: 'UK' },
      { kind: '', name: 'isManager', tag: 'référent' },
    ],
  },
  {
    id: 'Teacher',
    x: 928, y: 364, w: 208,
    attrs: [
      { kind: 'PK', name: 'id' },
      { kind: 'FK', name: 'connection_id' },
      { kind: 'FK', name: 'teacherStatusID' },
      { kind: '', name: 'email · but · lp' },
    ],
  },
];

const NOTE_RELS: Relation[] = [
  // OrganisationalNote (0..*) — (1) Teacher
  {
    d: 'M 890 419 L 928 419',
    c1: { x: 894, y: 412, text: '0..*', anchor: 'start' },
    c2: { x: 922, y: 412, text: '1', anchor: 'end' },
    color: '#b51621',
  },
  // Inter-groupe : Resource (1) — (0..*) OrganisationalNote
  {
    d: 'M 574 278 L 608 278 L 608 419 L 642 419',
    c1: { x: 582, y: 271, text: '1', anchor: 'start' },
    c2: { x: 636, y: 412, text: '0..*', anchor: 'end' },
    color: '#b51621',
  },
];

function Legend() {
  const items: [Exclude<AttrKind, ''> | 'UK', string, { bg: string; fg: string }][] = [
    ['PK', 'Clé primaire', BADGE_STYLE.PK],
    ['FK', 'Clé étrangère', BADGE_STYLE.FK],
    ['PF', 'PK + FK (composite)', BADGE_STYLE.PF],
    ['UK', 'Contrainte unique', { bg: '#efede8', fg: '#4a4845' }],
  ];
  return (
    <g>
      <rect x={924} y={38} width={212} height={110} rx={8} fill="#ffffff" stroke="#d9d5cc" strokeWidth={1.5} />
      <text x={936} y={58} fontSize={13} fontWeight={800} fill="#4a4845" style={{ letterSpacing: '0.06em' }}>
        LÉGENDE
      </text>
      {items.map(([code, label, st], i) => {
        const y = 78 + i * 20;
        return (
          <g key={code}>
            <rect x={936} y={y - 11} width={26} height={14} rx={4} fill={st.bg} />
            <text x={949} y={y - 1} fontSize={10.5} fontWeight={800} textAnchor="middle" fill={st.fg} className="t-mono">
              {code}
            </text>
            <text x={970} y={y} fontSize={12.5} fill="#4a4845">
              {label}
            </text>
          </g>
        );
      })}
    </g>
  );
}

export default function Mcd() {
  return (
    <svg
      viewBox="0 0 1152 500"
      width={1152}
      height={500}
      role="img"
      aria-label="Modèle logique de données (MLD) : Pédagogie, MCCC et Note organisationnelle"
    >
      {/* 1. Pédagogie */}
      <g className="fragment rise" data-fragment-index={0}>
        <rect x={0} y={0} width={590} height={500} rx={16} fill="#e8f1fb" stroke="#2a7bd0" strokeWidth={2} />
        <text x={18} y={28} fontSize={18} fontWeight={800} fill="#2a7bd0" style={{ letterSpacing: '0.07em' }}>
          PÉDAGOGIE
        </text>
        {PEDAGOGIE_RELS.map((r, i) => <RelationPath key={i} rel={r} />)}
        {PEDAGOGIE_TABLES.map((t) => <TableBox key={t.id} t={t} color="#2a7bd0" />)}
      </g>

      {/* 2. MCCC */}
      <g className="fragment rise" data-fragment-index={1}>
        <rect x={626} y={0} width={526} height={314} rx={16} fill="#fff3e3" stroke="#d47200" strokeWidth={2} />
        <text x={644} y={26} fontSize={18} fontWeight={800} fill="#d47200" style={{ letterSpacing: '0.07em' }}>
          MCCC &amp; HEURES
        </text>
        {MCCC_RELS.map((r, i) => <RelationPath key={i} rel={r} />)}
        {MCCC_TABLES.map((t) => <TableBox key={t.id} t={t} color="#d47200" />)}
        <Legend />
      </g>

      {/* 3. Note organisationnelle */}
      <g className="fragment rise" data-fragment-index={2}>
        <rect x={626} y={326} width={526} height={174} rx={16} fill="#fbe6e7" stroke="#b51621" strokeWidth={2} />
        <text x={644} y={352} fontSize={18} fontWeight={800} fill="#b51621" style={{ letterSpacing: '0.07em' }}>
          NOTE ORGANISATIONNELLE
        </text>
        {NOTE_RELS.map((r, i) => <RelationPath key={i} rel={r} />)}
        {NOTE_TABLES.map((t) => <TableBox key={t.id} t={t} color="#b51621" />)}
      </g>
    </svg>
  );
}
