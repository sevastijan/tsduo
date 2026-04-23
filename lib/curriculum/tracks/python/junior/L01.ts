import type { Lesson } from "@/lib/curriculum/types";

export const L01: Lesson = {
  id: "py-junior-L01",
  track: "python",
  level: "junior",
  order: 1,
  title: "print, zmienne, komentarze",
  theory: `Python 3 używa funkcji \`print()\` do wypisywania wartości na ekran. Zmienne nie wymagają deklaracji typu — wystarczy przypisanie: \`x = 5\`. Python sam rozpozna, że to liczba całkowita.\n\nKomentarze zaczynają się od znaku \`#\` i są ignorowane przez interpreter. Każda linia to osobna instrukcja — brak średników na końcu.\n\nNazwy zmiennych są case-sensitive: \`Name\` i \`name\` to dwie różne zmienne. Konwencja Pythona (PEP 8) zaleca \`snake_case\`.`,
  exercises: [
    {
      id: "py-L01-E1",
      kind: "multiple-choice",
      prompt: "Który znak rozpoczyna komentarz jednoliniowy w Pythonie?",
      options: ["//", "#", "--", "/*"],
      answerIndex: 1,
    },
    {
      id: "py-L01-E2",
      kind: "python-output",
      prompt: "Jaki output wypisze ten kod?",
      code: "x = 10\ny = 3\nprint(x - y)",
      expectedOutput: "7",
    },
    {
      id: "py-L01-E3",
      kind: "fill-blank",
      prompt: "Uzupełnij wywołanie tak, żeby wypisało `Hello World`: `___('Hello World')`",
      template: "___('Hello World')",
      answer: "print",
    },
    {
      id: "py-L01-E4",
      kind: "python-code",
      prompt:
        "Uzupełnij funkcję `greeting(name)` tak, aby zwracała string `'Hello, NAME!'` (z wykrzyknikiem na końcu). Przykład: `greeting('Ada')` → `'Hello, Ada!'`.",
      starterCode: "def greeting(name):\n    # twoja implementacja\n    pass",
      testCode:
        "assert greeting('Ada') == 'Hello, Ada!'\nassert greeting('Bob') == 'Hello, Bob!'\nassert greeting('') == 'Hello, !'",
    },
    {
      id: "py-L01-E5",
      kind: "python-code",
      prompt:
        "Napisz funkcję `sum_two(a, b)` która zwraca sumę dwóch liczb. Przykład: `sum_two(2, 3)` → `5`.",
      starterCode: "def sum_two(a, b):\n    pass",
      testCode:
        "assert sum_two(2, 3) == 5\nassert sum_two(-1, 1) == 0\nassert sum_two(0, 0) == 0",
    },
    {
      id: "py-L01-E6",
      kind: "multiple-choice",
      prompt: "Która linia to poprawne przypisanie zmiennej w Pythonie?",
      options: [
        "let x = 5",
        "int x = 5",
        "x = 5",
        "var x = 5",
      ],
      answerIndex: 2,
    },
  ],
};
