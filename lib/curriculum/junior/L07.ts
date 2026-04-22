import type { Lesson } from "@/lib/curriculum/types";

export const L07: Lesson = {
  id: "junior-L07",
  level: "junior",
  order: 7,
  title: "Typy literalne",
  theory: `Zamiast \`string\` możesz użyć konkretnej wartości jako typu: \`type Dir = 'up' | 'down'\`. To najsilniejsze narzędzie do modelowania skończonych zbiorów wartości.`,
  exercises: [
    {
      id: "L07-E1",
      kind: "fill-blank",
      prompt: "Typ kierunku: `type Dir = 'up' | 'down' | 'left' | '___'`",
      template: "type Dir = 'up' | 'down' | 'left' | '___'",
      answer: "right",
    },
    {
      id: "L07-E2",
      kind: "multiple-choice",
      prompt: "Ile wartości może mieć `type X = 0 | 1`?",
      options: ["1", "2", "nieskończenie", "0"],
      answerIndex: 1,
    },
    {
      id: "L07-E3",
      kind: "multiple-choice",
      prompt: "`const x: 'hi' = 'hi'` — co się stanie przy `x = 'bye'`?",
      options: [
        "OK",
        "Error w runtime",
        "Error kompilacji: nie można przypisać 'bye' do 'hi'",
        "Warning",
      ],
      answerIndex: 2,
    },
    {
      id: "L07-E4",
      kind: "match-pairs",
      prompt: "Literal ↔ typ",
      pairs: [
        { left: "'red'", right: "'red'" },
        { left: "42", right: "42" },
        { left: "true", right: "true" },
      ],
    },
    {
      id: "L07-E5",
      kind: "type-output",
      prompt: "`const status = 'ok' as const` — jaki typ?",
      code: "const status = 'ok' as const",
      answer: "'ok'",
    },
  ],
};
