export type ExerciseKind =
  | "multiple-choice"
  | "fill-blank"
  | "type-output"
  | "match-pairs"
  | "reorder"
  | "fix-error"
  | "code-challenge"
  | "type-challenge";

interface ExerciseBase {
  id: string;
  prompt: string;
  explanation?: string;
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

export type Exercise =
  | MultipleChoiceExercise
  | FillBlankExercise
  | TypeOutputExercise
  | MatchPairsExercise
  | ReorderExercise
  | FixErrorExercise
  | CodeChallengeExercise
  | TypeChallengeExercise;

export type LessonLevel = "junior" | "mid" | "senior";

export interface Lesson {
  id: string; // np. "junior-L01"
  level: LessonLevel;
  order: number;
  title: string;
  theory: string; // markdown
  gotcha?: string;
  docsLink?: string;
  exercises: Exercise[];
  isBoss?: boolean;
}

export interface Section {
  level: LessonLevel;
  title: string;
  lessons: Lesson[];
}
