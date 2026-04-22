import type { Lesson } from "@/lib/curriculum/types";

export const L08: Lesson = {
  id: "sql-junior-L08",
  track: "sql",
  level: "junior",
  order: 8,
  title: "LIMIT i OFFSET — stronicowanie",
  theory: `LIMIT ogranicza liczbę zwracanych wierszy. OFFSET pomija pierwsze N wierszy.\n\n\`\`\`sql\nSELECT * FROM products ORDER BY price ASC LIMIT 3\n-- pierwsze 3 najtańsze produkty\n\nSELECT * FROM products ORDER BY price ASC LIMIT 3 OFFSET 3\n-- produkty 4–6 (strona 2 przy 3 wierszach na stronę)\n\`\`\`\n\n**Ważne:** Bez ORDER BY kolejność jest nieokreślona — LIMIT bez ORDER BY da losowe wiersze. Zawsze sortuj przed stronnicowaniem.`,
  exercises: [
    {
      id: "sql-L08-E1",
      kind: "multiple-choice",
      prompt: "Ile wierszy zwróci `SELECT * FROM t LIMIT 5` jeśli tabela ma 3 wiersze?",
      options: [
        "5 — uzupełni brakujące NULLami",
        "0 — błąd, LIMIT > liczba wierszy",
        "3 — LIMIT ogranicza do maximum, nie wymaga minimum",
        "Nieokreślone",
      ],
      answerIndex: 2,
    },
    {
      id: "sql-L08-E2",
      kind: "sql-query",
      prompt:
        "Pobierz `name` i `price` 2 najtańszych produktów (sortuj po `price` ASC, ogranicz do 2). Wynik: 2 wiersze: Mouse(45), Microphone(90).",
      schema:
        "CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, price REAL); INSERT INTO products VALUES (1, 'Keyboard', 120.0), (2, 'Mouse', 45.0), (3, 'Monitor', 650.0), (4, 'Headphones', 200.0), (5, 'Microphone', 90.0);",
      starterQuery: "SELECT name, price FROM products ORDER BY price ASC LIMIT ",
      expected: [
        ["Mouse", 45.0],
        ["Microphone", 90.0],
      ],
      expectedColumns: ["name", "price"],
      orderMatters: true,
    },
    {
      id: "sql-L08-E3",
      kind: "fill-blank",
      prompt:
        "Uzupełnij zapytanie tak, żeby pobrało wiersze 4–5 (pominąć pierwsze 3, pobrać 2 następne).",
      template: "SELECT * FROM products ORDER BY id ASC LIMIT 2 ___ 3",
      answer: "OFFSET",
    },
    {
      id: "sql-L08-E4",
      kind: "sql-query",
      prompt:
        "Pobierz `name` produktów posortowanych po `price` ASC, pomiń 2 najtańsze (OFFSET 2), weź kolejne 2. Wynik: 2 wiersze: Keyboard(120), Headphones(200).",
      schema:
        "CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, price REAL); INSERT INTO products VALUES (1, 'Keyboard', 120.0), (2, 'Mouse', 45.0), (3, 'Monitor', 650.0), (4, 'Headphones', 200.0), (5, 'Microphone', 90.0);",
      starterQuery: "SELECT name FROM products ORDER BY price ASC LIMIT 2 OFFSET ",
      expected: [["Keyboard"], ["Headphones"]],
      expectedColumns: ["name"],
      orderMatters: true,
    },
    {
      id: "sql-L08-E5",
      kind: "multiple-choice",
      prompt:
        "Chcesz wyświetlić 3. stronę wyników, gdzie każda strona ma 10 wierszy. Jaka powinna być wartość OFFSET?",
      options: [
        "OFFSET 10",
        "OFFSET 20",
        "OFFSET 30",
        "OFFSET 3",
      ],
      answerIndex: 1,
      explanation:
        "Strona 1: OFFSET 0. Strona 2: OFFSET 10. Strona 3: OFFSET 20 (skip 2*10 = 20 wierszy).",
    },
    {
      id: "sql-L08-E6",
      kind: "sql-query",
      prompt:
        "Pobierz `name` najdroższego produktu (1 wiersz). Sortuj po `price` DESC, ogranicz do 1.",
      schema:
        "CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, price REAL); INSERT INTO products VALUES (1, 'Keyboard', 120.0), (2, 'Mouse', 45.0), (3, 'Monitor', 650.0), (4, 'Headphones', 200.0), (5, 'Microphone', 90.0);",
      starterQuery: "SELECT name FROM products ORDER BY price DESC LIMIT ",
      expected: [["Monitor"]],
      expectedColumns: ["name"],
      orderMatters: true,
    },
  ],
};
