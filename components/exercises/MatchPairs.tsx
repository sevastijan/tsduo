"use client";

import { useMemo, useState } from "react";
import type { MatchPairsExercise } from "@/lib/curriculum/types";

interface Props {
  exercise: MatchPairsExercise;
  disabled: boolean;
  onChange: (pairs: Array<{ left: string; right: string }>) => void;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j]!, copy[i]!];
  }
  return copy;
}

export function MatchPairs({ exercise, disabled, onChange }: Props) {
  const [lefts] = useState(() => exercise.pairs.map((p) => p.left));
  const [rights] = useState(() => shuffle(exercise.pairs.map((p) => p.right)));
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matches, setMatches] = useState<Record<string, string>>({});

  const matchedLefts = useMemo(() => new Set(Object.keys(matches)), [matches]);
  const matchedRights = useMemo(() => new Set(Object.values(matches)), [matches]);

  const selectLeft = (l: string) => {
    if (disabled || matchedLefts.has(l)) return;
    setSelectedLeft(l);
  };

  const selectRight = (r: string) => {
    if (disabled || matchedRights.has(r) || selectedLeft === null) return;
    const next = { ...matches, [selectedLeft]: r };
    setMatches(next);
    setSelectedLeft(null);
    onChange(Object.entries(next).map(([left, right]) => ({ left, right })));
  };

  return (
    <div className="space-y-4">
      <p className="text-lg">{exercise.prompt}</p>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          {lefts.map((l) => {
            const matched = matchedLefts.has(l);
            const active = selectedLeft === l;
            return (
              <button
                key={l}
                disabled={disabled || matched}
                onClick={() => selectLeft(l)}
                className={`w-full py-3 px-2 rounded-lg border min-h-[48px] transition-colors ${
                  matched
                    ? "border-[var(--color-success)] bg-green-500/10 text-slate-500 line-through"
                    : active
                      ? "border-[var(--color-accent)] bg-sky-500/10"
                      : "border-slate-700"
                }`}
              >
                {l}
              </button>
            );
          })}
        </div>
        <div className="space-y-2">
          {rights.map((r) => {
            const matched = matchedRights.has(r);
            return (
              <button
                key={r}
                disabled={disabled || matched}
                onClick={() => selectRight(r)}
                className={`w-full py-3 px-2 rounded-lg border min-h-[48px] transition-colors ${
                  matched
                    ? "border-[var(--color-success)] bg-green-500/10 text-slate-500 line-through"
                    : "border-slate-700"
                }`}
              >
                {r}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
