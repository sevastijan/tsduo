import type { Lesson } from "@/lib/curriculum/types";

export const L11: Lesson = {
  id: "sql-junior-L11",
  track: "sql",
  level: "junior",
  order: 11,
  title: "GROUP BY i HAVING",
  theory: `GROUP BY grupuje wiersze o tej samej wartości i pozwala zastosować agregat do każdej grupy osobno:\n\n\`\`\`sql\nSELECT department, COUNT(*) AS count\nFROM employees\nGROUP BY department\n\`\`\`\n\n**WHERE vs HAVING:**\n- \`WHERE\` filtruje wiersze **przed** grupowaniem\n- \`HAVING\` filtruje grupy **po** grupowaniu (może używać agregatów)\n\n\`\`\`sql\nHAVING COUNT(*) > 2   -- zostaw tylko grupy z > 2 wierszami\n\`\`\``,
  exercises: [
    {
      id: "sql-L11-E1",
      kind: "multiple-choice",
      prompt:
        "Czym różni się HAVING od WHERE?",
      options: [
        "WHERE działa po GROUP BY, HAVING przed GROUP BY",
        "HAVING działa po GROUP BY i może filtrować agregaty; WHERE działa przed GROUP BY",
        "Są identyczne — HAVING to alias WHERE",
        "HAVING działa tylko z COUNT, WHERE z pozostałymi agregatatami",
      ],
      answerIndex: 1,
    },
    {
      id: "sql-L11-E2",
      kind: "sql-query",
      prompt:
        "Policz liczbę pracowników w każdym dziale (`department`). Zwróć kolumny `department` i `cnt`. Wynik: 3 wiersze (IT→2, HR→2, Finance→1 — kolejność dowolna).",
      schema:
        "CREATE TABLE employees (id INTEGER PRIMARY KEY, name TEXT, department TEXT, salary REAL); INSERT INTO employees VALUES (1, 'Anna', 'IT', 2500), (2, 'Bartek', 'HR', 1800), (3, 'Celina', 'IT', 3500), (4, 'Dawid', 'Finance', 4000), (5, 'Eva', 'HR', 2200);",
      starterQuery: "SELECT department, COUNT(*) AS cnt FROM employees GROUP BY ",
      expected: [
        ["IT", 2],
        ["HR", 2],
        ["Finance", 1],
      ],
      expectedColumns: ["department", "cnt"],
    },
    {
      id: "sql-L11-E3",
      kind: "fill-blank",
      prompt:
        "Uzupełnij klauzulę, żeby zapytanie zwracało tylko działy, w których średnie wynagrodzenie przekracza 2000.",
      template: "SELECT department, AVG(salary) FROM employees GROUP BY department ___ AVG(salary) > 2000",
      answer: "HAVING",
    },
    {
      id: "sql-L11-E4",
      kind: "sql-query",
      prompt:
        "Policz zamówienia (`COUNT(*)` jako `order_count`) na każdy produkt (`product`). Zwróć tylko produkty z więcej niż 1 zamówieniem. Wynik: 2 wiersze.",
      schema:
        "CREATE TABLE orders (id INTEGER PRIMARY KEY, product TEXT, qty INTEGER); INSERT INTO orders VALUES (1, 'Keyboard', 2), (2, 'Mouse', 1), (3, 'Keyboard', 1), (4, 'Monitor', 3), (5, 'Mouse', 2), (6, 'Keyboard', 1);",
      starterQuery: "SELECT product, COUNT(*) AS order_count FROM orders GROUP BY product HAVING ",
      expected: [
        ["Keyboard", 3],
        ["Mouse", 2],
      ],
      expectedColumns: ["product", "order_count"],
    },
    {
      id: "sql-L11-E5",
      kind: "sql-query",
      prompt:
        "Oblicz sumę `qty` (`SUM(qty)` jako `total_qty`) dla każdego produktu. Zwróć wszystkie produkty. Wynik: 4 wiersze.",
      schema:
        "CREATE TABLE orders (id INTEGER PRIMARY KEY, product TEXT, qty INTEGER); INSERT INTO orders VALUES (1, 'Keyboard', 2), (2, 'Mouse', 1), (3, 'Keyboard', 1), (4, 'Monitor', 3), (5, 'Mouse', 2), (6, 'Keyboard', 1);",
      starterQuery: "SELECT product, SUM(qty) AS total_qty FROM orders GROUP BY ",
      expected: [
        ["Keyboard", 4],
        ["Mouse", 3],
        ["Monitor", 3],
      ],
      expectedColumns: ["product", "total_qty"],
    },
    {
      id: "sql-L11-E6",
      kind: "multiple-choice",
      prompt:
        "Czy można użyć aliasu kolumny agregatowej (np. `AS cnt`) w klauzuli HAVING?",
      options: [
        "Tak — `HAVING cnt > 2` zadziała w każdej bazie",
        "Nie w standardowym SQL — trzeba powtórzyć wyrażenie: `HAVING COUNT(*) > 2`",
        "Tylko w MySQL",
        "Tylko gdy alias jest jednym słowem",
      ],
      answerIndex: 1,
      explanation:
        "Standard SQL nie pozwala na użycie aliasów SELECT w HAVING. SQLite akceptuje aliasy w HAVING, ale dla przenośności kodu lepiej powtórzyć wyrażenie.",
    },
  ],
};
