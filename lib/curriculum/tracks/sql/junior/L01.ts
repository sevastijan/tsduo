import type { Lesson } from "@/lib/curriculum/types";

export const L01: Lesson = {
  id: "sql-junior-L01",
  track: "sql",
  level: "junior",
  order: 1,
  title: "SELECT — podstawy",
  theory: `SELECT to fundament SQL-a. Pobierasz nim dane z tabeli.\n\nSkładnia: \`SELECT kolumny FROM tabela\`. Gwiazdka \`*\` oznacza wszystkie kolumny. Alias (\`AS\`) nadaje kolumnie nową nazwę w wyniku zapytania — oryginalny wiersz w bazie pozostaje niezmieniony.`,
  exercises: [
    {
      id: "sql-L01-E1",
      kind: "multiple-choice",
      prompt: "Które zapytanie pobiera wszystkie kolumny i wiersze z tabeli `users`?",
      options: [
        "GET * FROM users",
        "SELECT * FROM users",
        "FROM users SELECT *",
        "SELECT users.*",
      ],
      answerIndex: 1,
    },
    {
      id: "sql-L01-E2",
      kind: "sql-query",
      prompt:
        "Pobierz kolumnę `name` ze wszystkich wierszy tabeli `users`. Wynik powinien zawierać 3 wiersze z kolumną `name`.",
      schema:
        "CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, country TEXT); INSERT INTO users VALUES (1, 'Alice', 'PL'), (2, 'Bob', 'DE'), (3, 'Carol', 'PL');",
      starterQuery: "SELECT ",
      expected: [["Alice"], ["Bob"], ["Carol"]],
      expectedColumns: ["name"],
    },
    {
      id: "sql-L01-E3",
      kind: "fill-blank",
      prompt:
        "Uzupełnij zapytanie tak, żeby kolumna `name` miała alias `username` w wynikach.",
      template: "SELECT name ___ username FROM users",
      answer: "AS",
    },
    {
      id: "sql-L01-E4",
      kind: "sql-query",
      prompt:
        "Pobierz kolumnę `id` oraz kolumnę `name` z aliasem `username` (w tej kolejności). Wynik: 2 wiersze, kolumny `id` i `username`.",
      schema:
        "CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT); INSERT INTO users VALUES (1, 'Alice'), (2, 'Bob');",
      starterQuery: "SELECT ",
      expected: [
        [1, "Alice"],
        [2, "Bob"],
      ],
      expectedColumns: ["id", "username"],
    },
    {
      id: "sql-L01-E5",
      kind: "multiple-choice",
      prompt:
        "Czy słowa kluczowe SQL (`SELECT`, `FROM`, `WHERE`) są case-sensitive?",
      options: [
        "Tak — muszą być wielkimi literami",
        "Tak — muszą być małymi literami",
        "Nie — są case-insensitive (konwencja: wielkie litery)",
        "Zależy wyłącznie od wersji SQLite",
      ],
      answerIndex: 2,
    },
    {
      id: "sql-L01-E6",
      kind: "sql-query",
      prompt:
        "Pobierz wszystkie kolumny (`*`) z tabeli `products`. Wynik: 3 wiersze z kolumnami `id`, `name`, `price`.",
      schema:
        "CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, price REAL); INSERT INTO products VALUES (1, 'Keyboard', 120.0), (2, 'Mouse', 45.0), (3, 'Monitor', 650.0);",
      starterQuery: "SELECT ",
      expected: [
        [1, "Keyboard", 120.0],
        [2, "Mouse", 45.0],
        [3, "Monitor", 650.0],
      ],
      expectedColumns: ["id", "name", "price"],
    },
  ],
};
