"use client";

import { useState } from "react";
import type { CodeChallengeExercise } from "@/lib/curriculum/types";
import { MonacoEditor } from "@/components/monaco/MonacoEditor";
import { checkTypeScript } from "@/lib/compiler/client";

interface Props {
  exercise: CodeChallengeExercise;
  disabled: boolean;
  onResult: (compiled: boolean, testsPassed: boolean, diagnostics: string[]) => void;
}

export function CodeChallenge({ exercise, disabled, onResult }: Props) {
  const [code, setCode] = useState(exercise.starterCode);
  const [diags, setDiags] = useState<string[]>([]);
  const [checking, setChecking] = useState(false);

  const run = async () => {
    setChecking(true);
    const full = `${code}\n\n// --- tests ---\n${exercise.testCode}`;
    const result = await checkTypeScript(full);
    setChecking(false);
    const msgs = result.diagnostics.map((d) => (d.line ? `L${d.line}: ${d.message}` : d.message));
    setDiags(msgs);
    onResult(result.compiled, result.compiled, msgs);
  };

  return (
    <div className="space-y-4">
      <p className="text-lg">{exercise.prompt}</p>
      <MonacoEditor value={code} onChange={setCode} readOnly={disabled} />
      <button
        onClick={run}
        disabled={disabled || checking}
        className="px-4 py-2 bg-slate-700 rounded text-sm min-h-[40px]"
      >
        {checking ? "Sprawdzam…" : "Uruchom testy"}
      </button>
      {diags.length > 0 && (
        <pre className="p-3 bg-red-500/10 border border-red-500/40 rounded text-xs text-red-300 overflow-x-auto">
          {diags.join("\n")}
        </pre>
      )}
    </div>
  );
}
