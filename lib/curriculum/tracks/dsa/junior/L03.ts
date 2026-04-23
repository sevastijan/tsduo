import type { Lesson } from "@/lib/curriculum/types";

export const L03: Lesson = {
  id: "dsa-junior-L03",
  track: "dsa",
  level: "junior",
  order: 3,
  title: "Two Sum (hash map)",
  theory: `**Problem**: dana tablica \`nums\` i \`target\`. Zwróć indeksy dwóch różnych elementów sumujących się do \`target\`.\n\n**Naiwne**: dwie pętle — O(n²).\n\n**Optymalnie — hash map**: dla każdego \`x\` sprawdź czy \`target - x\` już był widziany. Trzymaj mapę \`value → index\`. Złożoność **O(n)** czas, **O(n)** pamięć.\n\n\`\`\`python\ndef two_sum(nums, target):\n    seen = {}\n    for i, x in enumerate(nums):\n        need = target - x\n        if need in seen:\n            return [seen[need], i]\n        seen[x] = i\n    return []\n\`\`\`\n\nKluczowy trick: *zapamiętuj przeszłość w hash mapie i sprawdzaj w O(1)*.`,
  exercises: [
    {
      id: "dsa-L03-E1",
      kind: "python-code",
      prompt:
        "Zaimplementuj `two_sum(nums, target)` zwracającą listę dwóch indeksów sumujących do `target`, w kolejności rosnącej. Zakładamy, że istnieje dokładnie jedno rozwiązanie.",
      starterCode: "def two_sum(nums, target):\n    pass",
      testCode:
        "assert two_sum([2, 7, 11, 15], 9) == [0, 1]\nassert two_sum([3, 2, 4], 6) == [1, 2]\nassert two_sum([3, 3], 6) == [0, 1]\nassert two_sum([-1, -2, -3], -5) == [1, 2]",
    },
    {
      id: "dsa-L03-E2",
      kind: "multiple-choice",
      prompt: "Jaka jest optymalna złożoność czasowa rozwiązania Two Sum?",
      options: ["O(1)", "O(n)", "O(n log n)", "O(n²)"],
      answerIndex: 1,
    },
    {
      id: "dsa-L03-E3",
      kind: "python-code",
      prompt:
        "Zaimplementuj `contains_duplicate(xs)` zwracającą `True` jeśli jakikolwiek element pojawia się co najmniej dwa razy. W O(n).",
      starterCode: "def contains_duplicate(xs):\n    pass",
      testCode:
        "assert contains_duplicate([1, 2, 3, 1]) == True\nassert contains_duplicate([1, 2, 3, 4]) == False\nassert contains_duplicate([]) == False\nassert contains_duplicate([1, 1]) == True\nassert contains_duplicate([5]) == False",
    },
    {
      id: "dsa-L03-E4",
      kind: "multiple-choice",
      prompt: "Dlaczego rozwiązanie hash-map jest O(n)?",
      options: [
        "Dwie pętle po n",
        "Jedno przejście + operacje na dict w O(1) średnio",
        "Rekurencyjnie dzieli problem",
        "Sortuje tablicę najpierw",
      ],
      answerIndex: 1,
    },
    {
      id: "dsa-L03-E5",
      kind: "python-code",
      prompt:
        "Zaimplementuj `find_pair_with_sum(xs, target)` zwracającą tuple `(a, b)` (wartości, nie indeksy) sumujących do `target`, lub `None` jeśli nie istnieje. Jeśli jest wiele par — zwróć pierwszą znalezioną.",
      starterCode: "def find_pair_with_sum(xs, target):\n    pass",
      testCode:
        "assert find_pair_with_sum([1, 4, 2, 3], 5) in [(1, 4), (4, 1), (2, 3), (3, 2)]\nassert find_pair_with_sum([1, 2, 3], 100) is None\nassert find_pair_with_sum([], 5) is None\nassert find_pair_with_sum([5, 5], 10) == (5, 5)",
    },
  ],
};
