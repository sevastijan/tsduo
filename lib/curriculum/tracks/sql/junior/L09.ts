import type { Lesson } from "@/lib/curriculum/types";

export const L09: Lesson = {
  id: "sql-junior-L09",
  track: "sql",
  level: "junior",
  order: 9,
  title: "DISTINCT — unikalne wartości",
  theory: `SELECT DISTINCT usuwa duplikaty z wyników.\n\n\`\`\`sql\nSELECT DISTINCT country FROM users\n-- każdy kraj pojawi się tylko raz\n\`\`\`\n\nPrzy wielu kolumnach DISTINCT działa na **kombinacji** wszystkich wybranych kolumn:\n\`\`\`sql\nSELECT DISTINCT country, department FROM employees\n-- unikalne pary (country, department)\n\`\`\``,
  exercises: [
    {
      id: "sql-L09-E1",
      kind: "multiple-choice",
      prompt:
        "Tabela `orders` ma 10 wierszy z kolumną `status` (wartości: 'pending', 'shipped', 'pending', 'delivered', 'shipped'...). Ile wierszy zwróci `SELECT DISTINCT status FROM orders`?",
      options: [
        "10 — DISTINCT nie zmienia liczby wierszy",
        "3 — tyle ile unikalnych wartości status",
        "1 — DISTINCT bierze tylko pierwszy wiersz",
        "Zależy od silnika",
      ],
      answerIndex: 1,
    },
    {
      id: "sql-L09-E2",
      kind: "sql-query",
      prompt:
        "Pobierz unikalne wartości kolumny `country` z tabeli `users`. Wynik: 3 wiersze (PL, DE, UK — kolejność dowolna).",
      schema:
        "CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, country TEXT); INSERT INTO users VALUES (1, 'Alice', 'PL'), (2, 'Bob', 'DE'), (3, 'Carol', 'PL'), (4, 'Dave', 'UK'), (5, 'Eve', 'DE');",
      starterQuery: "SELECT DISTINCT ",
      expected: [["PL"], ["DE"], ["UK"]],
      expectedColumns: ["country"],
    },
    {
      id: "sql-L09-E3",
      kind: "fill-blank",
      prompt:
        "Uzupełnij słowo kluczowe, żeby zapytanie zwracało każdy kraj tylko raz.",
      template: "SELECT ___ country FROM users",
      answer: "DISTINCT",
    },
    {
      id: "sql-L09-E4",
      kind: "sql-query",
      prompt:
        "Pobierz unikalne kombinacje (`country`, `department`) z tabeli `employees`. Wynik: 4 wiersze — unikalne pary.",
      schema:
        "CREATE TABLE employees (id INTEGER PRIMARY KEY, name TEXT, country TEXT, department TEXT); INSERT INTO employees VALUES (1, 'Anna', 'PL', 'IT'), (2, 'Bartek', 'PL', 'HR'), (3, 'Celina', 'DE', 'IT'), (4, 'Dawid', 'PL', 'IT'), (5, 'Eva', 'DE', 'HR');",
      starterQuery: "SELECT DISTINCT country, department FROM employees",
      expected: [
        ["PL", "IT"],
        ["PL", "HR"],
        ["DE", "IT"],
        ["DE", "HR"],
      ],
      expectedColumns: ["country", "department"],
    },
    {
      id: "sql-L09-E5",
      kind: "multiple-choice",
      prompt:
        "Masz: `SELECT DISTINCT a, b FROM t`. Tabela ma wiersze: (1,X), (1,Y), (1,X), (2,X). Ile wierszy zwróci zapytanie?",
      options: [
        "2 — unikalne wartości a",
        "3 — unikalne kombinacje (a,b): (1,X), (1,Y), (2,X)",
        "4 — wszystkie wiersze",
        "1 — bo DISTINCT bierze tylko pierwsze wystąpienie",
      ],
      answerIndex: 1,
    },
    {
      id: "sql-L09-E6",
      kind: "sql-query",
      prompt:
        "Policz ile jest unikalnych krajów w tabeli `users`. Użyj `COUNT(DISTINCT country)`. Wynik: 1 wiersz z wartością 3.",
      schema:
        "CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, country TEXT); INSERT INTO users VALUES (1, 'Alice', 'PL'), (2, 'Bob', 'DE'), (3, 'Carol', 'PL'), (4, 'Dave', 'UK'), (5, 'Eve', 'DE');",
      starterQuery: "SELECT COUNT(DISTINCT country) AS unique_countries FROM users",
      expected: [[3]],
      expectedColumns: ["unique_countries"],
    },
  ],
};
