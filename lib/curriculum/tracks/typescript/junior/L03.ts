import type { Lesson } from "@/lib/curriculum/types";

export const L03: Lesson = {
  id: "ts-junior-L03",
  track: "typescript",
  level: "junior",
  order: 3,
  title: "Adnotacje i inferencja",
  theory: `Kompilator często sam wywiedzie typ (\`const x = 5\` → typ \`5\`). Dla \`let\` i \`var\` używa szerszego typu (\`let y = 5\` → typ \`number\`) — to *literal widening*. Dodawaj adnotacje tam, gdzie typ nie jest oczywisty lub gdy chcesz wymusić konkretny typ.`,
  gotcha:
    "`const x = 'a'` ma typ `'a'`, ale `let x = 'a'` ma typ `string`. Jeśli chcesz literalny typ przy `let`, użyj `as const` lub adnotacji.",
  exercises: [
    {
      id: "ts-L03-E1",
      kind: "multiple-choice",
      prompt: "Jaki typ wywiedzie TypeScript dla tej deklaracji?",
      code: "const greeting = 'hi'",
      options: ["string", "'hi'", "String", "any"],
      answerIndex: 1,
    },
    {
      id: "ts-L03-E2",
      kind: "multiple-choice",
      prompt: "A jaki typ dla tej (zwróć uwagę: `let`, nie `const`)?",
      code: "let n = 42",
      options: ["42", "number", "Number", "bigint"],
      answerIndex: 1,
    },
    {
      id: "ts-L03-E3",
      kind: "multiple-choice",
      prompt: "Jaki typ zostanie wywiedziony dla `x`?",
      code: "const x = [1, 2, 3]",
      options: ["number[]", "[1, 2, 3]", "readonly number[]", "Array<1|2|3>"],
      answerIndex: 0,
    },
    {
      id: "ts-L03-E4",
      kind: "fill-blank",
      prompt:
        "Uzupełnij brakujący fragment tak, żeby typ tablicy został literalnie zachowany jako `readonly [1, 2, 3]`. Wpisz dwa słowa kluczowe.",
      template: "const items = [1, 2, 3] ___",
      answer: "as const",
    },
    {
      id: "ts-L03-E5",
      kind: "multiple-choice",
      prompt: "Kiedy warto dodać adnotację typu ręcznie, zamiast polegać na inferencji?",
      options: [
        "Zawsze — inferencja jest niestabilna",
        "Nigdy — TS zawsze wywiedzie poprawnie",
        "Gdy chcesz wymusić szerszy/węższy typ niż inferencja lub ustalić publiczny kontrakt funkcji",
        "Tylko w plikach `.d.ts`",
      ],
      answerIndex: 2,
    },
  ],
};
