import type { Lesson } from "@/lib/curriculum/types";

export const L07: Lesson = {
  id: "py-junior-L07",
  track: "python",
  level: "junior",
  order: 7,
  title: "while, break, continue",
  theory: `\`while\` wykonuje blok dopóki warunek jest *truthy*:\n\n\`\`\`python\nx = 10\nwhile x > 0:\n    print(x)\n    x -= 1\n\`\`\`\n\n\`break\` przerywa pętlę natychmiast. \`continue\` pomija resztę iteracji i skacze do warunku.\n\n\`while True:\` + \`break\` to klasyczny idiom pętli z wielokrotnym warunkiem wyjścia.`,
  exercises: [
    {
      id: "py-L07-E1",
      kind: "python-output",
      prompt: "Jaki output wypisze ten kod?",
      code: "i = 0\nwhile i < 5:\n    if i == 3:\n        break\n    print(i)\n    i += 1",
      expectedOutput: "0\n1\n2",
    },
    {
      id: "py-L07-E2",
      kind: "python-output",
      prompt: "A ten kod z `continue`?",
      code: "for i in range(5):\n    if i % 2 == 0:\n        continue\n    print(i)",
      expectedOutput: "1\n3",
    },
    {
      id: "py-L07-E3",
      kind: "python-code",
      prompt:
        "Napisz funkcję `first_divisible(xs, k)` która zwraca pierwszy element listy `xs` podzielny przez `k`. Jeśli nie ma takiego — zwróć `None`.",
      starterCode: "def first_divisible(xs, k):\n    pass",
      testCode:
        "assert first_divisible([3, 5, 8, 12], 4) == 8\nassert first_divisible([1, 2, 3], 2) == 2\nassert first_divisible([1, 3, 5], 2) is None\nassert first_divisible([], 3) is None",
    },
    {
      id: "py-L07-E4",
      kind: "python-code",
      prompt:
        "Napisz funkcję `countdown(n)` która zwraca listę liczb od `n` do 1 włącznie, używając pętli `while`. Dla `n<=0` zwróć pustą listę.",
      starterCode: "def countdown(n):\n    pass",
      testCode:
        "assert countdown(3) == [3, 2, 1]\nassert countdown(1) == [1]\nassert countdown(0) == []\nassert countdown(-5) == []\nassert countdown(5) == [5, 4, 3, 2, 1]",
    },
    {
      id: "py-L07-E5",
      kind: "multiple-choice",
      prompt: "`break` i `continue` — kiedy używać którego?",
      options: [
        "`break` pomija iterację; `continue` wychodzi z pętli",
        "`break` wychodzi z pętli; `continue` pomija resztę iteracji i idzie do następnej",
        "Oba robią to samo",
        "`break` działa tylko w `while`, `continue` tylko w `for`",
      ],
      answerIndex: 1,
    },
  ],
};
