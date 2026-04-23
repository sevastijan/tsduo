import type { Lesson } from "@/lib/curriculum/types";

export const L09: Lesson = {
  id: "py-junior-L09",
  track: "python",
  level: "junior",
  order: 9,
  title: "Tuple i unpacking",
  theory: `Tuple to niemutowalna sekwencja: \`t = (1, 2, 3)\`. Lub bez nawiasów: \`t = 1, 2, 3\`. Jednoelementowy tuple: \`t = (1,)\` — przecinek obowiązkowy.\n\n*Unpacking* rozdziela elementy na zmienne:\n\n\`\`\`python\nx, y = 10, 20\na, b, c = [1, 2, 3]      # też działa dla list\nfirst, *rest = [1, 2, 3, 4]  # first=1, rest=[2,3,4]\n\`\`\`\n\nKlasyczne zastosowanie: zamiana zmiennych \`a, b = b, a\`. Funkcje często zwracają tuple (\`divmod(10, 3) == (3, 1)\`).`,
  exercises: [
    {
      id: "py-L09-E1",
      kind: "python-output",
      prompt: "Jaki output wypisze ten kod?",
      code: "a, b = 1, 2\na, b = b, a\nprint(a, b)",
      expectedOutput: "2 1",
    },
    {
      id: "py-L09-E2",
      kind: "python-code",
      prompt:
        "Napisz funkcję `min_max(xs)` zwracającą tuple `(min, max)` dla niepustej listy.",
      starterCode: "def min_max(xs):\n    pass",
      testCode:
        "assert min_max([3, 1, 4, 1, 5, 9, 2, 6]) == (1, 9)\nassert min_max([7]) == (7, 7)\nassert min_max([-5, -3, -10]) == (-10, -3)",
    },
    {
      id: "py-L09-E3",
      kind: "python-code",
      prompt:
        "Napisz funkcję `split_first_rest(xs)` która zwraca tuple `(first_element, rest_list)`. Dla pustej listy zwróć `(None, [])`.",
      starterCode: "def split_first_rest(xs):\n    pass",
      testCode:
        "assert split_first_rest([1, 2, 3, 4]) == (1, [2, 3, 4])\nassert split_first_rest([42]) == (42, [])\nassert split_first_rest([]) == (None, [])\nassert split_first_rest(['a', 'b']) == ('a', ['b'])",
    },
    {
      id: "py-L09-E4",
      kind: "multiple-choice",
      prompt: "Jak napisać tuple jednoelementowy?",
      options: ["`(5)`", "`(5,)`", "`[5,]`", "`tuple(5)`"],
      answerIndex: 1,
    },
    {
      id: "py-L09-E5",
      kind: "fill-blank",
      prompt: "Unpacking: `first, ___rest = [1, 2, 3, 4]` zbiera resztę do listy `rest=[2,3,4]`.",
      template: "first, ___rest = [1, 2, 3, 4]",
      answer: "*",
    },
  ],
};
