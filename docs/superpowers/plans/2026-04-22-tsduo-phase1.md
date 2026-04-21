# tsduo — Phase 1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Zbudować działającą Duolingo-style aplikację do nauki TypeScript, wdrożyć na Vercel, z pełną sekcją Junior (15 lekcji + boss), mobile-first PWA.

**Architecture:** Next.js 15 App Router + Zustand (localStorage) + Monaco w Web Workerze do realnego tsc. Curriculum jako typowane dane, 8 typów ćwiczeń renderowanych przez dispatcher (ExerciseHost). Żadnego backendu w MVP.

**Tech Stack:** Next.js 15, TypeScript (strict), Tailwind CSS v4, Zustand + persist, Framer Motion, @dnd-kit/core, Monaco Editor, @typescript/vfs, Vitest, pnpm, Vercel.

---

## File Structure

```
tsduo/
├── app/
│   ├── layout.tsx                # shell, safe areas, PWA meta
│   ├── globals.css               # Tailwind + CSS vars
│   ├── page.tsx                  # mapa kursu (/)
│   ├── lesson/[id]/page.tsx
│   ├── boss/[id]/page.tsx
│   ├── profile/page.tsx
│   ├── review/page.tsx
│   └── manifest.ts               # PWA manifest
├── components/
│   ├── exercises/                # 8 rendererów
│   ├── lesson/                   # ExerciseHost, HeartsBar, ProgressBar, itd.
│   ├── map/                      # CourseMap, LessonNode, SectionRow
│   ├── nav/                      # BottomNav (mobile), TopNav (desktop)
│   └── monaco/                   # MonacoEditor, MobileToolbar, FullscreenSheet
├── lib/
│   ├── curriculum/
│   │   ├── types.ts              # Lesson, Exercise, Section
│   │   ├── index.ts              # agregator
│   │   └── junior/L01..L15.ts
│   ├── compiler/
│   │   ├── worker.ts             # Web Worker, vfs + tsc
│   │   ├── client.ts             # main-thread API
│   │   └── libs.ts               # lib.*.d.ts preload
│   ├── store/
│   │   ├── progress.ts           # XP, streak, ukończone
│   │   ├── session.ts            # aktywna lekcja
│   │   └── review.ts             # SRS queue
│   ├── exercises/
│   │   ├── grade.ts              # logika oceniania
│   │   └── id.ts                 # helpers do ID
│   ├── xp.ts                     # reguły XP/streak
│   ├── srs.ts                    # interwały SRS
│   └── achievements.ts           # definicje + checker
├── public/
│   ├── icon-192.png
│   └── icon-512.png
├── tests/                        # Vitest
│   ├── xp.test.ts
│   ├── srs.test.ts
│   ├── grade.test.ts
│   └── achievements.test.ts
├── package.json
├── tsconfig.json
├── next.config.ts
├── postcss.config.mjs
├── vitest.config.ts
└── README.md
```

Pliki są dzielone po odpowiedzialności. Logika oceniania/XP/SRS jest czystymi funkcjami (łatwo testować), Zustand store'y są cienkie (trzymają stan + wywołują funkcje), komponenty UI nie wiedzą nic o persystencji.

---

## Task 1: Scaffold Next.js project

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `app/layout.tsx`, `app/globals.css`, `app/page.tsx`, `.gitignore`

- [ ] **Step 1: Init pnpm project z Next.js**

W `/Users/sebastiansleczka/Code/tsduo`:

```bash
pnpm init
pnpm add next@15 react@19 react-dom@19
pnpm add -D typescript @types/react @types/react-dom @types/node
pnpm add -D tailwindcss@next @tailwindcss/postcss@next postcss
```

- [ ] **Step 2: Zapisz `package.json` scripts**

Nadpisz `scripts` sekcję w `package.json`:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "test": "vitest run",
    "test:watch": "vitest"
  }
}
```

- [ ] **Step 3: Stwórz `tsconfig.json`**

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["dom", "dom.iterable", "esnext", "webworker"],
    "allowJs": false,
    "skipLibCheck": true,
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

- [ ] **Step 4: Stwórz `next.config.ts`**

```ts
import type { NextConfig } from "next";

const config: NextConfig = {
  reactStrictMode: true,
  experimental: {
    typedRoutes: true,
  },
};

export default config;
```

- [ ] **Step 5: Stwórz `postcss.config.mjs`**

```js
export default {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
```

- [ ] **Step 6: Stwórz `app/globals.css`**

```css
@import "tailwindcss";

@theme {
  --color-bg: #0f172a;
  --color-surface: #1e293b;
  --color-accent: #38bdf8;
  --color-success: #22c55e;
  --color-danger: #ef4444;
  --color-heart: #ef4444;
  --color-xp: #f59e0b;
}

html, body {
  background: var(--color-bg);
  color: #e2e8f0;
  -webkit-font-smoothing: antialiased;
  overscroll-behavior: none;
}

body {
  padding-top: env(safe-area-inset-top);
  padding-bottom: env(safe-area-inset-bottom);
}
```

- [ ] **Step 7: Stwórz `app/layout.tsx`**

```tsx
import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "tsduo — ucz się TypeScript",
  description: "Kurs TypeScript od juniora do seniora",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0f172a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <body className="min-h-[100dvh]">{children}</body>
    </html>
  );
}
```

- [ ] **Step 8: Stwórz `app/page.tsx` (placeholder)**

```tsx
export default function Home() {
  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold">tsduo</h1>
      <p className="mt-2 text-slate-400">Ładowanie mapy kursu...</p>
    </main>
  );
}
```

- [ ] **Step 9: Stwórz `.gitignore`**

```
node_modules
.next
.vercel
.env*.local
next-env.d.ts
```

- [ ] **Step 10: Verify dev server**

```bash
pnpm dev
```

Otwórz http://localhost:3000 — widzisz "tsduo / Ładowanie mapy kursu...". Ctrl+C.

- [ ] **Step 11: Commit**

```bash
git add .
git commit -m "feat: scaffold Next.js 15 + Tailwind v4 + strict TS"
```

---

## Task 2: Install core dependencies

**Files:**
- Modify: `package.json`

- [ ] **Step 1: Zainstaluj runtime deps**

```bash
pnpm add zustand framer-motion @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities
pnpm add monaco-editor @monaco-editor/react
pnpm add @typescript/vfs typescript
```

- [ ] **Step 2: Zainstaluj dev deps (Vitest + typy)**

```bash
pnpm add -D vitest @vitest/ui @types/node jsdom @testing-library/react @testing-library/dom
```

- [ ] **Step 3: Stwórz `vitest.config.ts`**

```ts
import { defineConfig } from "vitest/config";
import path from "node:path";

export default defineConfig({
  test: {
    environment: "jsdom",
    globals: true,
    include: ["tests/**/*.test.ts", "tests/**/*.test.tsx"],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "."),
    },
  },
});
```

- [ ] **Step 4: Commit**

```bash
git add package.json pnpm-lock.yaml vitest.config.ts
git commit -m "chore: add runtime and test dependencies"
```

---

## Task 3: Domain types (Lesson, Exercise)

**Files:**
- Create: `lib/curriculum/types.ts`

- [ ] **Step 1: Stwórz `lib/curriculum/types.ts`**

```ts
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
```

- [ ] **Step 2: Type-check**

```bash
pnpm exec tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add lib/curriculum/types.ts
git commit -m "feat(types): add Lesson and Exercise domain types"
```

---

## Task 4: Grading logic (TDD)

**Files:**
- Create: `lib/exercises/grade.ts`, `tests/grade.test.ts`

- [ ] **Step 1: Napisz failing test**

`tests/grade.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { grade } from "@/lib/exercises/grade";
import type { Exercise } from "@/lib/curriculum/types";

describe("grade()", () => {
  it("multiple-choice: correct index passes", () => {
    const ex: Exercise = {
      id: "1",
      kind: "multiple-choice",
      prompt: "?",
      options: ["a", "b"],
      answerIndex: 1,
    };
    expect(grade(ex, { kind: "multiple-choice", index: 1 }).correct).toBe(true);
    expect(grade(ex, { kind: "multiple-choice", index: 0 }).correct).toBe(false);
  });

  it("fill-blank: trims and compares", () => {
    const ex: Exercise = {
      id: "2",
      kind: "fill-blank",
      prompt: "?",
      template: "const x: ___ = 5",
      answer: "number",
    };
    expect(grade(ex, { kind: "fill-blank", value: " number " }).correct).toBe(true);
    expect(grade(ex, { kind: "fill-blank", value: "Number" }).correct).toBe(false);
  });

  it("type-output: exact string match", () => {
    const ex: Exercise = {
      id: "3",
      kind: "type-output",
      prompt: "?",
      code: "console.log(1+1)",
      answer: "2",
    };
    expect(grade(ex, { kind: "type-output", value: "2" }).correct).toBe(true);
    expect(grade(ex, { kind: "type-output", value: "two" }).correct).toBe(false);
  });

  it("match-pairs: all pairs must match", () => {
    const ex: Exercise = {
      id: "4",
      kind: "match-pairs",
      prompt: "?",
      pairs: [
        { left: "string", right: "hello" },
        { left: "number", right: "42" },
      ],
    };
    expect(
      grade(ex, {
        kind: "match-pairs",
        pairs: [
          { left: "string", right: "hello" },
          { left: "number", right: "42" },
        ],
      }).correct,
    ).toBe(true);
    expect(
      grade(ex, {
        kind: "match-pairs",
        pairs: [
          { left: "string", right: "42" },
          { left: "number", right: "hello" },
        ],
      }).correct,
    ).toBe(false);
  });

  it("reorder: exact order required", () => {
    const ex: Exercise = {
      id: "5",
      kind: "reorder",
      prompt: "?",
      items: ["a", "b", "c"],
    };
    expect(grade(ex, { kind: "reorder", items: ["a", "b", "c"] }).correct).toBe(true);
    expect(grade(ex, { kind: "reorder", items: ["b", "a", "c"] }).correct).toBe(false);
  });
});
```

- [ ] **Step 2: Run test — verify FAIL**

```bash
pnpm test grade
```

Expected: FAIL (file not found).

- [ ] **Step 3: Implement `grade`**

`lib/exercises/grade.ts`:

```ts
import type { Exercise } from "@/lib/curriculum/types";

export type Answer =
  | { kind: "multiple-choice"; index: number }
  | { kind: "fill-blank"; value: string }
  | { kind: "type-output"; value: string }
  | { kind: "match-pairs"; pairs: Array<{ left: string; right: string }> }
  | { kind: "reorder"; items: string[] }
  | { kind: "fix-error"; compiled: boolean }
  | { kind: "code-challenge"; compiled: boolean; testsPassed: boolean }
  | { kind: "type-challenge"; compiled: boolean };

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
      const normalize = exercise.caseSensitive
        ? (s: string) => s.trim()
        : (s: string) => s.trim().toLowerCase();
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
  }
}
```

- [ ] **Step 4: Run test — verify PASS**

```bash
pnpm test grade
```

Expected: all 5 tests pass.

- [ ] **Step 5: Commit**

```bash
git add lib/exercises/grade.ts tests/grade.test.ts
git commit -m "feat(grade): add exercise grading with TDD"
```

---

## Task 5: XP and streak logic (TDD)

**Files:**
- Create: `lib/xp.ts`, `tests/xp.test.ts`

- [ ] **Step 1: Napisz failing test**

`tests/xp.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { calcLessonXp, calcComboBonus, computeStreak } from "@/lib/xp";

describe("calcLessonXp", () => {
  it("base 10 XP for lesson", () => {
    expect(calcLessonXp({ isBoss: false, mistakes: 1, combo: 0 })).toBe(10);
  });

  it("perfect adds +5", () => {
    expect(calcLessonXp({ isBoss: false, mistakes: 0, combo: 0 })).toBe(15);
  });

  it("boss adds +10", () => {
    expect(calcLessonXp({ isBoss: true, mistakes: 1, combo: 0 })).toBe(20);
  });

  it("boss perfect adds +5 more", () => {
    expect(calcLessonXp({ isBoss: true, mistakes: 0, combo: 0 })).toBe(25);
  });

  it("combo adds +1 per 3 correct in a row", () => {
    expect(calcLessonXp({ isBoss: false, mistakes: 0, combo: 9 })).toBe(15 + 3);
  });
});

describe("calcComboBonus", () => {
  it("returns floor(combo/3)", () => {
    expect(calcComboBonus(0)).toBe(0);
    expect(calcComboBonus(2)).toBe(0);
    expect(calcComboBonus(3)).toBe(1);
    expect(calcComboBonus(9)).toBe(3);
  });
});

describe("computeStreak", () => {
  const day = (iso: string) => new Date(iso).getTime();

  it("first-ever lesson → streak 1", () => {
    expect(computeStreak({ lastActiveAt: null, currentStreak: 0, now: day("2026-04-22") })).toEqual({
      currentStreak: 1,
      lastActiveAt: day("2026-04-22"),
    });
  });

  it("same day — streak unchanged", () => {
    expect(
      computeStreak({
        lastActiveAt: day("2026-04-22T09:00:00Z"),
        currentStreak: 5,
        now: day("2026-04-22T20:00:00Z"),
      }),
    ).toEqual({ currentStreak: 5, lastActiveAt: day("2026-04-22T20:00:00Z") });
  });

  it("next day — streak +1", () => {
    expect(
      computeStreak({
        lastActiveAt: day("2026-04-22"),
        currentStreak: 5,
        now: day("2026-04-23"),
      }).currentStreak,
    ).toBe(6);
  });

  it("2+ days gap — streak resets to 1", () => {
    expect(
      computeStreak({
        lastActiveAt: day("2026-04-20"),
        currentStreak: 5,
        now: day("2026-04-23"),
      }).currentStreak,
    ).toBe(1);
  });
});
```

- [ ] **Step 2: Run — FAIL**

```bash
pnpm test xp
```

- [ ] **Step 3: Implement**

`lib/xp.ts`:

```ts
export interface LessonXpInput {
  isBoss: boolean;
  mistakes: number;
  combo: number;
}

export function calcComboBonus(combo: number): number {
  return Math.floor(combo / 3);
}

export function calcLessonXp(input: LessonXpInput): number {
  const base = input.isBoss ? 20 : 10;
  const perfect = input.mistakes === 0 ? 5 : 0;
  return base + perfect + calcComboBonus(input.combo);
}

export interface StreakInput {
  lastActiveAt: number | null;
  currentStreak: number;
  now: number;
}

export interface StreakResult {
  currentStreak: number;
  lastActiveAt: number;
}

const DAY_MS = 24 * 60 * 60 * 1000;

function startOfDayUtc(ts: number): number {
  const d = new Date(ts);
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
}

export function computeStreak(input: StreakInput): StreakResult {
  const { lastActiveAt, currentStreak, now } = input;
  if (lastActiveAt === null) {
    return { currentStreak: 1, lastActiveAt: now };
  }
  const lastDay = startOfDayUtc(lastActiveAt);
  const today = startOfDayUtc(now);
  const diffDays = Math.round((today - lastDay) / DAY_MS);

  if (diffDays === 0) {
    return { currentStreak, lastActiveAt: now };
  }
  if (diffDays === 1) {
    return { currentStreak: currentStreak + 1, lastActiveAt: now };
  }
  return { currentStreak: 1, lastActiveAt: now };
}
```

- [ ] **Step 4: Run — PASS**

```bash
pnpm test xp
```

- [ ] **Step 5: Commit**

```bash
git add lib/xp.ts tests/xp.test.ts
git commit -m "feat(xp): add XP rules and streak logic with TDD"
```

---

## Task 6: SRS (spaced repetition) logic (TDD)

**Files:**
- Create: `lib/srs.ts`, `tests/srs.test.ts`

- [ ] **Step 1: Failing test**

`tests/srs.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { scheduleNext, dueNow, type ReviewItem } from "@/lib/srs";

const baseItem = (overrides: Partial<ReviewItem> = {}): ReviewItem => ({
  exerciseId: "ex-1",
  stage: 0,
  dueAt: 0,
  ...overrides,
});

describe("scheduleNext", () => {
  it("first failure → due in 1 day, stage 0", () => {
    const now = Date.UTC(2026, 3, 22);
    const r = scheduleNext(null, { correct: false, now });
    expect(r.stage).toBe(0);
    expect(r.dueAt - now).toBe(24 * 60 * 60 * 1000);
  });

  it("correct on stage 0 → stage 1 (3 days)", () => {
    const now = Date.UTC(2026, 3, 22);
    const r = scheduleNext(baseItem({ stage: 0 }), { correct: true, now });
    expect(r.stage).toBe(1);
    expect(r.dueAt - now).toBe(3 * 24 * 60 * 60 * 1000);
  });

  it("correct on stage 1 → stage 2 (7 days)", () => {
    const now = Date.UTC(2026, 3, 22);
    const r = scheduleNext(baseItem({ stage: 1 }), { correct: true, now });
    expect(r.stage).toBe(2);
    expect(r.dueAt - now).toBe(7 * 24 * 60 * 60 * 1000);
  });

  it("correct on stage 2 → stage 3 (30 days, graduated)", () => {
    const now = Date.UTC(2026, 3, 22);
    const r = scheduleNext(baseItem({ stage: 2 }), { correct: true, now });
    expect(r.stage).toBe(3);
    expect(r.dueAt - now).toBe(30 * 24 * 60 * 60 * 1000);
  });

  it("incorrect at any stage → back to stage 0 (1 day)", () => {
    const now = Date.UTC(2026, 3, 22);
    const r = scheduleNext(baseItem({ stage: 2 }), { correct: false, now });
    expect(r.stage).toBe(0);
    expect(r.dueAt - now).toBe(24 * 60 * 60 * 1000);
  });
});

describe("dueNow", () => {
  it("returns only items with dueAt <= now", () => {
    const now = Date.UTC(2026, 3, 22);
    const items: ReviewItem[] = [
      { exerciseId: "a", stage: 0, dueAt: now - 1000 },
      { exerciseId: "b", stage: 1, dueAt: now + 1000 },
      { exerciseId: "c", stage: 2, dueAt: now },
    ];
    const due = dueNow(items, now);
    expect(due.map((i) => i.exerciseId)).toEqual(["a", "c"]);
  });
});
```

- [ ] **Step 2: Run — FAIL**

- [ ] **Step 3: Implement**

`lib/srs.ts`:

```ts
const DAY_MS = 24 * 60 * 60 * 1000;
const INTERVALS_DAYS = [1, 3, 7, 30];

export interface ReviewItem {
  exerciseId: string;
  stage: number; // 0..3
  dueAt: number;
}

export interface ReviewInput {
  correct: boolean;
  now: number;
}

export function scheduleNext(current: ReviewItem | null, input: ReviewInput): ReviewItem {
  const exerciseId = current?.exerciseId ?? "";
  if (!input.correct) {
    return {
      exerciseId,
      stage: 0,
      dueAt: input.now + INTERVALS_DAYS[0]! * DAY_MS,
    };
  }
  const curStage = current?.stage ?? 0;
  const nextStage = Math.min(curStage + 1, INTERVALS_DAYS.length - 1);
  return {
    exerciseId,
    stage: nextStage,
    dueAt: input.now + INTERVALS_DAYS[nextStage]! * DAY_MS,
  };
}

export function dueNow(items: ReviewItem[], now: number): ReviewItem[] {
  return items.filter((i) => i.dueAt <= now);
}
```

- [ ] **Step 4: Run — PASS**

- [ ] **Step 5: Commit**

```bash
git add lib/srs.ts tests/srs.test.ts
git commit -m "feat(srs): add spaced-repetition scheduling with TDD"
```

---

## Task 7: Achievements (TDD)

**Files:**
- Create: `lib/achievements.ts`, `tests/achievements.test.ts`

- [ ] **Step 1: Failing test**

`tests/achievements.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { checkAchievements, ACHIEVEMENTS, type ProgressSnapshot } from "@/lib/achievements";

const snap = (overrides: Partial<ProgressSnapshot> = {}): ProgressSnapshot => ({
  totalXp: 0,
  currentStreak: 0,
  lessonsCompleted: new Set(),
  perfectBoss: false,
  typeChallengesSolved: 0,
  unlocked: new Set(),
  ...overrides,
});

describe("checkAchievements", () => {
  it("unlocks 'First 100 XP' at 100+", () => {
    const r = checkAchievements(snap({ totalXp: 120 }));
    expect(r).toContain("xp-100");
  });

  it("doesn't re-unlock already earned", () => {
    const r = checkAchievements(
      snap({ totalXp: 120, unlocked: new Set(["xp-100"]) }),
    );
    expect(r).not.toContain("xp-100");
  });

  it("unlocks 'Junior Complete' when all 15 junior lessons done", () => {
    const ids = new Set(
      Array.from({ length: 15 }, (_, i) => `junior-L${String(i + 1).padStart(2, "0")}`),
    );
    const r = checkAchievements(snap({ lessonsCompleted: ids }));
    expect(r).toContain("junior-complete");
  });

  it("does NOT unlock 'Junior Complete' if 14 done", () => {
    const ids = new Set(
      Array.from({ length: 14 }, (_, i) => `junior-L${String(i + 1).padStart(2, "0")}`),
    );
    const r = checkAchievements(snap({ lessonsCompleted: ids }));
    expect(r).not.toContain("junior-complete");
  });

  it("has definitions for all achievements", () => {
    const ids = ACHIEVEMENTS.map((a) => a.id);
    expect(ids).toContain("xp-100");
    expect(ids).toContain("xp-1000");
    expect(ids).toContain("junior-complete");
    expect(ids).toContain("streak-7");
    expect(ids).toContain("streak-30");
    expect(ids).toContain("perfect-boss");
    expect(ids).toContain("type-challenge-solver");
  });
});
```

- [ ] **Step 2: Run — FAIL**

- [ ] **Step 3: Implement**

`lib/achievements.ts`:

```ts
export interface ProgressSnapshot {
  totalXp: number;
  currentStreak: number;
  lessonsCompleted: Set<string>;
  perfectBoss: boolean;
  typeChallengesSolved: number;
  unlocked: Set<string>;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  check: (s: ProgressSnapshot) => boolean;
}

function juniorIds(): string[] {
  return Array.from({ length: 15 }, (_, i) => `junior-L${String(i + 1).padStart(2, "0")}`);
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "xp-100",
    title: "Pierwsze 100 XP",
    description: "Zdobądź 100 punktów doświadczenia",
    check: (s) => s.totalXp >= 100,
  },
  {
    id: "xp-1000",
    title: "1000 XP",
    description: "Zdobądź 1000 punktów doświadczenia",
    check: (s) => s.totalXp >= 1000,
  },
  {
    id: "xp-10000",
    title: "10 000 XP",
    description: "Zdobądź 10 000 punktów doświadczenia",
    check: (s) => s.totalXp >= 10000,
  },
  {
    id: "streak-7",
    title: "7 dni z rzędu",
    description: "Ucz się codziennie przez tydzień",
    check: (s) => s.currentStreak >= 7,
  },
  {
    id: "streak-30",
    title: "30-day streak",
    description: "Ucz się codziennie przez miesiąc",
    check: (s) => s.currentStreak >= 30,
  },
  {
    id: "junior-complete",
    title: "Junior Complete",
    description: "Ukończ wszystkie lekcje Junior",
    check: (s) => juniorIds().every((id) => s.lessonsCompleted.has(id)),
  },
  {
    id: "perfect-boss",
    title: "Idealny boss",
    description: "Ukończ boss bez żadnego błędu",
    check: (s) => s.perfectBoss,
  },
  {
    id: "type-challenge-solver",
    title: "Type Challenge solver",
    description: "Rozwiąż pierwsze Type Challenge",
    check: (s) => s.typeChallengesSolved >= 1,
  },
];

export function checkAchievements(snapshot: ProgressSnapshot): string[] {
  const newly: string[] = [];
  for (const a of ACHIEVEMENTS) {
    if (!snapshot.unlocked.has(a.id) && a.check(snapshot)) {
      newly.push(a.id);
    }
  }
  return newly;
}
```

- [ ] **Step 4: Run — PASS**

- [ ] **Step 5: Commit**

```bash
git add lib/achievements.ts tests/achievements.test.ts
git commit -m "feat(achievements): add achievement definitions and checker"
```

---

## Task 8: Zustand stores (progress, session, review)

**Files:**
- Create: `lib/store/progress.ts`, `lib/store/session.ts`, `lib/store/review.ts`

- [ ] **Step 1: Stwórz `lib/store/progress.ts`**

```ts
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { computeStreak } from "@/lib/xp";
import { checkAchievements, type ProgressSnapshot } from "@/lib/achievements";

interface ProgressState {
  totalXp: number;
  currentStreak: number;
  lastActiveAt: number | null;
  lessonsCompleted: string[];
  unlockedAchievements: string[];
  perfectBosses: string[];
  typeChallengesSolved: number;

  addXp: (amount: number) => void;
  completeLesson: (lessonId: string, opts: { isBoss: boolean; perfect: boolean }) => string[];
  markTypeChallengeSolved: () => void;
}

export const useProgress = create<ProgressState>()(
  persist(
    (set, get) => ({
      totalXp: 0,
      currentStreak: 0,
      lastActiveAt: null,
      lessonsCompleted: [],
      unlockedAchievements: [],
      perfectBosses: [],
      typeChallengesSolved: 0,

      addXp: (amount) => set((s) => ({ totalXp: s.totalXp + amount })),

      completeLesson: (lessonId, opts) => {
        const s = get();
        const now = Date.now();
        const streak = computeStreak({
          lastActiveAt: s.lastActiveAt,
          currentStreak: s.currentStreak,
          now,
        });

        const lessonsCompleted = s.lessonsCompleted.includes(lessonId)
          ? s.lessonsCompleted
          : [...s.lessonsCompleted, lessonId];

        const perfectBosses =
          opts.isBoss && opts.perfect && !s.perfectBosses.includes(lessonId)
            ? [...s.perfectBosses, lessonId]
            : s.perfectBosses;

        const snapshot: ProgressSnapshot = {
          totalXp: s.totalXp,
          currentStreak: streak.currentStreak,
          lessonsCompleted: new Set(lessonsCompleted),
          perfectBoss: perfectBosses.length > 0,
          typeChallengesSolved: s.typeChallengesSolved,
          unlocked: new Set(s.unlockedAchievements),
        };
        const newly = checkAchievements(snapshot);

        set({
          currentStreak: streak.currentStreak,
          lastActiveAt: streak.lastActiveAt,
          lessonsCompleted,
          perfectBosses,
          unlockedAchievements: [...s.unlockedAchievements, ...newly],
        });
        return newly;
      },

      markTypeChallengeSolved: () =>
        set((s) => ({ typeChallengesSolved: s.typeChallengesSolved + 1 })),
    }),
    { name: "tsduo-progress", version: 1 },
  ),
);
```

- [ ] **Step 2: Stwórz `lib/store/session.ts`**

```ts
import { create } from "zustand";

interface SessionState {
  lessonId: string | null;
  hearts: number;
  maxHearts: number;
  currentIndex: number;
  combo: number;
  mistakes: number;

  startLesson: (lessonId: string, opts: { isBoss: boolean }) => void;
  answer: (correct: boolean) => void;
  advance: () => void;
  end: () => void;
}

export const useSession = create<SessionState>((set) => ({
  lessonId: null,
  hearts: 5,
  maxHearts: 5,
  currentIndex: 0,
  combo: 0,
  mistakes: 0,

  startLesson: (lessonId, opts) =>
    set({
      lessonId,
      hearts: opts.isBoss ? 3 : 5,
      maxHearts: opts.isBoss ? 3 : 5,
      currentIndex: 0,
      combo: 0,
      mistakes: 0,
    }),

  answer: (correct) =>
    set((s) => ({
      hearts: correct ? s.hearts : Math.max(0, s.hearts - 1),
      combo: correct ? s.combo + 1 : 0,
      mistakes: correct ? s.mistakes : s.mistakes + 1,
    })),

  advance: () => set((s) => ({ currentIndex: s.currentIndex + 1 })),

  end: () =>
    set({
      lessonId: null,
      hearts: 5,
      maxHearts: 5,
      currentIndex: 0,
      combo: 0,
      mistakes: 0,
    }),
}));
```

- [ ] **Step 3: Stwórz `lib/store/review.ts`**

```ts
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { scheduleNext, dueNow, type ReviewItem } from "@/lib/srs";

interface ReviewState {
  items: Record<string, ReviewItem>;
  record: (exerciseId: string, correct: boolean) => void;
  getDue: (now: number) => ReviewItem[];
  remove: (exerciseId: string) => void;
}

export const useReview = create<ReviewState>()(
  persist(
    (set, get) => ({
      items: {},

      record: (exerciseId, correct) =>
        set((s) => {
          const current = s.items[exerciseId] ?? null;
          const next = scheduleNext(current, { correct, now: Date.now() });
          return {
            items: { ...s.items, [exerciseId]: { ...next, exerciseId } },
          };
        }),

      getDue: (now) => dueNow(Object.values(get().items), now),

      remove: (exerciseId) =>
        set((s) => {
          const { [exerciseId]: _, ...rest } = s.items;
          return { items: rest };
        }),
    }),
    { name: "tsduo-review", version: 1 },
  ),
);
```

- [ ] **Step 4: Type-check**

```bash
pnpm exec tsc --noEmit
```

Expected: no errors.

- [ ] **Step 5: Commit**

```bash
git add lib/store
git commit -m "feat(store): add progress, session, and review Zustand stores"
```

---

## Task 9: Curriculum aggregator + first 5 Junior lessons

**Files:**
- Create: `lib/curriculum/junior/L01.ts`..`L05.ts`, `lib/curriculum/index.ts`

- [ ] **Step 1: Stwórz `lib/curriculum/junior/L01.ts`**

```ts
import type { Lesson } from "@/lib/curriculum/types";

export const L01: Lesson = {
  id: "junior-L01",
  level: "junior",
  order: 1,
  title: "Wstęp: czym jest TypeScript",
  theory: `TypeScript to nadzbiór JavaScriptu dodający statyczne typy. Kompilator (\`tsc\`) sprawdza typy przed uruchomieniem kodu i kompiluje TS do zwykłego JS. Dzięki temu łapiesz błędy na etapie edytora, a nie w produkcji.`,
  docsLink: "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
  exercises: [
    {
      id: "L01-E1",
      kind: "multiple-choice",
      prompt: "Co robi kompilator tsc?",
      options: [
        "Uruchamia kod w Node.js",
        "Sprawdza typy i kompiluje TS do JS",
        "Minifikuje JavaScript",
        "Nic — TypeScript działa w przeglądarce",
      ],
      answerIndex: 1,
    },
    {
      id: "L01-E2",
      kind: "multiple-choice",
      prompt: "Kiedy łapiesz błędy typów w TypeScript?",
      options: [
        "Dopiero po deployu",
        "W runtime, kiedy kod się wykona",
        "Podczas kompilacji (i w edytorze)",
        "Nigdy — TS tylko radzi",
      ],
      answerIndex: 2,
    },
    {
      id: "L01-E3",
      kind: "fill-blank",
      prompt: "Nazwa pliku z konfiguracją kompilatora TS to ___",
      template: "___",
      answer: "tsconfig.json",
    },
    {
      id: "L01-E4",
      kind: "multiple-choice",
      prompt: "Czy TypeScript jest nadzbiorem JavaScriptu?",
      options: ["Tak", "Nie", "Tylko w wersji 5+", "Tylko z flagą --strict"],
      answerIndex: 0,
    },
    {
      id: "L01-E5",
      kind: "multiple-choice",
      prompt: "Czy runtime TypeScript istnieje w przeglądarce?",
      options: [
        "Tak, od Chrome 100",
        "Nie — TS jest kompilowany do JS",
        "Tylko w Safari",
        "Tylko w trybie strict",
      ],
      answerIndex: 1,
    },
  ],
};
```

- [ ] **Step 2: Stwórz `lib/curriculum/junior/L02.ts` (prymitywy)**

```ts
import type { Lesson } from "@/lib/curriculum/types";

export const L02: Lesson = {
  id: "junior-L02",
  level: "junior",
  order: 2,
  title: "Typy prymitywne",
  theory: `TS ma 7 typów prymitywnych: \`string\`, \`number\`, \`bigint\`, \`boolean\`, \`null\`, \`undefined\`, \`symbol\`. Nie ma \`int\` ani \`float\` — wszystkie liczby to \`number\`. Dla liczb arbitralnej precyzji używasz \`bigint\` (np. \`42n\`).`,
  gotcha: "`null` i `undefined` to osobne typy — nie są sobie równe pod `strictNullChecks`.",
  exercises: [
    {
      id: "L02-E1",
      kind: "fill-blank",
      prompt: "Typ liczby całkowitej dowolnej precyzji to ___",
      template: "___",
      answer: "bigint",
    },
    {
      id: "L02-E2",
      kind: "multiple-choice",
      prompt: "Jaki typ ma literal `42n`?",
      options: ["number", "bigint", "string", "symbol"],
      answerIndex: 1,
    },
    {
      id: "L02-E3",
      kind: "match-pairs",
      prompt: "Dopasuj wartość do typu",
      pairs: [
        { left: "string", right: '"hello"' },
        { left: "number", right: "3.14" },
        { left: "boolean", right: "true" },
        { left: "bigint", right: "9007199254740993n" },
      ],
    },
    {
      id: "L02-E4",
      kind: "multiple-choice",
      prompt: "Ile typów prymitywnych ma TS?",
      options: ["5", "6", "7", "8"],
      answerIndex: 2,
    },
    {
      id: "L02-E5",
      kind: "fill-blank",
      prompt: "Adnotacja dla zmiennej tekstowej: `const name: ___ = 'Alice'`",
      template: "const name: ___ = 'Alice'",
      answer: "string",
    },
    {
      id: "L02-E6",
      kind: "multiple-choice",
      prompt: "Które z tych NIE jest typem prymitywnym?",
      options: ["symbol", "object", "bigint", "null"],
      answerIndex: 1,
    },
  ],
};
```

- [ ] **Step 3: Stwórz `lib/curriculum/junior/L03.ts` (adnotacje vs inferencja)**

```ts
import type { Lesson } from "@/lib/curriculum/types";

export const L03: Lesson = {
  id: "junior-L03",
  level: "junior",
  order: 3,
  title: "Adnotacje i inferencja",
  theory: `Kompilator często sam wywiedzie typ (\`const x = 5\` → \`x: 5\`). Dla \`let\` i \`var\` używa szerszego typu (\`let y = 5\` → \`y: number\`) — to zjawisko nazywa się *literal widening*. Dodawaj adnotacje tam, gdzie typ nie jest oczywisty lub gdy chcesz wymusić konkretny typ.`,
  gotcha:
    "`const x = 'a'` ma typ `'a'`, ale `let x = 'a'` ma typ `string`. Jeśli chcesz literalny typ przy `let`, użyj `as const` lub adnotacji.",
  exercises: [
    {
      id: "L03-E1",
      kind: "type-output",
      prompt: "Jaki typ zostanie wywiedziony? `const greeting = 'hi'` — podaj typ jako string",
      code: "const greeting = 'hi'",
      answer: "'hi'",
    },
    {
      id: "L03-E2",
      kind: "type-output",
      prompt: "Jaki typ? `let n = 42`",
      code: "let n = 42",
      answer: "number",
    },
    {
      id: "L03-E3",
      kind: "multiple-choice",
      prompt: "Typ `x` w `const x = [1, 2, 3]`?",
      options: ["number[]", "[1, 2, 3]", "readonly number[]", "Array<1|2|3>"],
      answerIndex: 0,
    },
    {
      id: "L03-E4",
      kind: "fill-blank",
      prompt: "Żeby zachować literalny typ tablicy, dopisz ___",
      template: "const items = [1, 2, 3] ___",
      answer: "as const",
    },
    {
      id: "L03-E5",
      kind: "multiple-choice",
      prompt: "Kiedy warto dodać adnotację typu ręcznie?",
      options: [
        "Zawsze — inferencja jest niestabilna",
        "Nigdy — TS zawsze wywiedzie poprawnie",
        "Gdy chcesz wymusić szerszy/węższy typ niż inferencja",
        "Tylko w plikach .d.ts",
      ],
      answerIndex: 2,
    },
  ],
};
```

- [ ] **Step 4: Stwórz `lib/curriculum/junior/L04.ts` (tablice i krotki)**

```ts
import type { Lesson } from "@/lib/curriculum/types";

export const L04: Lesson = {
  id: "junior-L04",
  level: "junior",
  order: 4,
  title: "Tablice i krotki",
  theory: `Tablica: \`T[]\` lub \`Array<T>\`. Krotka: \`[A, B]\` — znana długość, każdy slot ma inny typ (np. React \`useState\` zwraca \`[T, Dispatch<T>]\`). \`readonly\` zabrania mutacji: \`readonly number[]\` lub \`readonly [A, B]\`.`,
  exercises: [
    {
      id: "L04-E1",
      kind: "fill-blank",
      prompt: "Tablica stringów: `const names: ___`",
      template: "const names: ___ = ['a', 'b']",
      answer: "string[]",
    },
    {
      id: "L04-E2",
      kind: "multiple-choice",
      prompt: "Jaki typ dla pary [string, number]?",
      options: ["[string, number]", "(string | number)[]", "Array<string, number>", "string | number"],
      answerIndex: 0,
    },
    {
      id: "L04-E3",
      kind: "fill-blank",
      prompt: "Niemutowalna tablica liczb: `___ number[]`",
      template: "___ number[]",
      answer: "readonly",
    },
    {
      id: "L04-E4",
      kind: "type-output",
      prompt: "Typ: `const pair = [1, 'a'] as const`",
      code: "const pair = [1, 'a'] as const",
      answer: "readonly [1, 'a']",
    },
    {
      id: "L04-E5",
      kind: "multiple-choice",
      prompt: "Czy `string[]` można przypisać do `readonly string[]`?",
      options: ["Tak", "Nie", "Tylko z rzutowaniem", "Tylko w strict mode"],
      answerIndex: 0,
    },
  ],
};
```

- [ ] **Step 5: Stwórz `lib/curriculum/junior/L05.ts` (obiekty)**

```ts
import type { Lesson } from "@/lib/curriculum/types";

export const L05: Lesson = {
  id: "junior-L05",
  level: "junior",
  order: 5,
  title: "Obiekty: shape, ?, readonly",
  theory: `Obiekty opisujesz *shape*-em: \`{ name: string; age: number }\`. \`?\` oznacza opcjonalność (pole może być \`undefined\` albo w ogóle nie być), \`readonly\` blokuje mutację pola po inicjalizacji.`,
  gotcha:
    "`age?: number` dopuszcza `undefined`, ale `age: number | undefined` wymaga explicite przekazania pola (nawet jako `undefined`).",
  exercises: [
    {
      id: "L05-E1",
      kind: "fill-blank",
      prompt: "Opcjonalne pole `email`: `email___: string`",
      template: "email___: string",
      answer: "?",
    },
    {
      id: "L05-E2",
      kind: "fill-blank",
      prompt: "Niemutowalne pole `id`: `___ id: string`",
      template: "___ id: string",
      answer: "readonly",
    },
    {
      id: "L05-E3",
      kind: "multiple-choice",
      prompt: "Czy można przypisać `{ name: 'A', age: 1 }` do typu `{ name: string }`?",
      options: [
        "Tak, zawsze",
        "Nie — excess property check zgłosi błąd przy literalu",
        "Tylko z `as const`",
        "Tylko w trybie loose",
      ],
      answerIndex: 1,
    },
    {
      id: "L05-E4",
      kind: "reorder",
      prompt: "Ułóż definicję typu `User` w poprawnej kolejności",
      items: ["type User = {", "  id: string;", "  name: string;", "  email?: string;", "};"],
    },
    {
      id: "L05-E5",
      kind: "match-pairs",
      prompt: "Modyfikatory pola",
      pairs: [
        { left: "?", right: "opcjonalne" },
        { left: "readonly", right: "niemutowalne" },
      ],
    },
  ],
};
```

- [ ] **Step 6: Stwórz agregator `lib/curriculum/index.ts`**

```ts
import type { Lesson, Section } from "./types";
import { L01 } from "./junior/L01";
import { L02 } from "./junior/L02";
import { L03 } from "./junior/L03";
import { L04 } from "./junior/L04";
import { L05 } from "./junior/L05";

const juniorLessons: Lesson[] = [L01, L02, L03, L04, L05];

export const SECTIONS: Section[] = [
  { level: "junior", title: "Junior", lessons: juniorLessons },
];

export function getLesson(id: string): Lesson | undefined {
  for (const s of SECTIONS) {
    const l = s.lessons.find((x) => x.id === id);
    if (l) return l;
  }
  return undefined;
}

export function getAllLessons(): Lesson[] {
  return SECTIONS.flatMap((s) => s.lessons);
}
```

- [ ] **Step 7: Type-check**

```bash
pnpm exec tsc --noEmit
```

- [ ] **Step 8: Commit**

```bash
git add lib/curriculum
git commit -m "feat(curriculum): add Junior lessons L01-L05 + aggregator"
```

---

## Task 10: Junior lessons L06–L10

**Files:**
- Create: `lib/curriculum/junior/L06.ts`..`L10.ts`
- Modify: `lib/curriculum/index.ts`

- [ ] **Step 1: L06 — Unia i przecięcie**

`lib/curriculum/junior/L06.ts`:

```ts
import type { Lesson } from "@/lib/curriculum/types";

export const L06: Lesson = {
  id: "junior-L06",
  level: "junior",
  order: 6,
  title: "Unia | i przecięcie &",
  theory: `\`A | B\` znaczy \"A lub B\" (union). \`A & B\` znaczy \"A i B\" (intersection — obiekt musi mieć wszystkie pola z obu). Unie są podstawą modelowania stanów, przecięcia — rozszerzania kształtów.`,
  exercises: [
    {
      id: "L06-E1",
      kind: "multiple-choice",
      prompt: "`string | number` oznacza...",
      options: ["string i number jednocześnie", "string lub number", "nic", "tablicę"],
      answerIndex: 1,
    },
    {
      id: "L06-E2",
      kind: "fill-blank",
      prompt: "Typ który jest A lub B: `type T = A ___ B`",
      template: "type T = A ___ B",
      answer: "|",
    },
    {
      id: "L06-E3",
      kind: "fill-blank",
      prompt: "Typ który jest A i B: `type T = A ___ B`",
      template: "type T = A ___ B",
      answer: "&",
    },
    {
      id: "L06-E4",
      kind: "multiple-choice",
      prompt: "Który typ ma pola `a` i `b`: `{a: 1} & {b: 2}`?",
      options: ["{a:1}", "{b:2}", "{a:1, b:2}", "never"],
      answerIndex: 2,
    },
    {
      id: "L06-E5",
      kind: "multiple-choice",
      prompt: "Co to `string & number`?",
      options: ["string", "number", "never", "unknown"],
      answerIndex: 2,
    },
  ],
};
```

- [ ] **Step 2: L07 — Typy literalne**

`lib/curriculum/junior/L07.ts`:

```ts
import type { Lesson } from "@/lib/curriculum/types";

export const L07: Lesson = {
  id: "junior-L07",
  level: "junior",
  order: 7,
  title: "Typy literalne",
  theory: `Zamiast \`string\` możesz użyć konkretnej wartości jako typu: \`type Dir = 'up' | 'down'\`. To najsilniejsze narzędzie do modelowania skończonych zbiorów wartości.`,
  exercises: [
    {
      id: "L07-E1",
      kind: "fill-blank",
      prompt: "Typ kierunku: `type Dir = 'up' | 'down' | 'left' | '___'`",
      template: "type Dir = 'up' | 'down' | 'left' | '___'",
      answer: "right",
    },
    {
      id: "L07-E2",
      kind: "multiple-choice",
      prompt: "Ile wartości może mieć `type X = 0 | 1`?",
      options: ["1", "2", "nieskończenie", "0"],
      answerIndex: 1,
    },
    {
      id: "L07-E3",
      kind: "multiple-choice",
      prompt: "`const x: 'hi' = 'hi'` — co się stanie przy `x = 'bye'`?",
      options: [
        "OK",
        "Error w runtime",
        "Error kompilacji: nie można przypisać 'bye' do 'hi'",
        "Warning",
      ],
      answerIndex: 2,
    },
    {
      id: "L07-E4",
      kind: "match-pairs",
      prompt: "Literal ↔ typ",
      pairs: [
        { left: "'red'", right: "'red'" },
        { left: "42", right: "42" },
        { left: "true", right: "true" },
      ],
    },
    {
      id: "L07-E5",
      kind: "type-output",
      prompt: "`const status = 'ok' as const` — jaki typ?",
      code: "const status = 'ok' as const",
      answer: "'ok'",
    },
  ],
};
```

- [ ] **Step 3: L08 — enum vs as const**

`lib/curriculum/junior/L08.ts`:

```ts
import type { Lesson } from "@/lib/curriculum/types";

export const L08: Lesson = {
  id: "junior-L08",
  level: "junior",
  order: 8,
  title: "enum vs as const",
  theory: `\`enum\` generuje dodatkowy kod w runtime i ma kilka quirków (numeric enumy są bidirectional). W nowym kodzie wybieraj \`const\` z \`as const\`:\n\n\`\`\`ts\nconst Colors = { Red: 'red', Blue: 'blue' } as const;\ntype Color = typeof Colors[keyof typeof Colors];\n\`\`\`\n\nBrak extra JS-u, pełna kontrola nad typami.`,
  gotcha: "`const enum` jest wycinany przy kompilacji, ale nie działa przy `isolatedModules: true` (czyli w Next.js).",
  exercises: [
    {
      id: "L08-E1",
      kind: "multiple-choice",
      prompt: "Dlaczego `as const` zazwyczaj wygrywa z `enum`?",
      options: [
        "Bo jest nowszy",
        "Bo nie generuje dodatkowego runtime JS-u",
        "Bo obsługuje inheritance",
        "Bo jest wbudowany w DOM",
      ],
      answerIndex: 1,
    },
    {
      id: "L08-E2",
      kind: "fill-blank",
      prompt: "Wyciągnij union z obiektu: `type Color = typeof Colors[___ typeof Colors]`",
      template: "type Color = typeof Colors[___ typeof Colors]",
      answer: "keyof",
    },
    {
      id: "L08-E3",
      kind: "multiple-choice",
      prompt: "`const enum` w Next.js...",
      options: ["Działa zawsze", "Nie działa — isolatedModules: true", "Wymaga flagi --experimental", "Działa tylko w dev"],
      answerIndex: 1,
    },
    {
      id: "L08-E4",
      kind: "reorder",
      prompt: "Ułóż definicję koloru przez `as const`",
      items: [
        "const Colors = {",
        "  Red: 'red',",
        "  Blue: 'blue',",
        "} as const;",
        "type Color = typeof Colors[keyof typeof Colors];",
      ],
    },
  ],
};
```

- [ ] **Step 4: L09 — any, unknown, never, void**

`lib/curriculum/junior/L09.ts`:

```ts
import type { Lesson } from "@/lib/curriculum/types";

export const L09: Lesson = {
  id: "junior-L09",
  level: "junior",
  order: 9,
  title: "any, unknown, never, void",
  theory: `\`any\` wyłącza sprawdzanie — unikaj. \`unknown\` to \"coś jest, ale nie wiem co\" — musisz zawęzić przed użyciem. \`never\` to \"nic nigdy się tu nie zdarzy\" (np. funkcja co rzuca). \`void\` to \"funkcja nic nie zwraca\".`,
  gotcha:
    "Callback typu `() => void` może zwracać cokolwiek — TS ignoruje return type przy kompatybilności callbacków (to *bivariance hack*).",
  exercises: [
    {
      id: "L09-E1",
      kind: "match-pairs",
      prompt: "Dopasuj typ do sensu",
      pairs: [
        { left: "any", right: "wyłącz sprawdzanie" },
        { left: "unknown", right: "bezpieczny any, wymaga zawężenia" },
        { left: "never", right: "nic nigdy się nie wydarzy" },
        { left: "void", right: "brak wartości zwracanej" },
      ],
    },
    {
      id: "L09-E2",
      kind: "multiple-choice",
      prompt: "Funkcja co zawsze rzuca ma typ zwracany...",
      options: ["void", "any", "never", "undefined"],
      answerIndex: 2,
    },
    {
      id: "L09-E3",
      kind: "multiple-choice",
      prompt: "Kiedy używać `unknown` zamiast `any`?",
      options: [
        "Gdy chcesz wyłączyć sprawdzanie",
        "Gdy chcesz przyjąć cokolwiek, ale wymusić zawężenie przed użyciem",
        "Nigdy",
        "Tylko w generykach",
      ],
      answerIndex: 1,
    },
    {
      id: "L09-E4",
      kind: "fill-blank",
      prompt: "Funkcja która nic nie zwraca: `function log(msg: string): ___`",
      template: "function log(msg: string): ___",
      answer: "void",
    },
  ],
};
```

- [ ] **Step 5: L10 — Funkcje**

`lib/curriculum/junior/L10.ts`:

```ts
import type { Lesson } from "@/lib/curriculum/types";

export const L10: Lesson = {
  id: "junior-L10",
  level: "junior",
  order: 10,
  title: "Funkcje: parametry i return",
  theory: `Typujesz parametry i (opcjonalnie) zwracany typ. Jeśli pominiesz return type, TS go wywiedzie — ale *dobra praktyka* to adnotować return w publicznym API, żeby zmiana ciała nie zmieniła kontraktu przez przypadek.`,
  exercises: [
    {
      id: "L10-E1",
      kind: "fill-blank",
      prompt: "Funkcja: `function add(a: number, b: number): ___`",
      template: "function add(a: number, b: number): ___",
      answer: "number",
    },
    {
      id: "L10-E2",
      kind: "type-output",
      prompt: "Typ: `const f = (x: number) => x * 2`",
      code: "const f = (x: number) => x * 2",
      answer: "(x: number) => number",
    },
    {
      id: "L10-E3",
      kind: "multiple-choice",
      prompt: "Arrow function vs `function` w TS?",
      options: [
        "Typy są inne",
        "Arrow nie ma własnego `this` — ważne w metodach klas",
        "`function` nie istnieje w TS",
        "Nie da się typować arrow function",
      ],
      answerIndex: 1,
    },
    {
      id: "L10-E4",
      kind: "reorder",
      prompt: "Ułóż funkcję `greet(name): string`",
      items: ["function greet(", "  name: string", "): string {", "  return `Hi, ${name}`;", "}"],
    },
    {
      id: "L10-E5",
      kind: "fill-blank",
      prompt: "Callback `() => void`: `const f: () => ___ = () => {}`",
      template: "const f: () => ___ = () => {}",
      answer: "void",
    },
  ],
};
```

- [ ] **Step 6: Dopisz do `lib/curriculum/index.ts`**

Nadpisz plik:

```ts
import type { Lesson, Section } from "./types";
import { L01 } from "./junior/L01";
import { L02 } from "./junior/L02";
import { L03 } from "./junior/L03";
import { L04 } from "./junior/L04";
import { L05 } from "./junior/L05";
import { L06 } from "./junior/L06";
import { L07 } from "./junior/L07";
import { L08 } from "./junior/L08";
import { L09 } from "./junior/L09";
import { L10 } from "./junior/L10";

const juniorLessons: Lesson[] = [L01, L02, L03, L04, L05, L06, L07, L08, L09, L10];

export const SECTIONS: Section[] = [
  { level: "junior", title: "Junior", lessons: juniorLessons },
];

export function getLesson(id: string): Lesson | undefined {
  for (const s of SECTIONS) {
    const l = s.lessons.find((x) => x.id === id);
    if (l) return l;
  }
  return undefined;
}

export function getAllLessons(): Lesson[] {
  return SECTIONS.flatMap((s) => s.lessons);
}

export function getNextLesson(currentId: string): Lesson | undefined {
  const all = getAllLessons();
  const idx = all.findIndex((l) => l.id === currentId);
  return idx >= 0 ? all[idx + 1] : undefined;
}
```

- [ ] **Step 7: Type-check & commit**

```bash
pnpm exec tsc --noEmit
git add lib/curriculum
git commit -m "feat(curriculum): add Junior lessons L06-L10"
```

---

## Task 11: Junior lessons L11–L14 (finał curriculum Junior bez bossa)

**Files:**
- Create: `lib/curriculum/junior/L11.ts`..`L14.ts`
- Modify: `lib/curriculum/index.ts`

- [ ] **Step 1: L11 — Optional, default, rest, overloads**

`lib/curriculum/junior/L11.ts`:

```ts
import type { Lesson } from "@/lib/curriculum/types";

export const L11: Lesson = {
  id: "junior-L11",
  level: "junior",
  order: 11,
  title: "Optional, default, rest params",
  theory: `Parametry: \`a?: T\` (opcjonalny), \`a: T = default\` (default), \`...args: T[]\` (rest). Opcjonalne muszą być na końcu. Overload: kilka sygnatur nad implementacją.`,
  exercises: [
    {
      id: "L11-E1",
      kind: "fill-blank",
      prompt: "Opcjonalny param: `function f(a: number, b___: string)`",
      template: "function f(a: number, b___: string)",
      answer: "?",
    },
    {
      id: "L11-E2",
      kind: "fill-blank",
      prompt: "Default value: `function f(a: number ___ 0)`",
      template: "function f(a: number ___ 0)",
      answer: "=",
    },
    {
      id: "L11-E3",
      kind: "fill-blank",
      prompt: "Rest: `function sum(___nums: number[])`",
      template: "function sum(___nums: number[])",
      answer: "...",
    },
    {
      id: "L11-E4",
      kind: "multiple-choice",
      prompt: "Gdzie musi być opcjonalny parametr?",
      options: ["Na początku", "W środku", "Na końcu", "Obojętnie"],
      answerIndex: 2,
    },
    {
      id: "L11-E5",
      kind: "multiple-choice",
      prompt: "Overload pozwala...",
      options: [
        "Nadpisać funkcję globalną",
        "Podać wiele sygnatur tej samej funkcji",
        "Podzielić funkcję na wiele plików",
        "Zmienić runtime behaviour",
      ],
      answerIndex: 1,
    },
  ],
};
```

- [ ] **Step 2: L12 — Interface**

`lib/curriculum/junior/L12.ts`:

```ts
import type { Lesson } from "@/lib/curriculum/types";

export const L12: Lesson = {
  id: "junior-L12",
  level: "junior",
  order: 12,
  title: "Interface — deklaracja, extending",
  theory: `\`interface\` opisuje shape (podobnie jak \`type\`). Może być rozszerzony przez \`extends\`, scala się sam ze sobą przy *declaration merging* (to unikalne dla interface).`,
  exercises: [
    {
      id: "L12-E1",
      kind: "reorder",
      prompt: "Interface User",
      items: ["interface User {", "  id: string;", "  name: string;", "}"],
    },
    {
      id: "L12-E2",
      kind: "fill-blank",
      prompt: "Rozszerzenie: `interface Admin ___ User`",
      template: "interface Admin ___ User",
      answer: "extends",
    },
    {
      id: "L12-E3",
      kind: "multiple-choice",
      prompt: "Czy interface może być rozszerzony o wiele rodziców?",
      options: ["Nie", "Tak — `extends A, B`", "Tylko przez mixin", "Tylko w modułach"],
      answerIndex: 1,
    },
    {
      id: "L12-E4",
      kind: "multiple-choice",
      prompt: "Czy dwa interface o tej samej nazwie się scalają?",
      options: ["Nie, błąd", "Tak — declaration merging", "Tylko w namespaces", "Tylko z flagą"],
      answerIndex: 1,
    },
  ],
};
```

- [ ] **Step 3: L13 — type vs interface**

`lib/curriculum/junior/L13.ts`:

```ts
import type { Lesson } from "@/lib/curriculum/types";

export const L13: Lesson = {
  id: "junior-L13",
  level: "junior",
  order: 13,
  title: "type vs interface",
  theory: `\`type\` umie wszystko co \`interface\`, plus: unie, przecięcia, typy warunkowe, mapped types, template literals. \`interface\` ma declaration merging i czasem lepiej współpracuje z bibliotekami (np. React). Zasada: domyślnie \`type\`, \`interface\` gdy robisz publiczne API lub chcesz merging.`,
  exercises: [
    {
      id: "L13-E1",
      kind: "multiple-choice",
      prompt: "Co umie `type` a nie umie `interface`?",
      options: [
        "Rozszerzanie przez extends",
        "Unie (`A | B`)",
        "Opisywanie obiektów",
        "Bycie eksportowane",
      ],
      answerIndex: 1,
    },
    {
      id: "L13-E2",
      kind: "multiple-choice",
      prompt: "Declaration merging ma...",
      options: ["type", "interface", "oba", "żaden"],
      answerIndex: 1,
    },
    {
      id: "L13-E3",
      kind: "match-pairs",
      prompt: "Wybierz narzędzie",
      pairs: [
        { left: "Union A|B", right: "type" },
        { left: "Declaration merging", right: "interface" },
        { left: "Mapped type", right: "type" },
        { left: "Rozszerzanie przez extends", right: "interface" },
      ],
    },
  ],
};
```

- [ ] **Step 4: L14 — Narrowing**

`lib/curriculum/junior/L14.ts`:

```ts
import type { Lesson } from "@/lib/curriculum/types";

export const L14: Lesson = {
  id: "junior-L14",
  level: "junior",
  order: 14,
  title: "Narrowing: typeof, instanceof, in",
  theory: `Mając union, TS zawęża typ przez: \`typeof x === 'string'\`, \`x instanceof Error\`, \`'id' in obj\`, truthy check (\`if (x)\`). To się nazywa *control flow analysis*.`,
  exercises: [
    {
      id: "L14-E1",
      kind: "multiple-choice",
      prompt: "Dla `x: string | number`, po `if (typeof x === 'string')` typ to...",
      options: ["string | number", "string", "number", "never"],
      answerIndex: 1,
    },
    {
      id: "L14-E2",
      kind: "fill-blank",
      prompt: "Sprawdzenie czy pole istnieje: `if ('id' ___ obj)`",
      template: "if ('id' ___ obj)",
      answer: "in",
    },
    {
      id: "L14-E3",
      kind: "fill-blank",
      prompt: "Sprawdzenie klasy: `if (e ___ Error)`",
      template: "if (e ___ Error)",
      answer: "instanceof",
    },
    {
      id: "L14-E4",
      kind: "multiple-choice",
      prompt: "Truthy check `if (x)` zawęża jakie wartości z union?",
      options: ["Usuwa tylko null", "Usuwa null, undefined, 0, '', false", "Nie zawęża", "Usuwa tylko undefined"],
      answerIndex: 1,
    },
    {
      id: "L14-E5",
      kind: "reorder",
      prompt: "Ułóż narrowing union",
      items: [
        "function area(s: Circle | Square) {",
        "  if ('radius' in s) {",
        "    return Math.PI * s.radius ** 2;",
        "  }",
        "  return s.side ** 2;",
        "}",
      ],
    },
  ],
};
```

- [ ] **Step 5: Zaktualizuj agregator**

Nadpisz `lib/curriculum/index.ts`:

```ts
import type { Lesson, Section } from "./types";
import { L01 } from "./junior/L01";
import { L02 } from "./junior/L02";
import { L03 } from "./junior/L03";
import { L04 } from "./junior/L04";
import { L05 } from "./junior/L05";
import { L06 } from "./junior/L06";
import { L07 } from "./junior/L07";
import { L08 } from "./junior/L08";
import { L09 } from "./junior/L09";
import { L10 } from "./junior/L10";
import { L11 } from "./junior/L11";
import { L12 } from "./junior/L12";
import { L13 } from "./junior/L13";
import { L14 } from "./junior/L14";

const juniorLessons: Lesson[] = [
  L01, L02, L03, L04, L05, L06, L07, L08, L09, L10, L11, L12, L13, L14,
];

export const SECTIONS: Section[] = [
  { level: "junior", title: "Junior", lessons: juniorLessons },
];

export function getLesson(id: string): Lesson | undefined {
  for (const s of SECTIONS) {
    const l = s.lessons.find((x) => x.id === id);
    if (l) return l;
  }
  return undefined;
}

export function getAllLessons(): Lesson[] {
  return SECTIONS.flatMap((s) => s.lessons);
}

export function getNextLesson(currentId: string): Lesson | undefined {
  const all = getAllLessons();
  const idx = all.findIndex((l) => l.id === currentId);
  return idx >= 0 ? all[idx + 1] : undefined;
}
```

- [ ] **Step 6: Type-check & commit**

```bash
pnpm exec tsc --noEmit
git add lib/curriculum
git commit -m "feat(curriculum): add Junior lessons L11-L14"
```

---

## Task 12: Navigation (BottomNav + TopNav)

**Files:**
- Create: `components/nav/BottomNav.tsx`, `components/nav/TopNav.tsx`

- [ ] **Step 1: `components/nav/BottomNav.tsx`**

```tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/", label: "Mapa", icon: "🗺️" },
  { href: "/review", label: "Review", icon: "🔁" },
  { href: "/profile", label: "Profil", icon: "👤" },
] as const;

export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav
      className="fixed bottom-0 inset-x-0 bg-[var(--color-surface)] border-t border-slate-700 sm:hidden z-20"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="flex">
        {items.map((i) => {
          const active = pathname === i.href;
          return (
            <li key={i.href} className="flex-1">
              <Link
                href={i.href}
                className={`flex flex-col items-center justify-center py-3 text-xs ${
                  active ? "text-[var(--color-accent)]" : "text-slate-400"
                }`}
              >
                <span className="text-xl">{i.icon}</span>
                <span className="mt-1">{i.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
```

- [ ] **Step 2: `components/nav/TopNav.tsx`**

```tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/", label: "Mapa" },
  { href: "/review", label: "Review" },
  { href: "/profile", label: "Profil" },
] as const;

export function TopNav() {
  const pathname = usePathname();
  return (
    <header className="hidden sm:flex items-center justify-between px-6 py-4 border-b border-slate-700 bg-[var(--color-surface)]">
      <Link href="/" className="text-xl font-bold text-[var(--color-accent)]">
        tsduo
      </Link>
      <nav>
        <ul className="flex gap-6">
          {items.map((i) => (
            <li key={i.href}>
              <Link
                href={i.href}
                className={`text-sm ${
                  pathname === i.href ? "text-[var(--color-accent)]" : "text-slate-300"
                } hover:text-white`}
              >
                {i.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
```

- [ ] **Step 3: Zaktualizuj `app/layout.tsx`**

Zastąp eksport `RootLayout`:

```tsx
import type { Metadata, Viewport } from "next";
import { TopNav } from "@/components/nav/TopNav";
import { BottomNav } from "@/components/nav/BottomNav";
import "./globals.css";

export const metadata: Metadata = {
  title: "tsduo — ucz się TypeScript",
  description: "Kurs TypeScript od juniora do seniora",
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0f172a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <body className="min-h-[100dvh] flex flex-col">
        <TopNav />
        <div className="flex-1 pb-20 sm:pb-0">{children}</div>
        <BottomNav />
      </body>
    </html>
  );
}
```

- [ ] **Step 4: Commit**

```bash
git add components/nav app/layout.tsx
git commit -m "feat(nav): add BottomNav (mobile) and TopNav (desktop)"
```

---

## Task 13: Course Map UI

**Files:**
- Create: `components/map/LessonNode.tsx`, `components/map/SectionRow.tsx`, `components/map/CourseMap.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: `components/map/LessonNode.tsx`**

```tsx
"use client";

import Link from "next/link";
import type { Lesson } from "@/lib/curriculum/types";

interface Props {
  lesson: Lesson;
  status: "locked" | "available" | "completed";
  offset: number;
}

export function LessonNode({ lesson, status, offset }: Props) {
  const style = {
    locked: "bg-slate-700 text-slate-500 cursor-not-allowed",
    available: "bg-[var(--color-accent)] text-slate-900 shadow-lg shadow-sky-500/20 hover:scale-105",
    completed: "bg-[var(--color-success)] text-slate-900",
  }[status];

  const size = lesson.isBoss ? "w-20 h-20 text-2xl" : "w-16 h-16 text-lg";
  const label = lesson.isBoss ? "🏆" : String(lesson.order).padStart(2, "0");

  const content = (
    <div
      className={`${size} ${style} rounded-full flex items-center justify-center font-bold transition-transform`}
      aria-label={lesson.title}
    >
      {label}
    </div>
  );

  return (
    <div
      className="flex flex-col items-center gap-1"
      style={{ marginLeft: `${offset}px` }}
    >
      {status === "locked" ? (
        content
      ) : (
        <Link href={lesson.isBoss ? `/boss/${lesson.id}` : `/lesson/${lesson.id}`}>{content}</Link>
      )}
      <span className="text-xs text-slate-400 text-center max-w-[100px]">{lesson.title}</span>
    </div>
  );
}
```

- [ ] **Step 2: `components/map/SectionRow.tsx`**

```tsx
"use client";

import type { Lesson } from "@/lib/curriculum/types";
import { LessonNode } from "./LessonNode";

interface Props {
  title: string;
  lessons: Lesson[];
  completedIds: Set<string>;
}

const ZIGZAG = [0, 40, 80, 40, 0, -40, -80, -40];

export function SectionRow({ title, lessons, completedIds }: Props) {
  let availableAssigned = false;
  return (
    <section className="py-8">
      <h2 className="text-center text-xl font-semibold text-slate-200 mb-6">{title}</h2>
      <div className="flex flex-col items-center gap-6">
        {lessons.map((lesson, i) => {
          const completed = completedIds.has(lesson.id);
          let status: "locked" | "available" | "completed";
          if (completed) {
            status = "completed";
          } else if (!availableAssigned) {
            status = "available";
            availableAssigned = true;
          } else {
            status = "locked";
          }
          return (
            <LessonNode
              key={lesson.id}
              lesson={lesson}
              status={status}
              offset={ZIGZAG[i % ZIGZAG.length] ?? 0}
            />
          );
        })}
      </div>
    </section>
  );
}
```

- [ ] **Step 3: `components/map/CourseMap.tsx`**

```tsx
"use client";

import { useEffect, useState } from "react";
import { SECTIONS } from "@/lib/curriculum";
import { useProgress } from "@/lib/store/progress";
import { SectionRow } from "./SectionRow";

export function CourseMap() {
  const [mounted, setMounted] = useState(false);
  const completed = useProgress((s) => s.lessonsCompleted);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="p-6 text-center text-slate-400">Ładowanie postępu…</div>
    );
  }

  const completedIds = new Set(completed);

  return (
    <div className="pb-24 px-4">
      {SECTIONS.map((s) => (
        <SectionRow
          key={s.level}
          title={s.title}
          lessons={s.lessons}
          completedIds={completedIds}
        />
      ))}
    </div>
  );
}
```

- [ ] **Step 4: `app/page.tsx`**

```tsx
import { CourseMap } from "@/components/map/CourseMap";
import { useProgressHeader } from "@/components/lesson/XpBadge";

export default function Home() {
  return (
    <main>
      <div className="sticky top-0 z-10 bg-[var(--color-bg)]/90 backdrop-blur border-b border-slate-800 px-4 py-3 flex items-center justify-between sm:hidden">
        <h1 className="text-xl font-bold text-[var(--color-accent)]">tsduo</h1>
      </div>
      <CourseMap />
    </main>
  );
}
```

Uwaga: `useProgressHeader` import nie jest używany — usuń go przed commitem.

- [ ] **Step 5: Popraw `app/page.tsx`**

```tsx
import { CourseMap } from "@/components/map/CourseMap";

export default function Home() {
  return (
    <main>
      <div className="sticky top-0 z-10 bg-[var(--color-bg)]/90 backdrop-blur border-b border-slate-800 px-4 py-3 flex items-center justify-between sm:hidden">
        <h1 className="text-xl font-bold text-[var(--color-accent)]">tsduo</h1>
      </div>
      <CourseMap />
    </main>
  );
}
```

- [ ] **Step 6: Smoke test**

```bash
pnpm dev
```

Otwórz http://localhost:3000 — widzisz "Junior" i 14 kółek w zigzag, pierwsze aktywne (niebieskie), reszta locked.

- [ ] **Step 7: Commit**

```bash
git add app components/map
git commit -m "feat(map): add course map with zigzag lesson nodes"
```

---

## Task 14: Hearts, XP, Progress components

**Files:**
- Create: `components/lesson/HeartsBar.tsx`, `components/lesson/XpBadge.tsx`, `components/lesson/ProgressBar.tsx`, `components/lesson/LessonFooter.tsx`

- [ ] **Step 1: `components/lesson/HeartsBar.tsx`**

```tsx
"use client";

interface Props {
  hearts: number;
  maxHearts: number;
}

export function HeartsBar({ hearts, maxHearts }: Props) {
  return (
    <div className="flex items-center gap-1" aria-label={`${hearts} z ${maxHearts} żyć`}>
      {Array.from({ length: maxHearts }).map((_, i) => (
        <span
          key={i}
          className={`text-lg ${i < hearts ? "text-[var(--color-heart)]" : "text-slate-600"}`}
        >
          ♥
        </span>
      ))}
    </div>
  );
}
```

- [ ] **Step 2: `components/lesson/XpBadge.tsx`**

```tsx
"use client";

import { useEffect, useState } from "react";
import { useProgress } from "@/lib/store/progress";

export function XpBadge() {
  const [mounted, setMounted] = useState(false);
  const xp = useProgress((s) => s.totalXp);
  const streak = useProgress((s) => s.currentStreak);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="text-[var(--color-xp)]">⚡ {xp}</span>
      <span className="text-orange-400">🔥 {streak}</span>
    </div>
  );
}
```

- [ ] **Step 3: `components/lesson/ProgressBar.tsx`**

```tsx
"use client";

interface Props {
  current: number;
  total: number;
}

export function ProgressBar({ current, total }: Props) {
  const pct = total === 0 ? 0 : Math.min(100, (current / total) * 100);
  return (
    <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
      <div
        className="h-full bg-[var(--color-success)] transition-all duration-300"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
```

- [ ] **Step 4: `components/lesson/LessonFooter.tsx`**

```tsx
"use client";

interface Props {
  state: "idle" | "correct" | "incorrect";
  disabled: boolean;
  onCheck: () => void;
  onContinue: () => void;
}

export function LessonFooter({ state, disabled, onCheck, onContinue }: Props) {
  const colors =
    state === "correct"
      ? "bg-[var(--color-success)] text-slate-900"
      : state === "incorrect"
        ? "bg-[var(--color-danger)] text-white"
        : "bg-[var(--color-accent)] text-slate-900";

  return (
    <footer
      className="sticky bottom-0 inset-x-0 bg-[var(--color-surface)] border-t border-slate-700 p-4 flex flex-col gap-2"
      style={{ paddingBottom: "calc(1rem + env(safe-area-inset-bottom))" }}
    >
      {state !== "idle" && (
        <div className={`text-sm font-semibold ${state === "correct" ? "text-[var(--color-success)]" : "text-[var(--color-danger)]"}`}>
          {state === "correct" ? "Dobrze!" : "Niepoprawnie"}
        </div>
      )}
      <button
        className={`${colors} font-bold py-4 rounded-xl disabled:opacity-40 disabled:cursor-not-allowed min-h-[48px]`}
        disabled={disabled}
        onClick={state === "idle" ? onCheck : onContinue}
      >
        {state === "idle" ? "Sprawdź" : "Dalej"}
      </button>
    </footer>
  );
}
```

- [ ] **Step 5: Commit**

```bash
git add components/lesson
git commit -m "feat(lesson): add Hearts, XP, ProgressBar, LessonFooter"
```

---

## Task 15: Exercise renderers — Multiple Choice, Fill Blank, Type Output

**Files:**
- Create: `components/exercises/MultipleChoice.tsx`, `components/exercises/FillBlank.tsx`, `components/exercises/TypeOutput.tsx`

- [ ] **Step 1: `components/exercises/MultipleChoice.tsx`**

```tsx
"use client";

import type { MultipleChoiceExercise } from "@/lib/curriculum/types";

interface Props {
  exercise: MultipleChoiceExercise;
  value: number | null;
  disabled: boolean;
  onChange: (v: number) => void;
}

export function MultipleChoice({ exercise, value, disabled, onChange }: Props) {
  return (
    <div className="space-y-4">
      <p className="text-lg">{exercise.prompt}</p>
      {exercise.code && (
        <pre className="bg-slate-900 p-3 rounded text-sm overflow-x-auto">
          <code>{exercise.code}</code>
        </pre>
      )}
      <ul className="space-y-2">
        {exercise.options.map((opt, i) => {
          const selected = value === i;
          return (
            <li key={i}>
              <button
                disabled={disabled}
                onClick={() => onChange(i)}
                className={`w-full text-left px-4 py-3 rounded-lg border min-h-[48px] transition-colors ${
                  selected
                    ? "border-[var(--color-accent)] bg-sky-500/10"
                    : "border-slate-700 hover:border-slate-500"
                } disabled:cursor-not-allowed`}
              >
                {opt}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
```

- [ ] **Step 2: `components/exercises/FillBlank.tsx`**

```tsx
"use client";

import type { FillBlankExercise } from "@/lib/curriculum/types";

interface Props {
  exercise: FillBlankExercise;
  value: string;
  disabled: boolean;
  onChange: (v: string) => void;
}

export function FillBlank({ exercise, value, disabled, onChange }: Props) {
  const parts = exercise.template.split("___");
  return (
    <div className="space-y-4">
      <p className="text-lg">{exercise.prompt}</p>
      <div className="bg-slate-900 p-3 rounded font-mono text-sm flex items-center flex-wrap gap-1">
        {parts.map((p, i) => (
          <span key={`part-${i}`} className="text-slate-300">
            {p}
            {i < parts.length - 1 && (
              <input
                type="text"
                value={value}
                disabled={disabled}
                onChange={(e) => onChange(e.target.value)}
                autoCapitalize="off"
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                className="inline-block mx-1 px-2 py-1 bg-slate-800 border border-slate-600 rounded min-w-[80px] text-[var(--color-accent)] focus:outline-none focus:border-[var(--color-accent)]"
              />
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 3: `components/exercises/TypeOutput.tsx`**

```tsx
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
```

- [ ] **Step 4: Commit**

```bash
git add components/exercises
git commit -m "feat(exercises): add MultipleChoice, FillBlank, TypeOutput"
```

---

## Task 16: Exercise renderers — MatchPairs, Reorder (dnd-kit)

**Files:**
- Create: `components/exercises/MatchPairs.tsx`, `components/exercises/Reorder.tsx`

- [ ] **Step 1: `components/exercises/MatchPairs.tsx`**

Prostsze podejście bez DnD — tap left, potem tap right (mobile friendly):

```tsx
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
```

- [ ] **Step 2: `components/exercises/Reorder.tsx`**

```tsx
"use client";

import { useEffect, useState } from "react";
import {
  DndContext,
  type DragEndEvent,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { ReorderExercise } from "@/lib/curriculum/types";

interface Props {
  exercise: ReorderExercise;
  disabled: boolean;
  onChange: (items: string[]) => void;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j]!, copy[i]!];
  }
  return copy;
}

function Item({ id, disabled }: { id: string; disabled: boolean }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id,
    disabled,
  });
  return (
    <li
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
      }}
      {...attributes}
      {...listeners}
      className={`p-3 rounded-lg border border-slate-700 bg-slate-900 font-mono text-sm touch-none select-none ${
        isDragging ? "opacity-50" : ""
      }`}
    >
      {id}
    </li>
  );
}

export function Reorder({ exercise, disabled, onChange }: Props) {
  const [order, setOrder] = useState<string[]>(() => shuffle(exercise.items));
  useEffect(() => {
    onChange(order);
  }, [order, onChange]);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 8 } }),
  );

  const onDragEnd = (e: DragEndEvent) => {
    const { active, over } = e;
    if (!over || active.id === over.id) return;
    setOrder((old) => {
      const oldIndex = old.indexOf(active.id as string);
      const newIndex = old.indexOf(over.id as string);
      return arrayMove(old, oldIndex, newIndex);
    });
  };

  return (
    <div className="space-y-4">
      <p className="text-lg">{exercise.prompt}</p>
      <DndContext sensors={sensors} onDragEnd={onDragEnd}>
        <SortableContext items={order} strategy={verticalListSortingStrategy}>
          <ul className="space-y-2">
            {order.map((item) => (
              <Item key={item} id={item} disabled={disabled} />
            ))}
          </ul>
        </SortableContext>
      </DndContext>
    </div>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add components/exercises
git commit -m "feat(exercises): add MatchPairs (tap-to-match) and Reorder (dnd-kit)"
```

---

## Task 17: ExerciseHost + TheoryCard + LessonComplete

**Files:**
- Create: `components/lesson/TheoryCard.tsx`, `components/lesson/ExerciseHost.tsx`, `components/lesson/LessonComplete.tsx`

- [ ] **Step 1: `components/lesson/TheoryCard.tsx`**

```tsx
"use client";

interface Props {
  title: string;
  theory: string;
  gotcha?: string;
  onStart: () => void;
}

export function TheoryCard({ title, theory, gotcha, onStart }: Props) {
  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 p-6 space-y-4 overflow-y-auto">
        <h1 className="text-2xl font-bold">{title}</h1>
        <div className="text-slate-300 leading-relaxed whitespace-pre-wrap">{theory}</div>
        {gotcha && (
          <div className="bg-amber-500/10 border border-amber-500/40 rounded-lg p-3 text-sm">
            <strong className="text-amber-300">Gotcha:</strong>{" "}
            <span className="text-slate-200">{gotcha}</span>
          </div>
        )}
      </div>
      <footer
        className="sticky bottom-0 p-4 bg-[var(--color-surface)] border-t border-slate-700"
        style={{ paddingBottom: "calc(1rem + env(safe-area-inset-bottom))" }}
      >
        <button
          onClick={onStart}
          className="w-full bg-[var(--color-accent)] text-slate-900 font-bold py-4 rounded-xl min-h-[48px]"
        >
          Zaczynamy
        </button>
      </footer>
    </div>
  );
}
```

- [ ] **Step 2: `components/lesson/LessonComplete.tsx`**

```tsx
"use client";

import Link from "next/link";

interface Props {
  xpGained: number;
  newAchievements: string[];
  nextHref: string;
}

export function LessonComplete({ xpGained, newAchievements, nextHref }: Props) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-6">
      <div className="text-6xl">🎉</div>
      <h1 className="text-3xl font-bold">Lekcja ukończona!</h1>
      <div className="text-xl">
        +<span className="text-[var(--color-xp)] font-bold">{xpGained}</span> XP
      </div>
      {newAchievements.length > 0 && (
        <div className="bg-amber-500/10 border border-amber-500/40 rounded-lg p-4 w-full max-w-sm">
          <strong className="text-amber-300">Nowe osiągnięcia:</strong>
          <ul className="mt-2 space-y-1 text-sm">
            {newAchievements.map((a) => (
              <li key={a}>🏅 {a}</li>
            ))}
          </ul>
        </div>
      )}
      <Link
        href={nextHref}
        className="w-full max-w-sm bg-[var(--color-accent)] text-slate-900 font-bold py-4 rounded-xl text-center min-h-[48px] flex items-center justify-center"
      >
        Kontynuuj
      </Link>
    </div>
  );
}
```

- [ ] **Step 3: `components/lesson/ExerciseHost.tsx`**

```tsx
"use client";

import { useState } from "react";
import type { Exercise } from "@/lib/curriculum/types";
import { grade, type Answer } from "@/lib/exercises/grade";
import { MultipleChoice } from "@/components/exercises/MultipleChoice";
import { FillBlank } from "@/components/exercises/FillBlank";
import { TypeOutput } from "@/components/exercises/TypeOutput";
import { MatchPairs } from "@/components/exercises/MatchPairs";
import { Reorder } from "@/components/exercises/Reorder";

interface Props {
  exercise: Exercise;
  onResult: (correct: boolean) => void;
  onContinue: () => void;
}

type Draft =
  | { kind: "multiple-choice"; index: number | null }
  | { kind: "fill-blank"; value: string }
  | { kind: "type-output"; value: string }
  | { kind: "match-pairs"; pairs: Array<{ left: string; right: string }> }
  | { kind: "reorder"; items: string[] };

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
    default:
      return { kind: "multiple-choice", index: null };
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
  return false;
}

function draftToAnswer(draft: Draft): Answer | null {
  if (draft.kind === "multiple-choice") {
    return draft.index === null ? null : { kind: "multiple-choice", index: draft.index };
  }
  if (draft.kind === "fill-blank") return { kind: "fill-blank", value: draft.value };
  if (draft.kind === "type-output") return { kind: "type-output", value: draft.value };
  if (draft.kind === "match-pairs") return { kind: "match-pairs", pairs: draft.pairs };
  if (draft.kind === "reorder") return { kind: "reorder", items: draft.items };
  return null;
}

import { LessonFooter } from "./LessonFooter";

export function ExerciseHost({ exercise, onResult, onContinue }: Props) {
  const [draft, setDraft] = useState<Draft>(() => emptyDraft(exercise));
  const [state, setState] = useState<"idle" | "correct" | "incorrect">("idle");

  const check = () => {
    const answer = draftToAnswer(draft);
    if (!answer) return;
    const result = grade(exercise, answer);
    setState(result.correct ? "correct" : "incorrect");
    onResult(result.correct);
  };

  const cont = () => {
    onContinue();
  };

  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 p-6 overflow-y-auto">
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
        {state === "incorrect" && exercise.explanation && (
          <p className="mt-4 text-sm text-slate-400 italic">{exercise.explanation}</p>
        )}
      </div>
      <LessonFooter
        state={state}
        disabled={state === "idle" ? !isComplete(exercise, draft) : false}
        onCheck={check}
        onContinue={cont}
      />
    </div>
  );
}
```

- [ ] **Step 4: Commit**

```bash
git add components/lesson
git commit -m "feat(lesson): add TheoryCard, ExerciseHost, LessonComplete"
```

---

## Task 18: Lesson page — wiring end-to-end

**Files:**
- Create: `app/lesson/[id]/page.tsx`, `app/lesson/[id]/LessonClient.tsx`

- [ ] **Step 1: Server page**

`app/lesson/[id]/page.tsx`:

```tsx
import { notFound } from "next/navigation";
import { getLesson, getAllLessons } from "@/lib/curriculum";
import { LessonClient } from "./LessonClient";

export function generateStaticParams() {
  return getAllLessons().map((l) => ({ id: l.id }));
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const lesson = getLesson(id);
  if (!lesson) notFound();
  return <LessonClient lesson={lesson} />;
}
```

- [ ] **Step 2: Client**

`app/lesson/[id]/LessonClient.tsx`:

```tsx
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { Lesson } from "@/lib/curriculum/types";
import { getNextLesson } from "@/lib/curriculum";
import { calcLessonXp } from "@/lib/xp";
import { useProgress } from "@/lib/store/progress";
import { useSession } from "@/lib/store/session";
import { useReview } from "@/lib/store/review";
import { HeartsBar } from "@/components/lesson/HeartsBar";
import { XpBadge } from "@/components/lesson/XpBadge";
import { ProgressBar } from "@/components/lesson/ProgressBar";
import { TheoryCard } from "@/components/lesson/TheoryCard";
import { ExerciseHost } from "@/components/lesson/ExerciseHost";
import { LessonComplete } from "@/components/lesson/LessonComplete";

type Phase = "theory" | "exercise" | "complete" | "failed";

export function LessonClient({ lesson }: { lesson: Lesson }) {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("theory");
  const [xpGained, setXpGained] = useState(0);
  const [achievements, setAchievements] = useState<string[]>([]);

  const session = useSession();
  const addXp = useProgress((s) => s.addXp);
  const completeLesson = useProgress((s) => s.completeLesson);
  const recordReview = useReview((s) => s.record);

  useEffect(() => {
    session.startLesson(lesson.id, { isBoss: lesson.isBoss ?? false });
  }, [lesson.id, lesson.isBoss]);

  const current = lesson.exercises[session.currentIndex];

  const onResult = (correct: boolean) => {
    session.answer(correct);
    if (current) {
      recordReview(current.id, correct);
    }
  };

  const onContinue = () => {
    const hearts = useSession.getState().hearts;
    if (hearts <= 0) {
      setPhase("failed");
      return;
    }
    const nextIndex = session.currentIndex + 1;
    session.advance();
    if (nextIndex >= lesson.exercises.length) {
      const s = useSession.getState();
      const xp = calcLessonXp({
        isBoss: lesson.isBoss ?? false,
        mistakes: s.mistakes,
        combo: s.combo,
      });
      addXp(xp);
      const newly = completeLesson(lesson.id, {
        isBoss: lesson.isBoss ?? false,
        perfect: s.mistakes === 0,
      });
      setXpGained(xp);
      setAchievements(newly);
      setPhase("complete");
    }
  };

  if (phase === "theory") {
    return (
      <div className="flex flex-col min-h-[100dvh]">
        <TheoryCard
          title={lesson.title}
          theory={lesson.theory}
          {...(lesson.gotcha ? { gotcha: lesson.gotcha } : {})}
          onStart={() => setPhase("exercise")}
        />
      </div>
    );
  }

  if (phase === "failed") {
    return (
      <div className="flex-1 p-6 flex flex-col items-center justify-center gap-4 text-center">
        <div className="text-5xl">💔</div>
        <h1 className="text-2xl font-bold">Skończyły się serca</h1>
        <p className="text-slate-400">Spróbuj jeszcze raz. Przerobisz to!</p>
        <button
          className="bg-[var(--color-accent)] text-slate-900 font-bold py-4 px-8 rounded-xl"
          onClick={() => router.push("/")}
        >
          Wróć na mapę
        </button>
      </div>
    );
  }

  if (phase === "complete") {
    const next = getNextLesson(lesson.id);
    const nextHref = next
      ? next.isBoss
        ? `/boss/${next.id}`
        : `/lesson/${next.id}`
      : "/";
    return <LessonComplete xpGained={xpGained} newAchievements={achievements} nextHref={nextHref} />;
  }

  if (!current) return null;

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <header className="sticky top-0 z-10 bg-[var(--color-bg)]/95 backdrop-blur border-b border-slate-800 p-3 flex items-center gap-3">
        <button
          onClick={() => router.push("/")}
          aria-label="Zamknij"
          className="text-slate-400 px-2"
        >
          ✕
        </button>
        <div className="flex-1">
          <ProgressBar current={session.currentIndex} total={lesson.exercises.length} />
        </div>
        <HeartsBar hearts={session.hearts} maxHearts={session.maxHearts} />
        <XpBadge />
      </header>
      <ExerciseHost
        key={current.id}
        exercise={current}
        onResult={onResult}
        onContinue={onContinue}
      />
    </div>
  );
}
```

- [ ] **Step 3: Smoke test**

```bash
pnpm dev
```

Otwórz http://localhost:3000 → kliknij pierwszą lekcję → zobacz theory → kliknij „Zaczynamy" → przejdź przez ćwiczenia. Po złej odpowiedzi serce znika, po poprawnej progress rośnie. Po ostatnim ćwiczeniu — ekran completion. Powrót na mapę → lekcja zielona, następna aktywna.

- [ ] **Step 4: Commit**

```bash
git add app/lesson
git commit -m "feat(lesson): wire lesson page end-to-end with progress persistence"
```

---

## Task 19: Profile and Review pages (stubs)

**Files:**
- Create: `app/profile/page.tsx`, `app/review/page.tsx`

- [ ] **Step 1: Profile**

`app/profile/page.tsx`:

```tsx
"use client";

import { useEffect, useState } from "react";
import { useProgress } from "@/lib/store/progress";
import { ACHIEVEMENTS } from "@/lib/achievements";
import { getAllLessons } from "@/lib/curriculum";

export default function ProfilePage() {
  const [mounted, setMounted] = useState(false);
  const xp = useProgress((s) => s.totalXp);
  const streak = useProgress((s) => s.currentStreak);
  const completed = useProgress((s) => s.lessonsCompleted);
  const unlocked = useProgress((s) => s.unlockedAchievements);

  useEffect(() => setMounted(true), []);
  if (!mounted) return <main className="p-6 text-slate-400">Ładowanie…</main>;

  const totalLessons = getAllLessons().length;

  return (
    <main className="p-6 space-y-6 pb-24">
      <h1 className="text-3xl font-bold">Profil</h1>
      <section className="grid grid-cols-3 gap-3">
        <Stat label="XP" value={xp} />
        <Stat label="Streak" value={streak} />
        <Stat label="Lekcje" value={`${completed.length}/${totalLessons}`} />
      </section>
      <section>
        <h2 className="text-xl font-semibold mb-3">Osiągnięcia</h2>
        <ul className="space-y-2">
          {ACHIEVEMENTS.map((a) => {
            const earned = unlocked.includes(a.id);
            return (
              <li
                key={a.id}
                className={`p-3 rounded-lg border ${
                  earned
                    ? "border-[var(--color-success)] bg-green-500/10"
                    : "border-slate-700 opacity-50"
                }`}
              >
                <div className="font-semibold">
                  {earned ? "🏅" : "🔒"} {a.title}
                </div>
                <div className="text-sm text-slate-400">{a.description}</div>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="bg-[var(--color-surface)] rounded-lg p-4 text-center">
      <div className="text-2xl font-bold text-[var(--color-accent)]">{value}</div>
      <div className="text-xs text-slate-400 uppercase">{label}</div>
    </div>
  );
}
```

- [ ] **Step 2: Review**

`app/review/page.tsx`:

```tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useReview } from "@/lib/store/review";
import { getAllLessons } from "@/lib/curriculum";

export default function ReviewPage() {
  const [mounted, setMounted] = useState(false);
  const items = useReview((s) => s.items);
  useEffect(() => setMounted(true), []);
  if (!mounted) return <main className="p-6 text-slate-400">Ładowanie…</main>;

  const now = Date.now();
  const due = Object.values(items).filter((i) => i.dueAt <= now);

  // znajdź lekcje z due ćwiczeniami
  const lessons = getAllLessons();
  const lessonWithDue = lessons
    .map((l) => ({
      lesson: l,
      dueCount: l.exercises.filter((e) => due.some((d) => d.exerciseId === e.id)).length,
    }))
    .filter((x) => x.dueCount > 0);

  return (
    <main className="p-6 space-y-4 pb-24">
      <h1 className="text-3xl font-bold">Review</h1>
      <p className="text-slate-400 text-sm">
        {due.length > 0
          ? `${due.length} ćwiczeń czeka na powtórkę.`
          : "Nic do powtórki — świetna robota!"}
      </p>
      {lessonWithDue.map(({ lesson, dueCount }) => (
        <Link
          key={lesson.id}
          href={`/lesson/${lesson.id}`}
          className="block p-4 bg-[var(--color-surface)] rounded-lg border border-slate-700"
        >
          <div className="font-semibold">{lesson.title}</div>
          <div className="text-sm text-slate-400">{dueCount} do powtórki</div>
        </Link>
      ))}
    </main>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add app/profile app/review
git commit -m "feat(pages): add profile and review pages"
```

---

## Task 20: Monaco compiler worker

**Files:**
- Create: `lib/compiler/worker.ts`, `lib/compiler/client.ts`, `lib/compiler/libs.ts`

- [ ] **Step 1: `lib/compiler/libs.ts`**

```ts
// Lista lib.*.d.ts które będą preload do vfs.
// @typescript/vfs umie to zrobić sam przez createDefaultMapFromCDN,
// ale w workerze bez sieci używamy lokalnych plików z node_modules/typescript/lib
// — w praktyce: pobieramy z CDN raz i cache'ujemy w IndexedDB przez sw.
export const LIB_FILES = [
  "lib.es2022.d.ts",
  "lib.dom.d.ts",
  "lib.dom.iterable.d.ts",
  "lib.webworker.d.ts",
] as const;

export type LibFile = (typeof LIB_FILES)[number];
```

- [ ] **Step 2: `lib/compiler/worker.ts`**

```ts
/// <reference lib="webworker" />

import ts from "typescript";
import { createSystem, createVirtualCompilerHost } from "@typescript/vfs";

type CheckRequest = {
  id: number;
  kind: "check";
  sourceText: string;
};

type CheckResponse = {
  id: number;
  kind: "check-result";
  diagnostics: Array<{ message: string; line?: number; code: number }>;
  compiled: boolean;
};

const compilerOptions: ts.CompilerOptions = {
  target: ts.ScriptTarget.ES2022,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  strict: true,
  noUncheckedIndexedAccess: true,
  exactOptionalPropertyTypes: true,
  noEmit: true,
  skipLibCheck: true,
  lib: ["es2022", "dom"],
};

// Lazy: ładujemy lib files z CDN raz
let fsMap: Map<string, string> | null = null;

async function getFsMap(): Promise<Map<string, string>> {
  if (fsMap) return fsMap;
  const { createDefaultMapFromCDN } = await import("@typescript/vfs");
  fsMap = await createDefaultMapFromCDN(
    compilerOptions,
    ts.version,
    true,
    ts,
  );
  return fsMap;
}

async function check(sourceText: string): Promise<CheckResponse["diagnostics"] & { compiled: boolean }> {
  const map = new Map(await getFsMap());
  map.set("index.ts", sourceText);

  const system = createSystem(map);
  const host = createVirtualCompilerHost(system, compilerOptions, ts);

  const program = ts.createProgram({
    rootNames: ["index.ts"],
    options: compilerOptions,
    host: host.compilerHost,
  });

  const diags = ts.getPreEmitDiagnostics(program);
  const formatted = diags.map((d) => {
    const msg = ts.flattenDiagnosticMessageText(d.messageText, "\n");
    let line: number | undefined;
    if (d.file && d.start !== undefined) {
      line = d.file.getLineAndCharacterOfPosition(d.start).line + 1;
    }
    return {
      message: msg,
      code: d.code,
      ...(line !== undefined ? { line } : {}),
    };
  });
  return Object.assign(formatted, { compiled: formatted.length === 0 }) as any;
}

self.addEventListener("message", async (e: MessageEvent<CheckRequest>) => {
  const req = e.data;
  if (req.kind === "check") {
    try {
      const result = await check(req.sourceText);
      const response: CheckResponse = {
        id: req.id,
        kind: "check-result",
        diagnostics: Array.from(result as any),
        compiled: (result as any).compiled,
      };
      (self as unknown as Worker).postMessage(response);
    } catch (err) {
      const response: CheckResponse = {
        id: req.id,
        kind: "check-result",
        diagnostics: [{ message: String(err), code: -1 }],
        compiled: false,
      };
      (self as unknown as Worker).postMessage(response);
    }
  }
});

export type { CheckRequest, CheckResponse };
```

- [ ] **Step 3: `lib/compiler/client.ts`**

```ts
import type { CheckRequest, CheckResponse } from "./worker";

let worker: Worker | null = null;
let nextId = 1;
const pending = new Map<number, (r: CheckResponse) => void>();

function getWorker(): Worker {
  if (worker) return worker;
  worker = new Worker(new URL("./worker.ts", import.meta.url), {
    type: "module",
  });
  worker.addEventListener("message", (e: MessageEvent<CheckResponse>) => {
    const cb = pending.get(e.data.id);
    if (cb) {
      pending.delete(e.data.id);
      cb(e.data);
    }
  });
  return worker;
}

export function checkTypeScript(sourceText: string): Promise<CheckResponse> {
  return new Promise((resolve) => {
    const id = nextId++;
    pending.set(id, resolve);
    const w = getWorker();
    const req: CheckRequest = { id, kind: "check", sourceText };
    w.postMessage(req);
  });
}
```

- [ ] **Step 4: Type-check**

```bash
pnpm exec tsc --noEmit
```

- [ ] **Step 5: Commit**

```bash
git add lib/compiler
git commit -m "feat(compiler): add TypeScript worker (vfs + tsc) and client API"
```

---

## Task 21: MonacoEditor component with mobile toolbar

**Files:**
- Create: `components/monaco/MonacoEditor.tsx`, `components/monaco/MobileToolbar.tsx`

- [ ] **Step 1: `components/monaco/MobileToolbar.tsx`**

```tsx
"use client";

interface Props {
  onInsert: (text: string) => void;
}

const CHARS = ["<", ">", "{", "}", "|", "&", ":", ";", "(", ")", "[", "]", "=>", "tab"] as const;

export function MobileToolbar({ onInsert }: Props) {
  return (
    <div className="sm:hidden flex gap-1 overflow-x-auto p-1 bg-slate-800 border-t border-slate-700">
      {CHARS.map((c) => (
        <button
          key={c}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => onInsert(c === "tab" ? "  " : c)}
          className="min-w-[44px] h-10 px-2 rounded bg-slate-700 text-white font-mono text-sm active:bg-slate-600"
        >
          {c === "tab" ? "⇥" : c}
        </button>
      ))}
    </div>
  );
}
```

- [ ] **Step 2: `components/monaco/MonacoEditor.tsx`**

```tsx
"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import type { OnMount } from "@monaco-editor/react";
import { MobileToolbar } from "./MobileToolbar";

const Editor = dynamic(() => import("@monaco-editor/react").then((m) => m.default), {
  ssr: false,
  loading: () => <div className="h-[50vh] bg-slate-900 animate-pulse rounded" />,
});

interface Props {
  value: string;
  onChange: (v: string) => void;
  height?: string;
  readOnly?: boolean;
}

export function MonacoEditor({ value, onChange, height = "50vh", readOnly = false }: Props) {
  const editorRef = useRef<Parameters<OnMount>[0] | null>(null);
  const [fullscreen, setFullscreen] = useState(false);

  const onMount: OnMount = (editor) => {
    editorRef.current = editor;
  };

  const insert = (text: string) => {
    const ed = editorRef.current;
    if (!ed) return;
    const sel = ed.getSelection();
    if (!sel) return;
    ed.executeEdits("mobile-toolbar", [
      { range: sel, text, forceMoveMarkers: true },
    ]);
    ed.focus();
  };

  const editor = (
    <Editor
      value={value}
      language="typescript"
      theme="vs-dark"
      onChange={(v) => onChange(v ?? "")}
      onMount={onMount}
      height={fullscreen ? "100dvh" : height}
      options={{
        minimap: { enabled: false },
        lineNumbers: "off",
        wordWrap: "on",
        fontSize: 14,
        scrollBeyondLastLine: false,
        readOnly,
        fixedOverflowWidgets: true,
      }}
    />
  );

  if (fullscreen) {
    return (
      <div className="fixed inset-0 z-30 bg-slate-900 flex flex-col">
        <div className="flex justify-between items-center p-2 border-b border-slate-700">
          <span className="text-sm text-slate-300 px-2">Edytor</span>
          <button
            onClick={() => setFullscreen(false)}
            className="px-3 py-1 rounded bg-slate-700 text-white text-sm"
          >
            Zamknij
          </button>
        </div>
        <div className="flex-1">{editor}</div>
        <MobileToolbar onInsert={insert} />
      </div>
    );
  }

  return (
    <div className="border border-slate-700 rounded overflow-hidden">
      <div className="flex justify-end p-1 bg-slate-800 sm:hidden">
        <button
          onClick={() => setFullscreen(true)}
          className="px-2 py-1 text-xs text-slate-300"
        >
          ⛶ Pełny ekran
        </button>
      </div>
      {editor}
      <MobileToolbar onInsert={insert} />
    </div>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add components/monaco
git commit -m "feat(monaco): add lazy-loaded Monaco editor with mobile toolbar"
```

---

## Task 22: Code-based exercises (FixError, CodeChallenge, TypeChallenge)

**Files:**
- Create: `components/exercises/FixError.tsx`, `components/exercises/CodeChallenge.tsx`, `components/exercises/TypeChallenge.tsx`
- Modify: `components/lesson/ExerciseHost.tsx`

- [ ] **Step 1: `components/exercises/FixError.tsx`**

```tsx
"use client";

import { useState } from "react";
import type { FixErrorExercise } from "@/lib/curriculum/types";
import { MonacoEditor } from "@/components/monaco/MonacoEditor";
import { checkTypeScript } from "@/lib/compiler/client";

interface Props {
  exercise: FixErrorExercise;
  disabled: boolean;
  onResult: (compiled: boolean, diagnostics: string[]) => void;
}

export function FixError({ exercise, disabled, onResult }: Props) {
  const [code, setCode] = useState(exercise.brokenCode);
  const [diags, setDiags] = useState<string[]>([]);
  const [checking, setChecking] = useState(false);

  const run = async () => {
    setChecking(true);
    const result = await checkTypeScript(code);
    setChecking(false);
    const msgs = result.diagnostics.map((d) => (d.line ? `L${d.line}: ${d.message}` : d.message));
    setDiags(msgs);
    onResult(result.compiled, msgs);
  };

  return (
    <div className="space-y-4">
      <p className="text-lg">{exercise.prompt}</p>
      {exercise.hint && <p className="text-sm text-slate-400">💡 {exercise.hint}</p>}
      <MonacoEditor value={code} onChange={setCode} readOnly={disabled} />
      <button
        onClick={run}
        disabled={disabled || checking}
        className="px-4 py-2 bg-slate-700 rounded text-sm min-h-[40px]"
      >
        {checking ? "Sprawdzam…" : "Uruchom tsc"}
      </button>
      {diags.length > 0 && (
        <pre className="p-3 bg-red-500/10 border border-red-500/40 rounded text-xs text-red-300 overflow-x-auto">
          {diags.join("\n")}
        </pre>
      )}
    </div>
  );
}
```

- [ ] **Step 2: `components/exercises/CodeChallenge.tsx`**

```tsx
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
```

- [ ] **Step 3: `components/exercises/TypeChallenge.tsx`**

```tsx
"use client";

import { useState } from "react";
import type { TypeChallengeExercise } from "@/lib/curriculum/types";
import { MonacoEditor } from "@/components/monaco/MonacoEditor";
import { checkTypeScript } from "@/lib/compiler/client";

interface Props {
  exercise: TypeChallengeExercise;
  disabled: boolean;
  onResult: (compiled: boolean, diagnostics: string[]) => void;
}

export function TypeChallenge({ exercise, disabled, onResult }: Props) {
  const [code, setCode] = useState(exercise.starterCode);
  const [diags, setDiags] = useState<string[]>([]);
  const [checking, setChecking] = useState(false);

  const run = async () => {
    setChecking(true);
    const full = `${code}\n\n// --- type tests ---\n${exercise.testCode}`;
    const result = await checkTypeScript(full);
    setChecking(false);
    const msgs = result.diagnostics.map((d) => (d.line ? `L${d.line}: ${d.message}` : d.message));
    setDiags(msgs);
    onResult(result.compiled, msgs);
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
        {checking ? "Sprawdzam…" : "Sprawdź typy"}
      </button>
      {diags.length > 0 && (
        <pre className="p-3 bg-red-500/10 border border-red-500/40 rounded text-xs text-red-300 overflow-x-auto">
          {diags.join("\n")}
        </pre>
      )}
    </div>
  );
}
```

- [ ] **Step 4: Zaktualizuj `ExerciseHost` o nowe typy**

Nadpisz `components/lesson/ExerciseHost.tsx`:

```tsx
"use client";

import { useState } from "react";
import type { Exercise } from "@/lib/curriculum/types";
import { grade, type Answer } from "@/lib/exercises/grade";
import { MultipleChoice } from "@/components/exercises/MultipleChoice";
import { FillBlank } from "@/components/exercises/FillBlank";
import { TypeOutput } from "@/components/exercises/TypeOutput";
import { MatchPairs } from "@/components/exercises/MatchPairs";
import { Reorder } from "@/components/exercises/Reorder";
import { FixError } from "@/components/exercises/FixError";
import { CodeChallenge } from "@/components/exercises/CodeChallenge";
import { TypeChallenge } from "@/components/exercises/TypeChallenge";
import { LessonFooter } from "./LessonFooter";

interface Props {
  exercise: Exercise;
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
  | { kind: "type-challenge"; compiled: boolean; checked: boolean };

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
  return null;
}

export function ExerciseHost({ exercise, onResult, onContinue }: Props) {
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
      <div className="flex-1 p-6 overflow-y-auto">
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
```

- [ ] **Step 5: Commit**

```bash
git add components
git commit -m "feat(exercises): add FixError, CodeChallenge, TypeChallenge with Monaco"
```

---

## Task 23: L15 Boss Junior — "Otypuj cart"

**Files:**
- Create: `lib/curriculum/junior/L15.ts`, `app/boss/[id]/page.tsx`, `app/boss/[id]/BossClient.tsx`
- Modify: `lib/curriculum/index.ts`

- [ ] **Step 1: L15 content**

`lib/curriculum/junior/L15.ts`:

```ts
import type { Lesson } from "@/lib/curriculum/types";

export const L15: Lesson = {
  id: "junior-L15",
  level: "junior",
  order: 15,
  title: "Boss Junior: moduł cart",
  isBoss: true,
  theory: `Pora na boss. Dostajesz szkielet modułu "cart" — dopisz brakujące adnotacje i typy tak, żeby całość się kompilowała w trybie strict. Użyjesz wszystkiego z sekcji Junior: typy prymitywne, tablice, obiekty, unie, narrowing.`,
  exercises: [
    {
      id: "L15-E1",
      kind: "fix-error",
      prompt: "Dodaj adnotacje typów, żeby to się kompilowało",
      brokenCode: `function formatPrice(amount, currency) {
  return amount.toFixed(2) + ' ' + currency.toUpperCase();
}

formatPrice(9.99, 'usd');`,
      hint: "amount to number, currency to string",
    },
    {
      id: "L15-E2",
      kind: "code-challenge",
      prompt: "Zaimplementuj typ `CartItem` i funkcję `total(items)` zwracającą sumę",
      starterCode: `// TODO: zdefiniuj typ CartItem z polami: id (string), price (number), qty (number)
type CartItem = unknown;

export function total(items: CartItem[]): number {
  // TODO
  return 0;
}`,
      testCode: `const items: CartItem[] = [
  { id: 'a', price: 10, qty: 2 },
  { id: 'b', price: 5, qty: 1 },
];
const expected: 25 = total(items) as 25;`,
    },
    {
      id: "L15-E3",
      kind: "fix-error",
      prompt: "Napraw narrowing — obsłuż oba warianty union",
      brokenCode: `type Status = { kind: 'loading' } | { kind: 'ready'; total: number };

function render(s: Status): string {
  return 'Total: ' + s.total;
}`,
      hint: "Użyj discriminated union i narrowing po 'kind'",
    },
    {
      id: "L15-E4",
      kind: "type-challenge",
      prompt: "Zdefiniuj typ `DiscountedItem<T>` który dodaje pole `discountedPrice: number`",
      starterCode: `type DiscountedItem<T> = unknown;

type _Test = DiscountedItem<{ id: string; price: number }>;`,
      testCode: `type Expected = { id: string; price: number; discountedPrice: number };
type _Eq<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
type _ = _Eq<_Test, Expected> extends true ? true : never;`,
    },
    {
      id: "L15-E5",
      kind: "multiple-choice",
      prompt: "W `items: readonly CartItem[]`, co się stanie przy `items.push(x)`?",
      options: [
        "OK — readonly dotyczy tylko przypisania",
        "Error — readonly blokuje push",
        "Warning",
        "Dopuszczalne w strict: false",
      ],
      answerIndex: 1,
    },
  ],
};
```

- [ ] **Step 2: Agregator**

Nadpisz `lib/curriculum/index.ts`:

```ts
import type { Lesson, Section } from "./types";
import { L01 } from "./junior/L01";
import { L02 } from "./junior/L02";
import { L03 } from "./junior/L03";
import { L04 } from "./junior/L04";
import { L05 } from "./junior/L05";
import { L06 } from "./junior/L06";
import { L07 } from "./junior/L07";
import { L08 } from "./junior/L08";
import { L09 } from "./junior/L09";
import { L10 } from "./junior/L10";
import { L11 } from "./junior/L11";
import { L12 } from "./junior/L12";
import { L13 } from "./junior/L13";
import { L14 } from "./junior/L14";
import { L15 } from "./junior/L15";

const juniorLessons: Lesson[] = [
  L01, L02, L03, L04, L05, L06, L07, L08, L09, L10, L11, L12, L13, L14, L15,
];

export const SECTIONS: Section[] = [
  { level: "junior", title: "Junior", lessons: juniorLessons },
];

export function getLesson(id: string): Lesson | undefined {
  for (const s of SECTIONS) {
    const l = s.lessons.find((x) => x.id === id);
    if (l) return l;
  }
  return undefined;
}

export function getAllLessons(): Lesson[] {
  return SECTIONS.flatMap((s) => s.lessons);
}

export function getNextLesson(currentId: string): Lesson | undefined {
  const all = getAllLessons();
  const idx = all.findIndex((l) => l.id === currentId);
  return idx >= 0 ? all[idx + 1] : undefined;
}
```

- [ ] **Step 3: Boss page (reuse LessonClient)**

`app/boss/[id]/page.tsx`:

```tsx
import { notFound } from "next/navigation";
import { getLesson, getAllLessons } from "@/lib/curriculum";
import { LessonClient } from "@/app/lesson/[id]/LessonClient";

export function generateStaticParams() {
  return getAllLessons()
    .filter((l) => l.isBoss)
    .map((l) => ({ id: l.id }));
}

export default async function BossPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const lesson = getLesson(id);
  if (!lesson || !lesson.isBoss) notFound();
  return <LessonClient lesson={lesson} />;
}
```

- [ ] **Step 4: Type-check & commit**

```bash
pnpm exec tsc --noEmit
git add lib/curriculum app/boss
git commit -m "feat(curriculum): add L15 Boss Junior (cart typing challenge)"
```

---

## Task 24: PWA — manifest + icons + service worker

**Files:**
- Create: `app/manifest.ts`, `public/icon-192.png`, `public/icon-512.png`, `public/sw.js`, `components/ServiceWorkerRegister.tsx`
- Modify: `app/layout.tsx`

- [ ] **Step 1: Manifest (Next.js route)**

`app/manifest.ts`:

```ts
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "tsduo — ucz się TypeScript",
    short_name: "tsduo",
    description: "Kurs TypeScript od juniora do seniora",
    start_url: "/",
    display: "standalone",
    background_color: "#0f172a",
    theme_color: "#0f172a",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
```

- [ ] **Step 2: Stwórz ikony (placeholder)**

Wygeneruj proste ikony — kolor tła #0f172a, tekst "ts" koloru #38bdf8, użyj np. online generatora albo:

```bash
# jeśli masz ImageMagick:
convert -size 192x192 xc:"#0f172a" -gravity center -pointsize 100 -fill "#38bdf8" -annotate 0 "ts" public/icon-192.png
convert -size 512x512 xc:"#0f172a" -gravity center -pointsize 280 -fill "#38bdf8" -annotate 0 "ts" public/icon-512.png
```

Jeśli brak ImageMagick — zrób ręcznie w przeglądarce canvas, zapisz jako PNG. Wklej dwa pliki do `public/`.

- [ ] **Step 3: Service worker**

`public/sw.js`:

```js
const CACHE = "tsduo-v1";
const OFFLINE_URLS = ["/"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(OFFLINE_URLS)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))),
    ),
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  e.respondWith(
    fetch(req)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
        return res;
      })
      .catch(() => caches.match(req).then((r) => r ?? caches.match("/"))),
  );
});
```

- [ ] **Step 4: Register component**

`components/ServiceWorkerRegister.tsx`:

```tsx
"use client";

import { useEffect } from "react";

export function ServiceWorkerRegister() {
  useEffect(() => {
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      navigator.serviceWorker.register("/sw.js").catch((e) => console.warn("SW fail", e));
    }
  }, []);
  return null;
}
```

- [ ] **Step 5: Wpięcie w layout**

Zmodyfikuj `app/layout.tsx` — dodaj import i komponent:

```tsx
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";
```

W `<body>` dodaj `<ServiceWorkerRegister />` jako pierwsze dziecko:

```tsx
<body className="min-h-[100dvh] flex flex-col">
  <ServiceWorkerRegister />
  <TopNav />
  <div className="flex-1 pb-20 sm:pb-0">{children}</div>
  <BottomNav />
</body>
```

- [ ] **Step 6: Commit**

```bash
git add app/manifest.ts app/layout.tsx public/sw.js public/icon-192.png public/icon-512.png components/ServiceWorkerRegister.tsx
git commit -m "feat(pwa): add manifest, service worker, and icons"
```

---

## Task 25: Build + Deploy na Vercel

**Files:**
- Create: `README.md`, `vercel.json` (opcjonalnie)

- [ ] **Step 1: Production build test**

```bash
pnpm build
```

Expected: build kończy się sukcesem. Sprawdź rozmiar bundla — w logu zobaczysz `First Load JS`.

- [ ] **Step 2: Smoke prod lokalnie**

```bash
pnpm start
```

Otwórz http://localhost:3000 — mapa, lekcje, review, profil działają. Ctrl+C.

- [ ] **Step 3: README**

`README.md`:

```md
# tsduo

Duolingo-style kurs TypeScript od juniora do seniora. Mobile-first PWA, zero backendu, realny tsc w przeglądarce (Monaco + @typescript/vfs).

## Dev

```bash
pnpm install
pnpm dev
```

## Build

```bash
pnpm build
pnpm start
```

## Testy

```bash
pnpm test
```

## Stack

- Next.js 15 (App Router)
- TypeScript strict
- Tailwind v4
- Zustand (localStorage)
- Monaco + @typescript/vfs w Web Workerze
- @dnd-kit/core (touch DnD)
```

- [ ] **Step 4: Deploy**

Pusz do GitHub + połącz z Vercel albo użyj CLI:

```bash
pnpm dlx vercel --prod
```

Wprowadź dane logowania, zaakceptuj defaults. Otrzymasz URL `https://tsduo-xxxx.vercel.app`.

- [ ] **Step 5: Smoke test produkcji**

Otwórz URL produkcyjny na telefonie:
- Mapa renderuje się, pierwsza lekcja aktywna.
- Wejście w lekcję: teoria → ćwiczenia → completion.
- XP rośnie, streak liczy.
- „Add to Home Screen" z menu przeglądarki → ikona pojawia się na home.
- Po wejściu z ikony: tryb standalone (bez paska URL).

- [ ] **Step 6: Commit README**

```bash
git add README.md
git commit -m "docs: add README"
```

---

## Self-Review Checklist (po wykonaniu tasków)

- [ ] Wszystkie 15 lekcji Junior + boss są w `lib/curriculum/index.ts`.
- [ ] `pnpm test` → wszystko zielone (xp, srs, grade, achievements).
- [ ] `pnpm build` → bez błędów, bundle main < 250 KB (bez Monaco).
- [ ] Na mobile (360px): mapa scrolluje się, lekcja mieści się, klawiatura nie zakrywa CTA.
- [ ] Monaco ładuje się dopiero na lekcji z code-challenge.
- [ ] Odpowiedzi w lekcjach są odkładane do localStorage i przeżywają refresh.
- [ ] Review: błędy trafiają do kolejki, po dniu wyświetlają się do powtórki (test przez zmianę zegara systemowego).
- [ ] PWA: manifest.webmanifest dostępny, SW rejestruje się w prod.
- [ ] Deploy na Vercel działa z URL do wrzucenia do przeglądarki mobilnej.

## Co NIE wchodzi w Fazę 1 (do fazy 2)

- Mid + Senior lekcje (L16–L60).
- Dark mode toggle (jest jeden, dark by default).
- Leaderboard.
- i18n.
- Animacje Framer Motion (można wrzucić po fakcie — silnik nie zależy od nich).
