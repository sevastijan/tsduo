import type { Lesson } from "@/lib/curriculum/types";

export const L14: Lesson = {
  id: "ts-junior-L14",
  track: "typescript",
  level: "junior",
  order: 14,
  title: "Narrowing: typeof, instanceof, in",
  theory: `Mając union, TS zawęża typ przez: \`typeof x === 'string'\`, \`x instanceof Error\`, \`'id' in obj\`, truthy check (\`if (x)\`). To się nazywa *control flow analysis*.`,
  exercises: [
    {
      id: "ts-L14-E1",
      kind: "multiple-choice",
      prompt: "Dla `x: string | number`, po `if (typeof x === 'string')` typ to...",
      options: ["string | number", "string", "number", "never"],
      answerIndex: 1,
    },
    {
      id: "ts-L14-E2",
      kind: "fill-blank",
      prompt: "Sprawdzenie czy pole istnieje: `if ('id' ___ obj)`",
      template: "if ('id' ___ obj)",
      answer: "in",
    },
    {
      id: "ts-L14-E3",
      kind: "fill-blank",
      prompt: "Sprawdzenie klasy: `if (e ___ Error)`",
      template: "if (e ___ Error)",
      answer: "instanceof",
    },
    {
      id: "ts-L14-E4",
      kind: "multiple-choice",
      prompt: "Truthy check `if (x)` zawęża jakie wartości z union?",
      options: ["Usuwa tylko null", "Usuwa null, undefined, 0, '', false", "Nie zawęża", "Usuwa tylko undefined"],
      answerIndex: 1,
    },
    {
      id: "ts-L14-E5",
      kind: "reorder",
      prompt: "Ułóż narrowing union",
      items: [
        "function area(s: Circle | Square) {",
        "  if ('radius' in s) {",
        "    return Math.PI * s.radius ** 2;",
        "  }",
        "  return s.side ** 2;",
        "}",
      ],
    },
  ],
};
