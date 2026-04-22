import type { Lesson } from "@/lib/curriculum/types";

export const L12: Lesson = {
  id: "sql-junior-L12",
  track: "sql",
  level: "junior",
  order: 12,
  title: "INNER JOIN — łączenie tabel",
  theory: `INNER JOIN łączy dwie tabele według warunku ON. W wyniku pojawiają się tylko wiersze, które mają dopasowanie w **obu** tabelach.\n\n\`\`\`sql\nSELECT orders.id, users.name\nFROM orders\nINNER JOIN users ON orders.user_id = users.id\n\`\`\`\n\nMożesz też użyć aliasów tabel, żeby skrócić zapis:\n\`\`\`sql\nFROM orders o\nINNER JOIN users u ON o.user_id = u.id\n\`\`\`\n\nJeśli wiersz w jednej tabeli nie ma dopasowania w drugiej — nie pojawi się w wynikach.`,
  exercises: [
    {
      id: "sql-L12-E1",
      kind: "multiple-choice",
      prompt:
        "Tabela `orders` ma zamówienie z `user_id = 99`. Tabela `users` nie ma wiersza z `id = 99`. Czy to zamówienie pojawi się w wyniku INNER JOIN?",
      options: [
        "Tak — INNER JOIN zawsze zwraca wszystkie wiersze z lewej tabeli",
        "Nie — INNER JOIN zwraca tylko wiersze z dopasowaniem w obu tabelach",
        "Tak, ale z NULL w kolumnach users",
        "Błąd wykonania zapytania",
      ],
      answerIndex: 1,
    },
    {
      id: "sql-L12-E2",
      kind: "sql-query",
      prompt:
        "Połącz tabele `orders` i `users` (INNER JOIN po `user_id = users.id`). Pobierz `orders.id` jako `order_id` oraz `users.name`. Wynik: 4 wiersze.",
      schema:
        "CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT); INSERT INTO users VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Carol'); CREATE TABLE orders (id INTEGER PRIMARY KEY, user_id INTEGER, product TEXT); INSERT INTO orders VALUES (1, 1, 'Keyboard'), (2, 1, 'Mouse'), (3, 2, 'Monitor'), (4, 3, 'Headphones');",
      starterQuery: "SELECT orders.id AS order_id, users.name FROM orders INNER JOIN users ON ",
      expected: [
        [1, "Alice"],
        [2, "Alice"],
        [3, "Bob"],
        [4, "Carol"],
      ],
      expectedColumns: ["order_id", "name"],
    },
    {
      id: "sql-L12-E3",
      kind: "fill-blank",
      prompt:
        "Uzupełnij klauzulę ON, żeby połączyć `orders.product_id` z `products.id`.",
      template: "SELECT o.id, p.name FROM orders o INNER JOIN products p ON ___",
      answer: "o.product_id = p.id",
    },
    {
      id: "sql-L12-E4",
      kind: "sql-query",
      prompt:
        "Połącz `orders` z `products` (INNER JOIN po `product_id = products.id`). Pobierz `orders.id` jako `order_id`, `products.name` jako `product_name` i `orders.qty`. Wynik: 4 wiersze.",
      schema:
        "CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, price REAL); INSERT INTO products VALUES (1, 'Keyboard', 120.0), (2, 'Mouse', 45.0), (3, 'Monitor', 650.0); CREATE TABLE orders (id INTEGER PRIMARY KEY, product_id INTEGER, qty INTEGER); INSERT INTO orders VALUES (1, 1, 2), (2, 2, 1), (3, 1, 1), (4, 3, 2);",
      starterQuery: "SELECT orders.id AS order_id, products.name AS product_name, orders.qty FROM orders INNER JOIN products ON ",
      expected: [
        [1, "Keyboard", 2],
        [2, "Mouse", 1],
        [3, "Keyboard", 1],
        [4, "Monitor", 2],
      ],
      expectedColumns: ["order_id", "product_name", "qty"],
    },
    {
      id: "sql-L12-E5",
      kind: "multiple-choice",
      prompt:
        "Ile wierszy zwróci INNER JOIN tabeli A (3 wiersze) i tabeli B (4 wiersze), jeśli każdy wiersz A pasuje do dokładnie jednego wiersza B?",
      options: [
        "12 — iloczyn kartezjański",
        "3 — tyle co lewa tabela",
        "4 — tyle co prawa tabela",
        "7 — suma wierszy",
      ],
      answerIndex: 1,
    },
    {
      id: "sql-L12-E6",
      kind: "sql-query",
      prompt:
        "Połącz `orders` z `users` i `products` (dwa INNER JOIN). Pobierz `users.name`, `products.name` jako `product`, `orders.qty`. Wynik: 3 wiersze.",
      schema:
        "CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT); INSERT INTO users VALUES (1, 'Alice'), (2, 'Bob'); CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT); INSERT INTO products VALUES (1, 'Keyboard'), (2, 'Mouse'); CREATE TABLE orders (id INTEGER PRIMARY KEY, user_id INTEGER, product_id INTEGER, qty INTEGER); INSERT INTO orders VALUES (1, 1, 1, 2), (2, 1, 2, 1), (3, 2, 1, 3);",
      starterQuery: "SELECT users.name, products.name AS product, orders.qty FROM orders INNER JOIN users ON orders.user_id = users.id INNER JOIN products ON ",
      expected: [
        ["Alice", "Keyboard", 2],
        ["Alice", "Mouse", 1],
        ["Bob", "Keyboard", 3],
      ],
      expectedColumns: ["name", "product", "qty"],
    },
  ],
};
