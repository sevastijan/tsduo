"use client";

import type { MultipleChoiceExercise } from "@/lib/curriculum/types";

interface Props {
  exercise: MultipleChoiceExercise;
  value: number | null;
  disabled: boolean;
  onChange: (v: number) => void;
}

export function MultipleChoice({ exercise, value, disabled, onChange }: Props) {
  return (
    <div className="space-y-4">
      <p className="text-lg">{exercise.prompt}</p>
      {exercise.code && (
        <pre className="bg-slate-900 p-3 rounded text-sm overflow-x-auto">
          <code>{exercise.code}</code>
        </pre>
      )}
      <ul className="space-y-2">
        {exercise.options.map((opt, i) => {
          const selected = value === i;
          return (
            <li key={i}>
              <button
                disabled={disabled}
                onClick={() => onChange(i)}
                className={`w-full text-left px-4 py-3 rounded-lg border min-h-[48px] transition-colors ${
                  selected
                    ? "border-[var(--color-accent)] bg-sky-500/10"
                    : "border-slate-700 hover:border-slate-500"
                } disabled:cursor-not-allowed`}
              >
                {opt}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
