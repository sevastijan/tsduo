import type { Lesson } from "@/lib/curriculum/types";

export const L11: Lesson = {
  id: "ts-junior-L11",
  track: "typescript",
  level: "junior",
  order: 11,
  title: "Optional, default, rest params",
  theory: `Parametry funkcji:\n- \`a?: T\` — opcjonalny (może być pominięty; wtedy jest \`undefined\`)\n- \`a: T = default\` — domyślna wartość gdy pominięty\n- \`...args: T[]\` — rest (zbiera wszystkie kolejne argumenty w tablicę)\n\nOpcjonalne i rest muszą być na końcu listy parametrów. *Overload* to kilka sygnatur nad jedną implementacją — przydatne gdy funkcja ma różne kształty input→output.`,
  exercises: [
    {
      id: "ts-L11-E1",
      kind: "fill-blank",
      prompt:
        "Parametr `b` ma być opcjonalny. Wpisz w puste pole znak, który uczyni go opcjonalnym.",
      template: "function f(a: number, b___: string)",
      answer: "?",
    },
    {
      id: "ts-L11-E2",
      kind: "fill-blank",
      prompt:
        "Parametr `a` ma mieć wartość domyślną 0. Wpisz w puste pole operator przypisania domyślnej wartości.",
      template: "function f(a: number ___ 0)",
      answer: "=",
    },
    {
      id: "ts-L11-E3",
      kind: "fill-blank",
      prompt:
        "Funkcja ma przyjmować dowolną liczbę argumentów typu number. Wpisz w puste pole trzy znaki tworzące rest parameter.",
      template: "function sum(___nums: number[])",
      answer: "...",
    },
    {
      id: "ts-L11-E4",
      kind: "multiple-choice",
      prompt:
        "Masz funkcję `function f(a: number, b?: string, c: boolean)`. Czy to się skompiluje?",
      options: [
        "Tak — opcjonalny może być w środku",
        "Nie — po parametrze opcjonalnym nie może być wymagany",
        "Tak, ale tylko w `strict: false`",
        "Tylko z adnotacją `@ts-expect-error`",
      ],
      answerIndex: 1,
    },
    {
      id: "ts-L11-E5",
      kind: "multiple-choice",
      prompt: "Do czego służy function overload w TypeScript?",
      options: [
        "Nadpisuje wbudowaną funkcję globalną",
        "Pozwala zadeklarować kilka sygnatur typów nad jedną implementacją, żeby opisać różne kombinacje argumentów",
        "Dzieli jedną funkcję na wiele plików",
        "Zmienia zachowanie funkcji w runtime",
      ],
      answerIndex: 1,
    },
  ],
};
