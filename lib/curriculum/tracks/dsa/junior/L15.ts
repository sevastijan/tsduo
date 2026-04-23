import type { Lesson } from "@/lib/curriculum/types";

export const L15: Lesson = {
  id: "dsa-junior-L15",
  track: "dsa",
  level: "junior",
  order: 15,
  title: "Boss Junior: LRU Cache",
  isBoss: true,
  theory: `**LRU Cache** (Least Recently Used) — cache o ograniczonej pojemności, który wywala *najrzadziej używany* element gdy się zapełni. Klasyczny wywiad techniczny.\n\n**API**:\n- \`get(key)\` → wartość lub \`-1\` jeśli brak (i oznacz jako niedawno użyty)\n- \`put(key, value)\` → dodaj lub zaktualizuj; przy przepełnieniu wywal LRU\n\n**Trick do O(1)**: dict (dla szybkiego lookupu) + doubly linked list (dla kolejności użyć). Gdy element się "używa", wyjmujesz go i przesuwasz na czoło. Przy przepełnieniu usuwasz z ogona.\n\n**Uproszczenie**: w Pythonie wystarczy \`collections.OrderedDict\` — ma \`move_to_end(key)\` i \`popitem(last=False)\`.\n\nPora wszystko połączyć.`,
  exercises: [
    {
      id: "dsa-L15-E1",
      kind: "multiple-choice",
      prompt:
        "Dlaczego sam `dict` nie wystarczy do LRU Cache z O(1) operacjami?",
      options: [
        "Bo dict nie jest O(1)",
        "Bo dict nie śledzi *kolejności użycia* — tylko wstawianie",
        "Bo dict nie obsługuje del",
        "Bo dict ma limit",
      ],
      answerIndex: 1,
    },
    {
      id: "dsa-L15-E2",
      kind: "python-code",
      prompt:
        "Zaimplementuj klasę `LRUCache(capacity)` z metodą `get(key)` zwracającą wartość lub `-1` i `put(key, value)` wstawiającą/aktualizującą. Gdy cache pełny, wywal LRU. Użyj `OrderedDict`.",
      starterCode:
        "from collections import OrderedDict\n\nclass LRUCache:\n    def __init__(self, capacity):\n        pass\n\n    def get(self, key):\n        pass\n\n    def put(self, key, value):\n        pass",
      testCode:
        "c = LRUCache(2)\nc.put(1, 1)\nc.put(2, 2)\nassert c.get(1) == 1   # {2=2, 1=1}\nc.put(3, 3)             # evicts 2 → {1=1, 3=3}\nassert c.get(2) == -1\nc.put(4, 4)             # evicts 1 → {3=3, 4=4}\nassert c.get(1) == -1\nassert c.get(3) == 3\nassert c.get(4) == 4",
    },
    {
      id: "dsa-L15-E3",
      kind: "python-code",
      prompt:
        "Zaimplementuj `LRUCacheList(capacity)` — to samo API co wyżej, ale NIE używaj OrderedDict. Użyj dict + doubly linked list (klasa `Node` z prev/next). Dodaj dummy head i tail żeby uniknąć edge cases.",
      starterCode:
        "class Node:\n    def __init__(self, key=0, val=0):\n        self.key = key\n        self.val = val\n        self.prev = None\n        self.next = None\n\nclass LRUCacheList:\n    def __init__(self, capacity):\n        pass\n\n    def get(self, key):\n        pass\n\n    def put(self, key, value):\n        pass",
      testCode:
        "c = LRUCacheList(2)\nc.put(1, 10)\nc.put(2, 20)\nassert c.get(1) == 10\nc.put(3, 30)  # evicts 2\nassert c.get(2) == -1\nassert c.get(3) == 30\nc.put(1, 100)  # update, not evict\nassert c.get(1) == 100\nc.put(4, 40)  # evicts 3\nassert c.get(3) == -1\nassert c.get(1) == 100\nassert c.get(4) == 40",
    },
    {
      id: "dsa-L15-E4",
      kind: "multiple-choice",
      prompt: "Co to znaczy, że LRU Cache ma wszystkie operacje w O(1)?",
      options: [
        "Zabiera stałą pamięć",
        "Zarówno get, jak i put wykonują się w czasie niezależnym od rozmiaru cache",
        "Nie ma limitu",
        "Działa tylko dla intów",
      ],
      answerIndex: 1,
    },
    {
      id: "dsa-L15-E5",
      kind: "python-code",
      prompt:
        "Zaimplementuj `simulate_lru(capacity, ops)` gdzie `ops` to lista operacji: każda to tuple `('get', key)` lub `('put', key, value)`. Zwróć listę wyników `get` (ignoruj `put`).",
      starterCode:
        "from collections import OrderedDict\n\ndef simulate_lru(capacity, ops):\n    pass",
      testCode:
        "ops = [('put', 1, 1), ('put', 2, 2), ('get', 1), ('put', 3, 3), ('get', 2), ('put', 4, 4), ('get', 1), ('get', 3), ('get', 4)]\nassert simulate_lru(2, ops) == [1, -1, -1, 3, 4]\nassert simulate_lru(1, [('put', 1, 1), ('get', 1)]) == [1]\nassert simulate_lru(2, []) == []\nassert simulate_lru(2, [('get', 1)]) == [-1]",
    },
  ],
};
