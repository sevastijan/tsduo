import type { Lesson, Section } from "./types";
import { L01 } from "./junior/L01";
import { L02 } from "./junior/L02";
import { L03 } from "./junior/L03";
import { L04 } from "./junior/L04";
import { L05 } from "./junior/L05";

const juniorLessons: Lesson[] = [L01, L02, L03, L04, L05];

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
