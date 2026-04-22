import type { Lesson } from "@/lib/curriculum/types";

export const L02: Lesson = {
  id: "sql-junior-L02",
  track: "sql",
  level: "junior",
  order: 2,
  title: "WHERE — proste warunki",
  theory: `Klauzula WHERE filtruje wiersze. Porównujesz wartości operatorami:\n\n- \`=\` równy\n- \`!=\` lub \`<>\` różny\n- \`<\`, \`>\`, \`<=\`, \`>=\` porównania numeryczne\n\nTylko wiersze spełniające warunek trafiają do wyniku.`,
  exercises: [
    {
      id: "sql-L02-E1",
      kind: "multiple-choice",
      prompt:
        "Które zapytanie zwróci tylko użytkowników z kraju `'PL'`?",
      options: [
        "SELECT * FROM users FILTER country = 'PL'",
        "SELECT * FROM users WHERE country = 'PL'",
        "SELECT * FROM users HAVING country = 'PL'",
        "SELECT * FROM users IF country = 'PL'",
      ],
      answerIndex: 1,
    },
    {
      id: "sql-L02-E2",
      kind: "sql-query",
      prompt:
        "Pobierz wszystkie kolumny z tabeli `employees`, gdzie `salary` jest większe niż 3000. Wynik: 2 wiersze.",
      schema:
        "CREATE TABLE employees (id INTEGER PRIMARY KEY, name TEXT, salary REAL); INSERT INTO employees VALUES (1, 'Anna', 2500), (2, 'Bartek', 4000), (3, 'Celina', 3500), (4, 'Dawid', 2800);",
      starterQuery: "SELECT * FROM employees WHERE ",
      expected: [
        [2, "Bartek", 4000],
        [3, "Celina", 3500],
      ],
      expectedColumns: ["id", "name", "salary"],
    },
    {
      id: "sql-L02-E3",
      kind: "fill-blank",
      prompt:
        "Uzupełnij operator, żeby zapytanie zwracało pracowników, których `salary` jest różne od 3000.",
      template: "SELECT * FROM employees WHERE salary ___ 3000",
      answer: "!=",
    },
    {
      id: "sql-L02-E4",
      kind: "sql-query",
      prompt:
        "Pobierz `name` pracowników, których `salary` jest mniejsze lub równe 2800. Wynik: 2 wiersze, kolumna `name`.",
      schema:
        "CREATE TABLE employees (id INTEGER PRIMARY KEY, name TEXT, salary REAL); INSERT INTO employees VALUES (1, 'Anna', 2500), (2, 'Bartek', 4000), (3, 'Celina', 3500), (4, 'Dawid', 2800);",
      starterQuery: "SELECT name FROM employees WHERE ",
      expected: [["Anna"], ["Dawid"]],
      expectedColumns: ["name"],
    },
    {
      id: "sql-L02-E5",
      kind: "multiple-choice",
      prompt:
        "Co zwróci zapytanie `SELECT * FROM products WHERE price <> 45`? Tabela ma ceny: 120, 45, 650.",
      options: [
        "Tylko wiersz z ceną 45",
        "Wiersze z cenami 120 i 650",
        "Wszystkie wiersze",
        "Żaden wiersz",
      ],
      answerIndex: 1,
    },
    {
      id: "sql-L02-E6",
      kind: "sql-query",
      prompt:
        "Pobierz `name` i `salary` pracowników, gdzie `salary` jest dokładnie równe 4000. Wynik: 1 wiersz.",
      schema:
        "CREATE TABLE employees (id INTEGER PRIMARY KEY, name TEXT, salary REAL); INSERT INTO employees VALUES (1, 'Anna', 2500), (2, 'Bartek', 4000), (3, 'Celina', 3500), (4, 'Dawid', 2800);",
      starterQuery: "SELECT name, salary FROM employees WHERE ",
      expected: [["Bartek", 4000]],
      expectedColumns: ["name", "salary"],
    },
  ],
};
