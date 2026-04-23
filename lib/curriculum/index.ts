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
import { L01 as SQL_L01 } from "./tracks/sql/junior/L01";
import { L02 as SQL_L02 } from "./tracks/sql/junior/L02";
import { L03 as SQL_L03 } from "./tracks/sql/junior/L03";
import { L04 as SQL_L04 } from "./tracks/sql/junior/L04";
import { L05 as SQL_L05 } from "./tracks/sql/junior/L05";
import { L06 as SQL_L06 } from "./tracks/sql/junior/L06";
import { L07 as SQL_L07 } from "./tracks/sql/junior/L07";
import { L08 as SQL_L08 } from "./tracks/sql/junior/L08";
import { L09 as SQL_L09 } from "./tracks/sql/junior/L09";
import { L10 as SQL_L10 } from "./tracks/sql/junior/L10";
import { L11 as SQL_L11 } from "./tracks/sql/junior/L11";
import { L12 as SQL_L12 } from "./tracks/sql/junior/L12";
import { L13 as SQL_L13 } from "./tracks/sql/junior/L13";
import { L14 as SQL_L14 } from "./tracks/sql/junior/L14";
import { L15 as SQL_L15 } from "./tracks/sql/junior/L15";
import { L01 as PY_L01 } from "./tracks/python/junior/L01";
import { L02 as PY_L02 } from "./tracks/python/junior/L02";
import { L03 as PY_L03 } from "./tracks/python/junior/L03";
import { L04 as PY_L04 } from "./tracks/python/junior/L04";
import { L05 as PY_L05 } from "./tracks/python/junior/L05";
import { L06 as PY_L06 } from "./tracks/python/junior/L06";
import { L07 as PY_L07 } from "./tracks/python/junior/L07";
import { L08 as PY_L08 } from "./tracks/python/junior/L08";
import { L09 as PY_L09 } from "./tracks/python/junior/L09";
import { L10 as PY_L10 } from "./tracks/python/junior/L10";
import { L11 as PY_L11 } from "./tracks/python/junior/L11";
import { L12 as PY_L12 } from "./tracks/python/junior/L12";
import { L13 as PY_L13 } from "./tracks/python/junior/L13";
import { L14 as PY_L14 } from "./tracks/python/junior/L14";
import { L15 as PY_L15 } from "./tracks/python/junior/L15";
import { L01 as DSA_L01 } from "./tracks/dsa/junior/L01";
import { L02 as DSA_L02 } from "./tracks/dsa/junior/L02";
import { L03 as DSA_L03 } from "./tracks/dsa/junior/L03";
import { L04 as DSA_L04 } from "./tracks/dsa/junior/L04";
import { L05 as DSA_L05 } from "./tracks/dsa/junior/L05";
import { L06 as DSA_L06 } from "./tracks/dsa/junior/L06";
import { L07 as DSA_L07 } from "./tracks/dsa/junior/L07";
import { L08 as DSA_L08 } from "./tracks/dsa/junior/L08";
import { L09 as DSA_L09 } from "./tracks/dsa/junior/L09";
import { L10 as DSA_L10 } from "./tracks/dsa/junior/L10";
import { L11 as DSA_L11 } from "./tracks/dsa/junior/L11";
import { L12 as DSA_L12 } from "./tracks/dsa/junior/L12";
import { L13 as DSA_L13 } from "./tracks/dsa/junior/L13";
import { L14 as DSA_L14 } from "./tracks/dsa/junior/L14";
import { L15 as DSA_L15 } from "./tracks/dsa/junior/L15";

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

const SQL_JUNIOR: Lesson[] = [
  SQL_L01, SQL_L02, SQL_L03, SQL_L04, SQL_L05,
  SQL_L06, SQL_L07, SQL_L08, SQL_L09, SQL_L10,
  SQL_L11, SQL_L12, SQL_L13, SQL_L14, SQL_L15,
];
const PY_JUNIOR: Lesson[] = [
  PY_L01, PY_L02, PY_L03, PY_L04, PY_L05,
  PY_L06, PY_L07, PY_L08, PY_L09, PY_L10,
  PY_L11, PY_L12, PY_L13, PY_L14, PY_L15,
];
const DSA_JUNIOR: Lesson[] = [
  DSA_L01, DSA_L02, DSA_L03, DSA_L04, DSA_L05,
  DSA_L06, DSA_L07, DSA_L08, DSA_L09, DSA_L10,
  DSA_L11, DSA_L12, DSA_L13, DSA_L14, DSA_L15,
];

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
