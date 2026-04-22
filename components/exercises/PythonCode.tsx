"use client";

import { useState } from "react";
import type { PythonCodeExercise } from "@/lib/curriculum/types";
import { MonacoEditor } from "@/components/monaco/MonacoEditor";
import { runPythonTests } from "@/lib/compiler/python/client";

interface Props {
  exercise: PythonCodeExercise;
  disabled: boolean;
  onResult: (passed: boolean, stdout: string, error?: string) => void;
}

type Result = { passed: boolean; stdout: string; error?: string };

export function PythonCode({ exercise, disabled, onResult }: Props) {
  const [code, setCode] = useState(exercise.starterCode);
  const [result, setResult] = useState<Result | null>(null);
  const [running, setRunning] = useState(false);

  const run = async () => {
    setRunning(true);
    const r = await runPythonTests(code, exercise.testCode);
    setRunning(false);
    const typed: Result = {
      passed: r.passed,
      stdout: r.stdout,
      ...(r.error !== undefined ? { error: r.error } : {}),
    };
    setResult(typed);
    onResult(r.passed, r.stdout, r.error);
  };

  return (
    <div className="space-y-4">
      <p className="text-lg">{exercise.prompt}</p>
      <MonacoEditor value={code} onChange={setCode} readOnly={disabled} language="python" />
      <button
        onClick={run}
        disabled={disabled || running}
        className="px-4 py-2 bg-slate-700 rounded text-sm min-h-[40px]"
      >
        {running ? "Uruchamiam Pythona (pierwsze uruchomienie to ~10 MB pobrania)…" : "Uruchom testy"}
      </button>
      {result?.stdout && (
        <pre className="p-3 bg-slate-900 border border-slate-700 rounded text-xs text-slate-200 overflow-x-auto whitespace-pre-wrap">
          {result.stdout}
        </pre>
      )}
      {result?.error && (
        <pre className="p-3 bg-red-500/10 border border-red-500/40 rounded text-xs text-red-300 overflow-x-auto whitespace-pre-wrap">
          {result.error}
        </pre>
      )}
      {result && !result.error && (
        <p
          className={`text-sm font-semibold ${
            result.passed ? "text-[var(--color-success)]" : "text-[var(--color-danger)]"
          }`}
        >
          {result.passed ? "✓ Testy przeszły" : "✗ Testy nie przeszły"}
        </p>
      )}
    </div>
  );
}
