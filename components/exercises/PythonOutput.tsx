"use client";

import { useState } from "react";
import type { PythonOutputExercise } from "@/lib/curriculum/types";
import { runPython } from "@/lib/compiler/python/client";

interface Props {
  exercise: PythonOutputExercise;
  value: string;
  disabled: boolean;
  onChange: (v: string) => void;
  onAutocheck?: (actual: string) => void; // optional: run once to show actual output
}

export function PythonOutput({ exercise, value, disabled, onChange }: Props) {
  const [actual, setActual] = useState<string | null>(null);
  const [running, setRunning] = useState(false);

  const runAndReveal = async () => {
    setRunning(true);
    const r = await runPython(exercise.code);
    setRunning(false);
    setActual(r.stdout);
  };

  return (
    <div className="space-y-4">
      <p className="text-lg">{exercise.prompt}</p>
      <pre className="p-3 bg-slate-900 border border-slate-700 rounded text-sm overflow-x-auto whitespace-pre-wrap">
        {exercise.code}
      </pre>
      <div>
        <label className="block text-sm text-slate-400 mb-1">
          Wpisz co zostanie wypisane (każda linia to osobny wiersz):
        </label>
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          rows={4}
          autoCapitalize="off"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          placeholder="Twoja odpowiedź…"
          className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded font-mono text-[var(--color-accent)] focus:outline-none focus:border-[var(--color-accent)]"
        />
      </div>
      {actual !== null && (
        <div>
          <div className="text-xs text-slate-400 uppercase tracking-wide mb-1">Faktyczny output</div>
          <pre className="p-3 bg-slate-900 border border-slate-700 rounded text-xs whitespace-pre-wrap">
            {actual.length > 0 ? actual : <span className="text-slate-500 italic">(pusty)</span>}
          </pre>
        </div>
      )}
      {!disabled && actual === null && (
        <button
          onClick={runAndReveal}
          disabled={running}
          className="px-3 py-1 bg-slate-800 rounded text-xs text-slate-400"
        >
          {running ? "…" : "Potrzebujesz podpowiedzi? Pokaż faktyczny output"}
        </button>
      )}
    </div>
  );
}
