import type { Lesson } from "@/lib/curriculum/types";

export const L05: Lesson = {
  id: "sql-junior-L05",
  track: "sql",
  level: "junior",
  order: 5,
  title: "IN, NOT IN, BETWEEN",
  theory: `Trzy wygodne skróty dla list i zakresów:\n\n- \`IN (v1, v2, v3)\` — wartość należy do listy (odpowiednik wielu OR)\n- \`NOT IN (...)\` — wartość nie należy do listy\n- \`BETWEEN x AND y\` — wartość w przedziale domkniętym (≥ x i ≤ y)\n\nUwaga: \`BETWEEN\` działa też dla tekstów (leksykograficznie) i dat w formacie ISO 8601.`,
  exercises: [
    {
      id: "sql-L05-E1",
      kind: "multiple-choice",
      prompt:
        "Które zapytanie jest równoważne `WHERE country = 'PL' OR country = 'DE' OR country = 'UK'`?",
      options: [
        "WHERE country IN ['PL', 'DE', 'UK']",
        "WHERE country IN ('PL', 'DE', 'UK')",
        "WHERE country CONTAINS ('PL', 'DE', 'UK')",
        "WHERE country BETWEEN 'PL' AND 'UK'",
      ],
      answerIndex: 1,
    },
    {
      id: "sql-L05-E2",
      kind: "sql-query",
      prompt:
        "Pobierz `name` i `country` użytkowników z krajów `'PL'` lub `'UK'`. Użyj IN. Wynik: 3 wiersze.",
      schema:
        "CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, country TEXT); INSERT INTO users VALUES (1, 'Alice', 'PL'), (2, 'Bob', 'DE'), (3, 'Carol', 'PL'), (4, 'Dave', 'UK'), (5, 'Eve', 'DE');",
      starterQuery: "SELECT name, country FROM users WHERE ",
      expected: [
        ["Alice", "PL"],
        ["Carol", "PL"],
        ["Dave", "UK"],
      ],
      expectedColumns: ["name", "country"],
    },
    {
      id: "sql-L05-E3",
      kind: "fill-blank",
      prompt:
        "Uzupełnij zapytanie tak, żeby zwracało produkty, których cena jest w zakresie od 50 do 200 (włącznie).",
      template: "SELECT name FROM products WHERE price ___ 50 AND 200",
      answer: "BETWEEN",
    },
    {
      id: "sql-L05-E4",
      kind: "sql-query",
      prompt:
        "Pobierz `name` i `price` produktów, których cena mieści się w przedziale 50–300 (włącznie, użyj BETWEEN). Wynik: 3 wiersze (Mouse, Headphones, Microphone — ale sprawdź ceny poniżej).",
      schema:
        "CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, price REAL); INSERT INTO products VALUES (1, 'Keyboard', 120.0), (2, 'Mouse', 45.0), (3, 'Monitor', 650.0), (4, 'Headphones', 200.0), (5, 'Microphone', 90.0);",
      starterQuery: "SELECT name, price FROM products WHERE price BETWEEN ",
      expected: [
        ["Keyboard", 120.0],
        ["Headphones", 200.0],
        ["Microphone", 90.0],
      ],
      expectedColumns: ["name", "price"],
    },
    {
      id: "sql-L05-E5",
      kind: "sql-query",
      prompt:
        "Pobierz `name` użytkowników, którzy NIE są z krajów `'PL'` i `'DE'`. Użyj NOT IN. Wynik: 1 wiersz (Dave, UK).",
      schema:
        "CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, country TEXT); INSERT INTO users VALUES (1, 'Alice', 'PL'), (2, 'Bob', 'DE'), (3, 'Carol', 'PL'), (4, 'Dave', 'UK'), (5, 'Eve', 'DE');",
      starterQuery: "SELECT name FROM users WHERE country NOT IN ",
      expected: [["Dave"]],
      expectedColumns: ["name"],
    },
    {
      id: "sql-L05-E6",
      kind: "multiple-choice",
      prompt:
        "`BETWEEN 10 AND 20` — czy granice 10 i 20 są wliczone do zakresu?",
      options: [
        "Nie — zakres jest otwarty (11–19)",
        "Tylko dolna granica (10) jest wliczona",
        "Tak — zakres jest domknięty (10–20 włącznie)",
        "Zależy od bazy danych",
      ],
      answerIndex: 2,
    },
  ],
};
