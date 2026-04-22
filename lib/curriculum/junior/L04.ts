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
