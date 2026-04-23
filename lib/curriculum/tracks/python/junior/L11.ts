import type { Lesson } from "@/lib/curriculum/types";

export const L11: Lesson = {
  id: "py-junior-L11",
  track: "python",
  level: "junior",
  order: 11,
  title: "Set i operacje mnogościowe",
  theory: `Set to kolekcja unikalnych, *hashable* elementów. Brak kolejności.\n\n\`\`\`python\ns = {1, 2, 3}\ns.add(4)          # {1,2,3,4}\ns.discard(99)     # no-op, bez wyjątku\ns.remove(2)       # KeyError jeśli brak\nlen(s), 3 in s, s - {3}  # różnica\n\`\`\`\n\nOperacje mnogościowe:\n- \`a | b\` lub \`a.union(b)\` — suma\n- \`a & b\` lub \`a.intersection(b)\` — iloczyn\n- \`a - b\` — różnica (elementy a bez b)\n- \`a ^ b\` — różnica symetryczna (tylko w jednym)\n\nPusty set: \`set()\` (\`{}\` to pusty dict!).`,
  exercises: [
    {
      id: "py-L11-E1",
      kind: "python-output",
      prompt: "Jaki output wypisze ten kod?",
      code: "a = {1, 2, 3}\nb = {3, 4, 5}\nprint(sorted(a | b))\nprint(sorted(a & b))\nprint(sorted(a - b))",
      expectedOutput: "[1, 2, 3, 4, 5]\n[3]\n[1, 2]",
    },
    {
      id: "py-L11-E2",
      kind: "python-code",
      prompt:
        "Napisz funkcję `unique_items(xs)` zwracającą listę unikalnych elementów (w kolejności pierwszego wystąpienia).",
      starterCode: "def unique_items(xs):\n    pass",
      testCode:
        "assert unique_items([1, 2, 2, 3, 1, 4]) == [1, 2, 3, 4]\nassert unique_items([]) == []\nassert unique_items(['a', 'b', 'a']) == ['a', 'b']\nassert unique_items([5, 5, 5]) == [5]",
    },
    {
      id: "py-L11-E3",
      kind: "python-code",
      prompt:
        "Napisz funkcję `common_elements(a, b)` zwracającą *posortowaną* listę elementów występujących w obu listach. Użyj set'ów.",
      starterCode: "def common_elements(a, b):\n    pass",
      testCode:
        "assert common_elements([1, 2, 3], [2, 3, 4]) == [2, 3]\nassert common_elements([1, 1, 2], [2, 3]) == [2]\nassert common_elements([], [1, 2]) == []\nassert common_elements([5], [5]) == [5]",
    },
    {
      id: "py-L11-E4",
      kind: "multiple-choice",
      prompt: "Jak stworzyć pusty set?",
      options: ["`{}`", "`set()`", "`[]`", "`()`"],
      answerIndex: 1,
    },
    {
      id: "py-L11-E5",
      kind: "fill-blank",
      prompt: "Operator iloczynu (części wspólnej) dla setów: `a ___ b`.",
      template: "a ___ b",
      answer: "&",
    },
  ],
};
