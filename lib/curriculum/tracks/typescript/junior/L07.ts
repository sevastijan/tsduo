import type { Lesson } from "@/lib/curriculum/types";

export const L07: Lesson = {
  id: "ts-junior-L07",
  track: "typescript",
  level: "junior",
  order: 7,
  title: "Typy literalne",
  theory: `Zamiast \`string\` możesz użyć konkretnej wartości jako typu: \`type Dir = 'up' | 'down'\`. Typ literalny dopuszcza dokładnie jedną wartość. Unia literałów to najsilniejsze narzędzie do modelowania skończonych zbiorów wartości (statusy, akcje, kierunki).`,
  exercises: [
    {
      id: "ts-L07-E1",
      kind: "fill-blank",
      prompt:
        "Typ `Dir` powinien dopuszczać cztery kierunki — wpisz brakujący, żeby pełen komplet to: up, down, left, right.",
      template: "type Dir = 'up' | 'down' | 'left' | '___'",
      answer: "right",
    },
    {
      id: "ts-L07-E2",
      kind: "multiple-choice",
      prompt: "Ile różnych wartości może przyjmować zmienna typu `0 | 1`?",
      options: ["1", "2", "nieskończenie wiele", "0"],
      answerIndex: 1,
    },
    {
      id: "ts-L07-E3",
      kind: "multiple-choice",
      prompt:
        "Mamy `const x: 'hi' = 'hi'`. Co stanie się, gdy w kolejnej linii spróbujemy `x = 'bye'`?",
      options: [
        "Nic — działa poprawnie",
        "Błąd w runtime po uruchomieniu",
        "Błąd kompilacji: typ `'bye'` nie jest przypisywalny do typu `'hi'`",
        "Ostrzeżenie, ale kod się skompiluje",
      ],
      answerIndex: 2,
    },
    {
      id: "ts-L07-E4",
      kind: "multiple-choice",
      prompt: "Jaki typ ma zmienna `status`?",
      code: "const status = 'ok' as const",
      options: ["string", "'ok'", "Readonly<string>", "any"],
      answerIndex: 1,
    },
    {
      id: "ts-L07-E5",
      kind: "multiple-choice",
      prompt:
        "Chcesz modelować stan requestu HTTP: trwa, sukces, błąd. Który typ najlepiej to opisuje?",
      options: [
        "type Status = string",
        "type Status = 'loading' | 'success' | 'error'",
        "type Status = boolean",
        "type Status = { loading: boolean; success: boolean; error: boolean }",
      ],
      answerIndex: 1,
    },
  ],
};
