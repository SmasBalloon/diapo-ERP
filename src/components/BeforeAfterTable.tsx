/** Tableau à deux colonnes (domaine · contenu) pour la diapo avant / après. */
export default function BeforeAfterTable({ head, rows, tone }: { head: string; rows: [string, string][]; tone: 'before' | 'after' }) {
  const accent = tone === 'before' ? '#4a4845' : '#2e7d32';
  const bg = tone === 'before' ? '#ffffff' : '#f4faf4';
  const line = tone === 'before' ? '#d9d5cc' : '#b9dcbb';
  return (
    <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: 0, background: bg, border: `2px solid ${line}`, borderRadius: 16, overflow: 'hidden', fontSize: 24, lineHeight: 1.3 }}>
      <thead>
        <tr>
          <th colSpan={2} style={{ textAlign: 'left', padding: '12px 18px', background: accent, color: '#fff', fontSize: 24, fontWeight: 800 }}>{head}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([k, v], i) => (
          <tr key={k}>
            <td style={{ padding: '10px 14px 10px 18px', fontWeight: 800, verticalAlign: 'top', whiteSpace: 'nowrap', borderTop: i ? `1px solid ${line}` : undefined }}>{k}</td>
            <td style={{ padding: '10px 18px 10px 0', color: '#4a4845', borderTop: i ? `1px solid ${line}` : undefined }}>{v}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
