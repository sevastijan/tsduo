import type { Lesson } from "@/lib/curriculum/types";

export const L04: Lesson = {
  id: "ts-junior-L04",
  track: "typescript",
  level: "junior",
  order: 4,
  title: "Tablice i krotki",
  theory: `Tablica: \`T[]\` lub \`Array<T>\`. Krotka: \`[A, B]\` — znana długość, każdy slot ma inny typ (np. React \`useState\` zwraca \`[T, Dispatch<T>]\`). \`readonly\` zabrania mutacji: \`readonly number[]\` lub \`readonly [A, B]\`.`,
  exercises: [
    {
      id: "ts-L04-E1",
      kind: "fill-blank",
      prompt: "Uzupełnij typ zmiennej `names` — to tablica stringów.",
      template: "const names: ___ = ['a', 'b']",
      answer: "string[]",
    },
    {
      id: "ts-L04-E2",
      kind: "multiple-choice",
      prompt:
        "Funkcja ma zwrócić parę: na pierwszym miejscu string (imię), na drugim number (wiek). Jaki typ zwracany?",
      options: [
        "[string, number]",
        "(string | number)[]",
        "Array<string, number>",
        "string | number",
      ],
      answerIndex: 0,
    },
    {
      id: "ts-L04-E3",
      kind: "fill-blank",
      prompt: "Dodaj słowo kluczowe tak, żeby tablicy nie dało się mutować (push, splice).",
      template: "___ number[]",
      answer: "readonly",
    },
    {
      id: "ts-L04-E4",
      kind: "multiple-choice",
      prompt: "Jaki typ wywiedzie TypeScript dla `pair` poniżej?",
      code: "const pair = [1, 'a'] as const",
      options: [
        "(number | string)[]",
        "[number, string]",
        "readonly [1, 'a']",
        "readonly (1 | 'a')[]",
      ],
      answerIndex: 2,
    },
    {
      id: "ts-L04-E5",
      kind: "multiple-choice",
      prompt:
        "Masz zmienną `mutable: string[]` i chcesz przekazać ją tam, gdzie oczekiwany jest `readonly string[]`. Zadziała?",
      options: [
        "Tak — readonly tablica akceptuje mutowalną",
        "Nie — TS zgłosi błąd",
        "Tylko jeśli rzutujesz przez `as readonly string[]`",
        "Tylko w trybie `strict: false`",
      ],
      answerIndex: 0,
    },
  ],
};
