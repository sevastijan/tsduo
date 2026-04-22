import type { Lesson } from "@/lib/curriculum/types";

export const L05: Lesson = {
  id: "ts-junior-L05",
  track: "typescript",
  level: "junior",
  order: 5,
  title: "Obiekty: shape, ?, readonly",
  theory: `Obiekty opisujesz *shape*-em: \`{ name: string; age: number }\`. \`?\` oznacza opcjonalność (pole może być \`undefined\` albo w ogóle nie być), \`readonly\` blokuje mutację pola po inicjalizacji.`,
  gotcha:
    "`age?: number` dopuszcza `undefined`, ale `age: number | undefined` wymaga explicite przekazania pola (nawet jako `undefined`).",
  exercises: [
    {
      id: "ts-L05-E1",
      kind: "fill-blank",
      prompt: "Opcjonalne pole `email`: `email___: string`",
      template: "email___: string",
      answer: "?",
    },
    {
      id: "ts-L05-E2",
      kind: "fill-blank",
      prompt: "Niemutowalne pole `id`: `___ id: string`",
      template: "___ id: string",
      answer: "readonly",
    },
    {
      id: "ts-L05-E3",
      kind: "multiple-choice",
      prompt: "Czy można przypisać `{ name: 'A', age: 1 }` do typu `{ name: string }`?",
      options: [
        "Tak, zawsze",
        "Nie — excess property check zgłosi błąd przy literale",
        "Tylko z `as const`",
        "Tylko w trybie loose",
      ],
      answerIndex: 1,
    },
    {
      id: "ts-L05-E4",
      kind: "reorder",
      prompt: "Ułóż definicję typu `User` w poprawnej kolejności",
      items: ["type User = {", "  id: string;", "  name: string;", "  email?: string;", "};"],
    },
    {
      id: "ts-L05-E5",
      kind: "match-pairs",
      prompt: "Modyfikatory pola",
      pairs: [
        { left: "?", right: "opcjonalne" },
        { left: "readonly", right: "niemutowalne" },
      ],
    },
  ],
};
