# tsduo — Design Spec

**Data:** 2026-04-22
**Autor:** Sebastian + Claude
**Status:** Proposed

## Cel

Webowa aplikacja w stylu Duolingo do nauki TypeScript. Ścieżka Junior → Senior, 60 lekcji, 400+ ćwiczeń, mechanika gry (serca, XP, streaki), realny kompilator TypeScript w przeglądarce (Monaco + `@typescript/vfs`). Deploy na Vercel.

## Niefunkcjonalne wymagania

- Działa bez logowania i bez backendu (stan w `localStorage`).
- Deploy na Vercel, darmowy tier.
- UI po polsku, przykłady kodu po angielsku.
- Bundle initial < 250 KB (Monaco lazy-loadowane w ćwiczeniach code-challenge).
- Brak PII, brak tracking trackerów zewnętrznych.

## Stack

| Warstwa | Technologia |
| --- | --- |
| Framework | Next.js 15 (App Router, TS strict, ESM) |
| UI | Tailwind CSS v4, Framer Motion |
| State | Zustand + `persist` middleware (localStorage) |
| Code editor | Monaco Editor (lazy) |
| In-browser tsc | `@typescript/vfs` + `@typescript/ata` (w Web Workerze) |
| Deploy | Vercel |
| Package manager | pnpm |
| Testing | Vitest (unit), Playwright (e2e, opcjonalnie) |

## Architektura

```
tsduo/
├── app/
│   ├── layout.tsx
│   ├── page.tsx                  # mapa kursu
│   ├── lesson/[id]/page.tsx      # silnik lekcji
│   ├── boss/[id]/page.tsx        # mini-projekty (checkpointy)
│   ├── profile/page.tsx          # profil / osiągnięcia / review queue
│   └── review/page.tsx           # kolejka SRS dla błędów
├── components/
│   ├── exercises/
│   │   ├── MultipleChoice.tsx
│   │   ├── FillBlank.tsx
│   │   ├── TypeOutput.tsx
│   │   ├── MatchPairs.tsx
│   │   ├── Reorder.tsx
│   │   ├── FixError.tsx
│   │   ├── CodeChallenge.tsx     # Monaco-backed
│   │   └── TypeChallenge.tsx     # Monaco-backed
│   ├── lesson/
│   │   ├── TheoryCard.tsx
│   │   ├── ExerciseHost.tsx      # dispatcher po typie
│   │   ├── ProgressBar.tsx
│   │   ├── HeartsBar.tsx
│   │   ├── XpBadge.tsx
│   │   └── LessonComplete.tsx
│   ├── map/
│   │   ├── CourseMap.tsx
│   │   ├── SectionRow.tsx
│   │   └── LessonNode.tsx
│   └── ui/                       # buttons, modals, tooltips
├── lib/
│   ├── curriculum/
│   │   ├── index.ts              # aggregator, typowany
│   │   ├── types.ts              # Lesson, Exercise, Section types
│   │   ├── junior/L01..L15.ts
│   │   ├── mid/L16..L35.ts
│   │   └── senior/L36..L60.ts
│   ├── compiler/
│   │   ├── worker.ts             # Web Worker: tsc host via vfs
│   │   ├── client.ts             # main-thread API do workera
│   │   └── fixtures.ts           # lib.*.d.ts preload
│   ├── store/
│   │   ├── progress.ts           # XP, streak, ukończone lekcje
│   │   ├── session.ts            # aktywna lekcja, serca, combo
│   │   └── review.ts             # SRS queue (błędy)
│   ├── srs.ts                    # algorytm interwałów 1/3/7/30d
│   ├── xp.ts                     # reguły naliczania XP/streak
│   └── achievements.ts           # definicje + checker
└── public/
```

### Podział na jednostki i odpowiedzialności

**Curriculum (data)** — `lib/curriculum/*` eksportuje typowaną strukturę. Dowolna lekcja = obiekt `Lesson` z tablicą `Exercise`. Zmiana contentu nie wymaga zmian w UI.

**Exercise components** — każdy renderer dostaje `props: { exercise: Exercise<T>, onAnswer(result) }`. Brak zależności między nimi. Łatwe do testowania jednostkowego.

**ExerciseHost** — jedyne miejsce które zna wszystkie typy ćwiczeń. Dispatcher + wspólna logika „oceniam, zliczam XP, przekazuję wynik do store".

**Compiler (Web Worker)** — jedyne miejsce dotykające TS API. Main thread komunikuje się przez wąskie API: `checkCode(sourceText, expectedType?)`. Worker jest ładowany tylko w lekcjach z code-challenge.

**Store** — trzy oddzielne Zustand store'y (progress / session / review) z `persist`. Separacja: sesja jest ulotna, progress długoterminowy, review ma własny algorytm SRS.

### Diagram przepływu lekcji

```
mapa → kliknięcie lesson → /lesson/[id]
  ↓
ExerciseHost:
  for each exercise in lesson.exercises:
    render <Component exercise={...} />
    onAnswer(result):
      - update session (XP, hearts, combo)
      - jeśli błąd → push do review store
      - jeśli serca = 0 → fail screen, redirect do mapy
    next exercise
  ↓
LessonComplete:
  - commit XP i streak do progress store
  - odblokuj następną lekcję
  - achievements.check()
  - back to mapa
```

## Curriculum — 60 lekcji

### 🟢 JUNIOR (L01–L15)

L01 Intro: co robi TS, jak czytać błędy tsc
L02 Prymitywy (string, number, bigint, boolean, null, undefined, symbol)
L03 Adnotacje vs inferencja, literal widening
L04 Tablice i krotki (readonly tuple)
L05 Obiekty — shape, `?`, `readonly`
L06 Unia `|` i przecięcie `&`
L07 Typy literalne
L08 `enum` vs `as const`
L09 `any` / `unknown` / `never` / `void`
L10 Funkcje — parametry, return, arrow vs function
L11 Optional, default, rest, overloads
L12 Interface — deklaracja, extending
L13 `type` vs `interface` — decision tree
L14 Narrowing — `typeof`, `instanceof`, `in`, truthy
L15 🏆 Boss Junior: otypuj moduł `cart`

### 🟡 MID (L16–L35)

L16 Generics — single T
L17 Generics — constraints, default type
L18 Utility types #1: Partial, Required, Readonly, Pick, Omit
L19 Utility types #2: Record, ReturnType, Parameters, Awaited, NonNullable
L20 Discriminated unions
L21 Type guards (user-defined `x is Foo`)
L22 Assertion functions (`asserts x is Foo`)
L23 `as const`, narrowing, `satisfies`
L24 Klasy — modyfikatory, readonly, getters/setters
L25 Abstract, interfaces + implements
L26 Generics w klasach i metodach
L27 `Promise<T>`, async/await typing
L28 Error handling — `Result<T, E>`
L29 Moduły — `import`/`export`, `import type`
L30 Ambient typings (.d.ts) dla JS libek
L31 Decorators (stage 3)
L32 JSDoc typing dla JS
L33 React + TS: props, children, events, refs
L34 React + TS: generic / polymorphic komponenty
L35 🏆 Boss Mid: typed API client

### 🔴 SENIOR (L36–L60)

L36 Conditional types
L37 `infer`
L38 Distributive conditional types
L39 Mapped types — basics
L40 Mapped types — key remapping, modyfikatory
L41 Template literal types
L42 Typy rekurencyjne
L43 Variance
L44 Declaration merging, module augmentation
L45 Branded types
L46 Phantom types
L47 Builder pattern w typach
L48 Typed event emitter
L49 Dependency injection typed
L50 HKT simulation
L51 Type-level programming (Add, Length, Reverse)
L52 Type Challenges #1 — easy
L53 Type Challenges #2 — medium
L54 Type Challenges #3 — hard
L55 Flagi tsc (strict, noUncheckedIndexedAccess, exact optional)
L56 tsconfig references, monorepo
L57 Performance kompilatora
L58 Type testing (`expectTypeOf`, `Equal<A,B>`)
L59 Czytanie gigantycznych type errors
L60 🏆 Boss Senior: type-safe Redux-like store

### Każda lekcja zawiera

- `theory`: 60–120 słów, markdown
- `exercises`: 5–8, różne typy
- `gotcha` (opcjonalne): realna pułapka z codu prod
- `docsLink`: link do TS handbook

## Typy ćwiczeń

| Typ | Opis | Ocenianie |
| --- | --- | --- |
| MultipleChoice | 4 opcje, 1 poprawna | exact match |
| FillBlank | uzupełnij typ/słowo kluczowe | string match (trim, case-sensitive) |
| TypeOutput | wpisz rezultat `console.log` | string match |
| MatchPairs | dopasuj typ ↔ wartość | wszystkie pary muszą być poprawne |
| Reorder | ułóż linijki w kolejności | exact order |
| FixError | popraw niedziałający kod | kompiluje się bez błędu (tsc w workerze) |
| CodeChallenge | napisz funkcję | kompiluje + asercje runtime |
| TypeChallenge | zdefiniuj typ | kompiluje + `Equal<Expected, Actual>` |

## Mechanika gry

- **Serca**: 5/lekcja, 3/boss. Zły odp = -1. 0 = fail → back to mapa, lekcja nieukończona.
- **XP**:
  - 10/lekcja
  - +5 bonus bez błędu
  - +1 co 3 poprawne pod rząd (combo)
  - +20/boss
- **Streak**: dzienny. Jeden dzień przerwy — "zamrożony" (grace). Dwa dni — reset.
- **Achievements** (indykatywnie):
  - First 100 / 1000 / 10000 XP
  - Junior Complete / Mid Complete / Senior Complete
  - 7 / 30 / 100-day streak
  - Perfect boss (bez błędu)
  - Type Challenge solver
- **Mistake review (SRS)**: Błędne ćwiczenia trafiają do kolejki review. Interwały: 1d, 3d, 7d, 30d. Ekran `/review` pokazuje "N ćwiczeń na dziś".

## Decyzje techniczne — uzasadnienia

### Monaco + `@typescript/vfs` w Web Workerze

- Kurs ma uczyć do poziomu senior. Bez realnego tsc uczymy powierzchownie.
- Monaco jest ciężkie (~1 MB) — lazy-loadowane tylko na `/lesson/[id]` gdzie są ćwiczenia z typem CodeChallenge/TypeChallenge/FixError.
- `vfs` odpala tsc in-memory, bez `fs`, bez nodeu, bez serwera.
- Worker izoluje CPU-bound parsing od main threadu → UI nie freezuje.

### Zustand + persist zamiast Redux/Context

- 3 małe store'y, brak dependency injection, TypeScript inferuje sam.
- `persist` middleware → auto-sync z localStorage, versioning schemy.

### Next.js App Router zamiast Vite SPA

- User chce hostować na Vercel. Next.js = zerowa konfiguracja, automatyczne `next build`, preview deployments.
- Mapa kursu może być SSG (prerender), lekcje są client components (Monaco wymaga window).
- Statyczny export też możliwy, ale przy Vercelu nie ma sensu rezygnować z Router API.

### localStorage zamiast backendu (na start)

- MVP bez logowania = zero auth flow, zero bazy, zero kosztów.
- Przyszłe rozszerzenie: Vercel Postgres + NextAuth jeśli chcemy cross-device sync / leagues (poza scope MVP).

## Plan realizacji — 2 fazy

### Faza 1 — Engine + Junior (ta sesja)

Cel: działająca appka od mapy do boss Junior, deployed na Vercel.

Zakres:
- Scaffolding Next.js + Tailwind + Zustand
- Silnik ćwiczeń (8 typów, ale Code/Type Challenge mogą być stubbed z Monaco dopiero po scaffold Monaco workera)
- Monaco worker + `@typescript/vfs`
- Mapa kursu (CourseMap + LessonNode)
- Ekran lekcji (ExerciseHost + wszystkie rendery)
- Progress store + XP/streak
- SRS review queue
- Pełne 15 lekcji Junior z contentem
- Boss Junior
- Deploy na Vercel

### Faza 2 — Content Mid + Senior (kolejna sesja)

- 20 lekcji Mid + Boss Mid
- 25 lekcji Senior + Boss Senior
- Polerowanie achievements
- Ewentualnie: leaderboard lokalny, export postępu, dark mode switch

## Testowanie

- **Unit (Vitest)**: `xp.ts`, `srs.ts`, `achievements.ts`, ocenianie ćwiczeń.
- **Type-level**: `curriculum/types.ts` — `expectTypeOf` dla `Lesson`, `Exercise<T>`.
- **Compiler worker**: testy integracyjne — "ten kod powinien się kompilować", "ten nie".
- **Manual smoke**: jedna pełna przebiegnięta lekcja Junior E2E przed PR.

## Ryzyka

1. **Bundle size Monaco** → lazy load, code split per route, sprawdź `next build` analyze.
2. **Czas tworzenia contentu** → curriculum jest danymi, nie kodem. Mogę dosypywać bez dotykania silnika.
3. **Worker + Next.js** → App Router wymaga `new Worker(new URL('...', import.meta.url))` z `type: 'module'`. Trzeba zweryfikować w dev i prod.
4. **Type Challenge grading** — porównanie typów w runtime wymaga `Equal<A,B>` pattern + tsc assertion. Może dać false positives jeśli source ma `any`. Mityguję przez `noImplicitAny: true` w vfs configu.

## Out of scope (MVP)

- Logowanie / konta / auth
- Cross-device sync
- Leaderboard globalny
- Sub/IAP
- Mobile app native
- i18n (tylko PL na start)
- Dark mode (może w Fazie 2)
