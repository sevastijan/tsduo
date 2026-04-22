import type { Lesson } from "@/lib/curriculum/types";

export const L06: Lesson = {
  id: "ts-junior-L06",
  track: "typescript",
  level: "junior",
  order: 6,
  title: "Unia | i przecięcie &",
  theory: `\`A | B\` znaczy "A lub B" (union). \`A & B\` znaczy "A i B" (intersection — obiekt musi mieć wszystkie pola z obu). Unie są podstawą modelowania stanów, przecięcia — rozszerzania kształtów.`,
  exercises: [
    {
      id: "ts-L06-E1",
      kind: "multiple-choice",
      prompt: "`string | number` oznacza...",
      options: ["string i number jednocześnie", "string lub number", "nic", "tablicę"],
      answerIndex: 1,
    },
    {
      id: "ts-L06-E2",
      kind: "fill-blank",
      prompt: "Typ który jest A lub B: `type T = A ___ B`",
      template: "type T = A ___ B",
      answer: "|",
    },
    {
      id: "ts-L06-E3",
      kind: "fill-blank",
      prompt: "Typ który jest A i B: `type T = A ___ B`",
      template: "type T = A ___ B",
      answer: "&",
    },
    {
      id: "ts-L06-E4",
      kind: "multiple-choice",
      prompt: "Który typ ma pola `a` i `b`: `{a: 1} & {b: 2}`?",
      options: ["{a:1}", "{b:2}", "{a:1, b:2}", "never"],
      answerIndex: 2,
    },
    {
      id: "ts-L06-E5",
      kind: "multiple-choice",
      prompt: "Co to `string & number`?",
      options: ["string", "number", "never", "unknown"],
      answerIndex: 2,
    },
  ],
};
