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
