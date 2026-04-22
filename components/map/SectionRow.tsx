"use client";

import type { Lesson } from "@/lib/curriculum/types";
import { LessonNode } from "./LessonNode";

interface Props {
  title: string;
  lessons: Lesson[];
  completedIds: Set<string>;
}

const ZIGZAG = [0, 40, 80, 40, 0, -40, -80, -40];

export function SectionRow({ title, lessons, completedIds }: Props) {
  let availableAssigned = false;
  return (
    <section className="py-8">
      <h2 className="text-center text-xl font-semibold text-slate-200 mb-6">{title}</h2>
      <div className="flex flex-col items-center gap-6">
        {lessons.map((lesson, i) => {
          const completed = completedIds.has(lesson.id);
          let status: "locked" | "available" | "completed";
          if (completed) {
            status = "completed";
          } else if (!availableAssigned) {
            status = "available";
            availableAssigned = true;
          } else {
            status = "locked";
          }
          return (
            <LessonNode
              key={lesson.id}
              lesson={lesson}
              status={status}
              offset={ZIGZAG[i % ZIGZAG.length] ?? 0}
            />
          );
        })}
      </div>
    </section>
  );
}
