"use client";

import { useState } from "react";
import type { SqlQueryExercise } from "@/lib/curriculum/types";
import { MonacoEditor } from "@/components/monaco/MonacoEditor";
import { runSql } from "@/lib/compiler/sql/client";
import { ResultTable } from "./ResultTable";

interface Props {
  exercise: SqlQueryExercise;
  disabled: boolean;
  onResult: (correct: boolean, error?: string) => void;
}

type Result = {
  columns: string[];
  rows: Array<Array<string | number | null>>;
  error?: string;
};

function normalizeRows(
  rows: Array<Array<string | number | null>>,
  orderMatters: boolean,
): string {
  const serialized = rows.map((r) => JSON.stringify(r));
  if (!orderMatters) serialized.sort();
  return JSON.stringify(serialized);
}

export function SqlQuery({ exercise, disabled, onResult }: Props) {
  const [query, setQuery] = useState(exercise.starterQuery ?? "SELECT * FROM ");
  const [result, setResult] = useState<Result | null>(null);
  const [running, setRunning] = useState(false);

  const run = async () => {
    setRunning(true);
    const r = await runSql(exercise.schema, query);
    setRunning(false);
    const typed: Result = {
      columns: r.columns,
      rows: r.rows,
      ...(r.error !== undefined ? { error: r.error } : {}),
    };
    setResult(typed);
    if (r.error) {
      onResult(false, r.error);
      return;
    }
    const orderMatters = exercise.orderMatters ?? false;
    const columnsMatch =
      r.columns.length === exercise.expectedColumns.length &&
      r.columns.every((c, i) => c === exercise.expectedColumns[i]);
    const rowsMatch =
      normalizeRows(r.rows, orderMatters) ===
      normalizeRows(exercise.expected, orderMatters);
    onResult(columnsMatch && rowsMatch);
  };

  return (
    <div className="space-y-4">
      <p className="text-lg">{exercise.prompt}</p>
      <details className="text-xs">
        <summary className="cursor-pointer text-slate-400">Schemat tabel (tap aby zobaczyć)</summary>
        <pre className="mt-2 overflow-x-auto rounded bg-slate-900 p-3 text-slate-300">
          {exercise.schema}
        </pre>
      </details>
      <MonacoEditor value={query} onChange={setQuery} readOnly={disabled} language="sql" />
      <button
        onClick={run}
        disabled={disabled || running}
        className="px-4 py-2 bg-slate-700 rounded text-sm min-h-[40px]"
      >
        {running ? "Uruchamiam…" : "Uruchom zapytanie"}
      </button>
      {result?.error && (
        <pre className="p-3 bg-red-500/10 border border-red-500/40 rounded text-xs text-red-300 overflow-x-auto">
          {result.error}
        </pre>
      )}
      {result && !result.error && (
        <ResultTable columns={result.columns} rows={result.rows} title="Twój wynik" />
      )}
      {result && !result.error && (
        <ResultTable
          columns={exercise.expectedColumns}
          rows={exercise.expected}
          title="Oczekiwany wynik"
        />
      )}
    </div>
  );
}
