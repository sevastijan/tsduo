import type { Lesson, Section } from "./types";
import { L01 } from "./junior/L01";
import { L02 } from "./junior/L02";
import { L03 } from "./junior/L03";
import { L04 } from "./junior/L04";
import { L05 } from "./junior/L05";
import { L06 } from "./junior/L06";
import { L07 } from "./junior/L07";
import { L08 } from "./junior/L08";
import { L09 } from "./junior/L09";
import { L10 } from "./junior/L10";
import { L11 } from "./junior/L11";
import { L12 } from "./junior/L12";
import { L13 } from "./junior/L13";
import { L14 } from "./junior/L14";
import { L15 } from "./junior/L15";

const juniorLessons: Lesson[] = [
  L01, L02, L03, L04, L05, L06, L07, L08, L09, L10, L11, L12, L13, L14, L15,
];

export const SECTIONS: Section[] = [
  { level: "junior", title: "Junior", lessons: juniorLessons },
];

export function getLesson(id: string): Lesson | undefined {
  for (const s of SECTIONS) {
    const l = s.lessons.find((x) => x.id === id);
    if (l) return l;
  }
  return undefined;
}

export function getAllLessons(): Lesson[] {
  return SECTIONS.flatMap((s) => s.lessons);
}

export function getNextLesson(currentId: string): Lesson | undefined {
  const all = getAllLessons();
  const idx = all.findIndex((l) => l.id === currentId);
  return idx >= 0 ? all[idx + 1] : undefined;
}
