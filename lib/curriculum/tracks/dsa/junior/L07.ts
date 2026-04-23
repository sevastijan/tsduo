import type { Lesson } from "@/lib/curriculum/types";

export const L07: Lesson = {
  id: "dsa-junior-L07",
  track: "dsa",
  level: "junior",
  order: 7,
  title: "Sliding Window: max zysk z akcji",
  theory: `**Sliding window** to rozwinięcie two-pointers. Trzymasz "okno" — zakres \`[left, right]\` — i przesuwasz go przez tablicę, utrzymując jakiś stan (sumę, maksymalny, licznik).\n\nKlasyk: **Best Time to Buy and Sell Stock** — dana lista cen w kolejnych dniach, znajdź maksymalny zysk (kup raz, sprzedaj raz, w innej kolejności). \n\nTrick: trzymaj \`min_so_far\` (lewa granica okna) i licz \`max_profit = max(max_profit, current_price - min_so_far)\`. O(n).\n\n\`\`\`python\ndef max_profit(prices):\n    if not prices:\n        return 0\n    min_so_far = prices[0]\n    best = 0\n    for p in prices[1:]:\n        best = max(best, p - min_so_far)\n        min_so_far = min(min_so_far, p)\n    return best\n\`\`\``,
  exercises: [
    {
      id: "dsa-L07-E1",
      kind: "python-code",
      prompt:
        "Zaimplementuj `max_profit(prices)`. Ceny w kolejnych dniach. Możesz kupić i sprzedać raz (kupno musi być przed sprzedażą). Zwróć max zysk lub 0 jeśli nic nie zarobisz.",
      starterCode: "def max_profit(prices):\n    pass",
      testCode:
        "assert max_profit([7, 1, 5, 3, 6, 4]) == 5\nassert max_profit([7, 6, 4, 3, 1]) == 0\nassert max_profit([1, 2]) == 1\nassert max_profit([]) == 0\nassert max_profit([5]) == 0\nassert max_profit([1, 2, 3, 4, 5]) == 4",
    },
    {
      id: "dsa-L07-E2",
      kind: "python-code",
      prompt:
        "Zaimplementuj `max_sum_subarray_k(nums, k)` zwracającą maksymalną sumę każdego podcelu o długości dokładnie `k`. Dla `k > len(nums)` zwróć `None`. Użyj sliding window w O(n).",
      starterCode: "def max_sum_subarray_k(nums, k):\n    pass",
      testCode:
        "assert max_sum_subarray_k([1, 4, 2, 10, 2, 3, 1, 0, 20], 4) == 24\nassert max_sum_subarray_k([1, 2, 3], 2) == 5\nassert max_sum_subarray_k([5], 1) == 5\nassert max_sum_subarray_k([1, 2], 5) is None\nassert max_sum_subarray_k([2, 3, -1, 4], 2) == 5",
    },
    {
      id: "dsa-L07-E3",
      kind: "multiple-choice",
      prompt: "Jaka jest złożoność rozwiązania `max_profit` przez sliding window?",
      options: ["O(1)", "O(n)", "O(n log n)", "O(n²)"],
      answerIndex: 1,
    },
    {
      id: "dsa-L07-E4",
      kind: "python-code",
      prompt:
        "Zaimplementuj `longest_streak(xs, target)` — najdłuższy ciągły podcel zawierający tylko wartość `target`.",
      starterCode: "def longest_streak(xs, target):\n    pass",
      testCode:
        "assert longest_streak([1, 1, 0, 1, 1, 1, 0], 1) == 3\nassert longest_streak([0, 0, 0], 1) == 0\nassert longest_streak([], 5) == 0\nassert longest_streak([5, 5, 5], 5) == 3\nassert longest_streak([1, 2, 1, 2, 1], 1) == 1",
    },
  ],
};
