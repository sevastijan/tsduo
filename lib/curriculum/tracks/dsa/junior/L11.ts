import type { Lesson } from "@/lib/curriculum/types";

export const L11: Lesson = {
  id: "dsa-junior-L11",
  track: "dsa",
  level: "junior",
  order: 11,
  title: "Linked List: implementacja i operacje",
  theory: `**Linked list** = każdy węzeł trzyma wartość + wskaźnik na następny. Dostęp po indeksie to O(n), ale wstawianie/usuwanie w znanym miejscu to O(1).\n\n\`\`\`python\nclass ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\`\`\`\n\nPomocnicze idiomy:\n\n- **Dummy head**: \`dummy = ListNode(0); dummy.next = head\` — upraszcza edge cases (pusta lista, usuwanie głowy)\n- **Two pointers**: fast (2 kroki) + slow (1 krok) — znajdź środek, wykryj cykl\n- **Odwracanie**: trzymaj \`prev\`, \`curr\`, \`next\` — odwracaj \`curr.next = prev\` po kolei`,
  exercises: [
    {
      id: "dsa-L11-E1",
      kind: "python-code",
      prompt:
        "Zaimplementuj `list_to_linked(xs)` — zbuduj linked list z listy Python, zwróć głowę. Pusta lista → `None`. Klasa `ListNode` jest już zdefiniowana w teście.",
      starterCode:
        "class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\ndef list_to_linked(xs):\n    pass",
      testCode:
        "def linked_to_list(head):\n    out = []\n    while head:\n        out.append(head.val)\n        head = head.next\n    return out\n\nassert linked_to_list(list_to_linked([])) == []\nassert linked_to_list(list_to_linked([1])) == [1]\nassert linked_to_list(list_to_linked([1, 2, 3])) == [1, 2, 3]\nassert list_to_linked([]) is None",
    },
    {
      id: "dsa-L11-E2",
      kind: "python-code",
      prompt:
        "Zaimplementuj `reverse_linked(head)` — odwróć linked list in-place (iteracyjnie, O(n), O(1) pamięci). Zwróć nową głowę.",
      starterCode:
        "class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\ndef reverse_linked(head):\n    pass",
      testCode:
        "def build(xs):\n    dummy = ListNode()\n    curr = dummy\n    for x in xs:\n        curr.next = ListNode(x)\n        curr = curr.next\n    return dummy.next\n\ndef to_list(head):\n    out = []\n    while head:\n        out.append(head.val)\n        head = head.next\n    return out\n\nassert to_list(reverse_linked(build([1, 2, 3]))) == [3, 2, 1]\nassert to_list(reverse_linked(build([]))) == []\nassert to_list(reverse_linked(build([42]))) == [42]\nassert to_list(reverse_linked(build([1, 2]))) == [2, 1]",
    },
    {
      id: "dsa-L11-E3",
      kind: "python-code",
      prompt:
        "Zaimplementuj `middle_node(head)` — zwraca węzeł pośrodku. Dla parzystej długości zwróć DRUGI środkowy. Użyj fast/slow pointers.",
      starterCode:
        "class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\ndef middle_node(head):\n    pass",
      testCode:
        "def build(xs):\n    dummy = ListNode()\n    curr = dummy\n    for x in xs:\n        curr.next = ListNode(x)\n        curr = curr.next\n    return dummy.next\n\nassert middle_node(build([1, 2, 3, 4, 5])).val == 3\nassert middle_node(build([1, 2, 3, 4])).val == 3\nassert middle_node(build([1])).val == 1\nassert middle_node(build([1, 2])).val == 2",
    },
    {
      id: "dsa-L11-E4",
      kind: "multiple-choice",
      prompt: "Dlaczego fast/slow pointer znajduje środek w jednym przejściu?",
      options: [
        "Bo fast używa indeksu, slow value",
        "Bo fast idzie 2x szybciej — gdy dojdzie do końca, slow jest w środku",
        "Bo fast jest w C",
        "Dla parzystych list nie działa",
      ],
      answerIndex: 1,
    },
  ],
};
