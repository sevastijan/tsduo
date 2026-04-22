"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useReview } from "@/lib/store/review";
import { getAllLessons } from "@/lib/curriculum";

export default function ReviewPage() {
  const [mounted, setMounted] = useState(false);
  const items = useReview((s) => s.items);
  useEffect(() => setMounted(true), []);
  if (!mounted) return <main className="p-6 text-slate-400">Ładowanie…</main>;

  const now = Date.now();
  const due = Object.values(items).filter((i) => i.dueAt <= now);

  const lessons = getAllLessons();
  const lessonWithDue = lessons
    .map((l) => ({
      lesson: l,
      dueCount: l.exercises.filter((e) => due.some((d) => d.exerciseId === e.id)).length,
    }))
    .filter((x) => x.dueCount > 0);

  return (
    <main className="p-6 space-y-4 pb-24">
      <h1 className="text-3xl font-bold">Review</h1>
      <p className="text-slate-400 text-sm">
        {due.length > 0
          ? `${due.length} ćwiczeń czeka na powtórkę.`
          : "Nic do powtórki — świetna robota!"}
      </p>
      {lessonWithDue.map(({ lesson, dueCount }) => (
        <Link
          key={lesson.id}
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          href={(lesson.isBoss ? `/t/${lesson.track}/boss/${lesson.id}` : `/t/${lesson.track}/lesson/${lesson.id}`) as any}
          className="block p-4 bg-[var(--color-surface)] rounded-lg border border-slate-700"
        >
          <div className="font-semibold">{lesson.title}</div>
          <div className="text-sm text-slate-400">{dueCount} do powtórki</div>
        </Link>
      ))}
    </main>
  );
}
