import type { Lesson } from "@/lib/curriculum/types";

export const L12: Lesson = {
  id: "py-junior-L12",
  track: "python",
  level: "junior",
  order: 12,
  title: "Funkcje: def, return, docstring",
  theory: `Funkcję definiujesz słowem \`def\`:\n\n\`\`\`python\ndef add(a, b):\n    """Dodaje dwie liczby i zwraca wynik."""\n    return a + b\n\`\`\`\n\nPierwszy string pod \`def\` to *docstring* (dostępny jako \`add.__doc__\`).\n\nFunkcja bez \`return\` zwraca niejawnie \`None\`. Można zwracać wiele wartości (tuple): \`return x, y\`.\n\n*Scope*: zmienne wewnątrz funkcji są lokalne. Żeby zmienić zmienną globalną, użyj \`global\` (unikaj — lepiej zwracać wartość).`,
  exercises: [
    {
      id: "py-L12-E1",
      kind: "python-output",
      prompt: "Jaki output wypisze ten kod?",
      code: "def greet(name):\n    return 'Hi, ' + name\n\nresult = greet('Ada')\nprint(result)\nprint(type(result).__name__)",
      expectedOutput: "Hi, Ada\nstr",
    },
    {
      id: "py-L12-E2",
      kind: "python-code",
      prompt:
        "Napisz funkcję `factorial(n)` zwracającą silnię liczby. Dla `n=0` zwróć 1. Dla ujemnych zwróć `None`.",
      starterCode: "def factorial(n):\n    pass",
      testCode:
        "assert factorial(0) == 1\nassert factorial(1) == 1\nassert factorial(5) == 120\nassert factorial(6) == 720\nassert factorial(-3) is None",
    },
    {
      id: "py-L12-E3",
      kind: "python-code",
      prompt:
        "Napisz funkcję `safe_div(a, b)` zwracającą tuple `(wynik, ok)` — gdzie `ok` to `False` dla dzielenia przez 0, a `wynik` to `None` w tym przypadku.",
      starterCode: "def safe_div(a, b):\n    pass",
      testCode:
        "assert safe_div(10, 2) == (5.0, True)\nassert safe_div(7, 2) == (3.5, True)\nassert safe_div(5, 0) == (None, False)\nassert safe_div(0, 5) == (0.0, True)",
    },
    {
      id: "py-L12-E4",
      kind: "multiple-choice",
      prompt: "Co zwraca funkcja bez `return`?",
      options: ["`0`", "`False`", "`None`", "Error runtime"],
      answerIndex: 2,
    },
    {
      id: "py-L12-E5",
      kind: "reorder",
      prompt: "Ułóż definicję funkcji `is_positive` z docstringiem.",
      items: [
        "def is_positive(n):",
        "    \"\"\"Return True if n is strictly positive.\"\"\"",
        "    if n > 0:",
        "        return True",
        "    return False",
      ],
    },
  ],
};
