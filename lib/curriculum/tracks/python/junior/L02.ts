import type { Lesson } from "@/lib/curriculum/types";

export const L02: Lesson = {
  id: "py-junior-L02",
  track: "python",
  level: "junior",
  order: 2,
  title: "Typy prymitywne: int, float, str, bool",
  theory: `Python ma cztery podstawowe typy prymitywne: \`int\` (całkowite), \`float\` (zmiennoprzecinkowe), \`str\` (napisy), \`bool\` (\`True\`/\`False\`).\n\nKonwersja typów: \`int("42")\` → \`42\`, \`float("3.14")\` → \`3.14\`, \`str(100)\` → \`"100"\`, \`bool(0)\` → \`False\`.\n\nFunkcja \`type(x)\` zwraca typ wartości. Operacja \`10 / 3\` zawsze zwraca \`float\` w Python 3 — dzielenie całkowite to \`//\`.`,
  exercises: [
    {
      id: "py-L02-E1",
      kind: "multiple-choice",
      prompt: "Jaki jest wynik wyrażenia `type(3.0)` w Pythonie?",
      options: [
        "<class 'int'>",
        "<class 'float'>",
        "<class 'double'>",
        "<class 'number'>",
      ],
      answerIndex: 1,
    },
    {
      id: "py-L02-E2",
      kind: "python-output",
      prompt: "Jaki output wypisze ten kod?",
      code: "x = 10 / 4\nprint(x)\nprint(type(x).__name__)",
      expectedOutput: "2.5\nfloat",
    },
    {
      id: "py-L02-E3",
      kind: "fill-blank",
      prompt: "Zamień string `'42'` na liczbę całkowitą: `x = ___(\"42\")`",
      template: 'x = ___(\"42\")',
      answer: "int",
    },
    {
      id: "py-L02-E4",
      kind: "python-code",
      prompt:
        "Napisz funkcję `to_float(s)` która przyjmuje string i zwraca jego wartość jako `float`. Przykład: `to_float('3.14')` → `3.14`, `to_float('0')` → `0.0`.",
      starterCode: "def to_float(s):\n    pass",
      testCode:
        "assert to_float('3.14') == 3.14\nassert to_float('0') == 0.0\nassert to_float('-2.5') == -2.5",
    },
    {
      id: "py-L02-E5",
      kind: "python-code",
      prompt:
        "Napisz funkcję `is_truthy(x)` która zwraca `True` jeśli `x` jest truthy w Pythonie, `False` jeśli falsy. Użyj wbudowanej konwersji `bool()`. Przykłady: `is_truthy(1)` → `True`, `is_truthy(0)` → `False`, `is_truthy('')` → `False`.",
      starterCode: "def is_truthy(x):\n    pass",
      testCode:
        "assert is_truthy(1) == True\nassert is_truthy(0) == False\nassert is_truthy('') == False\nassert is_truthy('hello') == True\nassert is_truthy([]) == False",
    },
    {
      id: "py-L02-E6",
      kind: "match-pairs",
      prompt: "Dopasuj wartość do jej typu w Pythonie.",
      pairs: [
        { left: "42", right: "int" },
        { left: "3.14", right: "float" },
        { left: "'hello'", right: "str" },
        { left: "True", right: "bool" },
      ],
    },
  ],
};
