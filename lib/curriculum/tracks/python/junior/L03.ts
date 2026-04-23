import type { Lesson } from "@/lib/curriculum/types";

export const L03: Lesson = {
  id: "py-junior-L03",
  track: "python",
  level: "junior",
  order: 3,
  title: "Operatory i truthy/falsy",
  theory: `Python ma wszystkie klasyczne operatory arytmetyczne: \`+ - * /\`. Dwa specjalne: \`//\` to dzielenie całkowite (\`7 // 2 == 3\`), \`%\` to modulo (\`7 % 2 == 1\`), \`**\` to potęgowanie (\`2 ** 10 == 1024\`).\n\nOperatory logiczne: \`and\`, \`or\`, \`not\` (nie \`&&\`, \`||\`, \`!\`).\n\nWartości *falsy* (traktowane jak \`False\`): \`False\`, \`0\`, \`0.0\`, \`""\`, \`[]\`, \`{}\`, \`set()\`, \`None\`. Wszystko inne jest *truthy*.`,
  gotcha: "`and` i `or` zwracają jeden z operandów, nie `bool`: `1 or 2` → `1`, `0 or 'x'` → `'x'`.",
  exercises: [
    {
      id: "py-L03-E1",
      kind: "multiple-choice",
      prompt: "Jaki jest wynik `17 // 5`?",
      options: ["3.4", "3", "4", "2"],
      answerIndex: 1,
    },
    {
      id: "py-L03-E2",
      kind: "python-output",
      prompt: "Jaki output wypisze ten kod?",
      code: "print(2 ** 8)\nprint(10 % 3)\nprint(15 // 4)",
      expectedOutput: "256\n1\n3",
    },
    {
      id: "py-L03-E3",
      kind: "multiple-choice",
      prompt: "Która z poniższych wartości jest *falsy* w Pythonie?",
      options: ["[0]", "'0'", "0", "'False'"],
      answerIndex: 2,
    },
    {
      id: "py-L03-E4",
      kind: "python-code",
      prompt:
        "Napisz funkcję `is_even(n)` zwracającą `True` jeśli `n` jest parzyste, `False` w przeciwnym razie. Użyj operatora modulo.",
      starterCode: "def is_even(n):\n    pass",
      testCode:
        "assert is_even(2) == True\nassert is_even(3) == False\nassert is_even(0) == True\nassert is_even(-4) == True",
    },
    {
      id: "py-L03-E5",
      kind: "python-code",
      prompt:
        "Napisz funkcję `in_range(x, lo, hi)` która zwraca `True` jeśli `lo <= x <= hi`. Wykorzystaj łańcuchowe porównania Pythona (np. `a < b < c`).",
      starterCode: "def in_range(x, lo, hi):\n    pass",
      testCode:
        "assert in_range(5, 1, 10) == True\nassert in_range(1, 1, 10) == True\nassert in_range(10, 1, 10) == True\nassert in_range(0, 1, 10) == False\nassert in_range(11, 1, 10) == False",
    },
    {
      id: "py-L03-E6",
      kind: "fill-blank",
      prompt: "Operator potęgowania: `2 ___ 8` wylicza 256.",
      template: "2 ___ 8",
      answer: "**",
    },
  ],
};
