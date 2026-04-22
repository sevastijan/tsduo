import type { Lesson } from "@/lib/curriculum/types";

export const L08: Lesson = {
  id: "ts-junior-L08",
  track: "typescript",
  level: "junior",
  order: 8,
  title: "enum vs as const",
  theory: `\`enum\` generuje dodatkowy kod w runtime i ma kilka quirków (numeric enumy są bidirectional). W nowym kodzie wybieraj \`const\` z \`as const\`:\n\n\`\`\`ts\nconst Colors = { Red: 'red', Blue: 'blue' } as const;\ntype Color = typeof Colors[keyof typeof Colors];\n\`\`\`\n\nBrak extra JS-u, pełna kontrola nad typami.`,
  gotcha: "`const enum` jest wycinany przy kompilacji, ale nie działa przy `isolatedModules: true` (czyli w Next.js).",
  exercises: [
    {
      id: "ts-L08-E1",
      kind: "multiple-choice",
      prompt: "Dlaczego `as const` zazwyczaj wygrywa z `enum`?",
      options: [
        "Bo jest nowszy",
        "Bo nie generuje dodatkowego runtime JS-u",
        "Bo obsługuje inheritance",
        "Bo jest wbudowany w DOM",
      ],
      answerIndex: 1,
    },
    {
      id: "ts-L08-E2",
      kind: "fill-blank",
      prompt: "Wyciągnij union z obiektu: `type Color = typeof Colors[___ typeof Colors]`",
      template: "type Color = typeof Colors[___ typeof Colors]",
      answer: "keyof",
    },
    {
      id: "ts-L08-E3",
      kind: "multiple-choice",
      prompt: "`const enum` w Next.js...",
      options: ["Działa zawsze", "Nie działa — isolatedModules: true", "Wymaga flagi --experimental", "Działa tylko w dev"],
      answerIndex: 1,
    },
    {
      id: "ts-L08-E4",
      kind: "reorder",
      prompt: "Ułóż definicję koloru przez `as const`",
      items: [
        "const Colors = {",
        "  Red: 'red',",
        "  Blue: 'blue',",
        "} as const;",
        "type Color = typeof Colors[keyof typeof Colors];",
      ],
    },
  ],
};
