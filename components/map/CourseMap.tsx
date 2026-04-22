"use client";

import { useEffect, useState } from "react";
import { SECTIONS } from "@/lib/curriculum";
import { useProgress } from "@/lib/store/progress";
import { SectionRow } from "./SectionRow";

export function CourseMap() {
  const [mounted, setMounted] = useState(false);
  const completed = useProgress((s) => s.lessonsCompleted);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="p-6 text-center text-slate-400">Ładowanie postępu…</div>
    );
  }

  const completedIds = new Set(completed);

  return (
    <div className="pb-24 px-4">
      {SECTIONS.map((s) => (
        <SectionRow
          key={s.level}
          title={s.title}
          lessons={s.lessons}
          completedIds={completedIds}
        />
      ))}
    </div>
  );
}
