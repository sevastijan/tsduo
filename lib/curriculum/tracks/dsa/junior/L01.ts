import type { Lesson } from "@/lib/curriculum/types";

export const L01: Lesson = {
  id: "dsa-junior-L01",
  track: "dsa",
  level: "junior",
  order: 1,
  title: "Big-O: jak mierzyć złożoność",
  theory: `Złożoność czasowa mówi, jak czas wykonania rośnie z rozmiarem wejścia \`n\`.\n\n- **O(1)** — stały: \`xs[0]\`, \`d[k]\`, \`set.add(x)\`\n- **O(log n)** — logarytmiczny: wyszukiwanie binarne\n- **O(n)** — liniowy: pętla po liście\n- **O(n log n)** — np. dobre sortowania (\`sorted\`)\n- **O(n²)** — zagnieżdżona pętla po tej samej liście\n- **O(2ⁿ)** — naiwna rekurencja (np. Fibonacci bez memo)\n\nZłożoność *pamięciowa* liczysz tak samo — ile dodatkowej pamięci zużywasz w zależności od \`n\`.`,
  gotcha: "Big-O ignoruje stałe (`5n` i `n` to obie `O(n)`) i człony niższego rzędu (`n² + n` → `O(n²)`).",
  exercises: [
    {
      id: "dsa-L01-E1",
      kind: "multiple-choice",
      prompt: "Jaka jest złożoność dostępu do elementu listy po indeksie `xs[i]`?",
      options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
      answerIndex: 0,
    },
    {
      id: "dsa-L01-E2",
      kind: "multiple-choice",
      prompt: "Jaka jest złożoność `x in lista` dla listy Python?",
      options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
      answerIndex: 2,
    },
    {
      id: "dsa-L01-E3",
      kind: "multiple-choice",
      prompt: "A `x in set`?",
      options: ["O(1) średnio", "O(log n)", "O(n)", "O(n²)"],
      answerIndex: 0,
    },
    {
      id: "dsa-L01-E4",
      kind: "match-pairs",
      prompt: "Dopasuj algorytm do złożoności.",
      pairs: [
        { left: "binary search", right: "O(log n)" },
        { left: "merge sort", right: "O(n log n)" },
        { left: "bubble sort", right: "O(n²)" },
        { left: "hash lookup", right: "O(1)" },
      ],
    },
    {
      id: "dsa-L01-E5",
      kind: "multiple-choice",
      prompt: "Pętla `for i in xs: for j in xs: print(i+j)` gdzie `len(xs)=n` ma złożoność:",
      options: ["O(n)", "O(n log n)", "O(n²)", "O(2ⁿ)"],
      answerIndex: 2,
    },
  ],
};
