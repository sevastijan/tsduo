"use client";

import type { TypeOutputExercise } from "@/lib/curriculum/types";

interface Props {
  exercise: TypeOutputExercise;
  value: string;
  disabled: boolean;
  onChange: (v: string) => void;
}

export function TypeOutput({ exercise, value, disabled, onChange }: Props) {
  return (
    <div className="space-y-4">
      <p className="text-lg">{exercise.prompt}</p>
      <pre className="bg-slate-900 p-3 rounded text-sm overflow-x-auto">
        <code>{exercise.code}</code>
      </pre>
      <input
        type="text"
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        autoCapitalize="off"
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        placeholder="Wpisz odpowiedź…"
        className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-[var(--color-accent)] font-mono focus:outline-none focus:border-[var(--color-accent)]"
      />
    </div>
  );
}
