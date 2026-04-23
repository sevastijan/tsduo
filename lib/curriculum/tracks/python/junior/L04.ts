import type { Lesson } from "@/lib/curriculum/types";

export const L04: Lesson = {
  id: "py-junior-L04",
  track: "python",
  level: "junior",
  order: 4,
  title: "Stringi: slicing, f-strings, metody",
  theory: `String to sekwencja znaków. Indexing od \`0\`: \`'hello'[0] == 'h'\`, indeksy ujemne liczone od końca: \`'hello'[-1] == 'o'\`.\n\nSlicing: \`s[start:stop:step]\`. \`'python'[1:4] == 'yth'\`, \`'abcdef'[::2] == 'ace'\`, \`'hello'[::-1] == 'olleh'\` (odwrócenie).\n\nf-string (Python 3.6+): \`f"Hi, {name}!"\` interpoluje zmienną. Kluczowe metody: \`.upper()\`, \`.lower()\`, \`.strip()\` (usuwa whitespace), \`.split(sep)\`, \`.replace(old, new)\`, \`.startswith(p)\`, \`.endswith(p)\`.`,
  exercises: [
    {
      id: "py-L04-E1",
      kind: "python-output",
      prompt: "Jaki output wypisze ten kod?",
      code: "s = 'tsduo'\nprint(s[0])\nprint(s[-1])\nprint(s[1:4])",
      expectedOutput: "t\no\nsdu",
    },
    {
      id: "py-L04-E2",
      kind: "python-output",
      prompt: "Jaki output wypisze ten kod (f-string)?",
      code: "name = 'Ada'\nage = 30\nprint(f'{name} ma {age} lat')",
      expectedOutput: "Ada ma 30 lat",
    },
    {
      id: "py-L04-E3",
      kind: "python-code",
      prompt:
        "Napisz funkcję `reverse_string(s)` zwracającą podany string odwrócony. Użyj slice'a.",
      starterCode: "def reverse_string(s):\n    pass",
      testCode:
        "assert reverse_string('abc') == 'cba'\nassert reverse_string('') == ''\nassert reverse_string('a') == 'a'\nassert reverse_string('hello world') == 'dlrow olleh'",
    },
    {
      id: "py-L04-E4",
      kind: "python-code",
      prompt:
        "Napisz funkcję `count_words(s)` która zwraca liczbę słów w stringu (oddzielonych spacjami, po stripie). Pusty string → 0.",
      starterCode: "def count_words(s):\n    pass",
      testCode:
        "assert count_words('hello world') == 2\nassert count_words('one two three four') == 4\nassert count_words('') == 0\nassert count_words('   ') == 0\nassert count_words('single') == 1",
    },
    {
      id: "py-L04-E5",
      kind: "fill-blank",
      prompt: "Metoda usuwająca białe znaki z początku i końca stringa: `'  hi  '.___()` → `'hi'`.",
      template: "'  hi  '.___()",
      answer: "strip",
    },
    {
      id: "py-L04-E6",
      kind: "multiple-choice",
      prompt: "Jaka jest wartość `'hello'[::-1]`?",
      options: ["'hello'", "'olleh'", "''", "'h'"],
      answerIndex: 1,
    },
  ],
};
