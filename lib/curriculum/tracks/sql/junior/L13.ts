import type { Lesson } from "@/lib/curriculum/types";

export const L13: Lesson = {
  id: "sql-junior-L13",
  track: "sql",
  level: "junior",
  order: 13,
  title: "LEFT JOIN — zachowanie wszystkich wierszy",
  theory: `LEFT JOIN zwraca **wszystkie** wiersze z lewej tabeli, nawet jeśli nie mają dopasowania w prawej. Brakujące kolumny z prawej tabeli wypełniane są NULL.\n\n\`\`\`sql\nSELECT u.name, o.id AS order_id\nFROM users u\nLEFT JOIN orders o ON u.id = o.user_id\n\`\`\`\n\nUżytkownicy bez zamówień pojawią się z \`order_id = NULL\`.\n\n**Uwaga:** SQLite wspiera LEFT JOIN. RIGHT JOIN i FULL JOIN nie są obsługiwane — możesz je zastąpić odwracając kolejność tabel.`,
  exercises: [
    {
      id: "sql-L13-E1",
      kind: "multiple-choice",
      prompt:
        "Użytkownik `Dave` nie ma żadnego zamówienia. Jak pojawi się w wyniku `FROM users LEFT JOIN orders ON users.id = orders.user_id`?",
      options: [
        "Nie pojawi się — LEFT JOIN wyklucza wiersze bez dopasowania",
        "Pojawi się z NULL w kolumnach z tabeli orders",
        "Pojawi się tylko w wyniku RIGHT JOIN",
        "Błąd — LEFT JOIN wymaga dopasowania",
      ],
      answerIndex: 1,
    },
    {
      id: "sql-L13-E2",
      kind: "sql-query",
      prompt:
        "Pobierz `users.name` i `orders.id` jako `order_id` (LEFT JOIN — users z orders). Użytkownicy bez zamówień mają `order_id = NULL`. Wynik: 5 wierszy (Dave i Eve bez zamówień).",
      schema:
        "CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT); INSERT INTO users VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Carol'), (4, 'Dave'), (5, 'Eve'); CREATE TABLE orders (id INTEGER PRIMARY KEY, user_id INTEGER, product TEXT); INSERT INTO orders VALUES (1, 1, 'Keyboard'), (2, 2, 'Mouse'), (3, 3, 'Monitor');",
      starterQuery: "SELECT users.name, orders.id AS order_id FROM users LEFT JOIN orders ON ",
      expected: [
        ["Alice", 1],
        ["Bob", 2],
        ["Carol", 3],
        ["Dave", null],
        ["Eve", null],
      ],
      expectedColumns: ["name", "order_id"],
    },
    {
      id: "sql-L13-E3",
      kind: "fill-blank",
      prompt:
        "Uzupełnij rodzaj JOIN, żeby zachować wszystkich użytkowników (nawet bez zamówień) w lewej tabeli.",
      template: "SELECT u.name, o.id FROM users u ___ JOIN orders o ON u.id = o.user_id",
      answer: "LEFT",
    },
    {
      id: "sql-L13-E4",
      kind: "sql-query",
      prompt:
        "Znajdź użytkowników BEZ żadnego zamówienia. Użyj LEFT JOIN i sprawdź `WHERE orders.id IS NULL`. Wynik: 2 wiersze (Dave, Eve).",
      schema:
        "CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT); INSERT INTO users VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Carol'), (4, 'Dave'), (5, 'Eve'); CREATE TABLE orders (id INTEGER PRIMARY KEY, user_id INTEGER, product TEXT); INSERT INTO orders VALUES (1, 1, 'Keyboard'), (2, 2, 'Mouse'), (3, 3, 'Monitor');",
      starterQuery: "SELECT users.name FROM users LEFT JOIN orders ON users.id = orders.user_id WHERE ",
      expected: [["Dave"], ["Eve"]],
      expectedColumns: ["name"],
    },
    {
      id: "sql-L13-E5",
      kind: "multiple-choice",
      prompt:
        "Jaka jest kluczowa różnica między INNER JOIN a LEFT JOIN?",
      options: [
        "INNER JOIN jest szybszy",
        "LEFT JOIN zachowuje wiersze lewej tabeli bez dopasowania (z NULL po prawej); INNER JOIN je odrzuca",
        "LEFT JOIN działa tylko z kluczami głównymi",
        "INNER JOIN wymaga indeksów, LEFT JOIN nie",
      ],
      answerIndex: 1,
    },
    {
      id: "sql-L13-E6",
      kind: "sql-query",
      prompt:
        "Pobierz `products.name` i `SUM(orders.qty)` jako `total_qty` dla każdego produktu (LEFT JOIN orders). Produkty bez zamówień mają `total_qty = NULL`. Grupuj po `products.name`. Wynik: 4 wiersze.",
      schema:
        "CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT); INSERT INTO products VALUES (1, 'Keyboard'), (2, 'Mouse'), (3, 'Monitor'), (4, 'Webcam'); CREATE TABLE orders (id INTEGER PRIMARY KEY, product_id INTEGER, qty INTEGER); INSERT INTO orders VALUES (1, 1, 2), (2, 2, 1), (3, 1, 3), (4, 2, 1);",
      starterQuery: "SELECT products.name, SUM(orders.qty) AS total_qty FROM products LEFT JOIN orders ON products.id = orders.product_id GROUP BY ",
      expected: [
        ["Keyboard", 5],
        ["Mouse", 2],
        ["Monitor", null],
        ["Webcam", null],
      ],
      expectedColumns: ["name", "total_qty"],
    },
  ],
};
