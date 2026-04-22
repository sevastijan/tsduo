"use client";

import Link from "next/link";
import type { Lesson } from "@/lib/curriculum/types";

interface Props {
  lesson: Lesson;
  status: "locked" | "available" | "completed";
  offset: number;
}

export function LessonNode({ lesson, status, offset }: Props) {
  const style = {
    locked: "bg-slate-700 text-slate-500 cursor-not-allowed",
    available: "bg-[var(--color-accent)] text-slate-900 shadow-lg shadow-sky-500/20 hover:scale-105",
    completed: "bg-[var(--color-success)] text-slate-900",
  }[status];

  const size = lesson.isBoss ? "w-20 h-20 text-2xl" : "w-16 h-16 text-lg";
  const label = lesson.isBoss ? "🏆" : String(lesson.order).padStart(2, "0");

  const content = (
    <div
      className={`${size} ${style} rounded-full flex items-center justify-center font-bold transition-transform`}
      aria-label={lesson.title}
    >
      {label}
    </div>
  );

  return (
    <div
      className="flex flex-col items-center gap-1"
      style={{ marginLeft: `${offset}px` }}
    >
      {status === "locked" ? (
        content
      ) : (
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        <Link href={(lesson.isBoss ? `/t/${lesson.track}/boss/${lesson.id}` : `/t/${lesson.track}/lesson/${lesson.id}`) as any}>{content}</Link>
      )}
      <span className="text-xs text-slate-400 text-center max-w-[100px]">{lesson.title}</span>
    </div>
  );
}
