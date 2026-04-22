"use client";

import type { FillBlankExercise } from "@/lib/curriculum/types";

interface Props {
  exercise: FillBlankExercise;
  value: string;
  disabled: boolean;
  onChange: (v: string) => void;
}

export function FillBlank({ exercise, value, disabled, onChange }: Props) {
  const parts = exercise.template.split("___");
  return (
    <div className="space-y-4">
      <p className="text-lg">{exercise.prompt}</p>
      <div className="bg-slate-900 p-3 rounded font-mono text-sm flex items-center flex-wrap gap-1">
        {parts.map((p, i) => (
          <span key={`part-${i}`} className="text-slate-300">
            {p}
            {i < parts.length - 1 && (
              <input
                type="text"
                value={value}
                disabled={disabled}
                onChange={(e) => onChange(e.target.value)}
                autoCapitalize="off"
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                className="inline-block mx-1 px-2 py-1 bg-slate-800 border border-slate-600 rounded min-w-[80px] text-[var(--color-accent)] focus:outline-none focus:border-[var(--color-accent)]"
              />
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
