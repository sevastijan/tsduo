import type { Lesson } from "@/lib/curriculum/types";

export const L09: Lesson = {
  id: "ts-junior-L09",
  track: "typescript",
  level: "junior",
  order: 9,
  title: "any, unknown, never, void",
  theory: `\`any\` wyłącza sprawdzanie — unikaj. \`unknown\` to "coś jest, ale nie wiem co" — musisz zawęzić przed użyciem. \`never\` to "nic nigdy się tu nie zdarzy" (np. funkcja co rzuca). \`void\` to "funkcja nic nie zwraca".`,
  gotcha:
    "Callback typu `() => void` może zwracać cokolwiek — TS ignoruje return type przy kompatybilności callbacków (to *bivariance hack*).",
  exercises: [
    {
      id: "ts-L09-E1",
      kind: "match-pairs",
      prompt: "Dopasuj typ do sensu",
      pairs: [
        { left: "any", right: "wyłącz sprawdzanie" },
        { left: "unknown", right: "bezpieczny any, wymaga zawężenia" },
        { left: "never", right: "nic nigdy się nie wydarzy" },
        { left: "void", right: "brak wartości zwracanej" },
      ],
    },
    {
      id: "ts-L09-E2",
      kind: "multiple-choice",
      prompt: "Funkcja co zawsze rzuca ma typ zwracany...",
      options: ["void", "any", "never", "undefined"],
      answerIndex: 2,
    },
    {
      id: "ts-L09-E3",
      kind: "multiple-choice",
      prompt: "Kiedy używać `unknown` zamiast `any`?",
      options: [
        "Gdy chcesz wyłączyć sprawdzanie",
        "Gdy chcesz przyjąć cokolwiek, ale wymusić zawężenie przed użyciem",
        "Nigdy",
        "Tylko w generykach",
      ],
      answerIndex: 1,
    },
    {
      id: "ts-L09-E4",
      kind: "fill-blank",
      prompt: "Funkcja która nic nie zwraca: `function log(msg: string): ___`",
      template: "function log(msg: string): ___",
      answer: "void",
    },
  ],
};
