import type { Lesson } from "@/lib/curriculum/types";

export const L02: Lesson = {
  id: "ts-junior-L02",
  track: "typescript",
  level: "junior",
  order: 2,
  title: "Typy prymitywne",
  theory: `TS ma 7 typów prymitywnych: \`string\`, \`number\`, \`bigint\`, \`boolean\`, \`null\`, \`undefined\`, \`symbol\`. Nie ma \`int\` ani \`float\` — wszystkie liczby to \`number\`. Dla liczb arbitralnej precyzji używasz \`bigint\` (np. \`42n\`).`,
  gotcha: "`null` i `undefined` to osobne typy — nie są sobie równe pod `strictNullChecks`.",
  exercises: [
    {
      id: "ts-L02-E1",
      kind: "fill-blank",
      prompt: "Typ liczby całkowitej dowolnej precyzji to ___",
      template: "___",
      answer: "bigint",
    },
    {
      id: "ts-L02-E2",
      kind: "multiple-choice",
      prompt: "Jaki typ ma literal `42n`?",
      options: ["number", "bigint", "string", "symbol"],
      answerIndex: 1,
    },
    {
      id: "ts-L02-E3",
      kind: "match-pairs",
      prompt: "Dopasuj wartość do typu",
      pairs: [
        { left: "string", right: '"hello"' },
        { left: "number", right: "3.14" },
        { left: "boolean", right: "true" },
        { left: "bigint", right: "9007199254740993n" },
      ],
    },
    {
      id: "ts-L02-E4",
      kind: "multiple-choice",
      prompt: "Ile typów prymitywnych ma TS?",
      options: ["5", "6", "7", "8"],
      answerIndex: 2,
    },
    {
      id: "ts-L02-E5",
      kind: "fill-blank",
      prompt: "Adnotacja dla zmiennej tekstowej: `const name: ___ = 'Alice'`",
      template: "const name: ___ = 'Alice'",
      answer: "string",
    },
    {
      id: "ts-L02-E6",
      kind: "multiple-choice",
      prompt: "Które z tych NIE jest typem prymitywnym?",
      options: ["symbol", "object", "bigint", "null"],
      answerIndex: 1,
    },
  ],
};
