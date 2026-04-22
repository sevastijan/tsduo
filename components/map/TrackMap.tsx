"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getSectionsForTrack } from "@/lib/curriculum";
import { getTrack } from "@/lib/curriculum/tracks";
import { useProgress } from "@/lib/store/progress";
import type { TrackId } from "@/lib/curriculum/types";
import { SectionRow } from "./SectionRow";

interface Props {
  trackId: TrackId;
}

export function TrackMap({ trackId }: Props) {
  const [mounted, setMounted] = useState(false);
  const completed = useProgress((s) => s.lessonsCompleted);
  useEffect(() => setMounted(true), []);

  const meta = getTrack(trackId);
  const sections = getSectionsForTrack(trackId);

  if (!meta) {
    return <main className="p-6 text-slate-400">Nieznana ścieżka.</main>;
  }

  if (!mounted) {
    return <div className="p-6 text-center text-slate-400">Ładowanie postępu…</div>;
  }

  const completedIds = new Set(completed);
  const empty = sections.every((s) => s.lessons.length === 0);

  return (
    <main className="pb-24 px-4">
      <div className="sticky top-0 z-10 bg-[var(--color-bg)]/90 backdrop-blur border-b border-slate-800 px-1 py-3 flex items-center gap-3">
        <Link href="/" className="text-slate-400 text-sm">← Ścieżki</Link>
        <span className="text-2xl">{meta.icon}</span>
        <h1 className="text-lg font-bold" style={{ color: meta.color }}>{meta.title}</h1>
      </div>
      {empty ? (
        <div className="text-center py-20 text-slate-500">
          Content dla tej ścieżki jest w przygotowaniu.
        </div>
      ) : (
        sections.map((s) => (
          <SectionRow
            key={`${s.track}-${s.level}`}
            title={s.title}
            lessons={s.lessons}
            completedIds={completedIds}
          />
        ))
      )}
    </main>
  );
}
