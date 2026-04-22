"use client";

import type { Exercise } from "@/lib/curriculum/types";

interface Props {
  exercise: Exercise;
}

export function AnswerReveal({ exercise }: Props) {
  return (
    <div className="mt-4 rounded-lg border border-[var(--color-success)]/40 bg-green-500/10 p-4 text-sm">
      <div className="mb-2 font-semibold text-[var(--color-success)]">Poprawna odpowiedź</div>
      <div className="text-slate-100">{renderAnswer(exercise)}</div>
      <p className="mt-3 text-xs text-slate-400">
        📌 To pytanie wróci do powtórki w sekcji <strong>Review</strong>.
      </p>
    </div>
  );
}

function renderAnswer(exercise: Exercise) {
  switch (exercise.kind) {
    case "multiple-choice":
      return <span className="font-mono">{exercise.options[exercise.answerIndex]}</span>;
    case "fill-blank":
      return (
        <span>
          <span className="text-slate-400">W miejsce </span>
          <code className="rounded bg-slate-800 px-1">___</code>
          <span className="text-slate-400"> wchodzi </span>
          <code className="rounded bg-slate-800 px-1 text-[var(--color-accent)]">
            {exercise.answer}
          </code>
        </span>
      );
    case "type-output":
      return (
        <code className="rounded bg-slate-800 px-1 text-[var(--color-accent)]">
          {exercise.answer}
        </code>
      );
    case "match-pairs":
      return (
        <ul className="space-y-1 font-mono">
          {exercise.pairs.map((p, i) => (
            <li key={i}>
              <span className="text-slate-300">{p.left}</span>
              <span className="mx-2 text-slate-500">↔</span>
              <span className="text-[var(--color-accent)]">{p.right}</span>
            </li>
          ))}
        </ul>
      );
    case "reorder":
      return (
        <ol className="list-inside list-decimal space-y-1 font-mono text-xs">
          {exercise.items.map((item, i) => (
            <li key={i} className="text-slate-200">
              {item}
            </li>
          ))}
        </ol>
      );
    case "fix-error":
    case "code-challenge":
    case "type-challenge":
      return (
        <span className="text-slate-300">
          Kod powinien się skompilować bez błędów tsc. Porównaj swój wynik z komunikatami z
          edytora i spróbuj ponownie w Review.
        </span>
      );
    case "sql-query":
      return (
        <div className="space-y-2">
          <span className="text-slate-300">
            Zapytanie powinno zwrócić następujący wynik:
          </span>
          <div className="overflow-x-auto rounded border border-slate-700 text-xs">
            <table className="min-w-full font-mono">
              <thead className="bg-slate-800">
                <tr>
                  {exercise.expectedColumns.map((c) => (
                    <th key={c} className="px-2 py-1 text-left text-[var(--color-accent)]">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {exercise.expected.map((r, i) => (
                  <tr key={i} className="odd:bg-slate-900 even:bg-slate-900/50">
                    {r.map((v, j) => (
                      <td key={j} className="px-2 py-1 text-slate-200">
                        {v === null ? <span className="text-slate-500 italic">NULL</span> : String(v)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    case "python-code":
      return (
        <span className="text-slate-300">
          Testy sprawdzają asercje w ukrytym kodzie. Twoja implementacja musi przejść cały testCode bez rzucenia wyjątku. Spróbuj ponownie w Review.
        </span>
      );
    case "python-output":
      return (
        <div>
          <span className="text-slate-400">Oczekiwany output: </span>
          <pre className="mt-1 rounded bg-slate-800 px-2 py-1 font-mono text-xs whitespace-pre-wrap">{exercise.expectedOutput}</pre>
        </div>
      );
  }
}
