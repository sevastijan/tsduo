import type { Lesson } from "@/lib/curriculum/types";

export const L10: Lesson = {
  id: "py-junior-L10",
  track: "python",
  level: "junior",
  order: 10,
  title: "Dict: get, keys, values, items",
  theory: `Dict to mapowanie klucz→wartość: \`d = {'a': 1, 'b': 2}\`. Klucze muszą być *hashable* (str, int, tuple — tak; list, dict — nie).\n\nOperacje:\n- \`d[k]\` — odczyt (KeyError jeśli brak)\n- \`d.get(k, default)\` — odczyt z domyślną wartością\n- \`d[k] = v\` — zapis\n- \`del d[k]\`, \`d.pop(k)\` — usunięcie\n- \`k in d\` — sprawdzenie klucza\n- \`d.keys()\`, \`d.values()\`, \`d.items()\` — widoki\n\nOd Python 3.7+ kolejność wstawiania jest zachowana.`,
  exercises: [
    {
      id: "py-L10-E1",
      kind: "python-output",
      prompt: "Jaki output wypisze ten kod?",
      code: "d = {'a': 1, 'b': 2}\nprint(d.get('a'))\nprint(d.get('z', 0))\nprint('b' in d)",
      expectedOutput: "1\n0\nTrue",
    },
    {
      id: "py-L10-E2",
      kind: "python-code",
      prompt:
        "Napisz funkcję `count_chars(s)` zwracającą dict gdzie klucze to znaki, wartości to liczba wystąpień. Dla pustego stringa zwróć `{}`.",
      starterCode: "def count_chars(s):\n    pass",
      testCode:
        "assert count_chars('abc') == {'a': 1, 'b': 1, 'c': 1}\nassert count_chars('aab') == {'a': 2, 'b': 1}\nassert count_chars('') == {}\nassert count_chars('hello') == {'h': 1, 'e': 1, 'l': 2, 'o': 1}",
    },
    {
      id: "py-L10-E3",
      kind: "python-code",
      prompt:
        "Napisz funkcję `merge_dicts(a, b)` zwracającą nowy dict zawierający klucze z obu. Gdy klucz się powtarza, wartość z `b` wygrywa.",
      starterCode: "def merge_dicts(a, b):\n    pass",
      testCode:
        "assert merge_dicts({'a': 1}, {'b': 2}) == {'a': 1, 'b': 2}\nassert merge_dicts({'x': 1, 'y': 2}, {'y': 99}) == {'x': 1, 'y': 99}\nassert merge_dicts({}, {'z': 5}) == {'z': 5}\nassert merge_dicts({'a': 1}, {}) == {'a': 1}",
    },
    {
      id: "py-L10-E4",
      kind: "multiple-choice",
      prompt:
        "Która para może być kluczem w dict?",
      options: ["`{'key': 1}`", "`[1, 2]`", "`(1, 2)`", "`{1, 2}`"],
      answerIndex: 2,
    },
    {
      id: "py-L10-E5",
      kind: "fill-blank",
      prompt: "Zwrócenie wartości z domyślną (bez wyjątku gdy brak): `d.___(k, default)`.",
      template: "d.___(k, default)",
      answer: "get",
    },
  ],
};
