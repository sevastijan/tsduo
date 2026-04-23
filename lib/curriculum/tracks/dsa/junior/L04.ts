import type { Lesson } from "@/lib/curriculum/types";

export const L04: Lesson = {
  id: "dsa-junior-L04",
  track: "dsa",
  level: "junior",
  order: 4,
  title: "Anagramy (Counter / sort)",
  theory: `**Problem**: sprawdź czy dwa stringi to anagramy (ten sam multizbior liter).\n\nDwa podejścia:\n\n1. **Sortowanie**: \`sorted(s1) == sorted(s2)\` — O(n log n), krótki i czytelny\n2. **Counter**: \`Counter(s1) == Counter(s2)\` — O(n), szybszy\n\nSam Counter to dict: \`Counter('abc')\` → \`{'a':1, 'b':1, 'c':1}\`. Porównanie dict-ów sprawdza zawartość.\n\nNajpierw sprawdź długości — jeśli różne, od razu \`False\`. Potem porównaj counter/sorted.`,
  exercises: [
    {
      id: "dsa-L04-E1",
      kind: "python-code",
      prompt:
        "Zaimplementuj `is_anagram(s, t)` zwracającą `True` jeśli `s` i `t` to anagramy. Użyj `collections.Counter` albo porównania sortedów. Rozróżniaj wielkość liter.",
      starterCode:
        "from collections import Counter\n\ndef is_anagram(s, t):\n    pass",
      testCode:
        "assert is_anagram('anagram', 'nagaram') == True\nassert is_anagram('rat', 'car') == False\nassert is_anagram('', '') == True\nassert is_anagram('a', 'A') == False\nassert is_anagram('abc', 'abcd') == False",
    },
    {
      id: "dsa-L04-E2",
      kind: "multiple-choice",
      prompt: "Jaka jest optymalna złożoność `is_anagram` przy użyciu Counter?",
      options: ["O(1)", "O(n)", "O(n log n)", "O(n²)"],
      answerIndex: 1,
    },
    {
      id: "dsa-L04-E3",
      kind: "python-code",
      prompt:
        "Zaimplementuj `group_anagrams(words)` grupującą anagramy. Zwróć listę grup (każda grupa to lista) w dowolnej kolejności, ale *wewnątrz* grupy zachowaj oryginalną kolejność.",
      starterCode:
        "from collections import defaultdict\n\ndef group_anagrams(words):\n    pass",
      testCode:
        "result = group_anagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat'])\n# Sort each group and sort list of groups for deterministic compare\nresult_norm = sorted([sorted(g) for g in result])\nexpected = sorted([sorted(['eat', 'tea', 'ate']), sorted(['tan', 'nat']), ['bat']])\nassert result_norm == expected\nassert group_anagrams([]) == []",
    },
    {
      id: "dsa-L04-E4",
      kind: "fill-blank",
      prompt: "Moduł do liczenia wystąpień: `from collections import ___`.",
      template: "from collections import ___",
      answer: "Counter",
    },
    {
      id: "dsa-L04-E5",
      kind: "multiple-choice",
      prompt: "Dlaczego Counter jest szybszy niż sort dla porównania anagramów?",
      options: [
        "Bo używa hash map — O(n) vs O(n log n)",
        "Bo kompiluje do C",
        "Bo jest napisany w Rust",
        "Bo cache'uje wyniki",
      ],
      answerIndex: 0,
    },
  ],
};
