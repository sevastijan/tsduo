# tsduo multi-track — Design Spec

**Data:** 2026-04-22
**Status:** Approved (Sebastian: "Działaj")

## Cel

Rozszerzyć tsduo o 3 nowe ścieżki nauki: **SQL**, **Python**, **Struktury danych i algorytmika (DSA)**. Każda ma curriculum Junior → Senior (60 lekcji per track). Istniejąca ścieżka TS zostaje zachowana.

## Decyzje

| Pytanie | Decyzja |
| --- | --- |
| Scope per track | Full (60 lekcji) — faza A |
| SQL interpreter | `sql.js` (SQLite w WASM, ~2MB lazy) |
| Python interpreter | `Pyodide` (CPython w WASM, ~10MB pierwsza inicjalizacja, cache SW) |
| DSA język | Python (reuse Pyodide, zgodne ze standardem edukacyjnym LeetCode) |

## Architektura

### Nowe wymiary

- **Track** = `"typescript" | "sql" | "python" | "dsa"`
- Każda ścieżka ma `TrackMeta` (id, title, icon, description, color, interpreter)
- Lesson ID prefiksowany trackiem: `ts-junior-L01`, `sql-junior-L01`, `py-junior-L01`, `dsa-junior-L01`

### Struktura katalogów

```
lib/curriculum/
├── types.ts                # Lesson, Exercise + Track, TrackMeta
├── tracks.ts               # TRACKS registry
└── tracks/
    ├── typescript/meta.ts + junior/L01-L15.ts
    ├── sql/meta.ts + junior/L01-L15.ts
    ├── python/meta.ts + junior/L01-L15.ts
    └── dsa/meta.ts + junior/L01-L15.ts

lib/compiler/
├── ts/worker.ts + client.ts    # (rename z obecnego compiler/)
├── sql/worker.ts + client.ts   # sql.js
└── python/worker.ts + client.ts # Pyodide

app/
├── page.tsx                    # track selector (4 karty)
├── t/[track]/page.tsx          # mapa ścieżki
├── t/[track]/lesson/[id]/
├── t/[track]/boss/[id]/
├── profile/                    # cross-track
└── review/                     # cross-track
```

### Nowe ExerciseKind

Dodane (istniejące pozostają):

- **`sql-query`** — Monaco SQL + sql.js runner + `ResultTable`. Grader: compare rows (set-equality chyba że prompt mówi o ORDER BY).
- **`python-code`** — Monaco Python + Pyodide runner. Test fns (assert). PASS gdy brak wyjątku.
- **`python-output`** — read-only Python code + input na stdout. Compare z rzeczywistym Pyodide output (znormalizowany whitespace).

### Routing

- `/` → **TrackSelector** (4 karty: TS, SQL, Python, DSA)
- `/t/[track]` → mapa ścieżki (SectionRow + LessonNode)
- `/t/[track]/lesson/[id]` i `/t/[track]/boss/[id]` — lesson engine
- `/profile`, `/review` — agregują wszystkie tracki

Breaking change: `/lesson/junior-L01` nie istnieje. Przez skromny user base i localStorage-only progress akceptuję.

### LocalStorage migration v1→v2

Stary format: `{ lessonsCompleted: ["junior-L01", ...] }`
Nowy format: `{ lessonsCompleted: ["ts-junior-L01", ...] }`

W `useProgress` persist middleware: `version: 2`, `migrate` fn dodaje prefix `ts-` do istniejących ID.

## Curricula

### SQL (60 lekcji)

**Junior (15 + boss)**: SELECT, WHERE, ORDER BY, LIMIT, DISTINCT, LIKE, IN, BETWEEN, NULL handling, aggregates (COUNT/SUM/AVG/MIN/MAX), GROUP BY + HAVING, INNER/LEFT JOIN, subqueries — **Boss**: multi-join raport sprzedaży.

**Mid (20 + boss)**: RIGHT/FULL JOIN, UNION/INTERSECT/EXCEPT, window functions (ROW_NUMBER, RANK, LAG/LEAD), CTEs, recursive CTEs, views, CASE, COALESCE, NULLIF, CREATE/ALTER TABLE, constraints (PK, FK, UNIQUE, CHECK), indexing podstawy, EXPLAIN, transactions (BEGIN/COMMIT/ROLLBACK), ACID, isolation levels — **Boss**: build schema + queries for e-commerce analytics.

**Senior (25 + boss)**: query optimization, JSON columns, pivots (with PIVOT/UNPIVOT lub CASE), materialized views, triggers, stored procedures, full-text search, partitioning, denormalization patterns, sharding, replication podstawy, advanced windowing, recursive algorithms in SQL, anti-patterns, N+1 query, execution plans deep-dive, statistics, locking, deadlocks, query rewrite, dynamic SQL, SQL injection, parameterized queries, database normalization (1NF→BCNF) — **Boss**: optimize slow query + refactor schema.

### Python (60 lekcji)

**Junior (15 + boss)**: zmienne, typy (int, float, str, bool), operatory, if/elif/else, for/while, break/continue, listy, tuple, dict, set, stringi, funkcje, parametry (positional/keyword/default), comprehensions, file I/O — **Boss**: mini-CLI do zarządzania listą zadań.

**Mid (20 + boss)**: klasy + OOP, dziedziczenie, `self`, dunder methods (`__init__`, `__str__`, `__repr__`, `__eq__`), properties, class vs instance variables, decorators, generators + yield, context managers (`with`), error handling (try/except/finally/else), custom exceptions, type hints (typing.Optional, Union, List, Dict, Callable), modules + packages, pytest basics, mocking, docstrings — **Boss**: napisz klasę z pełnym OOP + testy.

**Senior (25 + boss)**: metaclasses, `__new__` vs `__init__`, descriptors, MRO, multiple inheritance, `super()`, async/await, asyncio, coroutines, event loop, concurrency (threading, multiprocessing, GIL), memory model, garbage collection, weak references, profiling (cProfile, memory_profiler), C extensions, ctypes, Cython intro, typing zaawansowane (Protocol, TypeVar, Generic, Literal), `dataclass`, `attrs`, `pydantic`, functools (lru_cache, partial, reduce), itertools, context manager via `contextlib`, AST manipulation, exec/eval (i dlaczego nie) — **Boss**: async scraper z error handlingiem.

### DSA w Python (60 lekcji)

**Junior (15 + boss)**: arrays (list ops + complexity), hash maps (dict), strings (manipulacja), two pointers, sliding window, stack, queue (deque), linked list (implement + operations), recursion basics, Big-O notation — **Boss**: Valid Parentheses + Merge Two Sorted Lists.

**Mid (20 + boss)**: binary search, sorting (bubble, insertion, merge, quick), trees (BST insert/search/delete), tree traversals (DFS in/pre/post, BFS), heap (priority queue), graphs (adjacency list, BFS, DFS), connected components, cycle detection, topological sort, recursion + backtracking (subsets, permutations, N-queens), divide & conquer — **Boss**: word ladder (BFS) + binary tree from preorder/inorder.

**Senior (25 + boss)**: DP basics (Fibonacci, climbing stairs), 1D DP (coin change, longest increasing subsequence), 2D DP (unique paths, edit distance), bit manipulation, union-find / disjoint set, Dijkstra, Bellman-Ford, Floyd-Warshall, Kruskal/Prim MST, trie, segment tree, Fenwick tree (BIT), string algorithms (KMP, Rabin-Karp), suffix arrays/trees, advanced DP (interval, tree DP, bitmask DP), graph theory (SCC Tarjan/Kosaraju, articulation points), math (modular arithmetic, GCD, primes, combinatorics) — **Boss**: shortest path grid + word search II (trie+DFS).

## Phasing

**Sesja 2.1 (TA sesja, scope realistyczny):**

1. Refactor `lib/curriculum` → tracks structure
2. Migracja TS content (+ ID prefixes)
3. LocalStorage migration v1 → v2
4. TrackSelector (home)
5. Routes `/t/[track]/...`
6. sql.js worker + client + `SqlQuery` + `ResultTable`
7. Pyodide worker + client + `PythonCode` + `PythonOutput`
8. Nowe ExerciseKind w types + ExerciseHost dispatcher
9. **SQL Junior (15) + boss**
10. **Python Junior (15) + boss**
11. **DSA Junior (15) + boss**
12. Testy + build + deploy

**Kolejne sesje:**
- 2.2: Mid dla SQL/Python/DSA (60 lekcji)
- 2.3: Senior dla SQL/Python/DSA (75 lekcji)
- 2.4: TS Mid + Senior (45 lekcji)

## Ryzyka

1. **Pyodide 10MB** — pierwsza inicjalizacja na mobile powolna. Mitigacja: progress bar, SW cache, lazy tylko przy Python/DSA, modal warning przed pierwszym użyciem.
2. **sql.js table rendering** — `ResultTable` komponent z overflow-scroll, header sticky.
3. **SQL result equivalence** — default set-equality, `orderMatters: true` w ćwiczeniu gdy test wymaga ORDER BY.
4. **Python output whitespace** — normalize (rtrim per line, strip trailing empty lines).
5. **Bundle rozrost** — workers lazy, strona startowa bez żadnego interpreter'a.

## Out of scope

- Cross-device sync (nadal localStorage-only)
- Backendy (nadal Vercel static)
- Leaderboard
- Natywna app
- Analytics / tracking
- Dark/light toggle (nadal dark-only)
