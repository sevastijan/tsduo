import type { Lesson } from "@/lib/curriculum/types";

export const L12: Lesson = {
  id: "dsa-junior-L12",
  track: "dsa",
  level: "junior",
  order: 12,
  title: "Merge Two Sorted Lists",
  theory: `Klasyczny problem merge-sort'a: mając dwie POSORTOWANE linked listy \`l1\` i \`l2\`, połącz je w jedną posortowaną.\n\nIdiom z dummy head + wskaźnikiem \`tail\`:\n\n\`\`\`python\ndef merge(l1, l2):\n    dummy = ListNode()\n    tail = dummy\n    while l1 and l2:\n        if l1.val <= l2.val:\n            tail.next = l1\n            l1 = l1.next\n        else:\n            tail.next = l2\n            l2 = l2.next\n        tail = tail.next\n    tail.next = l1 or l2\n    return dummy.next\n\`\`\`\n\nO(n+m) czas, O(1) extra pamięci (rewire in-place).`,
  exercises: [
    {
      id: "dsa-L12-E1",
      kind: "python-code",
      prompt:
        "Zaimplementuj `merge_sorted_lists(l1, l2)` — obie są już posortowane, połącz w jedną posortowaną. Zwróć głowę. Pusta + cokolwiek = cokolwiek.",
      starterCode:
        "class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\ndef merge_sorted_lists(l1, l2):\n    pass",
      testCode:
        "def build(xs):\n    dummy = ListNode()\n    curr = dummy\n    for x in xs:\n        curr.next = ListNode(x)\n        curr = curr.next\n    return dummy.next\n\ndef to_list(head):\n    out = []\n    while head:\n        out.append(head.val)\n        head = head.next\n    return out\n\nassert to_list(merge_sorted_lists(build([1, 2, 4]), build([1, 3, 4]))) == [1, 1, 2, 3, 4, 4]\nassert to_list(merge_sorted_lists(build([]), build([]))) == []\nassert to_list(merge_sorted_lists(build([]), build([1, 2]))) == [1, 2]\nassert to_list(merge_sorted_lists(build([5]), build([1, 3]))) == [1, 3, 5]",
    },
    {
      id: "dsa-L12-E2",
      kind: "python-code",
      prompt:
        "Zaimplementuj `merge_sorted_arrays(a, b)` — zwykłe listy (nie linked). Zwróć nową posortowaną listę. O(n+m) czas, bez `sorted`.",
      starterCode: "def merge_sorted_arrays(a, b):\n    pass",
      testCode:
        "assert merge_sorted_arrays([1, 3, 5], [2, 4, 6]) == [1, 2, 3, 4, 5, 6]\nassert merge_sorted_arrays([], [1, 2]) == [1, 2]\nassert merge_sorted_arrays([], []) == []\nassert merge_sorted_arrays([1, 1], [1]) == [1, 1, 1]\nassert merge_sorted_arrays([10], [1, 5]) == [1, 5, 10]",
    },
    {
      id: "dsa-L12-E3",
      kind: "multiple-choice",
      prompt:
        "Dlaczego używamy dummy head w merge?",
      options: [
        "Dla wydajności",
        "Żeby nie musieć osobno obsługiwać wyboru pierwszego elementu",
        "Żeby lista była cykliczna",
        "To antywzorzec",
      ],
      answerIndex: 1,
    },
    {
      id: "dsa-L12-E4",
      kind: "multiple-choice",
      prompt: "Jaka jest złożoność merge dwóch posortowanych list o długościach `n` i `m`?",
      options: ["O(1)", "O(log(n+m))", "O(n+m)", "O(n*m)"],
      answerIndex: 2,
    },
  ],
};
