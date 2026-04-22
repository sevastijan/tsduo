import type { Lesson } from "@/lib/curriculum/types";

export const L12: Lesson = {
  id: "ts-junior-L12",
  track: "typescript",
  level: "junior",
  order: 12,
  title: "Interface — deklaracja, extending",
  theory: `\`interface\` opisuje shape (podobnie jak \`type\`). Może być rozszerzony przez \`extends\`, scala się sam ze sobą przy *declaration merging* (to unikalne dla interface).`,
  exercises: [
    {
      id: "ts-L12-E1",
      kind: "reorder",
      prompt: "Interface User",
      items: ["interface User {", "  id: string;", "  name: string;", "}"],
    },
    {
      id: "ts-L12-E2",
      kind: "fill-blank",
      prompt: "Rozszerzenie: `interface Admin ___ User`",
      template: "interface Admin ___ User",
      answer: "extends",
    },
    {
      id: "ts-L12-E3",
      kind: "multiple-choice",
      prompt: "Czy interface może być rozszerzony o wiele rodziców?",
      options: ["Nie", "Tak — `extends A, B`", "Tylko przez mixin", "Tylko w modułach"],
      answerIndex: 1,
    },
    {
      id: "ts-L12-E4",
      kind: "multiple-choice",
      prompt: "Czy dwa interface o tej samej nazwie się scalają?",
      options: ["Nie, błąd", "Tak — declaration merging", "Tylko w namespaces", "Tylko z flagą"],
      answerIndex: 1,
    },
  ],
};
