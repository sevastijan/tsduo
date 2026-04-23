import type { Lesson } from "@/lib/curriculum/types";

export const L10: Lesson = {
  id: "dsa-junior-L10",
  track: "dsa",
  level: "junior",
  order: 10,
  title: "Queue i deque",
  theory: `**Queue** (FIFO): pierwszy włożony, pierwszy wyjęty.\n\nW Pythonie NIE używaj \`list\` do queue — \`pop(0)\` to O(n). Użyj \`collections.deque\`:\n\n\`\`\`python\nfrom collections import deque\n\nq = deque()\nq.append(1)       # enqueue right\nq.append(2)\nq.popleft()       # dequeue left → 1, O(1)\nq.appendleft(0)   # push left → O(1)\n\`\`\`\n\nDeque (double-ended queue) pozwala na O(1) na OBU końcach. Podstawa dla BFS, sliding window, LRU cache.`,
  exercises: [
    {
      id: "dsa-L10-E1",
      kind: "python-code",
      prompt:
        "Zaimplementuj `reverse_queue(items)` — weź listę, potraktuj jak FIFO queue, odwróć kolejność przez stack i zwróć jako listę. Np. `[1,2,3]` → `[3,2,1]`.",
      starterCode:
        "from collections import deque\n\ndef reverse_queue(items):\n    pass",
      testCode:
        "assert reverse_queue([1, 2, 3, 4]) == [4, 3, 2, 1]\nassert reverse_queue([]) == []\nassert reverse_queue([42]) == [42]\nassert reverse_queue(['a', 'b', 'c']) == ['c', 'b', 'a']",
    },
    {
      id: "dsa-L10-E2",
      kind: "python-code",
      prompt:
        "Zaimplementuj `first_non_repeating(stream)` — z listy znaków zwróć pierwszy niepowtarzający. Jeśli wszystko się powtarza — `None`. Użyj deque i counter.",
      starterCode:
        "from collections import Counter, deque\n\ndef first_non_repeating(stream):\n    pass",
      testCode:
        "assert first_non_repeating(['a', 'b', 'a', 'c']) == 'b'\nassert first_non_repeating(['a', 'a']) is None\nassert first_non_repeating([]) is None\nassert first_non_repeating(['a']) == 'a'\nassert first_non_repeating(['a', 'b', 'c']) == 'a'",
    },
    {
      id: "dsa-L10-E3",
      kind: "multiple-choice",
      prompt:
        "Dlaczego `list.pop(0)` jest zła jako dequeue w queue?",
      options: [
        "To działa w O(1)",
        "To działa w O(n) — przesuwa wszystkie elementy",
        "Nie działa dla pustej listy",
        "Zmienia kolejność",
      ],
      answerIndex: 1,
    },
    {
      id: "dsa-L10-E4",
      kind: "python-code",
      prompt:
        "Zaimplementuj `rotate_deque(xs, k)` obracającą listę o `k` pozycji w prawo (pierwszy element idzie na pozycję `k`). Dla ujemnych `k` — w lewo. Użyj deque i metody `.rotate()`.",
      starterCode:
        "from collections import deque\n\ndef rotate_deque(xs, k):\n    pass",
      testCode:
        "assert rotate_deque([1, 2, 3, 4, 5], 2) == [4, 5, 1, 2, 3]\nassert rotate_deque([1, 2, 3], 0) == [1, 2, 3]\nassert rotate_deque([1, 2, 3], -1) == [2, 3, 1]\nassert rotate_deque([], 5) == []\nassert rotate_deque([1, 2], 5) == [2, 1]  # k > len, modulo",
    },
  ],
};
