"use client";

import { useEffect, useState } from "react";
import { useProgress } from "@/lib/store/progress";

export function XpBadge() {
  const [mounted, setMounted] = useState(false);
  const xp = useProgress((s) => s.totalXp);
  const streak = useProgress((s) => s.currentStreak);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="text-[var(--color-xp)]">⚡ {xp}</span>
      <span className="text-orange-400">🔥 {streak}</span>
    </div>
  );
}
