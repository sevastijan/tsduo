import type { Lesson } from "@/lib/curriculum/types";

const BOSS_SCHEMA = `
CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, country TEXT);
INSERT INTO users VALUES
  (1, 'Alice', 'PL'),
  (2, 'Bob', 'DE'),
  (3, 'Carol', 'PL'),
  (4, 'Dave', 'UK'),
  (5, 'Eve', 'DE');

CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, price REAL);
INSERT INTO products VALUES
  (1, 'Keyboard', 120.0),
  (2, 'Mouse', 45.0),
  (3, 'Monitor', 650.0),
  (4, 'Headphones', 200.0),
  (5, 'Webcam', 80.0);

CREATE TABLE orders (id INTEGER PRIMARY KEY, user_id INTEGER, product_id INTEGER, qty INTEGER, created_at TEXT);
INSERT INTO orders VALUES
  (1,  1, 1, 2, '2026-01-10'),
  (2,  1, 2, 1, '2026-01-15'),
  (3,  2, 3, 1, '2026-02-01'),
  (4,  3, 1, 1, '2026-02-05'),
  (5,  3, 2, 3, '2026-02-10'),
  (6,  3, 4, 1, '2026-02-20'),
  (7,  4, 3, 2, '2026-03-01'),
  (8,  4, 5, 1, '2026-03-05'),
  (9,  5, 4, 2, '2026-03-12'),
  (10, 5, 1, 1, '2026-03-15'),
  (11, 2, 5, 2, '2026-03-20'),
  (12, 1, 4, 1, '2026-03-25');
`.trim();

export const L15: Lesson = {
  id: "sql-junior-L15",
  track: "sql",
  level: "junior",
  order: 15,
  title: "BOSS: Raport sprzedaży",
  isBoss: true,
  theory: `Pora połączyć wszystko! W tej lekcji pracujesz z trzema tabelami sklepu:\n\n- **users** (id, name, country) — 5 użytkowników\n- **products** (id, name, price) — 5 produktów\n- **orders** (id, user_id, product_id, qty, created_at) — 12 zamówień\n\nKażde zamówienie łączy użytkownika z produktem i ma ilość (\`qty\`). Wartość zamówienia to \`qty * price\`.\n\nĆwiczenia stopniowo łączą JOIN, GROUP BY, HAVING, ORDER BY, LIMIT i podzapytania.`,
  exercises: [
    {
      id: "sql-L15-E1",
      kind: "fill-blank",
      prompt:
        "Uzupełnij wyrażenie obliczające wartość każdego zamówienia (ilość razy cena produktu).",
      template: "SELECT o.id, o.qty * p.price AS order_value FROM orders o INNER JOIN products p ON o.___ = p.id",
      answer: "product_id",
    },
    {
      id: "sql-L15-E2",
      kind: "sql-query",
      prompt:
        "Oblicz łączne wydatki każdego użytkownika (`SUM(o.qty * p.price)` jako `total_spent`). Zwróć `users.name` i `total_spent`. Wynik: 5 wierszy (kolejność dowolna).\n\nOczekiwane wartości:\n- Alice: 2*120 + 1*45 + 1*200 = 485\n- Bob: 1*650 + 2*80 = 810\n- Carol: 1*120 + 3*45 + 1*200 = 455\n- Dave: 2*650 + 1*80 = 1380\n- Eve: 2*200 + 1*120 = 520",
      schema: BOSS_SCHEMA,
      starterQuery: "SELECT u.name, SUM(o.qty * p.price) AS total_spent\nFROM orders o\nINNER JOIN users u ON o.user_id = u.id\nINNER JOIN products p ON o.product_id = p.id\nGROUP BY ",
      expected: [
        ["Alice", 485.0],
        ["Bob", 810.0],
        ["Carol", 455.0],
        ["Dave", 1380.0],
        ["Eve", 520.0],
      ],
      expectedColumns: ["name", "total_spent"],
    },
    {
      id: "sql-L15-E3",
      kind: "sql-query",
      prompt:
        "Znajdź TOP 3 produkty według łącznych przychodów (`SUM(o.qty * p.price)` jako `revenue`). Zwróć `products.name` i `revenue`, posortowane malejąco po revenue, ogranicz do 3.\n\nOczekiwana kolejność (sprawdź obliczenia):\n- Monitor: (1+2)*650 = 1950\n- Headphones: (1+2+1)*200 = 800\n- Keyboard: (2+1+1)*120 = 480",
      schema: BOSS_SCHEMA,
      starterQuery: "SELECT p.name, SUM(o.qty * p.price) AS revenue\nFROM orders o\nINNER JOIN products p ON o.product_id = p.id\nGROUP BY p.id, p.name\nORDER BY revenue DESC\nLIMIT ",
      expected: [
        ["Monitor", 1950.0],
        ["Headphones", 800.0],
        ["Keyboard", 480.0],
      ],
      expectedColumns: ["name", "revenue"],
      orderMatters: true,
    },
    {
      id: "sql-L15-E4",
      kind: "sql-query",
      prompt:
        "Znajdź użytkowników, którzy wydali łącznie więcej niż 500. Zwróć `users.name` i `total_spent` (SUM(qty*price)). Użyj HAVING. Wynik: 3 wiersze (Bob 810, Dave 1380, Eve 520).",
      schema: BOSS_SCHEMA,
      starterQuery: "SELECT u.name, SUM(o.qty * p.price) AS total_spent\nFROM orders o\nINNER JOIN users u ON o.user_id = u.id\nINNER JOIN products p ON o.product_id = p.id\nGROUP BY u.id, u.name\nHAVING ",
      expected: [
        ["Bob", 810.0],
        ["Dave", 1380.0],
        ["Eve", 520.0],
      ],
      expectedColumns: ["name", "total_spent"],
    },
    {
      id: "sql-L15-E5",
      kind: "sql-query",
      prompt:
        "Oblicz średnią ilość zamówień (`AVG(o.qty)` jako `avg_qty`) pogrupowaną według kraju użytkownika (`u.country`). Zwróć `country` i `avg_qty`. Wynik: 3 wiersze (PL, DE, UK — kolejność dowolna).\n\nOczekiwane wartości:\n- PL (Alice + Carol): zamówienia qty=[2,1,1,3,1] → AVG = 8/5 = 1.6\n- DE (Bob + Eve): zamówienia qty=[1,2,2,1] → AVG = 6/4 = 1.5\n- UK (Dave): zamówienia qty=[2,1] → AVG = 3/2 = 1.5",
      schema: BOSS_SCHEMA,
      starterQuery: "SELECT u.country, AVG(o.qty) AS avg_qty\nFROM orders o\nINNER JOIN users u ON o.user_id = u.id\nGROUP BY ",
      expected: [
        ["PL", 1.6],
        ["DE", 1.5],
        ["UK", 1.5],
      ],
      expectedColumns: ["country", "avg_qty"],
    },
  ],
};
