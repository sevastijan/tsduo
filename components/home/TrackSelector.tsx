"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { TRACKS } from "@/lib/curriculum/tracks";
import { useProgress } from "@/lib/store/progress";
import { getLessonsForTrack } from "@/lib/curriculum";

export function TrackSelector() {
  const [mounted, setMounted] = useState(false);
  const completed = useProgress((s) => s.lessonsCompleted);
  useEffect(() => setMounted(true), []);

  const completedSet = new Set(completed);

  return (
    <main className="px-4 py-8 pb-24 space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-[var(--color-accent)]">tsduo</h1>
        <p className="text-slate-400 text-sm">Wybierz ścieżkę nauki</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
        {TRACKS.map((t) => {
          const lessons = getLessonsForTrack(t.id);
          const done = mounted ? lessons.filter((l) => completedSet.has(l.id)).length : 0;
          const total = lessons.length;
          const pct = total === 0 ? 0 : Math.round((done / total) * 100);
          const empty = total === 0;
          return (
            <Link
              key={t.id}
              href={`/t/${t.id}` as any}
              className="block rounded-xl border border-slate-700 bg-[var(--color-surface)] p-5 hover:border-[var(--color-accent)] transition-colors"
              style={{ borderLeftColor: t.color, borderLeftWidth: "4px" }}
            >
              <div className="flex items-start justify-between">
                <div className="text-3xl">{t.icon}</div>
                {mounted && !empty && (
                  <div className="text-xs text-slate-400">{done}/{total}</div>
                )}
              </div>
              <div className="mt-3 text-lg font-semibold">{t.title}</div>
              <div className="mt-1 text-sm text-slate-400">{t.description}</div>
              {mounted && !empty && (
                <div className="mt-3 h-1 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full transition-all duration-300"
                    style={{ width: `${pct}%`, backgroundColor: t.color }}
                  />
                </div>
              )}
              {empty && (
                <div className="mt-3 text-xs text-slate-500 italic">Wkrótce — content w przygotowaniu</div>
              )}
            </Link>
          );
        })}
      </div>
    </main>
  );
}
