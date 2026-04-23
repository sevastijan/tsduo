import type { Lesson } from "@/lib/curriculum/types";

export const L14: Lesson = {
  id: "dsa-junior-L14",
  track: "dsa",
  level: "junior",
  order: 14,
  title: "Rekurencja: Fibonacci, factorial",
  theory: `Funkcja rekurencyjna wywołuje samą siebie. Dwie rzeczy absolutnie konieczne:\n\n1. **Base case** — warunek zatrzymania (np. \`n == 0\`)\n2. **Krok** — sprowadza problem do mniejszego\n\n\`\`\`python\ndef factorial(n):\n    if n <= 1:        # base case\n        return 1\n    return n * factorial(n - 1)  # krok\n\`\`\`\n\n**Fibonacci** bez memoizacji: O(2ⁿ) bo liczy te same wartości wielokrotnie. Z \`@functools.lru_cache\` — O(n) z cache w pamięci.\n\nGotcha: **max recursion depth** w Pythonie domyślnie = 1000. Dla większych wejść przepisz iteracyjnie albo użyj \`sys.setrecursionlimit\`.`,
  exercises: [
    {
      id: "dsa-L14-E1",
      kind: "python-code",
      prompt:
        "Zaimplementuj `factorial(n)` rekurencyjnie. Dla `n < 0` zwróć `None`. Dla `n == 0` zwróć 1.",
      starterCode: "def factorial(n):\n    pass",
      testCode:
        "assert factorial(0) == 1\nassert factorial(1) == 1\nassert factorial(5) == 120\nassert factorial(6) == 720\nassert factorial(-1) is None\nassert factorial(-5) is None",
    },
    {
      id: "dsa-L14-E2",
      kind: "python-code",
      prompt:
        "Zaimplementuj `fib(n)` (0-indexed: fib(0)=0, fib(1)=1). Użyj memoizacji (lru_cache lub własny dict). `n >= 0`.",
      starterCode:
        "from functools import lru_cache\n\ndef fib(n):\n    pass",
      testCode:
        "assert fib(0) == 0\nassert fib(1) == 1\nassert fib(2) == 1\nassert fib(3) == 2\nassert fib(10) == 55\nassert fib(20) == 6765",
    },
    {
      id: "dsa-L14-E3",
      kind: "python-code",
      prompt:
        "Zaimplementuj `power(base, exp)` rekurencyjnie. `exp >= 0`. Dla optymalizacji użyj trick'u: `base^n = (base^(n/2))^2` — daje O(log n).",
      starterCode: "def power(base, exp):\n    pass",
      testCode:
        "assert power(2, 0) == 1\nassert power(2, 10) == 1024\nassert power(3, 4) == 81\nassert power(5, 1) == 5\nassert power(10, 3) == 1000\nassert power(1, 100) == 1",
    },
    {
      id: "dsa-L14-E4",
      kind: "multiple-choice",
      prompt: "Dlaczego naiwny Fibonacci bez memo jest O(2ⁿ)?",
      options: [
        "Bo używa rekurencji",
        "Bo drzewo wywołań ma wykładniczy rozmiar — te same wartości liczą się wielokrotnie",
        "Bo Python jest wolny",
        "Bo potrzebuje 2n pamięci",
      ],
      answerIndex: 1,
    },
    {
      id: "dsa-L14-E5",
      kind: "multiple-choice",
      prompt: "Co musi zawierać każda poprawna funkcja rekurencyjna?",
      options: [
        "Pętlę `for`",
        "Base case i krok sprowadzający do mniejszego problemu",
        "Global state",
        "Co najmniej 2 argumenty",
      ],
      answerIndex: 1,
    },
  ],
};
