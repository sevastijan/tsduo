import type { Lesson } from "@/lib/curriculum/types";

export const L06: Lesson = {
  id: "dsa-junior-L06",
  track: "dsa",
  level: "junior",
  order: 6,
  title: "Two Pointers: Valid Palindrome",
  theory: `**Two pointers** to technika: trzymaj dwa indeksy i rusz nimi pod kontrolą warunku. Dwa najczęstsze warianty:\n\n1. **Z końców do środka** — palindromy, odwracanie, "Container With Most Water"\n2. **Oba z lewa, w różnym tempie** — usunięcie duplikatów z posortowanej tablicy, fast/slow pointer\n\n**Valid Palindrome**: sprawdź czy string czytany jest tak samo z obu stron, ignorując non-alfanumeric i wielkość liter.\n\n\`\`\`python\ndef is_palindrome(s):\n    s = [c.lower() for c in s if c.isalnum()]\n    i, j = 0, len(s) - 1\n    while i < j:\n        if s[i] != s[j]:\n            return False\n        i += 1\n        j -= 1\n    return True\n\`\`\`\n\nO(n) czas, O(n) pamięć (normalizacja). Można w O(1) jeśli iterujesz po oryginale pomijając non-alfanum.`,
  exercises: [
    {
      id: "dsa-L06-E1",
      kind: "python-code",
      prompt:
        "Zaimplementuj `is_palindrome(s)` (ignoruj non-alfanumeric i case). Użyj two-pointers.",
      starterCode: "def is_palindrome(s):\n    pass",
      testCode:
        "assert is_palindrome('A man, a plan, a canal: Panama') == True\nassert is_palindrome('race a car') == False\nassert is_palindrome(' ') == True\nassert is_palindrome('') == True\nassert is_palindrome('Was it a car or a cat I saw?') == True\nassert is_palindrome('abc') == False",
    },
    {
      id: "dsa-L06-E2",
      kind: "python-code",
      prompt:
        "Zaimplementuj `reverse_in_place(xs)` odwracającą listę *w miejscu* (modyfikuje `xs`, zwraca `None`). Użyj two-pointers.",
      starterCode: "def reverse_in_place(xs):\n    pass",
      testCode:
        "xs = [1, 2, 3, 4, 5]\nassert reverse_in_place(xs) is None\nassert xs == [5, 4, 3, 2, 1]\n\nys = [1, 2]\nreverse_in_place(ys)\nassert ys == [2, 1]\n\nz = []\nreverse_in_place(z)\nassert z == []\n\nw = [42]\nreverse_in_place(w)\nassert w == [42]",
    },
    {
      id: "dsa-L06-E3",
      kind: "python-code",
      prompt:
        "Zaimplementuj `two_sum_sorted(nums, target)` gdzie `nums` jest POSORTOWANA rosnąco. Zwróć indeksy (posortowane rosnąco, 0-based). Użyj two-pointers w O(n), bez extra pamięci.",
      starterCode: "def two_sum_sorted(nums, target):\n    pass",
      testCode:
        "assert two_sum_sorted([1, 2, 3, 4, 6], 6) == [1, 3]\nassert two_sum_sorted([2, 3, 4], 6) == [0, 2]\nassert two_sum_sorted([-1, 0], -1) == [0, 1]\nassert two_sum_sorted([1, 5, 7, 11, 13], 18) == [2, 3]",
    },
    {
      id: "dsa-L06-E4",
      kind: "multiple-choice",
      prompt: "Dlaczego two-pointers działa w Two Sum dla POSORTOWANEJ tablicy?",
      options: [
        "Bo każda lista jest posortowana",
        "Bo można zdecydować w O(1) czy zwiększyć sumę (przesuń left) czy zmniejszyć (przesuń right)",
        "Bo sort jest O(n)",
        "Bo indeksy są unikalne",
      ],
      answerIndex: 1,
    },
  ],
};
