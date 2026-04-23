import type { Lesson } from "@/lib/curriculum/types";

export const L09: Lesson = {
  id: "dsa-junior-L09",
  track: "dsa",
  level: "junior",
  order: 9,
  title: "Stack: Valid Parentheses",
  theory: `**Stack** (LIFO): ostatni włożony, pierwszy wyjęty. W Pythonie: zwykła lista z \`.append()\` (push) i \`.pop()\` (pop z góry) — obie O(1).\n\n**Klasyczny problem**: Valid Parentheses — dany string z \`()[]{}\`, sprawdź czy nawiasy się poprawnie zamykają.\n\nAlgorytm: iteruj po znakach; jeśli otwierający, pushuj; jeśli zamykający, popni górę stacka i sprawdź czy pasuje. Na końcu stack musi być pusty.\n\n\`\`\`python\npairs = {')': '(', ']': '[', '}': '{'}\n\ndef valid_parens(s):\n    stack = []\n    for c in s:\n        if c in '([{':\n            stack.append(c)\n        else:\n            if not stack or stack.pop() != pairs[c]:\n                return False\n    return len(stack) == 0\n\`\`\``,
  exercises: [
    {
      id: "dsa-L09-E1",
      kind: "python-code",
      prompt:
        "Zaimplementuj `is_valid_parens(s)` sprawdzającą czy sekwencja nawiasów `()[]{}`  jest poprawnie zrównoważona.",
      starterCode: "def is_valid_parens(s):\n    pass",
      testCode:
        "assert is_valid_parens('()') == True\nassert is_valid_parens('()[]{}') == True\nassert is_valid_parens('(]') == False\nassert is_valid_parens('([)]') == False\nassert is_valid_parens('{[]}') == True\nassert is_valid_parens('') == True\nassert is_valid_parens('(') == False\nassert is_valid_parens(']') == False",
    },
    {
      id: "dsa-L09-E2",
      kind: "python-code",
      prompt:
        "Zaimplementuj `remove_consecutive_duplicates(s)` — usuwa parę sąsiednich identycznych liter, powtarzaj aż nic się nie zmieni. Np. 'abbaca' → 'ca' (bb znika → 'aaca' → aa znika → 'ca').",
      starterCode: "def remove_consecutive_duplicates(s):\n    pass",
      testCode:
        "assert remove_consecutive_duplicates('abbaca') == 'ca'\nassert remove_consecutive_duplicates('aabbcc') == ''\nassert remove_consecutive_duplicates('abc') == 'abc'\nassert remove_consecutive_duplicates('') == ''\nassert remove_consecutive_duplicates('a') == 'a'\nassert remove_consecutive_duplicates('aa') == ''",
    },
    {
      id: "dsa-L09-E3",
      kind: "multiple-choice",
      prompt: "Jakiej struktury użyjesz, żeby odwrócić ciąg?",
      options: ["Queue (FIFO)", "Stack (LIFO)", "Priority queue", "Set"],
      answerIndex: 1,
    },
    {
      id: "dsa-L09-E4",
      kind: "python-code",
      prompt:
        "Zaimplementuj `eval_rpn(tokens)` — Reverse Polish Notation. Tokens to lista: liczby (jako stringi) lub operatory '+', '-', '*', '/'. Dzielenie całkowite dla intów (zaokrąglenie w kierunku 0). Np. `['2', '1', '+', '3', '*']` → `9`.",
      starterCode: "def eval_rpn(tokens):\n    pass",
      testCode:
        "assert eval_rpn(['2', '1', '+', '3', '*']) == 9\nassert eval_rpn(['4', '13', '5', '/', '+']) == 6\nassert eval_rpn(['10', '6', '9', '3', '+', '-11', '*', '/', '*', '17', '+', '5', '+']) == 22\nassert eval_rpn(['3']) == 3\nassert eval_rpn(['-4', '2', '/']) == -2",
    },
  ],
};
