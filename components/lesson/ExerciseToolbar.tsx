"use client";

import { useState } from "react";
import type { Exercise, Lesson } from "@/lib/curriculum/types";
import { getTrackDocsFallback } from "@/lib/curriculum/tracks/docs";
import { TheoryDrawer } from "./TheoryDrawer";

interface Props {
  exercise: Exercise;
  lesson: Lesson;
}

export function ExerciseToolbar({ exercise, lesson }: Props) {
  const [open, setOpen] = useState(false);

  const fallback = getTrackDocsFallback(lesson.track);
  const docsUrl = exercise.docsLink ?? lesson.docsLink ?? fallback.url;
  const docsLabel =
    exercise.docsLabel ?? (exercise.docsLink ? "Dokumentacja" : lesson.docsLink ? "Dokumentacja lekcji" : fallback.label);

  return (
    <>
      <div className="flex flex-wrap gap-2 text-xs">
        <button
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-1 rounded-full border border-slate-700 bg-slate-800/60 px-3 py-1.5 text-slate-300 hover:border-[var(--color-accent)] min-h-[32px]"
        >
          📚 Teoria
        </button>
        <a
          href={docsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-full border border-slate-700 bg-slate-800/60 px-3 py-1.5 text-slate-300 hover:border-[var(--color-accent)] min-h-[32px]"
        >
          📖 {docsLabel}
        </a>
      </div>
      <TheoryDrawer
        open={open}
        title={lesson.title}
        theory={lesson.theory}
        {...(lesson.gotcha ? { gotcha: lesson.gotcha } : {})}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
