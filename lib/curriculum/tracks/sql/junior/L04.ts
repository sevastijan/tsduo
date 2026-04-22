import type { Lesson } from "@/lib/curriculum/types";

export const L04: Lesson = {
  id: "sql-junior-L04",
  track: "sql",
  level: "junior",
  order: 4,
  title: "LIKE — dopasowanie wzorców",
  theory: `LIKE pozwala szukać według wzorca tekstowego:\n\n- \`%\` — dowolna liczba dowolnych znaków (też zero)\n- \`_\` — dokładnie jeden dowolny znak\n\nPrzykłady:\n- \`LIKE 'A%'\` — zaczyna się na A\n- \`LIKE '%ski'\` — kończy się na "ski"\n- \`LIKE '_ar%'\` — drugi i trzeci znak to "ar"\n\nW SQLite LIKE jest domyślnie **case-insensitive** dla liter ASCII.`,
  exercises: [
    {
      id: "sql-L04-E1",
      kind: "multiple-choice",
      prompt: "Co oznacza `%` w SQLite LIKE?",
      options: [
        "Dokładnie jeden dowolny znak",
        "Dowolna liczba dowolnych znaków (włącznie z zerową)",
        "Tylko litery (bez cyfr)",
        "Koniec ciągu znaków",
      ],
      answerIndex: 1,
    },
    {
      id: "sql-L04-E2",
      kind: "sql-query",
      prompt:
        "Pobierz `name` wszystkich produktów, których nazwa zaczyna się na `'M'`. Wynik: 2 wiersze.",
      schema:
        "CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, price REAL); INSERT INTO products VALUES (1, 'Keyboard', 120.0), (2, 'Mouse', 45.0), (3, 'Monitor', 650.0), (4, 'Headphones', 200.0), (5, 'Microphone', 90.0);",
      starterQuery: "SELECT name FROM products WHERE name LIKE ",
      expected: [["Mouse"], ["Monitor"], ["Microphone"]],
      expectedColumns: ["name"],
    },
    {
      id: "sql-L04-E3",
      kind: "fill-blank",
      prompt:
        "Uzupełnij wzorzec LIKE, który znajdzie produkty zawierające literę `'e'` gdziekolwiek w nazwie.",
      template: "SELECT name FROM products WHERE name LIKE ___",
      answer: "'%e%'",
    },
    {
      id: "sql-L04-E4",
      kind: "sql-query",
      prompt:
        "Pobierz `name` produktów, których nazwa kończy się na `'e'`. Wynik: 2 wiersze (Mouse, Microphone).",
      schema:
        "CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, price REAL); INSERT INTO products VALUES (1, 'Keyboard', 120.0), (2, 'Mouse', 45.0), (3, 'Monitor', 650.0), (4, 'Headphones', 200.0), (5, 'Microphone', 90.0);",
      starterQuery: "SELECT name FROM products WHERE ",
      expected: [["Mouse"], ["Microphone"]],
      expectedColumns: ["name"],
    },
    {
      id: "sql-L04-E5",
      kind: "multiple-choice",
      prompt:
        "Wzorzec `LIKE 'M___e'` pasuje do których nazw? (każda `_` to jeden znak)",
      options: [
        "Mouse (5 liter: M-o-u-s-e) — tak",
        "Monitor — tak (7 liter)",
        "Me — tak (2 litery)",
        "Mouse i Monitor — oba pasują",
      ],
      answerIndex: 0,
      explanation:
        "'M___e' wymaga dokładnie 5 znaków: M + 3 dowolne + e. Mouse ma 5 liter i pasuje. Monitor ma 7 — nie pasuje.",
    },
    {
      id: "sql-L04-E6",
      kind: "sql-query",
      prompt:
        "Pobierz `name` użytkowników, których imię ma dokładnie 4 znaki (użyj czterech `_`). Wynik: 2 wiersze (Dave, Klara — oba mają 4 litery... nie, sprawdź dane).\n\nTabela: Alice(5), Bob(3), Dave(4), Ola(3), Zofia(5).\nWynik: 1 wiersz (Dave).",
      schema:
        "CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT); INSERT INTO users VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Dave'), (4, 'Ola'), (5, 'Zofia');",
      starterQuery: "SELECT name FROM users WHERE name LIKE ",
      expected: [["Dave"]],
      expectedColumns: ["name"],
    },
  ],
};
