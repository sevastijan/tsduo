import type { Lesson } from "@/lib/curriculum/types";

export const L02: Lesson = {
  id: "dsa-junior-L02",
  track: "dsa",
  level: "junior",
  order: 2,
  title: "Arrays: operacje i koszty",
  theory: `Tablica (list w Pythonie) to ciągła sekwencja w pamięci. Indeksowanie i modyfikacja przez indeks: **O(1)**. Dołączanie na koniec (\`append\`): średnio **O(1)** (amortyzowane, bo czasem trzeba zwiększyć capacity).\n\nKosztowne operacje:\n- \`insert(0, x)\` — **O(n)** (przesunięcie wszystkich)\n- \`pop(0)\` — **O(n)**\n- \`del xs[i]\` — **O(n)**\n- slicing \`xs[a:b]\` — **O(b-a)** (kopiuje)\n\nGdy potrzebujesz szybkiego add/remove z obu końców — użyj \`collections.deque\` (O(1)).`,
  exercises: [
    {
      id: "dsa-L02-E1",
      kind: "multiple-choice",
      prompt: "Jaka jest amortyzowana złożoność `list.append(x)`?",
      options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
      answerIndex: 0,
    },
    {
      id: "dsa-L02-E2",
      kind: "multiple-choice",
      prompt: "A złożoność `list.insert(0, x)` dla listy o długości n?",
      options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
      answerIndex: 2,
    },
    {
      id: "dsa-L02-E3",
      kind: "python-code",
      prompt:
        "Napisz funkcję `max_element(xs)` która zwraca największy element listy jednokrotnie ją przechodząc (bez użycia `max`). Dla pustej listy zwróć `None`.",
      starterCode: "def max_element(xs):\n    pass",
      testCode:
        "assert max_element([3, 1, 4, 1, 5, 9, 2, 6]) == 9\nassert max_element([-5, -3, -10]) == -3\nassert max_element([42]) == 42\nassert max_element([]) is None",
    },
    {
      id: "dsa-L02-E4",
      kind: "python-code",
      prompt:
        "Napisz funkcję `reverse_list(xs)` zwracającą nową listę w odwróconej kolejności. Nie używaj `[::-1]` ani `reversed` — przejdź pętlą.",
      starterCode: "def reverse_list(xs):\n    pass",
      testCode:
        "assert reverse_list([1, 2, 3]) == [3, 2, 1]\nassert reverse_list([]) == []\nassert reverse_list([42]) == [42]\nassert reverse_list(['a', 'b', 'c', 'd']) == ['d', 'c', 'b', 'a']",
    },
    {
      id: "dsa-L02-E5",
      kind: "multiple-choice",
      prompt: "Chcesz kolejki z szybkim `popleft` O(1). Jakiej struktury użyjesz?",
      options: ["list", "tuple", "collections.deque", "set"],
      answerIndex: 2,
    },
  ],
};
