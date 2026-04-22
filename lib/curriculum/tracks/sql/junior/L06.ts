import type { Lesson } from "@/lib/curriculum/types";

export const L06: Lesson = {
  id: "sql-junior-L06",
  track: "sql",
  level: "junior",
  order: 6,
  title: "NULL — obsługa brakujących danych",
  theory: `NULL oznacza brak wartości — nie jest zerem ani pustym tekstem.\n\n**Pułapka:** \`NULL = NULL\` nie daje TRUE, lecz NULL. Dlatego do sprawdzania NULL używasz:\n\n- \`IS NULL\` — wartość jest NULL\n- \`IS NOT NULL\` — wartość nie jest NULL\n\n**COALESCE(a, b, c)** — zwraca pierwszy argument, który nie jest NULL. Przydatne do podawania wartości domyślnej:\n\`\`\`sql\nSELECT COALESCE(phone, 'brak') FROM contacts\n\`\`\``,
  gotcha: "`WHERE col = NULL` zawsze zwraca zero wierszy! Używaj `IS NULL`.",
  exercises: [
    {
      id: "sql-L06-E1",
      kind: "multiple-choice",
      prompt: "Które zapytanie poprawnie znajdzie wiersze, gdzie `email` jest NULL?",
      options: [
        "WHERE email = NULL",
        "WHERE email == NULL",
        "WHERE email IS NULL",
        "WHERE email EQUALS NULL",
      ],
      answerIndex: 2,
    },
    {
      id: "sql-L06-E2",
      kind: "sql-query",
      prompt:
        "Pobierz `name` użytkowników, dla których `email` jest NULL. Wynik: 2 wiersze (Bob, Dave).",
      schema:
        "CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, email TEXT); INSERT INTO users VALUES (1, 'Alice', 'alice@ex.com'), (2, 'Bob', NULL), (3, 'Carol', 'carol@ex.com'), (4, 'Dave', NULL);",
      starterQuery: "SELECT name FROM users WHERE ",
      expected: [["Bob"], ["Dave"]],
      expectedColumns: ["name"],
    },
    {
      id: "sql-L06-E3",
      kind: "fill-blank",
      prompt:
        "Uzupełnij zapytanie tak, żeby zwracało tylko użytkowników, którzy MAJĄ adres email (nie jest NULL).",
      template: "SELECT name FROM users WHERE email ___ ___",
      answer: "IS NOT NULL",
    },
    {
      id: "sql-L06-E4",
      kind: "sql-query",
      prompt:
        "Pobierz `name` i wynik `COALESCE(email, 'brak')` jako kolumnę `email_or_default`. Wynik: 4 wiersze — brakujące emaile zastąpione tekstem `'brak'`.",
      schema:
        "CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, email TEXT); INSERT INTO users VALUES (1, 'Alice', 'alice@ex.com'), (2, 'Bob', NULL), (3, 'Carol', 'carol@ex.com'), (4, 'Dave', NULL);",
      starterQuery: "SELECT name, COALESCE(",
      expected: [
        ["Alice", "alice@ex.com"],
        ["Bob", "brak"],
        ["Carol", "carol@ex.com"],
        ["Dave", "brak"],
      ],
      expectedColumns: ["name", "email_or_default"],
    },
    {
      id: "sql-L06-E5",
      kind: "multiple-choice",
      prompt: "Co zwróci wyrażenie `NULL = NULL` w SQL?",
      options: [
        "TRUE",
        "FALSE",
        "NULL",
        "Błąd składniowy",
      ],
      answerIndex: 2,
      explanation:
        "NULL = NULL daje NULL (nieznane). Dlatego nie możesz porównywać NULL za pomocą =.",
    },
    {
      id: "sql-L06-E6",
      kind: "sql-query",
      prompt:
        "Pobierz `name` i `score` z tabeli `results`, gdzie `score` IS NOT NULL. Wynik: 3 wiersze.",
      schema:
        "CREATE TABLE results (id INTEGER PRIMARY KEY, name TEXT, score INTEGER); INSERT INTO results VALUES (1, 'Alice', 88), (2, 'Bob', NULL), (3, 'Carol', 72), (4, 'Dave', NULL), (5, 'Eve', 95);",
      starterQuery: "SELECT name, score FROM results WHERE ",
      expected: [
        ["Alice", 88],
        ["Carol", 72],
        ["Eve", 95],
      ],
      expectedColumns: ["name", "score"],
    },
  ],
};
