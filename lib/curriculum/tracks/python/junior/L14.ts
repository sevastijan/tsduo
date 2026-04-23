import type { Lesson } from "@/lib/curriculum/types";

export const L14: Lesson = {
  id: "py-junior-L14",
  track: "python",
  level: "junior",
  order: 14,
  title: "Comprehensions: list, dict, set",
  theory: `Comprehension to zwięzły sposób budowania kolekcji:\n\n\`\`\`python\n# list\nsquares = [x*x for x in range(5)]          # [0,1,4,9,16]\neven = [x for x in xs if x % 2 == 0]       # with filter\n\n# dict\nsquared = {x: x*x for x in range(5)}\n\n# set\nunique_lengths = {len(w) for w in words}\n\`\`\`\n\nGeneralna składnia: \`[wyrażenie for zmienna in iterable if warunek]\`. Czytelniejsze niż \`map\`/\`filter\` dla prostych przypadków. Unikaj zbyt zagnieżdżonych — czytelność spada szybko.`,
  exercises: [
    {
      id: "py-L14-E1",
      kind: "python-output",
      prompt: "Jaki output wypisze ten kod?",
      code: "xs = [x*2 for x in range(5) if x % 2 == 1]\nprint(xs)",
      expectedOutput: "[2, 6]",
    },
    {
      id: "py-L14-E2",
      kind: "python-code",
      prompt:
        "Napisz funkcję `squares(n)` która zwraca listę kwadratów liczb od 1 do n włącznie, używając list comprehension.",
      starterCode: "def squares(n):\n    pass",
      testCode:
        "assert squares(5) == [1, 4, 9, 16, 25]\nassert squares(1) == [1]\nassert squares(0) == []\nassert squares(3) == [1, 4, 9]",
    },
    {
      id: "py-L14-E3",
      kind: "python-code",
      prompt:
        "Napisz funkcję `word_lengths(words)` która zwraca dict `{słowo: len(słowo)}` dla każdego słowa. Użyj dict comprehension.",
      starterCode: "def word_lengths(words):\n    pass",
      testCode:
        "assert word_lengths(['hi', 'hello', 'a']) == {'hi': 2, 'hello': 5, 'a': 1}\nassert word_lengths([]) == {}\nassert word_lengths(['same', 'size']) == {'same': 4, 'size': 4}",
    },
    {
      id: "py-L14-E4",
      kind: "python-code",
      prompt:
        "Napisz funkcję `filter_uppercase(words)` która zwraca listę słów zaczynających się wielką literą (zachowuje oryginalną kolejność). Użyj comprehension.",
      starterCode: "def filter_uppercase(words):\n    pass",
      testCode:
        "assert filter_uppercase(['Alice', 'bob', 'Carol']) == ['Alice', 'Carol']\nassert filter_uppercase([]) == []\nassert filter_uppercase(['hi']) == []\nassert filter_uppercase(['Hi', 'Bye']) == ['Hi', 'Bye']",
    },
    {
      id: "py-L14-E5",
      kind: "multiple-choice",
      prompt: "Jaki jest wynik `[x*2 for x in [1,2,3] if x > 1]`?",
      options: ["`[2, 4, 6]`", "`[4, 6]`", "`[2, 4]`", "`[6]`"],
      answerIndex: 1,
    },
  ],
};
