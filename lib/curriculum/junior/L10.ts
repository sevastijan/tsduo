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
