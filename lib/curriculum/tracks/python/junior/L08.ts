import type { Lesson } from "@/lib/curriculum/types";

export const L08: Lesson = {
  id: "py-junior-L08",
  track: "python",
  level: "junior",
  order: 8,
  title: "Listy: append, pop, slice, sort",
  theory: `Lista to mutowalna sekwencja: \`xs = [1, 2, 3]\`. Najczęstsze metody:\n\n- \`.append(x)\` — dodaj na koniec\n- \`.pop()\` / \`.pop(i)\` — usuń i zwróć ostatni / z indexu\n- \`.extend(iter)\` — dodaj wszystkie z iterowalnej\n- \`.sort()\` (in-place) vs \`sorted(xs)\` (zwraca nową)\n- \`.reverse()\` (in-place) vs \`list(reversed(xs))\`\n- \`len(xs)\`, \`x in xs\`, \`xs + ys\` (konkatenacja)\n\nSlice tworzy kopię: \`xs[:]\` lub \`xs[1:3]\`.`,
  gotcha: "`.sort()` modyfikuje listę in-place i zwraca `None` — nie używaj `xs = xs.sort()`!",
  exercises: [
    {
      id: "py-L08-E1",
      kind: "python-output",
      prompt: "Jaki output wypisze ten kod?",
      code: "xs = [3, 1, 2]\nxs.append(4)\nxs.sort()\nprint(xs)",
      expectedOutput: "[1, 2, 3, 4]",
    },
    {
      id: "py-L08-E2",
      kind: "python-code",
      prompt:
        "Napisz funkcję `remove_negatives(xs)` która zwraca nową listę bez liczb ujemnych. Nie modyfikuj oryginalnej listy.",
      starterCode: "def remove_negatives(xs):\n    pass",
      testCode:
        "assert remove_negatives([1, -2, 3, -4, 5]) == [1, 3, 5]\nassert remove_negatives([-1, -2, -3]) == []\nassert remove_negatives([]) == []\nassert remove_negatives([0, 1, 2]) == [0, 1, 2]",
    },
    {
      id: "py-L08-E3",
      kind: "python-code",
      prompt:
        "Napisz funkcję `second_largest(xs)` która zwraca drugi największy unikalny element. Jeśli nie istnieje (lista ma <2 unikalnych) — zwróć `None`.",
      starterCode: "def second_largest(xs):\n    pass",
      testCode:
        "assert second_largest([5, 3, 1, 4, 2]) == 4\nassert second_largest([10, 10, 5]) == 5\nassert second_largest([7]) is None\nassert second_largest([3, 3, 3]) is None\nassert second_largest([]) is None",
    },
    {
      id: "py-L08-E4",
      kind: "multiple-choice",
      prompt: "Jaka jest wartość `xs` po kodzie: `xs = [1, 2, 3]; y = xs.sort()`?",
      options: ["`y == [1,2,3]`, `xs == [1,2,3]`", "`y is None`, `xs == [1,2,3]`", "`y is None`, `xs` bez zmian", "Error — sort() wymaga argumentu"],
      answerIndex: 1,
    },
    {
      id: "py-L08-E5",
      kind: "python-code",
      prompt:
        "Napisz funkcję `flatten_once(lists)` która łączy listę list w jedną listę (jeden poziom). Np. `[[1,2],[3],[4,5]]` → `[1,2,3,4,5]`.",
      starterCode: "def flatten_once(lists):\n    pass",
      testCode:
        "assert flatten_once([[1, 2], [3], [4, 5]]) == [1, 2, 3, 4, 5]\nassert flatten_once([]) == []\nassert flatten_once([[], [1], []]) == [1]\nassert flatten_once([['a', 'b'], ['c']]) == ['a', 'b', 'c']",
    },
  ],
};
