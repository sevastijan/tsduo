import type { Lesson } from "@/lib/curriculum/types";

export const L13: Lesson = {
  id: "py-junior-L13",
  track: "python",
  level: "junior",
  order: 13,
  title: "Argumenty: default, *args, **kwargs",
  theory: `\`\`\`python\ndef f(a, b=10, *args, **kwargs):\n    ...\n\`\`\`\n\n- **positional**: \`f(1)\`\n- **keyword**: \`f(a=1, b=20)\`\n- **default**: \`b=10\` gdy nie podasz\n- \`*args\` zbiera pozostałe positional w tuple\n- \`**kwargs\` zbiera pozostałe keyword w dict\n\nKolejność w sygnaturze: positional → default → \`*args\` → keyword-only → \`**kwargs\`.`,
  gotcha: "Nie używaj mutowalnych wartości domyślnych (`def f(xs=[])`) — są dzielone między wywołaniami. Zamiast tego: `def f(xs=None): xs = xs or []`.",
  exercises: [
    {
      id: "py-L13-E1",
      kind: "python-output",
      prompt: "Jaki output wypisze ten kod?",
      code: "def f(*args, **kwargs):\n    return sum(args) + sum(kwargs.values())\n\nprint(f(1, 2, 3, x=10, y=20))",
      expectedOutput: "36",
    },
    {
      id: "py-L13-E2",
      kind: "python-code",
      prompt:
        "Napisz funkcję `sum_all(*args)` która sumuje wszystkie przekazane liczby. Dla braku argumentów zwróć 0.",
      starterCode: "def sum_all(*args):\n    pass",
      testCode:
        "assert sum_all() == 0\nassert sum_all(1) == 1\nassert sum_all(1, 2, 3) == 6\nassert sum_all(10, -5, 7) == 12",
    },
    {
      id: "py-L13-E3",
      kind: "python-code",
      prompt:
        "Napisz funkcję `build_url(base, **params)` która zwraca URL z query stringiem. Przykład: `build_url('/api', page=1, size=10)` → `'/api?page=1&size=10'`. Bez parametrów zwróć sam `base`. Kolejność parametrów jak w wywołaniu.",
      starterCode: "def build_url(base, **params):\n    pass",
      testCode:
        "assert build_url('/api') == '/api'\nassert build_url('/api', page=1) == '/api?page=1'\nassert build_url('/api', page=1, size=10) == '/api?page=1&size=10'\nassert build_url('/x', a='hi', b='bye') == '/x?a=hi&b=bye'",
    },
    {
      id: "py-L13-E4",
      kind: "multiple-choice",
      prompt: "Który z tych zapisów jest poprawny przy wywołaniu funkcji `f(a, b)`?",
      options: [
        "`f(a=1, 2)` — mieszanie ok",
        "`f(1, b=2)` — positional + keyword",
        "`f(b=2, 1)` — keyword przed positional",
        "`f(1 2)` — bez przecinka",
      ],
      answerIndex: 1,
    },
    {
      id: "py-L13-E5",
      kind: "multiple-choice",
      prompt: "Dlaczego `def f(xs=[]):` to anty-wzorzec?",
      options: [
        "Lista nie jest hashable",
        "Domyślna wartość jest obliczana raz przy definicji — dzielona między wywołaniami",
        "Python tego nie pozwala",
        "Tylko performance — działa poprawnie",
      ],
      answerIndex: 1,
    },
  ],
};
