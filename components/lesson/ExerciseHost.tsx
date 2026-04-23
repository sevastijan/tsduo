"use client";

import { useState } from "react";
import type { Exercise, Lesson } from "@/lib/curriculum/types";
import { grade, type Answer } from "@/lib/exercises/grade";
import { MultipleChoice } from "@/components/exercises/MultipleChoice";
import { FillBlank } from "@/components/exercises/FillBlank";
import { TypeOutput } from "@/components/exercises/TypeOutput";
import { MatchPairs } from "@/components/exercises/MatchPairs";
import { Reorder } from "@/components/exercises/Reorder";
import { FixError } from "@/components/exercises/FixError";
import { CodeChallenge } from "@/components/exercises/CodeChallenge";
import { TypeChallenge } from "@/components/exercises/TypeChallenge";
import { SqlQuery } from "@/components/exercises/SqlQuery";
import { PythonCode } from "@/components/exercises/PythonCode";
import { PythonOutput } from "@/components/exercises/PythonOutput";
import { LessonFooter } from "./LessonFooter";
import { AnswerReveal } from "./AnswerReveal";
import { ExerciseToolbar } from "./ExerciseToolbar";

interface Props {
  exercise: Exercise;
  lesson: Lesson;
  onResult: (correct: boolean) => void;
  onContinue: () => void;
}

type Draft =
  | { kind: "multiple-choice"; index: number | null }
  | { kind: "fill-blank"; value: string }
  | { kind: "type-output"; value: string }
  | { kind: "match-pairs"; pairs: Array<{ left: string; right: string }> }
  | { kind: "reorder"; items: string[] }
  | { kind: "fix-error"; compiled: boolean; checked: boolean }
  | { kind: "code-challenge"; compiled: boolean; testsPassed: boolean; checked: boolean }
  | { kind: "type-challenge"; compiled: boolean; checked: boolean }
  | { kind: "sql-query"; checked: boolean; correct: boolean }
  | { kind: "python-code"; checked: boolean; passed: boolean }
  | { kind: "python-output"; value: string };

function emptyDraft(ex: Exercise): Draft {
  switch (ex.kind) {
    case "multiple-choice":
      return { kind: "multiple-choice", index: null };
    case "fill-blank":
      return { kind: "fill-blank", value: "" };
    case "type-output":
      return { kind: "type-output", value: "" };
    case "match-pairs":
      return { kind: "match-pairs", pairs: [] };
    case "reorder":
      return { kind: "reorder", items: [] };
    case "fix-error":
      return { kind: "fix-error", compiled: false, checked: false };
    case "code-challenge":
      return { kind: "code-challenge", compiled: false, testsPassed: false, checked: false };
    case "type-challenge":
      return { kind: "type-challenge", compiled: false, checked: false };
    case "sql-query":
      return { kind: "sql-query", checked: false, correct: false };
    case "python-code":
      return { kind: "python-code", checked: false, passed: false };
    case "python-output":
      return { kind: "python-output", value: "" };
  }
}

function isComplete(ex: Exercise, draft: Draft): boolean {
  if (ex.kind !== draft.kind) return false;
  if (draft.kind === "multiple-choice") return draft.index !== null;
  if (draft.kind === "fill-blank") return draft.value.trim().length > 0;
  if (draft.kind === "type-output") return draft.value.trim().length > 0;
  if (draft.kind === "match-pairs") {
    if (ex.kind !== "match-pairs") return false;
    return draft.pairs.length === ex.pairs.length;
  }
  if (draft.kind === "reorder") return draft.items.length > 0;
  if (draft.kind === "fix-error") return draft.checked;
  if (draft.kind === "code-challenge") return draft.checked;
  if (draft.kind === "type-challenge") return draft.checked;
  if (draft.kind === "sql-query") return draft.checked;
  if (draft.kind === "python-code") return draft.checked;
  if (draft.kind === "python-output") return draft.value.trim().length > 0;
  return false;
}

function draftToAnswer(draft: Draft): Answer | null {
  if (draft.kind === "multiple-choice")
    return draft.index === null ? null : { kind: "multiple-choice", index: draft.index };
  if (draft.kind === "fill-blank") return { kind: "fill-blank", value: draft.value };
  if (draft.kind === "type-output") return { kind: "type-output", value: draft.value };
  if (draft.kind === "match-pairs") return { kind: "match-pairs", pairs: draft.pairs };
  if (draft.kind === "reorder") return { kind: "reorder", items: draft.items };
  if (draft.kind === "fix-error") return { kind: "fix-error", compiled: draft.compiled };
  if (draft.kind === "code-challenge")
    return { kind: "code-challenge", compiled: draft.compiled, testsPassed: draft.testsPassed };
  if (draft.kind === "type-challenge")
    return { kind: "type-challenge", compiled: draft.compiled };
  if (draft.kind === "sql-query")
    return { kind: "sql-query", correct: draft.correct };
  if (draft.kind === "python-code")
    return { kind: "python-code", passed: draft.passed };
  if (draft.kind === "python-output")
    return { kind: "python-output", value: draft.value };
  return null;
}

export function ExerciseHost({ exercise, lesson, onResult, onContinue }: Props) {
  const [draft, setDraft] = useState<Draft>(() => emptyDraft(exercise));
  const [state, setState] = useState<"idle" | "correct" | "incorrect">("idle");

  const check = () => {
    const answer = draftToAnswer(draft);
    if (!answer) return;
    const result = grade(exercise, answer);
    setState(result.correct ? "correct" : "incorrect");
    onResult(result.correct);
  };

  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 p-6 overflow-y-auto space-y-4">
        <ExerciseToolbar exercise={exercise} lesson={lesson} />
        {exercise.kind === "multiple-choice" && (
          <MultipleChoice
            exercise={exercise}
            value={draft.kind === "multiple-choice" ? draft.index : null}
            disabled={state !== "idle"}
            onChange={(i) => setDraft({ kind: "multiple-choice", index: i })}
          />
        )}
        {exercise.kind === "fill-blank" && (
          <FillBlank
            exercise={exercise}
            value={draft.kind === "fill-blank" ? draft.value : ""}
            disabled={state !== "idle"}
            onChange={(v) => setDraft({ kind: "fill-blank", value: v })}
          />
        )}
        {exercise.kind === "type-output" && (
          <TypeOutput
            exercise={exercise}
            value={draft.kind === "type-output" ? draft.value : ""}
            disabled={state !== "idle"}
            onChange={(v) => setDraft({ kind: "type-output", value: v })}
          />
        )}
        {exercise.kind === "match-pairs" && (
          <MatchPairs
            exercise={exercise}
            disabled={state !== "idle"}
            onChange={(pairs) => setDraft({ kind: "match-pairs", pairs })}
          />
        )}
        {exercise.kind === "reorder" && (
          <Reorder
            exercise={exercise}
            disabled={state !== "idle"}
            onChange={(items) => setDraft({ kind: "reorder", items })}
          />
        )}
        {exercise.kind === "fix-error" && (
          <FixError
            exercise={exercise}
            disabled={state !== "idle"}
            onResult={(compiled) =>
              setDraft({ kind: "fix-error", compiled, checked: true })
            }
          />
        )}
        {exercise.kind === "code-challenge" && (
          <CodeChallenge
            exercise={exercise}
            disabled={state !== "idle"}
            onResult={(compiled, testsPassed) =>
              setDraft({ kind: "code-challenge", compiled, testsPassed, checked: true })
            }
          />
        )}
        {exercise.kind === "type-challenge" && (
          <TypeChallenge
            exercise={exercise}
            disabled={state !== "idle"}
            onResult={(compiled) =>
              setDraft({ kind: "type-challenge", compiled, checked: true })
            }
          />
        )}
        {exercise.kind === "sql-query" && (
          <SqlQuery
            exercise={exercise}
            disabled={state !== "idle"}
            onResult={(correct) =>
              setDraft({ kind: "sql-query", checked: true, correct })
            }
          />
        )}
        {exercise.kind === "python-code" && (
          <PythonCode
            exercise={exercise}
            disabled={state !== "idle"}
            onResult={(passed) =>
              setDraft({ kind: "python-code", checked: true, passed })
            }
          />
        )}
        {exercise.kind === "python-output" && (
          <PythonOutput
            exercise={exercise}
            value={draft.kind === "python-output" ? draft.value : ""}
            disabled={state !== "idle"}
            onChange={(v) => setDraft({ kind: "python-output", value: v })}
          />
        )}
        {state === "incorrect" && <AnswerReveal exercise={exercise} />}
        {state === "incorrect" && exercise.explanation && (
          <p className="mt-4 text-sm text-slate-400 italic">{exercise.explanation}</p>
        )}
      </div>
      <LessonFooter
        state={state}
        disabled={state === "idle" ? !isComplete(exercise, draft) : false}
        onCheck={check}
        onContinue={onContinue}
      />
    </div>
  );
}
