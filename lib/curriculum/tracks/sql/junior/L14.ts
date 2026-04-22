import type { Lesson } from "@/lib/curriculum/types";

export const L14: Lesson = {
  id: "sql-junior-L14",
  track: "sql",
  level: "junior",
  order: 14,
  title: "Podzapytania (subqueries)",
  theory: `Podzapytanie to zapytanie SELECT zagnieżdżone w innym zapytaniu. Trzy popularne miejsca:\n\n1. **W WHERE** — filtrowanie według wyniku innego zapytania:\n\`\`\`sql\nSELECT name FROM products WHERE price > (SELECT AVG(price) FROM products)\n\`\`\`\n\n2. **W SELECT** — obliczana kolumna (skalarne):\n\`\`\`sql\nSELECT name, (SELECT COUNT(*) FROM orders WHERE user_id = u.id) AS cnt FROM users u\n\`\`\`\n\n3. **W FROM** jako tabela pochodna:\n\`\`\`sql\nSELECT * FROM (SELECT name, salary FROM employees WHERE salary > 3000) AS high_earners\n\`\`\``,
  exercises: [
    {
      id: "sql-L14-E1",
      kind: "multiple-choice",
      prompt:
        "W jakim miejscu NIE możesz użyć podzapytania SELECT w standardowym SQL?",
      options: [
        "W klauzuli WHERE",
        "W klauzuli FROM",
        "W klauzuli SELECT",
        "W klauzuli CREATE TABLE bezpośrednio jako typ kolumny",
      ],
      answerIndex: 3,
    },
    {
      id: "sql-L14-E2",
      kind: "sql-query",
      prompt:
        "Pobierz `name` i `price` produktów, których cena jest wyższa od średniej ceny wszystkich produktów. Użyj podzapytania w WHERE. Wynik: 2 wiersze (Monitor 650, Headphones 200 — średnia wynosi ok. 221).",
      schema:
        "CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, price REAL); INSERT INTO products VALUES (1, 'Keyboard', 120.0), (2, 'Mouse', 45.0), (3, 'Monitor', 650.0), (4, 'Headphones', 200.0), (5, 'Webcam', 80.0);",
      starterQuery: "SELECT name, price FROM products WHERE price > (SELECT AVG(price) FROM products)",
      expected: [
        ["Monitor", 650.0],
        ["Headphones", 200.0],
      ],
      expectedColumns: ["name", "price"],
    },
    {
      id: "sql-L14-E3",
      kind: "fill-blank",
      prompt:
        "Uzupełnij podzapytanie w WHERE, żeby pobrać produkty z `id` należącym do listy id zamówionych produktów.",
      template: "SELECT name FROM products WHERE id IN (SELECT ___ FROM orders)",
      answer: "product_id",
    },
    {
      id: "sql-L14-E4",
      kind: "sql-query",
      prompt:
        "Pobierz `name` produktów, których `id` pojawia się w tabeli `orders` (podzapytanie IN). Wynik: 3 unikalne produkty (Keyboard, Mouse, Monitor).",
      schema:
        "CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, price REAL); INSERT INTO products VALUES (1, 'Keyboard', 120.0), (2, 'Mouse', 45.0), (3, 'Monitor', 650.0), (4, 'Headphones', 200.0); CREATE TABLE orders (id INTEGER PRIMARY KEY, product_id INTEGER, qty INTEGER); INSERT INTO orders VALUES (1, 1, 2), (2, 2, 1), (3, 3, 2), (4, 1, 1);",
      starterQuery: "SELECT name FROM products WHERE id IN (SELECT product_id FROM orders)",
      expected: [["Keyboard"], ["Mouse"], ["Monitor"]],
      expectedColumns: ["name"],
    },
    {
      id: "sql-L14-E5",
      kind: "sql-query",
      prompt:
        "Użyj tabeli pochodnej (podzapytanie w FROM): pobierz `name` i `salary` z podzapytania, które wybiera pracowników z `salary > 3000`. Tabela pochodna musi mieć alias `high_earners`. Wynik: 2 wiersze.",
      schema:
        "CREATE TABLE employees (id INTEGER PRIMARY KEY, name TEXT, salary REAL); INSERT INTO employees VALUES (1, 'Anna', 2500), (2, 'Bartek', 1800), (3, 'Celina', 3500), (4, 'Dawid', 4000);",
      starterQuery: "SELECT name, salary FROM (SELECT name, salary FROM employees WHERE salary > 3000) AS high_earners",
      expected: [
        ["Celina", 3500],
        ["Dawid", 4000],
      ],
      expectedColumns: ["name", "salary"],
    },
    {
      id: "sql-L14-E6",
      kind: "multiple-choice",
      prompt:
        "Podzapytanie skalarne w SELECT zwraca wartość dla każdego wiersza zewnętrznego zapytania. Co się stanie jeśli podzapytanie zwróci więcej niż 1 wiersz?",
      options: [
        "Zwróci tylko pierwszy wiersz automatycznie",
        "Błąd — skalarne podzapytanie musi zwracać dokładnie 0 lub 1 wiersz",
        "Zwróci średnią z wyników",
        "Zwróci NULL",
      ],
      answerIndex: 1,
    },
  ],
};
