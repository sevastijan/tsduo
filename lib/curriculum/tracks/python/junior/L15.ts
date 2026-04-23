import type { Lesson } from "@/lib/curriculum/types";

export const L15: Lesson = {
  id: "py-junior-L15",
  track: "python",
  level: "junior",
  order: 15,
  title: "Boss Junior: mini TodoList",
  isBoss: true,
  theory: `Pora połączyć wszystko z sekcji Junior: dict, funkcje, comprehensions, kontrola przepływu.\n\nBudujesz mini-API do zarządzania listą zadań. Stan to dict mapujący \`id → {"title": str, "done": bool}\`. Zadania mają auto-inkrementalne ID (1, 2, 3, …). API ma 4 funkcje: \`add_task\`, \`complete_task\`, \`remove_task\`, \`pending_titles\`.`,
  exercises: [
    {
      id: "py-L15-E1",
      kind: "multiple-choice",
      prompt:
        "Który typ danych najlepiej nadaje się na stan TodoList mapujący id → task?",
      options: ["list", "tuple", "dict", "set"],
      answerIndex: 2,
    },
    {
      id: "py-L15-E2",
      kind: "python-code",
      prompt:
        "Zaimplementuj `add_task(todos, title)`. Dodaje nowy task do dict `todos` z kolejnym id (1, 2, 3, …). Zwraca nadane id. Task to dict `{'title': title, 'done': False}`.",
      starterCode:
        "def add_task(todos, title):\n    # todos: dict[int, dict]\n    # return new int id\n    pass",
      testCode:
        "todos = {}\nassert add_task(todos, 'write code') == 1\nassert add_task(todos, 'write tests') == 2\nassert add_task(todos, 'deploy') == 3\nassert todos == {1: {'title': 'write code', 'done': False}, 2: {'title': 'write tests', 'done': False}, 3: {'title': 'deploy', 'done': False}}\n\n# Start from empty each call: adding after remove doesn't reuse IDs\ntodos2 = {5: {'title': 'old', 'done': True}}\nassert add_task(todos2, 'new') == 6",
    },
    {
      id: "py-L15-E3",
      kind: "python-code",
      prompt:
        "Zaimplementuj `complete_task(todos, task_id)`. Ustawia `done: True` dla zadania o podanym id. Zwraca `True` jeśli task istniał, `False` w przeciwnym razie.",
      starterCode: "def complete_task(todos, task_id):\n    pass",
      testCode:
        "todos = {1: {'title': 'a', 'done': False}, 2: {'title': 'b', 'done': False}}\nassert complete_task(todos, 1) == True\nassert todos[1]['done'] == True\nassert todos[2]['done'] == False\nassert complete_task(todos, 999) == False\nassert complete_task({}, 1) == False",
    },
    {
      id: "py-L15-E4",
      kind: "python-code",
      prompt:
        "Zaimplementuj `remove_task(todos, task_id)`. Usuwa task o podanym id z dict. Zwraca `True` jeśli istniał, `False` w przeciwnym razie.",
      starterCode: "def remove_task(todos, task_id):\n    pass",
      testCode:
        "todos = {1: {'title': 'a', 'done': False}, 2: {'title': 'b', 'done': True}}\nassert remove_task(todos, 1) == True\nassert 1 not in todos\nassert 2 in todos\nassert remove_task(todos, 999) == False\nassert remove_task(todos, 2) == True\nassert todos == {}",
    },
    {
      id: "py-L15-E5",
      kind: "python-code",
      prompt:
        "Zaimplementuj `pending_titles(todos)`. Zwraca listę tytułów zadań, które nie są jeszcze ukończone, w kolejności po id (rosnąco). Użyj comprehension.",
      starterCode: "def pending_titles(todos):\n    pass",
      testCode:
        "todos = {1: {'title': 'a', 'done': False}, 2: {'title': 'b', 'done': True}, 3: {'title': 'c', 'done': False}}\nassert pending_titles(todos) == ['a', 'c']\nassert pending_titles({}) == []\nassert pending_titles({1: {'title': 'x', 'done': True}}) == []\n# order by id regardless of insertion order:\ntodos2 = {3: {'title': 'third', 'done': False}, 1: {'title': 'first', 'done': False}, 2: {'title': 'second', 'done': True}}\nassert pending_titles(todos2) == ['first', 'third']",
    },
  ],
};
