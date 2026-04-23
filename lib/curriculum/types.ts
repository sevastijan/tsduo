export type ExerciseKind =
  | "multiple-choice"
  | "fill-blank"
  | "type-output"
  | "match-pairs"
  | "reorder"
  | "fix-error"
  | "code-challenge"
  | "type-challenge"
  | "sql-query"
  | "python-code"
  | "python-output";

interface ExerciseBase {
  id: string;
  prompt: string;
  explanation?: string;
  docsLink?: string;
  docsLabel?: string;
}

export interface MultipleChoiceExercise extends ExerciseBase {
  kind: "multiple-choice";
  code?: string;
  options: string[];
  answerIndex: number;
}

export interface FillBlankExercise extends ExerciseBase {
  kind: "fill-blank";
  template: string; // użyj `___` jako placeholder
  answer: string;
  caseSensitive?: boolean;
}

export interface TypeOutputExercise extends ExerciseBase {
  kind: "type-output";
  code: string;
  answer: string;
}

export interface MatchPairsExercise extends ExerciseBase {
  kind: "match-pairs";
  pairs: Array<{ left: string; right: string }>;
}

export interface ReorderExercise extends ExerciseBase {
  kind: "reorder";
  items: string[]; // poprawna kolejność
}

export interface FixErrorExercise extends ExerciseBase {
  kind: "fix-error";
  brokenCode: string;
  hint?: string;
}

export interface CodeChallengeExercise extends ExerciseBase {
  kind: "code-challenge";
  starterCode: string;
  testCode: string; // dopisywany na dole — zawiera expectType / runtime asserts
}

export interface TypeChallengeExercise extends ExerciseBase {
  kind: "type-challenge";
  starterCode: string;
  testCode: string; // Equal<Expected, Actual> assertions
}

export interface SqlQueryExercise extends ExerciseBase {
  kind: "sql-query";
  schema: string;
  starterQuery?: string;
  expected: Array<Array<string | number | null>>;
  expectedColumns: string[];
  orderMatters?: boolean;
}

export interface PythonCodeExercise extends ExerciseBase {
  kind: "python-code";
  starterCode: string;
  testCode: string;
}

export interface PythonOutputExercise extends ExerciseBase {
  kind: "python-output";
  code: string;
  expectedOutput: string;
}

export type Exercise =
  | MultipleChoiceExercise
  | FillBlankExercise
  | TypeOutputExercise
  | MatchPairsExercise
  | ReorderExercise
  | FixErrorExercise
  | CodeChallengeExercise
  | TypeChallengeExercise
  | SqlQueryExercise
  | PythonCodeExercise
  | PythonOutputExercise;

export type LessonLevel = "junior" | "mid" | "senior";

export type TrackId = "typescript" | "sql" | "python" | "dsa";

export interface TrackMeta {
  id: TrackId;
  title: string;
  shortTitle: string;
  description: string;
  color: string;
  interpreter: "tsc" | "sqljs" | "pyodide";
  icon: string;
}

export interface Lesson {
  id: string; // np. "ts-junior-L01"
  track: TrackId;
  level: LessonLevel;
  order: number;
  title: string;
  theory: string; // markdown
  gotcha?: string;
  docsLink?: string;
  exercises: Exercise[];
  isBoss?: boolean;
}

