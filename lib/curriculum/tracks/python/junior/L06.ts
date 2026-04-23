import type { Lesson } from "@/lib/curriculum/types";

export const L06: Lesson = {
  id: "py-junior-L06",
  track: "python",
  level: "junior",
  order: 6,
  title: "for i range, enumerate",
  theory: `\`for\` iteruje po dowolnej *iterable* (lista, krotka, string, dict, range).\n\n\`\`\`python\nfor i in range(5):        # 0, 1, 2, 3, 4\nfor i in range(1, 6):     # 1, 2, 3, 4, 5\nfor i in range(0, 10, 2): # 0, 2, 4, 6, 8\n\`\`\`\n\n\`enumerate(iterable)\` zwraca pary \`(index, value)\`:\n\n\`\`\`python\nfor i, letter in enumerate(['a','b','c']):\n    print(i, letter)  # 0 a / 1 b / 2 c\n\`\`\``,
  exercises: [
    {
      id: "py-L06-E1",
      kind: "python-output",
      prompt: "Jaki output wypisze ten kod?",
      code: "total = 0\nfor i in range(1, 5):\n    total += i\nprint(total)",
      expectedOutput: "10",
    },
    {
      id: "py-L06-E2",
      kind: "python-code",
      prompt:
        "Napisz funkcję `sum_to(n)` zwracającą sumę liczb od 1 do n (włącznie). Dla n<=0 zwróć 0.",
      starterCode: "def sum_to(n):\n    pass",
      testCode:
        "assert sum_to(5) == 15\nassert sum_to(10) == 55\nassert sum_to(1) == 1\nassert sum_to(0) == 0\nassert sum_to(-3) == 0",
    },
    {
      id: "py-L06-E3",
      kind: "python-code",
      prompt:
        "Napisz funkcję `indices_of(xs, target)` zwracającą listę indeksów, gdzie `xs[i] == target`. Użyj `enumerate`.",
      starterCode: "def indices_of(xs, target):\n    pass",
      testCode:
        "assert indices_of([1, 2, 3, 2, 1], 2) == [1, 3]\nassert indices_of(['a', 'b', 'a'], 'a') == [0, 2]\nassert indices_of([], 'x') == []\nassert indices_of([1, 2, 3], 99) == []",
    },
    {
      id: "py-L06-E4",
      kind: "multiple-choice",
      prompt: "Ile elementów wygeneruje `range(2, 10, 3)`?",
      options: ["3 elementy: 2, 5, 8", "4 elementy: 2, 5, 8, 10", "2 elementy: 2, 5", "8 elementów"],
      answerIndex: 0,
    },
    {
      id: "py-L06-E5",
      kind: "fill-blank",
      prompt: "Żeby iterować po liście z indeksami, zawiń ją w `___(xs)`.",
      template: "for i, x in ___(xs):",
      answer: "enumerate",
    },
  ],
};
