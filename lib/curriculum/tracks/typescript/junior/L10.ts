import type { Lesson } from "@/lib/curriculum/types";

export const L10: Lesson = {
  id: "ts-junior-L10",
  track: "typescript",
  level: "junior",
  order: 10,
  title: "Funkcje: parametry i return",
  theory: `Typujesz parametry i (opcjonalnie) zwracany typ. Jeśli pominiesz return type, TS go wywiedzie — ale dobra praktyka to adnotować return w publicznym API, żeby zmiana ciała funkcji nie zmieniła kontraktu przez przypadek.`,
  exercises: [
    {
      id: "ts-L10-E1",
      kind: "fill-blank",
      prompt:
        "Dodaj typ zwracany do tej funkcji (dodaje dwie liczby, więc zwraca liczbę).",
      template: "function add(a: number, b: number): ___",
      answer: "number",
    },
    {
      id: "ts-L10-E2",
      kind: "multiple-choice",
      prompt: "Jaki typ ma zmienna `f`?",
      code: "const f = (x: number) => x * 2",
      options: [
        "number",
        "(x: number) => number",
        "(number) => number",
        "Function",
      ],
      answerIndex: 1,
    },
    {
      id: "ts-L10-E3",
      kind: "multiple-choice",
      prompt: "Główna praktyczna różnica między arrow function a `function` w TypeScript?",
      options: [
        "Typy są inne — arrow zwraca zawsze `void`",
        "Arrow nie ma własnego `this` — istotne w metodach klas i callbackach",
        "`function` nie istnieje w TypeScript",
        "Nie da się typować arrow function",
      ],
      answerIndex: 1,
    },
    {
      id: "ts-L10-E4",
      kind: "reorder",
      prompt:
        "Ułóż linijki tak, żeby powstała poprawna funkcja `greet(name)` zwracająca stringa.",
      items: [
        "function greet(",
        "  name: string",
        "): string {",
        "  return `Hi, ${name}`;",
        "}",
      ],
    },
    {
      id: "ts-L10-E5",
      kind: "fill-blank",
      prompt:
        "Callback nie zwracający żadnej wartości — jaki typ powinien być w miejscu `___`?",
      template: "const f: () => ___ = () => {}",
      answer: "void",
    },
  ],
};
