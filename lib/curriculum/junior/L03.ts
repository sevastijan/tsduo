import type { Lesson } from "@/lib/curriculum/types";

export const L03: Lesson = {
  id: "junior-L03",
  level: "junior",
  order: 3,
  title: "Adnotacje i inferencja",
  theory: `Kompilator często sam wywiedzie typ (\`const x = 5\` → \`x: 5\`). Dla \`let\` i \`var\` używa szerszego typu (\`let y = 5\` → \`y: number\`) — to zjawisko nazywa się *literal widening*. Dodawaj adnotacje tam, gdzie typ nie jest oczywisty lub gdy chcesz wymusić konkretny typ.`,
  gotcha:
    "`const x = 'a'` ma typ `'a'`, ale `let x = 'a'` ma typ `string`. Jeśli chcesz literalny typ przy `let`, użyj `as const` lub adnotacji.",
  exercises: [
    {
      id: "L03-E1",
      kind: "type-output",
      prompt: "Jaki typ zostanie wywiedziony? `const greeting = 'hi'` — podaj typ jako string",
      code: "const greeting = 'hi'",
      answer: "'hi'",
    },
    {
      id: "L03-E2",
      kind: "type-output",
      prompt: "Jaki typ? `let n = 42`",
      code: "let n = 42",
      answer: "number",
    },
    {
      id: "L03-E3",
      kind: "multiple-choice",
      prompt: "Typ `x` w `const x = [1, 2, 3]`?",
      options: ["number[]", "[1, 2, 3]", "readonly number[]", "Array<1|2|3>"],
      answerIndex: 0,
    },
    {
      id: "L03-E4",
      kind: "fill-blank",
      prompt: "Żeby zachować literalny typ tablicy, dopisz ___",
      template: "const items = [1, 2, 3] ___",
      answer: "as const",
    },
    {
      id: "L03-E5",
      kind: "multiple-choice",
      prompt: "Kiedy warto dodać adnotację typu ręcznie?",
      options: [
        "Zawsze — inferencja jest niestabilna",
        "Nigdy — TS zawsze wywiedzie poprawnie",
        "Gdy chcesz wymusić szerszy/węższy typ niż inferencja",
        "Tylko w plikach .d.ts",
      ],
      answerIndex: 2,
    },
  ],
};
