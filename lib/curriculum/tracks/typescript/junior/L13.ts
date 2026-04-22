import type { Lesson } from "@/lib/curriculum/types";

export const L13: Lesson = {
  id: "ts-junior-L13",
  track: "typescript",
  level: "junior",
  order: 13,
  title: "type vs interface",
  theory: `\`type\` umie wszystko co \`interface\`, plus: unie, przecięcia, typy warunkowe, mapped types, template literals. \`interface\` ma declaration merging i czasem lepiej współpracuje z bibliotekami (np. React). Zasada: domyślnie \`type\`, \`interface\` gdy robisz publiczne API lub chcesz merging.`,
  exercises: [
    {
      id: "ts-L13-E1",
      kind: "multiple-choice",
      prompt: "Co umie `type` a nie umie `interface`?",
      options: [
        "Rozszerzanie przez extends",
        "Unie (`A | B`)",
        "Opisywanie obiektów",
        "Bycie eksportowane",
      ],
      answerIndex: 1,
    },
    {
      id: "ts-L13-E2",
      kind: "multiple-choice",
      prompt: "Declaration merging ma...",
      options: ["type", "interface", "oba", "żaden"],
      answerIndex: 1,
    },
    {
      id: "ts-L13-E3",
      kind: "match-pairs",
      prompt: "Wybierz narzędzie",
      pairs: [
        { left: "Union A|B", right: "type" },
        { left: "Declaration merging", right: "interface" },
        { left: "Mapped type", right: "type" },
        { left: "Rozszerzanie przez extends", right: "interface" },
      ],
    },
  ],
};
