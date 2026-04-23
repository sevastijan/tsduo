import type { Lesson } from "@/lib/curriculum/types";

export const L05: Lesson = {
  id: "py-junior-L05",
  track: "python",
  level: "junior",
  order: 5,
  title: "if / elif / else",
  theory: `Rozgałęzienia w Pythonie używają wcięć zamiast nawiasów. Średniki nie są potrzebne.\n\n\`\`\`python\nif x > 0:\n    print('positive')\nelif x == 0:\n    print('zero')\nelse:\n    print('negative')\n\`\`\`\n\nWarunek może być dowolnym wyrażeniem truthy/falsy. Operator trójargumentowy: \`wynik = a if warunek else b\`.`,
  exercises: [
    {
      id: "py-L05-E1",
      kind: "python-output",
      prompt: "Jaki output wypisze ten kod?",
      code: "x = 5\nif x > 10:\n    print('big')\nelif x > 0:\n    print('small positive')\nelse:\n    print('non-positive')",
      expectedOutput: "small positive",
    },
    {
      id: "py-L05-E2",
      kind: "python-code",
      prompt:
        "Napisz funkcję `sign(n)` która zwraca `1` dla dodatnich, `-1` dla ujemnych, `0` dla zera.",
      starterCode: "def sign(n):\n    pass",
      testCode:
        "assert sign(5) == 1\nassert sign(-3) == -1\nassert sign(0) == 0\nassert sign(100) == 1\nassert sign(-0.5) == -1",
    },
    {
      id: "py-L05-E3",
      kind: "python-code",
      prompt:
        "Napisz funkcję `grade(score)` która zwraca: `'A'` dla score>=90, `'B'` dla >=80, `'C'` dla >=70, `'D'` dla >=60, `'F'` poniżej.",
      starterCode: "def grade(score):\n    pass",
      testCode:
        "assert grade(95) == 'A'\nassert grade(85) == 'B'\nassert grade(75) == 'C'\nassert grade(65) == 'D'\nassert grade(50) == 'F'\nassert grade(90) == 'A'\nassert grade(59) == 'F'",
    },
    {
      id: "py-L05-E4",
      kind: "fill-blank",
      prompt: "Operator trójargumentowy: `label = 'pos' ___ x > 0 else 'neg'`.",
      template: "label = 'pos' ___ x > 0 else 'neg'",
      answer: "if",
    },
    {
      id: "py-L05-E5",
      kind: "multiple-choice",
      prompt: "Jaki jest odpowiednik Python-owy dla `} else if {` z JS?",
      options: ["`else if`", "`elsif`", "`elif`", "`otherwise`"],
      answerIndex: 2,
    },
  ],
};
