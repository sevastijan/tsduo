import type { Lesson } from "@/lib/curriculum/types";

export const L05: Lesson = {
  id: "dsa-junior-L05",
  track: "dsa",
  level: "junior",
  order: 5,
  title: "Set dla szybkich sprawdzeń",
  theory: `Gdy musisz często pytać "czy widziałem to wcześniej?" albo "czy to jest w zbiorze?" — użyj \`set\`. Operacje \`add\`, \`remove\`, \`x in s\` mają **O(1)** średnio.\n\nKlasyczne zastosowania:\n- Wykrywanie duplikatów jednym przejściem\n- Usuwanie duplikatów zachowując kolejność (przez set + lista)\n- Intersekcja/union list jako zbiorów\n\nElementy setu muszą być **hashable**: \`int\`, \`str\`, \`tuple\` — tak. \`list\`, \`dict\`, \`set\` — nie.`,
  exercises: [
    {
      id: "dsa-L05-E1",
      kind: "python-code",
      prompt:
        "Zaimplementuj `first_duplicate(xs)` zwracającą pierwszy element listy, który się powtarza (ten, którego drugie wystąpienie pojawia się najwcześniej). `None` jeśli nie ma powtórzeń.",
      starterCode: "def first_duplicate(xs):\n    pass",
      testCode:
        "assert first_duplicate([1, 2, 3, 2, 1]) == 2\nassert first_duplicate([1, 2, 3, 4]) is None\nassert first_duplicate([5, 5]) == 5\nassert first_duplicate([]) is None\nassert first_duplicate(['a', 'b', 'a']) == 'a'",
    },
    {
      id: "dsa-L05-E2",
      kind: "python-code",
      prompt:
        "Zaimplementuj `dedupe_preserve_order(xs)` zwracającą listę unikalnych elementów w kolejności pierwszego wystąpienia.",
      starterCode: "def dedupe_preserve_order(xs):\n    pass",
      testCode:
        "assert dedupe_preserve_order([1, 2, 2, 3, 1, 4]) == [1, 2, 3, 4]\nassert dedupe_preserve_order([]) == []\nassert dedupe_preserve_order([1, 1, 1]) == [1]\nassert dedupe_preserve_order(['a', 'b', 'a', 'c']) == ['a', 'b', 'c']",
    },
    {
      id: "dsa-L05-E3",
      kind: "python-code",
      prompt:
        "Zaimplementuj `is_disjoint(a, b)` sprawdzającą czy dwie listy nie mają wspólnych elementów. Użyj setów dla O(n+m).",
      starterCode: "def is_disjoint(a, b):\n    pass",
      testCode:
        "assert is_disjoint([1, 2, 3], [4, 5, 6]) == True\nassert is_disjoint([1, 2, 3], [3, 4]) == False\nassert is_disjoint([], [1, 2]) == True\nassert is_disjoint([1], [1]) == False",
    },
    {
      id: "dsa-L05-E4",
      kind: "multiple-choice",
      prompt: "Który z tych elementów NIE może być w secie?",
      options: ["`42`", "`'hello'`", "`(1, 2)`", "`[1, 2]`"],
      answerIndex: 3,
    },
    {
      id: "dsa-L05-E5",
      kind: "multiple-choice",
      prompt: "Średnia złożoność `x in set` dla setu o rozmiarze n?",
      options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
      answerIndex: 0,
    },
  ],
};
