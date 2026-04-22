"use client";

import Link from "next/link";

interface Props {
  xpGained: number;
  newAchievements: string[];
  nextHref: string;
}

export function LessonComplete({ xpGained, newAchievements, nextHref }: Props) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-6">
      <div className="text-6xl">🎉</div>
      <h1 className="text-3xl font-bold">Lekcja ukończona!</h1>
      <div className="text-xl">
        +<span className="text-[var(--color-xp)] font-bold">{xpGained}</span> XP
      </div>
      {newAchievements.length > 0 && (
        <div className="bg-amber-500/10 border border-amber-500/40 rounded-lg p-4 w-full max-w-sm">
          <strong className="text-amber-300">Nowe osiągnięcia:</strong>
          <ul className="mt-2 space-y-1 text-sm">
            {newAchievements.map((a) => (
              <li key={a}>🏅 {a}</li>
            ))}
          </ul>
        </div>
      )}
      <Link
        href={nextHref as any}
        className="w-full max-w-sm bg-[var(--color-accent)] text-slate-900 font-bold py-4 rounded-xl text-center min-h-[48px] flex items-center justify-center"
      >
        Kontynuuj
      </Link>
    </div>
  );
}
