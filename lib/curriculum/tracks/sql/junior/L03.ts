import type { Lesson } from "@/lib/curriculum/types";

export const L03: Lesson = {
  id: "sql-junior-L03",
  track: "sql",
  level: "junior",
  order: 3,
  title: "WHERE — AND, OR, NOT",
  theory: `Możesz łączyć warunki:\n\n- \`AND\` — oba muszą być prawdziwe\n- \`OR\` — przynajmniej jeden musi być prawdziwy\n- \`NOT\` — negacja warunku\n\n**Ważna kolejność:** \`NOT\` ma najwyższy priorytet, potem \`AND\`, potem \`OR\`. Używaj nawiasów, żeby nie zgadywać.`,
  exercises: [
    {
      id: "sql-L03-E1",
      kind: "multiple-choice",
      prompt:
        "Ile wierszy zwróci `SELECT * FROM t WHERE a = 1 OR b = 2 AND c = 3`? Tabelka: (a=1,b=1,c=1), (a=0,b=2,c=3), (a=0,b=2,c=9).",
      options: [
        "0 — żaden nie spełnia wszystkich trzech",
        "1 — tylko (a=0, b=2, c=3)",
        "2 — (a=1,b=1,c=1) i (a=0,b=2,c=3)",
        "3 — wszystkie",
      ],
      answerIndex: 2,
      explanation:
        "AND ma wyższy priorytet niż OR. Zapytanie oceniane jest jako: a=1 OR (b=2 AND c=3). Wiersz 1 spełnia a=1. Wiersz 2 spełnia b=2 AND c=3. Wiersz 3 nie spełnia nic.",
    },
    {
      id: "sql-L03-E2",
      kind: "sql-query",
      prompt:
        "Pobierz `name` pracowników, gdzie `salary` > 2000 AND `department` = 'IT'. Wynik: 2 wiersze.",
      schema:
        "CREATE TABLE employees (id INTEGER PRIMARY KEY, name TEXT, salary REAL, department TEXT); INSERT INTO employees VALUES (1, 'Anna', 2500, 'IT'), (2, 'Bartek', 1800, 'IT'), (3, 'Celina', 3500, 'HR'), (4, 'Dawid', 4000, 'IT');",
      starterQuery: "SELECT name FROM employees WHERE ",
      expected: [["Anna"], ["Dawid"]],
      expectedColumns: ["name"],
    },
    {
      id: "sql-L03-E3",
      kind: "fill-blank",
      prompt:
        "Uzupełnij zapytanie tak, żeby zwracało pracowników z IT lub HR (wstaw słowo kluczowe).",
      template: "SELECT * FROM employees WHERE department = 'IT' ___ department = 'HR'",
      answer: "OR",
    },
    {
      id: "sql-L03-E4",
      kind: "sql-query",
      prompt:
        "Pobierz `name` pracowników, którzy NIE są w dziale `'HR'`. Użyj `NOT`. Wynik: 3 wiersze.",
      schema:
        "CREATE TABLE employees (id INTEGER PRIMARY KEY, name TEXT, salary REAL, department TEXT); INSERT INTO employees VALUES (1, 'Anna', 2500, 'IT'), (2, 'Bartek', 1800, 'IT'), (3, 'Celina', 3500, 'HR'), (4, 'Dawid', 4000, 'IT');",
      starterQuery: "SELECT name FROM employees WHERE NOT ",
      expected: [["Anna"], ["Bartek"], ["Dawid"]],
      expectedColumns: ["name"],
    },
    {
      id: "sql-L03-E5",
      kind: "reorder",
      prompt:
        "Ułóż poprawne zapytanie: wybierz pracowników z IT o zarobkach > 3000.",
      items: [
        "SELECT * FROM employees",
        "WHERE",
        "department = 'IT'",
        "AND",
        "salary > 3000",
      ],
    },
    {
      id: "sql-L03-E6",
      kind: "sql-query",
      prompt:
        "Pobierz `name` i `salary` pracowników, gdzie (`department` = 'IT' AND `salary` >= 2500) OR `salary` > 3000. Wynik: 3 wiersze (Anna, Celina, Dawid).",
      schema:
        "CREATE TABLE employees (id INTEGER PRIMARY KEY, name TEXT, salary REAL, department TEXT); INSERT INTO employees VALUES (1, 'Anna', 2500, 'IT'), (2, 'Bartek', 1800, 'IT'), (3, 'Celina', 3500, 'HR'), (4, 'Dawid', 4000, 'IT');",
      starterQuery: "SELECT name, salary FROM employees WHERE ",
      expected: [
        ["Anna", 2500],
        ["Celina", 3500],
        ["Dawid", 4000],
      ],
      expectedColumns: ["name", "salary"],
    },
  ],
};
