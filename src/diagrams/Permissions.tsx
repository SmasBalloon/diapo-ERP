/**
 * Utilisateur → Rôle → bitset de permissions → menus visibles, puis contraste Syncadia.
 * Index réels : erp_back/.../loaders/PermissionDefinitionLoader.java (17 permissions actives, bits 0–19).
 * Configuration du rôle = exemple illustratif (par défaut, « Professeur » n'a aucun bit : l'admin les coche).
 */
const DEFINED: Record<number, string> = {
  0: 'Utilisateurs', 1: 'SAE', 2: 'Permissions', 3: 'MCCC', 5: 'Ressources', 6: 'Compétences', 7: 'Départements',
  9: 'Fiches ressources', 11: 'Rappels', 12: 'Notes orga.', 13: 'Parcours', 14: 'Gestion parcours', 15: 'Backup BDD',
  16: 'IUT', 17: 'Organigramme', 18: 'Étudiants', 19: 'Stages',
};
const ON_FIRST = [3, 9];
const ON_LATER = 13;

export default function Permissions() {
  const cell = 50, gapC = 6, x0 = 16, yBits = 150;
  const bitX = (i: number) => x0 + i * (cell + gapC);

  const node = (x: number, w: number, title: string, sub: string, fill = '#fff', dark = false) => (
    <g>
      <rect x={x} y={0} width={w} height={86} rx={14} fill={fill} stroke={dark ? 'none' : '#d9d5cc'} strokeWidth={2.5} />
      <text x={x + w / 2} y={36} fontSize={26} fontWeight={800} textAnchor="middle" className={dark ? 't-white' : ''}>{title}</text>
      <text x={x + w / 2} y={68} fontSize={24} textAnchor="middle" className={dark ? 't-white' : 't-muted'}>{sub}</text>
    </g>
  );

  return (
    <svg viewBox="0 0 1152 500" width={1152} height={500} role="img" aria-label="Chaîne utilisateur, rôle, permissions, menus">
      <defs>
        <marker id="perm-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#4a4845" />
        </marker>
      </defs>

      {/* Chaîne Utilisateur → Rôle → RolePermission */}
      {node(16, 260, 'Utilisateur', 'Connection')}
      <line x1={278} y1={43} x2={340} y2={43} stroke="#4a4845" strokeWidth={3} markerEnd="url(#perm-arrow)" />
      {node(346, 400, 'Rôle « Professeur »', 'configurable en interface', '#b51621', true)}
      <line x1={748} y1={43} x2={810} y2={43} stroke="#4a4845" strokeWidth={3} markerEnd="url(#perm-arrow)" />
      {node(816, 320, 'RolePermission', '1 bit = 1 permission')}

      {/* Bitset (20 positions) */}
      {Array.from({ length: 20 }, (_, i) => (
        <g key={i}>
          <rect x={bitX(i)} y={yBits} width={cell} height={cell} rx={8} fill={DEFINED[i] ? '#fff' : '#ebe8e1'} stroke={DEFINED[i] ? '#bdb7ab' : 'none'} strokeWidth={2} />
          <text x={bitX(i) + cell / 2} y={yBits + 34} fontSize={24} fontWeight={700} textAnchor="middle" className="t-mono" fill={DEFINED[i] ? '#4a4845' : '#b5afa4'}>{i}</text>
        </g>
      ))}
      <text x={x0} y={yBits - 16} fontSize={24} className="t-muted">bitset du rôle — index définis dans PermissionDefinition</text>

      {/* 1er clic : bits allumés + étiquettes */}
      <g className="fragment" data-fragment-index={0}>
        {ON_FIRST.map((i) => (
          <g key={i}>
            <rect x={bitX(i)} y={yBits} width={cell} height={cell} rx={8} fill="#b51621" />
            <text x={bitX(i) + cell / 2} y={yBits + 34} fontSize={24} fontWeight={800} textAnchor="middle" className="t-white t-mono">1</text>
            <text x={bitX(i) + cell / 2} y={yBits + 84} fontSize={24} fontWeight={700} textAnchor="middle" fill="#96111a">{DEFINED[i]}</text>
          </g>
        ))}
      </g>

      {/* Bloc bas gauche : contrôle */}
      <g className="fragment rise" data-fragment-index={1}>
        <rect x={16} y={268} width={540} height={226} rx={16} fill="#fff" stroke="#ebe8e1" strokeWidth={2} />
        <text x={38} y={308} fontSize={26} fontWeight={800}>Menus visibles</text>
        {['Accueil', 'MCCC', 'Fiches ressources'].map((m, i) => (
          <g key={m}>
            <rect x={38} y={322 + i * 44} width={300} height={36} rx={10} fill="#fbe6e7" />
            <text x={54} y={348 + i * 44} fontSize={24} fontWeight={700} fill="#96111a">{m}</text>
          </g>
        ))}
        <text x={360} y={354} fontSize={24} className="t-muted">menus filtrés</text>
        <text x={360} y={384} fontSize={24} className="t-muted">+ routes gardées</text>
        <text x={360} y={414} fontSize={24} className="t-muted">+ @PreAuthorize</text>
      </g>

      {/* 2e clic : l'admin coche une permission → nouveau menu */}
      <g className="fragment" data-fragment-index={2}>
        <rect x={bitX(ON_LATER)} y={yBits} width={cell} height={cell} rx={8} fill="#d47200" />
        <text x={bitX(ON_LATER) + cell / 2} y={yBits + 34} fontSize={24} fontWeight={800} textAnchor="middle" className="t-white t-mono">1</text>
        <text x={bitX(ON_LATER) + cell / 2} y={yBits + 84} fontSize={24} fontWeight={700} textAnchor="middle" fill="#8a4500">Parcours</text>
      </g>
      <g className="fragment rise" data-fragment-index={2}>
        <rect x={38} y={322 + 3 * 44} width={300} height={36} rx={10} fill="#fff0dc" stroke="#d47200" strokeWidth={2} />
        <text x={54} y={348 + 3 * 44} fontSize={24} fontWeight={700} fill="#8a4500">Parcours (nouveau)</text>
      </g>

      {/* Bloc bas droit : contraste Syncadia */}
      <g className="fragment rise" data-fragment-index={3}>
        <rect x={596} y={268} width={540} height={226} rx={16} fill="#f3f7ee" stroke="#5e9c2a" strokeWidth={2.5} />
        <text x={618} y={308} fontSize={26} fontWeight={800}>Syncadia : 4 rôles en dur</text>
        <text x={618} y={352} fontSize={24} className="t-mono">includes(1) → enseignant</text>
        <text x={618} y={386} fontSize={24} className="t-mono">includes(2) → administration</text>
        <text x={618} y={420} fontSize={24} className="t-mono">includes(3) → admin</text>
        <text x={618} y={468} fontSize={24} fontWeight={700} fill="#3f6b1b">nouveau droit = modifier le code</text>
      </g>
    </svg>
  );
}
