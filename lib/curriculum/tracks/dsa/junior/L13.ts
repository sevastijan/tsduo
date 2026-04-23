import type { Lesson } from "@/lib/curriculum/types";

export const L13: Lesson = {
  id: "dsa-junior-L13",
  track: "dsa",
  level: "junior",
  order: 13,
  title: "Binary Search",
  theory: `**Binary search** działa na POSORTOWANEJ tablicy. Dzielisz przedział [left, right] na pół:\n- \`mid = (left + right) // 2\`\n- jeśli \`arr[mid] == target\` → znaleziono\n- jeśli \`arr[mid] < target\` → szukaj w prawo: \`left = mid + 1\`\n- jeśli \`arr[mid] > target\` → szukaj w lewo: \`right = mid - 1\`\n\nO(log n) czas. Gotcha: używaj \`left + (right - left) // 2\` zamiast \`(l+r)//2\` żeby uniknąć overflow (w Pythonie to nie problem, w innych językach tak).\n\nWariant "najmniejszy index ≥ target": zamiast szukać dokładnego, trzymaj \`answer\` gdy \`arr[mid] >= target\` i szukaj lewej strony.`,
  exercises: [
    {
      id: "dsa-L13-E1",
      kind: "python-code",
      prompt:
        "Zaimplementuj `binary_search(nums, target)` — zwróć indeks targetu lub `-1` jeśli brak. `nums` jest posortowane rosnąco. Zakaz używania `bisect` ani `index`.",
      starterCode: "def binary_search(nums, target):\n    pass",
      testCode:
        "assert binary_search([-1, 0, 3, 5, 9, 12], 9) == 4\nassert binary_search([-1, 0, 3, 5, 9, 12], 2) == -1\nassert binary_search([], 5) == -1\nassert binary_search([5], 5) == 0\nassert binary_search([5], 1) == -1\nassert binary_search([1, 2, 3, 4], 1) == 0\nassert binary_search([1, 2, 3, 4], 4) == 3",
    },
    {
      id: "dsa-L13-E2",
      kind: "python-code",
      prompt:
        "Zaimplementuj `search_insert_position(nums, target)` — zwróć indeks, gdzie target powinien być wstawiony, żeby zachować posortowanie. Jeśli target istnieje — zwróć jego indeks. O(log n).",
      starterCode: "def search_insert_position(nums, target):\n    pass",
      testCode:
        "assert search_insert_position([1, 3, 5, 6], 5) == 2\nassert search_insert_position([1, 3, 5, 6], 2) == 1\nassert search_insert_position([1, 3, 5, 6], 7) == 4\nassert search_insert_position([1, 3, 5, 6], 0) == 0\nassert search_insert_position([], 5) == 0\nassert search_insert_position([1], 1) == 0",
    },
    {
      id: "dsa-L13-E3",
      kind: "multiple-choice",
      prompt: "Dlaczego binary search wymaga posortowanej tablicy?",
      options: [
        "Nie wymaga — działa zawsze",
        "Żeby móc zdecydować w O(1) w której połowie dalej szukać",
        "Ze względu na pamięć",
        "Bo sort jest O(1)",
      ],
      answerIndex: 1,
    },
    {
      id: "dsa-L13-E4",
      kind: "multiple-choice",
      prompt: "Jaka jest złożoność binary search dla tablicy rozmiaru n?",
      options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
      answerIndex: 1,
    },
  ],
};
