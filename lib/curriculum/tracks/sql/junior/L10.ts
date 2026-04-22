import type { Lesson } from "@/lib/curriculum/types";

export const L10: Lesson = {
  id: "sql-junior-L10",
  track: "sql",
  level: "junior",
  order: 10,
  title: "Agregaty: COUNT, SUM, AVG, MIN, MAX",
  theory: `Funkcje agregujące obliczają wartość z wielu wierszy i zwracają jeden wynik:\n\n- \`COUNT(*)\` — liczba wszystkich wierszy (wlicza NULL)\n- \`COUNT(col)\` — liczba wartości non-NULL w kolumnie\n- \`SUM(col)\` — suma\n- \`AVG(col)\` — średnia (ignoruje NULL)\n- \`MIN(col)\` / \`MAX(col)\` — minimum / maksimum\n\n\`\`\`sql\nSELECT COUNT(*), AVG(salary), MAX(salary) FROM employees\n\`\`\``,
  exercises: [
    {
      id: "sql-L10-E1",
      kind: "multiple-choice",
      prompt:
        "Tabela `scores` ma wiersze: (10), (NULL), (20), (NULL), (30). Jaka jest różnica między `COUNT(*)` a `COUNT(score)`?",
      options: [
        "Żadna — oba zwrócą 5",
        "COUNT(*) = 5, COUNT(score) = 3 (ignoruje NULL)",
        "COUNT(*) = 3, COUNT(score) = 5",
        "Oba zwrócą 3",
      ],
      answerIndex: 1,
    },
    {
      id: "sql-L10-E2",
      kind: "sql-query",
      prompt:
        "Policz wszystkie wiersze w tabeli `orders` używając `COUNT(*)`. Wynik: 1 wiersz z wartością 5.",
      schema:
        "CREATE TABLE orders (id INTEGER PRIMARY KEY, product TEXT, qty INTEGER); INSERT INTO orders VALUES (1, 'Keyboard', 2), (2, 'Mouse', 1), (3, 'Monitor', 1), (4, 'Headphones', 3), (5, 'Webcam', 2);",
      starterQuery: "SELECT COUNT(*) AS total_orders FROM orders",
      expected: [[5]],
      expectedColumns: ["total_orders"],
    },
    {
      id: "sql-L10-E3",
      kind: "fill-blank",
      prompt:
        "Uzupełnij zapytanie tak, żeby obliczyło sumę kolumny `qty` z tabeli `orders`.",
      template: "SELECT ___(qty) AS total_qty FROM orders",
      answer: "SUM",
    },
    {
      id: "sql-L10-E4",
      kind: "sql-query",
      prompt:
        "Oblicz średnią (`AVG`) wartość kolumny `salary` jako `avg_salary` oraz maksimum (`MAX`) jako `max_salary`. Wynik: 1 wiersz.",
      schema:
        "CREATE TABLE employees (id INTEGER PRIMARY KEY, name TEXT, salary REAL); INSERT INTO employees VALUES (1, 'Anna', 2500), (2, 'Bartek', 1800), (3, 'Celina', 3500), (4, 'Dawid', 4000);",
      starterQuery: "SELECT AVG(salary) AS avg_salary, MAX(salary) AS max_salary FROM employees",
      expected: [[2950.0, 4000.0]],
      expectedColumns: ["avg_salary", "max_salary"],
    },
    {
      id: "sql-L10-E5",
      kind: "sql-query",
      prompt:
        "Pobierz minimalną (`MIN`) cenę jako `min_price` i maksymalną (`MAX`) jako `max_price` z tabeli `products`. Wynik: 1 wiersz.",
      schema:
        "CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, price REAL); INSERT INTO products VALUES (1, 'Keyboard', 120.0), (2, 'Mouse', 45.0), (3, 'Monitor', 650.0), (4, 'Headphones', 200.0), (5, 'Microphone', 90.0);",
      starterQuery: "SELECT MIN(price) AS min_price, MAX(price) AS max_price FROM products",
      expected: [[45.0, 650.0]],
      expectedColumns: ["min_price", "max_price"],
    },
    {
      id: "sql-L10-E6",
      kind: "multiple-choice",
      prompt:
        "Co zwróci `AVG(score)` gdy tabela ma wartości: 10, NULL, 30? (NULL jest ignorowane przez AVG)",
      options: [
        "13.33 — (10 + 0 + 30) / 3, NULL traktowane jako 0",
        "20.0 — (10 + 30) / 2, NULL ignorowane",
        "NULL — jeden NULL powoduje NULL w wyniku",
        "Błąd — nie można używać AVG z NULL",
      ],
      answerIndex: 1,
    },
  ],
};
