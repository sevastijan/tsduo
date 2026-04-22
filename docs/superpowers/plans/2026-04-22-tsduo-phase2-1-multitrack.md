# tsduo Phase 2.1 — Multi-track foundation + 3 Junior tracks

> **For agentic workers:** Use subagent-driven-development to implement task-by-task.

**Goal:** Wdrożyć multi-track architekturę (4 ścieżki: TS / SQL / Python / DSA), wdrożyć sql.js + Pyodide jako interpretery, dostarczyć kompletny Junior content dla SQL, Python, DSA (15 lekcji + boss per track).

**Architecture:** Introdukcja wymiaru `Track` w curriculum, lazy-loaded workers per interpreter, routing `/t/[track]/...`, localStorage migration v1→v2.

**Tech stack:** Next.js 15, TypeScript strict, Tailwind v4, Zustand + persist, Monaco, `@typescript/vfs`, `sql.js`, `pyodide`, `@dnd-kit/core`.

---

## Task 1: Extend domain types with Track

**Files:** `lib/curriculum/types.ts` (modify)

- [ ] Dodaj:

```ts
export type TrackId = "typescript" | "sql" | "python" | "dsa";

export interface TrackMeta {
  id: TrackId;
  title: string;
  shortTitle: string;
  description: string;
  color: string; // Tailwind-friendly hex
  interpreter: "tsc" | "sqljs" | "pyodide";
  icon: string; // emoji
}

export interface SqlQueryExercise extends ExerciseBase {
  kind: "sql-query";
  schema: string; // CREATE TABLE + INSERT to seed DB
  starterQuery?: string;
  expected: Array<Array<string | number | null>>;
  expectedColumns: string[];
  orderMatters?: boolean;
}

export interface PythonCodeExercise extends ExerciseBase {
  kind: "python-code";
  starterCode: string;
  testCode: string; // Python code with asserts; PASS gdy runtime bez exception
}

export interface PythonOutputExercise extends ExerciseBase {
  kind: "python-output";
  code: string; // read-only
  expectedOutput: string;
}
```

Dopisz do `Exercise` union. Zaktualizuj `Lesson`: dopisz pole `track: TrackId`.

- [ ] Verify: `pnpm exec tsc --noEmit`.

- [ ] Commit:

```bash
git -c user.email="ss3303708@gmail.com" -c user.name="Sebastian" commit -am "feat(types): add Track, TrackMeta, and SQL/Python exercise kinds"
```

---

## Task 2: Track registry + directory structure

**Files:** `lib/curriculum/tracks/{typescript,sql,python,dsa}/meta.ts` (create), `lib/curriculum/tracks.ts` (create)

Stwórz 4 pliki `meta.ts`:

**`lib/curriculum/tracks/typescript/meta.ts`**

```ts
import type { TrackMeta } from "@/lib/curriculum/types";
export const TYPESCRIPT_META: TrackMeta = {
  id: "typescript",
  title: "TypeScript",
  shortTitle: "TS",
  description: "Od juniora do seniora: typy, generyki, type-level programming.",
  color: "#3178c6",
  interpreter: "tsc",
  icon: "📘",
};
```

**`lib/curriculum/tracks/sql/meta.ts`**

```ts
import type { TrackMeta } from "@/lib/curriculum/types";
export const SQL_META: TrackMeta = {
  id: "sql",
  title: "SQL",
  shortTitle: "SQL",
  description: "Od SELECT do optymalizacji zapytań: joins, window functions, indeksy.",
  color: "#f29111",
  interpreter: "sqljs",
  icon: "🗃️",
};
```

**`lib/curriculum/tracks/python/meta.ts`**

```ts
import type { TrackMeta } from "@/lib/curriculum/types";
export const PYTHON_META: TrackMeta = {
  id: "python",
  title: "Python",
  shortTitle: "Py",
  description: "Od składni do asyncio i metaclass: pełny Python 3 uruchamiany w przeglądarce.",
  color: "#3776ab",
  interpreter: "pyodide",
  icon: "🐍",
};
```

**`lib/curriculum/tracks/dsa/meta.ts`**

```ts
import type { TrackMeta } from "@/lib/curriculum/types";
export const DSA_META: TrackMeta = {
  id: "dsa",
  title: "Struktury danych i algorytmika",
  shortTitle: "DSA",
  description: "LeetCode-style: arrays, hashmaps, trees, graphs, DP — w Pythonie.",
  color: "#a855f7",
  interpreter: "pyodide",
  icon: "🧩",
};
```

**`lib/curriculum/tracks.ts`**

```ts
import type { TrackId, TrackMeta } from "./types";
import { TYPESCRIPT_META } from "./tracks/typescript/meta";
import { SQL_META } from "./tracks/sql/meta";
import { PYTHON_META } from "./tracks/python/meta";
import { DSA_META } from "./tracks/dsa/meta";

export const TRACKS: TrackMeta[] = [TYPESCRIPT_META, SQL_META, PYTHON_META, DSA_META];

export function getTrack(id: TrackId): TrackMeta | undefined {
  return TRACKS.find((t) => t.id === id);
}
```

- [ ] Type-check. Commit: `feat(tracks): add track registry and meta for ts/sql/python/dsa`.

---

## Task 3: Migrate existing TS content into track structure

**Files:** move `lib/curriculum/junior/L*.ts` → `lib/curriculum/tracks/typescript/junior/L*.ts` (all 15), update imports, ID rename.

Wszystkie TS lekcje: zmień `id: "junior-L01"` na `id: "ts-junior-L01"`. W L15 boss: `"junior-L15"` → `"ts-junior-L15"`.
Exercise IDs analogicznie: `L01-E1` → `ts-L01-E1`.
Dodaj `track: "typescript"` do każdej lekcji.

Zaktualizuj `lib/curriculum/index.ts`:

```ts
import type { Lesson } from "./types";
import type { TrackId } from "./types";
import { TYPESCRIPT_META } from "./tracks/typescript/meta";
import { SQL_META } from "./tracks/sql/meta";
import { PYTHON_META } from "./tracks/python/meta";
import { DSA_META } from "./tracks/dsa/meta";
import { L01 as TS_L01 } from "./tracks/typescript/junior/L01";
// ... import całe L01-L15 TS, L01-L15 SQL/Python/DSA
// (do wypełnienia po Task 9-11)

const TS_LESSONS: Lesson[] = [TS_L01 /* ... */];
const SQL_LESSONS: Lesson[] = [];  // filled in Task 9
const PY_LESSONS: Lesson[] = [];   // filled in Task 10
const DSA_LESSONS: Lesson[] = [];  // filled in Task 11

export interface Section {
  track: TrackId;
  level: "junior" | "mid" | "senior";
  title: string;
  lessons: Lesson[];
}

export const SECTIONS_BY_TRACK: Record<TrackId, Section[]> = {
  typescript: [{ track: "typescript", level: "junior", title: "Junior", lessons: TS_LESSONS }],
  sql: [{ track: "sql", level: "junior", title: "Junior", lessons: SQL_LESSONS }],
  python: [{ track: "python", level: "junior", title: "Junior", lessons: PY_LESSONS }],
  dsa: [{ track: "dsa", level: "junior", title: "Junior", lessons: DSA_LESSONS }],
};

export function getLesson(id: string): Lesson | undefined {
  for (const sections of Object.values(SECTIONS_BY_TRACK)) {
    for (const s of sections) {
      const l = s.lessons.find((x) => x.id === id);
      if (l) return l;
    }
  }
  return undefined;
}

export function getAllLessons(): Lesson[] {
  return Object.values(SECTIONS_BY_TRACK).flat().flatMap((s) => s.lessons);
}

export function getLessonsForTrack(track: TrackId): Lesson[] {
  return SECTIONS_BY_TRACK[track]?.flatMap((s) => s.lessons) ?? [];
}

export function getNextLessonInTrack(id: string): Lesson | undefined {
  const lesson = getLesson(id);
  if (!lesson) return undefined;
  const lessons = getLessonsForTrack(lesson.track);
  const idx = lessons.findIndex((l) => l.id === id);
  return idx >= 0 ? lessons[idx + 1] : undefined;
}
```

Skasuj stary `lib/curriculum/junior/` directory.

- [ ] Verify `pnpm exec tsc --noEmit`, `pnpm test` (pozostaje zielony).
- [ ] Commit: `refactor(curriculum): move TS content under tracks/typescript + prefix IDs with ts-`.

---

## Task 4: LocalStorage migration v1 → v2

**Files:** `lib/store/progress.ts` (modify), `lib/store/review.ts` (modify)

Dodaj `migrate` do obu persist configs:

```ts
// progress.ts
persist(/* ... */, {
  name: "tsduo-progress",
  version: 2,
  migrate: (persisted: any, version: number) => {
    if (version < 2 && persisted) {
      return {
        ...persisted,
        lessonsCompleted: (persisted.lessonsCompleted ?? []).map((id: string) =>
          id.startsWith("ts-") || id.includes("-junior-") ? id : `ts-${id}`,
        ),
        perfectBosses: (persisted.perfectBosses ?? []).map((id: string) =>
          id.startsWith("ts-") || id.includes("-junior-") ? id : `ts-${id}`,
        ),
      };
    }
    return persisted;
  },
});
```

Analogicznie dla review (prefix `ts-` do exerciseId gdy zaczyna się od `L` + digit).

Aktualizacja `achievements.ts` — `junior-complete` check teraz `ts-junior-L01`..`ts-junior-L15`:

```ts
function tsJuniorIds(): string[] {
  return Array.from({ length: 15 }, (_, i) => `ts-junior-L${String(i + 1).padStart(2, "0")}`);
}

// zmień id "junior-complete" → "ts-junior-complete", plus dodaj "sql-junior-complete", "python-junior-complete", "dsa-junior-complete" analogicznie.
```

- [ ] Verify testy + build.
- [ ] Commit: `feat(store): localStorage v2 migration + per-track junior-complete achievements`.

---

## Task 5: sql.js worker + client + ResultTable

**Files:** `lib/compiler/sql/worker.ts`, `lib/compiler/sql/client.ts`, `components/exercises/ResultTable.tsx`

Install: `pnpm add sql.js; pnpm add -D @types/sql.js`.

**`lib/compiler/sql/worker.ts`:**

```ts
/// <reference lib="webworker" />

import initSqlJs, { type Database, type SqlJsStatic } from "sql.js";

type RunRequest = { id: number; kind: "run"; schema: string; query: string };
type RunResponse = {
  id: number;
  kind: "run-result";
  columns: string[];
  rows: Array<Array<string | number | null>>;
  error?: string;
};

let sqlJs: SqlJsStatic | null = null;

async function getSql(): Promise<SqlJsStatic> {
  if (sqlJs) return sqlJs;
  sqlJs = await initSqlJs({
    locateFile: (f: string) => `https://sql.js.org/dist/${f}`,
  });
  return sqlJs;
}

async function run(schema: string, query: string): Promise<RunResponse> {
  try {
    const SQL = await getSql();
    const db: Database = new SQL.Database();
    db.run(schema);
    const stmt = db.exec(query);
    db.close();
    if (stmt.length === 0) {
      return { id: 0, kind: "run-result", columns: [], rows: [] };
    }
    const first = stmt[stmt.length - 1]!; // ostatni SELECT
    return {
      id: 0,
      kind: "run-result",
      columns: first.columns,
      rows: first.values.map((r) => r.map((v) => (v as string | number | null) ?? null)),
    };
  } catch (err) {
    return { id: 0, kind: "run-result", columns: [], rows: [], error: String(err) };
  }
}

self.addEventListener("message", async (e: MessageEvent<RunRequest>) => {
  const req = e.data;
  const result = await run(req.schema, req.query);
  (self as unknown as Worker).postMessage({ ...result, id: req.id });
});

export type { RunRequest, RunResponse };
```

**`lib/compiler/sql/client.ts`:** analogicznie do `lib/compiler/ts/client.ts` — lazy worker, singleton, promise-based API. Export `runSql(schema, query)`.

**`components/exercises/ResultTable.tsx`:**

```tsx
"use client";

interface Props {
  columns: string[];
  rows: Array<Array<string | number | null>>;
}

export function ResultTable({ columns, rows }: Props) {
  if (columns.length === 0) {
    return <p className="text-sm text-slate-400 italic">Brak wyniku</p>;
  }
  return (
    <div className="overflow-x-auto rounded border border-slate-700">
      <table className="min-w-full text-sm font-mono">
        <thead className="bg-slate-800">
          <tr>
            {columns.map((c) => (
              <th key={c} className="px-3 py-2 text-left text-[var(--color-accent)]">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="odd:bg-slate-900 even:bg-slate-900/50">
              {r.map((v, j) => (
                <td key={j} className="px-3 py-2 text-slate-200">
                  {v === null ? <span className="text-slate-500 italic">NULL</span> : String(v)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
```

- [ ] Type-check + build.
- [ ] Commit: `feat(sql): add sql.js worker, client, and ResultTable component`.

---

## Task 6: SqlQuery exercise component

**Files:** `components/exercises/SqlQuery.tsx`

Podobnie do CodeChallenge ale dla SQL: Monaco z językiem `sql`, przycisk „Uruchom", renderuje `ResultTable` + porównuje z `expected`.

Grader: sort rows alphabetycznie chyba że `orderMatters: true`, compare JSON.stringify.

- [ ] Type-check + build.
- [ ] Commit: `feat(sql): add SqlQuery exercise component`.

---

## Task 7: Pyodide worker + client + PythonCode/Output components

**Files:** `lib/compiler/python/worker.ts`, `lib/compiler/python/client.ts`, `components/exercises/PythonCode.tsx`, `components/exercises/PythonOutput.tsx`

Install: `pnpm add pyodide`.

**worker.ts**: load Pyodide z CDN (`loadPyodide({ indexURL: "https://cdn.jsdelivr.net/pyodide/v0.27.0/full/" })`), cache singleton. Obsłuż dwa requesty: `run` (returns stdout), `run-tests` (wrap w try/except, PASS gdy brak wyjątku).

**client.ts**: singleton worker, `runPython(code)` + `runPythonTests(code, testCode)`.

**PythonCode.tsx**: Monaco language `python`, przycisk „Uruchom testy", status PASS/FAIL + stdout.

**PythonOutput.tsx**: Monaco read-only + input. Ocena: compare input z znormalizowanym stdout (strip trailing whitespace per line).

- [ ] Type-check + build.
- [ ] Commit: `feat(python): add Pyodide worker, client, and Python exercise components`.

---

## Task 8: ExerciseHost extension + TrackSelector + track routes

**Files:** `components/lesson/ExerciseHost.tsx` (modify), `components/home/TrackSelector.tsx` (new), `app/page.tsx` (modify), `app/t/[track]/page.tsx` (new), `app/t/[track]/lesson/[id]/page.tsx` + client (new), `app/t/[track]/boss/[id]/page.tsx` (new).

Rozbuduj ExerciseHost — dodaj 3 nowe kindy do Draft/isComplete/draftToAnswer oraz renderery. Dodaj kinds do `grade.ts` + `Answer` typ.

**TrackSelector** — 4 karty (grid-cols-2 na mobile, grid-cols-4 na desktop) z linkami `/t/[id]`.

**`app/page.tsx`** — render TrackSelector zamiast CourseMap.

**`app/t/[track]/page.tsx`** (server):

```tsx
import { notFound } from "next/navigation";
import { getTrack } from "@/lib/curriculum/tracks";
import { TrackMap } from "@/components/map/TrackMap";
import type { TrackId } from "@/lib/curriculum/types";

const VALID: TrackId[] = ["typescript", "sql", "python", "dsa"];

export function generateStaticParams() {
  return VALID.map((id) => ({ track: id }));
}

export default async function TrackPage({ params }: { params: Promise<{ track: string }> }) {
  const { track } = await params;
  const meta = getTrack(track as TrackId);
  if (!meta || !VALID.includes(track as TrackId)) notFound();
  return <TrackMap trackId={track as TrackId} />;
}
```

**`components/map/TrackMap.tsx`** — wariant CourseMap który bierze `trackId` i renderuje tylko sections dla tego tracku.

**`app/t/[track]/lesson/[id]/page.tsx`** — używa istniejącego `LessonClient`, linki "Kontynuuj" budują `/t/[track]/lesson/[next]`. Aktualizuj `LessonComplete.nextHref` aby uwzględniał track.

Update `getNextLessonInTrack` (z Task 3) — w LessonClient używamy tej fn, bo lesson zna swój track.

- [ ] Update wszystkie href-y w mapie / Review / Profile / LessonComplete — prefix `/t/[track]/`.
- [ ] Verify build + test.
- [ ] Commit: `feat(tracks): track selector, track maps, and /t/[track]/* routes`.

---

## Task 9: SQL Junior content (15 lekcji + boss)

**Files:** `lib/curriculum/tracks/sql/junior/L01-L15.ts` (create 15 files)

Każda lekcja ma: `track: "sql"`, prefix ID `sql-junior-L01`, exercise ID prefix `sql-L01-E1`.

Sample L01 (pozostałe analogicznie, zwięzłe lecz konkretne):

```ts
// lib/curriculum/tracks/sql/junior/L01.ts
import type { Lesson } from "@/lib/curriculum/types";

export const L01: Lesson = {
  id: "sql-junior-L01",
  track: "sql",
  level: "junior",
  order: 1,
  title: "SELECT podstawy",
  theory: `SELECT to polecenie do pobierania danych. Składnia: \`SELECT kolumny FROM tabela\`. Gwiazdka \`*\` oznacza wszystkie kolumny.`,
  exercises: [
    {
      id: "sql-L01-E1",
      kind: "multiple-choice",
      prompt: "Jak pobrać wszystkie kolumny z tabeli `users`?",
      options: [
        "GET * FROM users",
        "SELECT * FROM users",
        "FROM users SELECT *",
        "SELECT users FROM *",
      ],
      answerIndex: 1,
    },
    {
      id: "sql-L01-E2",
      kind: "sql-query",
      prompt: "Wybierz wszystkie kolumny z tabeli `users`.",
      schema: "CREATE TABLE users (id INTEGER, name TEXT); INSERT INTO users VALUES (1, 'Alice'), (2, 'Bob');",
      starterQuery: "SELECT ",
      expected: [[1, "Alice"], [2, "Bob"]],
      expectedColumns: ["id", "name"],
    },
    // ... 3-5 more exercises
  ],
};
```

Tematy lekcji (15 + boss):
1. SELECT, kolumny, `*`, aliasy (AS)
2. WHERE: `=`, `<`, `>`, `<>`
3. WHERE z AND/OR/NOT
4. LIKE, `%`, `_` (wildcards)
5. IN, NOT IN, BETWEEN
6. NULL: IS NULL, IS NOT NULL, COALESCE
7. ORDER BY (ASC/DESC, multi-column)
8. LIMIT, OFFSET
9. DISTINCT
10. COUNT, SUM, AVG, MIN, MAX
11. GROUP BY (+ HAVING)
12. INNER JOIN
13. LEFT JOIN
14. Subqueries (w SELECT i WHERE)
15. **BOSS**: raport sprzedaży — JOIN 3 tabel (orders, products, users) + GROUP BY + HAVING + ORDER BY

Dodaj import do `lib/curriculum/index.ts` (SQL_LESSONS array).

- [ ] Build + test.
- [ ] Commit: `feat(sql): add Junior content L01-L15 + Boss`.

---

## Task 10: Python Junior content (15 lekcji + boss)

**Files:** `lib/curriculum/tracks/python/junior/L01-L15.ts`

Tematy:
1. print, zmienne, komentarze
2. Typy prymitywne (int, float, str, bool) + rzutowanie
3. Operatory (aryt., log., porównania)
4. Stringi (indexing, slicing, f-strings, metody: .upper/.lower/.split/.strip)
5. if/elif/else + truthy/falsy
6. for + range
7. while + break/continue
8. Listy (append, pop, extend, slice, sort, reverse)
9. Tuple + unpacking
10. Dict (get, keys, values, items, update)
11. Set + operacje (union, intersection, difference)
12. Funkcje (def, return, parametry)
13. Argumenty (positional, keyword, default, *args, **kwargs)
14. List/dict/set comprehensions
15. **BOSS**: mini todo list — słownik + funkcje add/remove/list/complete

Exercise mix: multiple-choice + fill-blank + **python-code** + **python-output** (70% kod wykonujący się w Pyodide).

- [ ] Build + test.
- [ ] Commit: `feat(python): add Junior content L01-L15 + Boss`.

---

## Task 11: DSA Junior content (15 lekcji + boss) w Pythonie

**Files:** `lib/curriculum/tracks/dsa/junior/L01-L15.ts`

Tematy:
1. Big-O notation podstawy
2. Arrays — operacje + complexity (O(1), O(n), O(n^2))
3. Two Sum (hash map)
4. Valid Anagram (sortowanie vs counter)
5. Contains Duplicate (set)
6. Two Pointers — Valid Palindrome
7. Two Pointers — Two Sum II (sorted input)
8. Sliding Window — Best Time to Buy and Sell Stock
9. Sliding Window — Longest Substring Without Repeating Chars
10. Stack — Valid Parentheses
11. Stack — Evaluate Reverse Polish Notation
12. Queue (deque) — implement + reverse queue
13. Linked List — reverse
14. Linked List — merge two sorted
15. **BOSS**: LRU Cache (dict + doubly linked list)

Każda lekcja ma 3-5 MC (teoretyczne) + 2-3 python-code (implementacja). Input/output w docstring.

- [ ] Build + test.
- [ ] Commit: `feat(dsa): add Junior content L01-L15 + Boss`.

---

## Task 12: Final — PWA cache update + build + push + deploy

**Files:** `public/sw.js` (update cache name), full rebuild.

- [ ] Bump cache name w `public/sw.js`: `const CACHE = "tsduo-v2";` (żeby SW pobrał nową wersję assetów)
- [ ] `pnpm build` — sprawdź bundle sizes (Monaco już lazy; sql.js lazy; pyodide lazy; initial < 200KB)
- [ ] `pnpm test` — wszystkie istniejące + ewentualne nowe
- [ ] Manual smoke:
  - `/` → TrackSelector
  - `/t/typescript/lesson/ts-junior-L01` → działa jak wcześniej
  - `/t/sql/lesson/sql-junior-L01` → sql.js loader, query runs
  - `/t/python/lesson/py-junior-L01` → Pyodide loader, Python runs
  - `/t/dsa/lesson/dsa-junior-L01` → Python code challenge
- [ ] Commit: `chore(pwa): bump service worker cache version`.
- [ ] `git push` → Vercel auto-deploy.

---

## Self-Review

- Wszystkie 4 tracki mają meta + Junior
- Existing TS działa bez regresji
- Pyodide lazy tylko na python/dsa routes
- SW zaktualizowany
- localStorage migracja v1→v2
- Build pass + test pass
