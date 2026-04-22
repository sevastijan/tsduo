import type { Exercise } from "@/lib/curriculum/types";

export type Answer =
  | { kind: "multiple-choice"; index: number }
  | { kind: "fill-blank"; value: string }
  | { kind: "type-output"; value: string }
  | { kind: "match-pairs"; pairs: Array<{ left: string; right: string }> }
  | { kind: "reorder"; items: string[] }
  | { kind: "fix-error"; compiled: boolean }
  | { kind: "code-challenge"; compiled: boolean; testsPassed: boolean }
  | { kind: "type-challenge"; compiled: boolean }
  | { kind: "sql-query"; correct: boolean }
  | { kind: "python-code"; passed: boolean }
  | { kind: "python-output"; value: string };

export interface GradeResult {
  correct: boolean;
  reason?: string;
}

export function grade(exercise: Exercise, answer: Answer): GradeResult {
  if (exercise.kind !== answer.kind) {
    return { correct: false, reason: "answer kind mismatch" };
  }

  switch (exercise.kind) {
    case "multiple-choice":
      if (answer.kind !== "multiple-choice") return { correct: false };
      return { correct: answer.index === exercise.answerIndex };

    case "fill-blank": {
      if (answer.kind !== "fill-blank") return { correct: false };
      const caseInsensitive = exercise.caseSensitive === false;
      const normalize = caseInsensitive
        ? (s: string) => s.trim().toLowerCase()
        : (s: string) => s.trim();
      return { correct: normalize(answer.value) === normalize(exercise.answer) };
    }

    case "type-output":
      if (answer.kind !== "type-output") return { correct: false };
      return { correct: answer.value.trim() === exercise.answer.trim() };

    case "match-pairs": {
      if (answer.kind !== "match-pairs") return { correct: false };
      if (answer.pairs.length !== exercise.pairs.length) return { correct: false };
      const wanted = new Set(exercise.pairs.map((p) => `${p.left}::${p.right}`));
      const got = new Set(answer.pairs.map((p) => `${p.left}::${p.right}`));
      if (wanted.size !== got.size) return { correct: false };
      for (const w of wanted) if (!got.has(w)) return { correct: false };
      return { correct: true };
    }

    case "reorder": {
      if (answer.kind !== "reorder") return { correct: false };
      if (answer.items.length !== exercise.items.length) return { correct: false };
      return {
        correct: exercise.items.every((item, i) => item === answer.items[i]),
      };
    }

    case "fix-error":
      if (answer.kind !== "fix-error") return { correct: false };
      return { correct: answer.compiled };

    case "code-challenge":
      if (answer.kind !== "code-challenge") return { correct: false };
      return { correct: answer.compiled && answer.testsPassed };

    case "type-challenge":
      if (answer.kind !== "type-challenge") return { correct: false };
      return { correct: answer.compiled };

    case "sql-query":
      if (answer.kind !== "sql-query") return { correct: false };
      return { correct: answer.correct };

    case "python-code":
      if (answer.kind !== "python-code") return { correct: false };
      return { correct: answer.passed };

    case "python-output": {
      if (answer.kind !== "python-output") return { correct: false };
      const normalize = (s: string) =>
        s
          .split("\n")
          .map((l) => l.replace(/\s+$/, ""))
          .join("\n")
          .replace(/^\s+|\s+$/g, "");
      return { correct: normalize(answer.value) === normalize(exercise.expectedOutput) };
    }
  }
}
