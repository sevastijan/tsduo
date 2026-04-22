"use client";

import { useEffect, useState } from "react";
import { useProgress } from "@/lib/store/progress";
import { ACHIEVEMENTS } from "@/lib/achievements";
import { getAllLessons } from "@/lib/curriculum";

export default function ProfilePage() {
  const [mounted, setMounted] = useState(false);
  const xp = useProgress((s) => s.totalXp);
  const streak = useProgress((s) => s.currentStreak);
  const completed = useProgress((s) => s.lessonsCompleted);
  const unlocked = useProgress((s) => s.unlockedAchievements);

  useEffect(() => setMounted(true), []);
  if (!mounted) return <main className="p-6 text-slate-400">Ładowanie…</main>;

  const totalLessons = getAllLessons().length;

  return (
    <main className="p-6 space-y-6 pb-24">
      <h1 className="text-3xl font-bold">Profil</h1>
      <section className="grid grid-cols-3 gap-3">
        <Stat label="XP" value={xp} />
        <Stat label="Streak" value={streak} />
        <Stat label="Lekcje" value={`${completed.length}/${totalLessons}`} />
      </section>
      <section>
        <h2 className="text-xl font-semibold mb-3">Osiągnięcia</h2>
        <ul className="space-y-2">
          {ACHIEVEMENTS.map((a) => {
            const earned = unlocked.includes(a.id);
            return (
              <li
                key={a.id}
                className={`p-3 rounded-lg border ${
                  earned
                    ? "border-[var(--color-success)] bg-green-500/10"
                    : "border-slate-700 opacity-50"
                }`}
              >
                <div className="font-semibold">
                  {earned ? "🏅" : "🔒"} {a.title}
                </div>
                <div className="text-sm text-slate-400">{a.description}</div>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="bg-[var(--color-surface)] rounded-lg p-4 text-center">
      <div className="text-2xl font-bold text-[var(--color-accent)]">{value}</div>
      <div className="text-xs text-slate-400 uppercase">{label}</div>
    </div>
  );
}
