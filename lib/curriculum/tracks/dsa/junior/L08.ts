import type { Lesson } from "@/lib/curriculum/types";

export const L08: Lesson = {
  id: "dsa-junior-L08",
  track: "dsa",
  level: "junior",
  order: 8,
  title: "Longest Substring Without Repeating",
  theory: `**Problem**: dany string \`s\`, znajdź długość najdłuższego podciągu BEZ powtarzających się znaków.\n\n**Sliding window + hash**: trzymaj okno \`[left, right]\` i set widzianych znaków. Dla każdego nowego znaku:\n- jeśli już jest w oknie, przesuwaj \`left\` dopóki go nie usuniesz\n- dodaj znak do setu, zaktualizuj max\n\n\`\`\`python\ndef longest_unique(s):\n    seen = set()\n    left = 0\n    best = 0\n    for right, ch in enumerate(s):\n        while ch in seen:\n            seen.remove(s[left])\n            left += 1\n        seen.add(ch)\n        best = max(best, right - left + 1)\n    return best\n\`\`\`\n\nO(n) czas, O(k) pamięć gdzie k = wielkość alfabetu.`,
  exercises: [
    {
      id: "dsa-L08-E1",
      kind: "python-code",
      prompt:
        "Zaimplementuj `longest_unique_substring(s)` zwracającą długość najdłuższego podciągu bez powtarzających się znaków.",
      starterCode: "def longest_unique_substring(s):\n    pass",
      testCode:
        "assert longest_unique_substring('abcabcbb') == 3  # 'abc'\nassert longest_unique_substring('bbbbb') == 1\nassert longest_unique_substring('pwwkew') == 3  # 'wke'\nassert longest_unique_substring('') == 0\nassert longest_unique_substring('abc') == 3\nassert longest_unique_substring('dvdf') == 3",
    },
    {
      id: "dsa-L08-E2",
      kind: "python-code",
      prompt:
        "Zaimplementuj `min_window_contains_all(s, chars)` — najkrótsze okno w `s` zawierające wszystkie znaki z listy `chars` (multizbior — powtórki liczą się osobno). Zwróć samą długość; -1 jeśli niemożliwe.",
      starterCode:
        "from collections import Counter\n\ndef min_window_contains_all(s, chars):\n    pass",
      testCode:
        "assert min_window_contains_all('ADOBECODEBANC', ['A', 'B', 'C']) == 4  # 'BANC'\nassert min_window_contains_all('a', ['a']) == 1\nassert min_window_contains_all('a', ['b']) == -1\nassert min_window_contains_all('ab', ['a', 'b']) == 2\nassert min_window_contains_all('', ['a']) == -1",
    },
    {
      id: "dsa-L08-E3",
      kind: "multiple-choice",
      prompt:
        "W `longest_unique_substring('abcabcbb') == 3` — który podciąg jest najdłuższy?",
      options: ["'abc'", "'abcab'", "'abcabc'", "'abcb'"],
      answerIndex: 0,
    },
    {
      id: "dsa-L08-E4",
      kind: "multiple-choice",
      prompt:
        "Dlaczego `while ch in seen` używa pętli (nie `if`)?",
      options: [
        "Bo `if` by nie działał",
        "Bo trzeba usunąć wszystkie znaki od lewej aż do duplikatu włącznie",
        "Z powodów stylistycznych",
        "To jest błąd, wystarczy `if`",
      ],
      answerIndex: 1,
    },
  ],
};
