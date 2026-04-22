import type { Lesson } from "@/lib/curriculum/types";

export const L07: Lesson = {
  id: "sql-junior-L07",
  track: "sql",
  level: "junior",
  order: 7,
  title: "ORDER BY — sortowanie",
  theory: `ORDER BY sortuje wiersze wynikowe:\n\n- \`ASC\` — rosnąco (domyślnie)\n- \`DESC\` — malejąco\n\nMożna sortować po wielu kolumnach:\n\`\`\`sql\nORDER BY country ASC, name ASC\n\`\`\`\nPierwsza kolumna jest kryterium głównym. Drugą używamy tylko, gdy pierwsze są równe.\n\nNULL trafia na **koniec** przy ASC i na **początek** przy DESC w SQLite.`,
  exercises: [
    {
      id: "sql-L07-E1",
      kind: "multiple-choice",
      prompt: "Jakie jest domyślne kierunek sortowania ORDER BY (gdy nie podasz ASC/DESC)?",
      options: [
        "DESC — malejąco",
        "ASC — rosnąco",
        "Nieokreślony — zależy od bazy",
        "Losowy",
      ],
      answerIndex: 1,
    },
    {
      id: "sql-L07-E2",
      kind: "sql-query",
      prompt:
        "Pobierz `name` i `salary` z tabeli `employees`, posortowane według `salary` malejąco (DESC). Wynik: 4 wiersze w kolejności: Dawid(4000), Celina(3500), Anna(2500), Bartek(1800).",
      schema:
        "CREATE TABLE employees (id INTEGER PRIMARY KEY, name TEXT, salary REAL); INSERT INTO employees VALUES (1, 'Anna', 2500), (2, 'Bartek', 1800), (3, 'Celina', 3500), (4, 'Dawid', 4000);",
      starterQuery: "SELECT name, salary FROM employees ORDER BY ",
      expected: [
        ["Dawid", 4000],
        ["Celina", 3500],
        ["Anna", 2500],
        ["Bartek", 1800],
      ],
      expectedColumns: ["name", "salary"],
      orderMatters: true,
    },
    {
      id: "sql-L07-E3",
      kind: "fill-blank",
      prompt:
        "Uzupełnij zapytanie tak, żeby sortowało według `country` rosnąco, a przy równym kraju — według `name` rosnąco.",
      template: "SELECT * FROM users ORDER BY country ___, name ___",
      answer: "ASC, ASC",
    },
    {
      id: "sql-L07-E4",
      kind: "sql-query",
      prompt:
        "Pobierz `name` i `country` z tabeli `users`, posortowane najpierw po `country` ASC, potem po `name` ASC. Wynik: 5 wierszy w kolejności: Bob(DE), Eve(DE), Alice(PL), Carol(PL), Dave(UK).",
      schema:
        "CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, country TEXT); INSERT INTO users VALUES (1, 'Alice', 'PL'), (2, 'Bob', 'DE'), (3, 'Carol', 'PL'), (4, 'Dave', 'UK'), (5, 'Eve', 'DE');",
      starterQuery: "SELECT name, country FROM users ORDER BY ",
      expected: [
        ["Bob", "DE"],
        ["Eve", "DE"],
        ["Alice", "PL"],
        ["Carol", "PL"],
        ["Dave", "UK"],
      ],
      expectedColumns: ["name", "country"],
      orderMatters: true,
    },
    {
      id: "sql-L07-E5",
      kind: "multiple-choice",
      prompt:
        "Gdzie SQLite umieszcza wartości NULL przy sortowaniu `ORDER BY score ASC`?",
      options: [
        "Na początku wyniku (NULL traktowane jako -∞)",
        "Na końcu wyniku",
        "NULL jest ignorowane — nie pojawia się w wynikach",
        "Błąd — nie można sortować kolumny z NULL",
      ],
      answerIndex: 1,
    },
    {
      id: "sql-L07-E6",
      kind: "sql-query",
      prompt:
        "Pobierz `name` i `price` z tabeli `products` posortowane według `price` ASC. Wynik: 4 wiersze w kolejności: Mouse(45), Microphone(90), Keyboard(120), Headphones(200).",
      schema:
        "CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, price REAL); INSERT INTO products VALUES (1, 'Keyboard', 120.0), (2, 'Mouse', 45.0), (3, 'Headphones', 200.0), (4, 'Microphone', 90.0);",
      starterQuery: "SELECT name, price FROM products ORDER BY ",
      expected: [
        ["Mouse", 45.0],
        ["Microphone", 90.0],
        ["Keyboard", 120.0],
        ["Headphones", 200.0],
      ],
      expectedColumns: ["name", "price"],
      orderMatters: true,
    },
  ],
};
