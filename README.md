# tsduo

Duolingo-style kurs TypeScript od juniora do seniora. Mobile-first PWA, zero backendu, realny `tsc` w przeglądarce (Monaco + `@typescript/vfs` w Web Workerze).

## Status

**Faza 1 — ready**: pełny silnik + 15 lekcji Junior + Boss Junior. 26/26 testów zielonych, bundle < 140 KB per route.

**Faza 2 — TODO**: 20 lekcji Mid + Boss Mid, 25 lekcji Senior + Boss Senior (to tylko content — silnik gotowy).

## Dev

```bash
pnpm install
pnpm dev         # http://localhost:3000
pnpm build
pnpm start
pnpm test
```

## Stack

- Next.js 15 (App Router, static export-ready)
- TypeScript strict (`noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`)
- Tailwind v4
- Zustand + persist (localStorage — brak backendu)
- Monaco Editor + `@typescript/vfs` w Web Workerze → realny tsc na żywo w przeglądarce
- `@dnd-kit/core` (touch DnD dla ćwiczeń Reorder)
- PWA: manifest, service worker, installable

## Architektura

```
app/
├── page.tsx              # mapa kursu
├── lesson/[id]/          # silnik lekcji
├── boss/[id]/            # mini-projekty (checkpointy)
├── profile/              # XP, streak, osiągnięcia
├── review/               # kolejka SRS dla błędów
└── manifest.ts           # PWA
components/
├── exercises/            # 8 typów ćwiczeń
├── lesson/               # Host, Progress, Hearts, XP, Footer, Theory, Complete
├── map/                  # CourseMap z zigzag lesson nodes
├── monaco/               # MonacoEditor + MobileToolbar + fullscreen sheet
└── nav/                  # BottomNav (mobile) + TopNav (desktop)
lib/
├── curriculum/           # typowane dane lekcji (L01–L15 Junior)
├── compiler/             # Web Worker z tsc + vfs
├── store/                # Zustand stores (progress, session, review)
├── exercises/grade.ts    # ocenianie odpowiedzi
├── xp.ts                 # reguły XP + streak
├── srs.ts                # spaced repetition (1/3/7/30d)
└── achievements.ts       # checker osiągnięć
```

## 8 typów ćwiczeń

| Typ | Co | Jak oceniamy |
| --- | --- | --- |
| MultipleChoice | 4 opcje, 1 poprawna | index match |
| FillBlank | uzupełnij typ/słowo | trim + case-sensitive (flaga) |
| TypeOutput | wpisz rezultat `console.log` | string match |
| MatchPairs | dopasuj typ ↔ wartość | tap-to-match (mobile friendly) |
| Reorder | ułóż linijki | drag-and-drop (@dnd-kit, touch) |
| FixError | popraw niedziałający kod | realny tsc w workerze |
| CodeChallenge | napisz funkcję | tsc + asercje typu |
| TypeChallenge | zdefiniuj typ | `Equal<Expected, Actual>` |

## Deploy

Repo jest gotowe do deploymentu na Vercel. Dwie opcje:

**A) Vercel GitHub integration** (rekomendowane):
1. Wejdź na https://vercel.com/new
2. Import z GitHub: `sevastijan/tsduo`
3. Zero configu — Vercel wykryje Next.js

**B) Vercel CLI:**
```bash
pnpm dlx vercel --prod
```

## Licencja

ISC
