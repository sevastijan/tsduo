import type { Lesson, TrackId } from "./types";
import { L01 as TS_L01 } from "./tracks/typescript/junior/L01";
import { L02 as TS_L02 } from "./tracks/typescript/junior/L02";
import { L03 as TS_L03 } from "./tracks/typescript/junior/L03";
import { L04 as TS_L04 } from "./tracks/typescript/junior/L04";
import { L05 as TS_L05 } from "./tracks/typescript/junior/L05";
import { L06 as TS_L06 } from "./tracks/typescript/junior/L06";
import { L07 as TS_L07 } from "./tracks/typescript/junior/L07";
import { L08 as TS_L08 } from "./tracks/typescript/junior/L08";
import { L09 as TS_L09 } from "./tracks/typescript/junior/L09";
import { L10 as TS_L10 } from "./tracks/typescript/junior/L10";
import { L11 as TS_L11 } from "./tracks/typescript/junior/L11";
import { L12 as TS_L12 } from "./tracks/typescript/junior/L12";
import { L13 as TS_L13 } from "./tracks/typescript/junior/L13";
import { L14 as TS_L14 } from "./tracks/typescript/junior/L14";
import { L15 as TS_L15 } from "./tracks/typescript/junior/L15";

export interface Section {
  track: TrackId;
  level: "junior" | "mid" | "senior";
  title: string;
  lessons: Lesson[];
}

const TS_JUNIOR: Lesson[] = [
  TS_L01, TS_L02, TS_L03, TS_L04, TS_L05,
  TS_L06, TS_L07, TS_L08, TS_L09, TS_L10,
  TS_L11, TS_L12, TS_L13, TS_L14, TS_L15,
];

const SQL_JUNIOR: Lesson[] = [];
const PY_JUNIOR: Lesson[] = [];
const DSA_JUNIOR: Lesson[] = [];

export const SECTIONS_BY_TRACK: Record<TrackId, Section[]> = {
  typescript: [{ track: "typescript", level: "junior", title: "Junior", lessons: TS_JUNIOR }],
  sql: [{ track: "sql", level: "junior", title: "Junior", lessons: SQL_JUNIOR }],
  python: [{ track: "python", level: "junior", title: "Junior", lessons: PY_JUNIOR }],
  dsa: [{ track: "dsa", level: "junior", title: "Junior", lessons: DSA_JUNIOR }],
};

export function getLesson(id: string): Lesson | undefined {
  for (const sections of Object.values(SECTIONS_BY_TRACK)) {
    for (const s of sections) {
      const l = s.lessons.find((x) => x.id === id);
      if (l) return l;
    }
  }
  return undefined;
}

export function getAllLessons(): Lesson[] {
  return Object.values(SECTIONS_BY_TRACK).flat().flatMap((s) => s.lessons);
}

export function getLessonsForTrack(track: TrackId): Lesson[] {
  return (SECTIONS_BY_TRACK[track] ?? []).flatMap((s) => s.lessons);
}

export function getSectionsForTrack(track: TrackId): Section[] {
  return SECTIONS_BY_TRACK[track] ?? [];
}

export function getNextLessonInTrack(id: string): Lesson | undefined {
  const lesson = getLesson(id);
  if (!lesson) return undefined;
  const lessons = getLessonsForTrack(lesson.track);
  const idx = lessons.findIndex((l) => l.id === id);
  return idx >= 0 && idx < lessons.length - 1 ? lessons[idx + 1] : undefined;
}

// Backwards-compat for existing callers (used by CourseMap before refactor to TrackMap)
export const SECTIONS = Object.values(SECTIONS_BY_TRACK).flat();

export function getNextLesson(id: string): Lesson | undefined {
  return getNextLessonInTrack(id);
}
