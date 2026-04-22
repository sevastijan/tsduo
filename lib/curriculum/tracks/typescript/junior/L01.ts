import type { Lesson } from "@/lib/curriculum/types";

export const L01: Lesson = {
  id: "ts-junior-L01",
  track: "typescript",
  level: "junior",
  order: 1,
  title: "Wstęp: czym jest TypeScript",
  theory: `TypeScript to nadzbiór JavaScriptu dodający statyczne typy. Kompilator (\`tsc\`) sprawdza typy przed uruchomieniem kodu i kompiluje TS do zwykłego JS. Dzięki temu łapiesz błędy na etapie edytora, a nie w produkcji.`,
  docsLink: "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
  exercises: [
    {
      id: "ts-L01-E1",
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
      id: "ts-L01-E2",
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
      id: "ts-L01-E3",
      kind: "fill-blank",
      prompt:
        "Wpisz nazwę pliku, w którym trzymasz konfigurację kompilatora TypeScript (pełna nazwa z rozszerzeniem).",
      template: "___",
      answer: "tsconfig.json",
    },
    {
      id: "ts-L01-E4",
      kind: "multiple-choice",
      prompt: "Czy TypeScript jest nadzbiorem JavaScriptu?",
      options: ["Tak", "Nie", "Tylko w wersji 5+", "Tylko z flagą --strict"],
      answerIndex: 0,
    },
    {
      id: "ts-L01-E5",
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
