"use client";

interface Props {
  columns: string[];
  rows: Array<Array<string | number | null>>;
  title?: string;
}

export function ResultTable({ columns, rows, title }: Props) {
  if (columns.length === 0 && rows.length === 0) {
    return <p className="text-sm text-slate-400 italic">Brak wyniku</p>;
  }
  return (
    <div className="space-y-1">
      {title && <div className="text-xs text-slate-400 uppercase tracking-wide">{title}</div>}
      <div className="overflow-x-auto rounded border border-slate-700">
        <table className="min-w-full text-sm font-mono">
          <thead className="bg-slate-800">
            <tr>
              {columns.map((c) => (
                <th key={c} className="px-3 py-2 text-left text-[var(--color-accent)]">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="odd:bg-slate-900 even:bg-slate-900/50">
                {r.map((v, j) => (
                  <td key={j} className="px-3 py-2 text-slate-200">
                    {v === null ? (
                      <span className="text-slate-500 italic">NULL</span>
                    ) : (
                      String(v)
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
