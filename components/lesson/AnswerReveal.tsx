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
  }
}
