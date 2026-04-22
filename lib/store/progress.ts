import { create } from "zustand";
import { persist } from "zustand/middleware";
import { computeStreak } from "@/lib/xp";
import { checkAchievements, type ProgressSnapshot } from "@/lib/achievements";

interface ProgressState {
  totalXp: number;
  currentStreak: number;
  lastActiveAt: number | null;
  lessonsCompleted: string[];
  unlockedAchievements: string[];
  perfectBosses: string[];
  typeChallengesSolved: number;

  addXp: (amount: number) => void;
  completeLesson: (lessonId: string, opts: { isBoss: boolean; perfect: boolean }) => string[];
  markTypeChallengeSolved: () => void;
}

export const useProgress = create<ProgressState>()(
  persist(
    (set, get) => ({
      totalXp: 0,
      currentStreak: 0,
      lastActiveAt: null,
      lessonsCompleted: [],
      unlockedAchievements: [],
      perfectBosses: [],
      typeChallengesSolved: 0,

      addXp: (amount) => set((s) => ({ totalXp: s.totalXp + amount })),

      completeLesson: (lessonId, opts) => {
        const s = get();
        const now = Date.now();
        const streak = computeStreak({
          lastActiveAt: s.lastActiveAt,
          currentStreak: s.currentStreak,
          now,
        });

        const lessonsCompleted = s.lessonsCompleted.includes(lessonId)
          ? s.lessonsCompleted
          : [...s.lessonsCompleted, lessonId];

        const perfectBosses =
          opts.isBoss && opts.perfect && !s.perfectBosses.includes(lessonId)
            ? [...s.perfectBosses, lessonId]
            : s.perfectBosses;

        const snapshot: ProgressSnapshot = {
          totalXp: s.totalXp,
          currentStreak: streak.currentStreak,
          lessonsCompleted: new Set(lessonsCompleted),
          perfectBoss: perfectBosses.length > 0,
          typeChallengesSolved: s.typeChallengesSolved,
          unlocked: new Set(s.unlockedAchievements),
        };
        const newly = checkAchievements(snapshot);

        set({
          currentStreak: streak.currentStreak,
          lastActiveAt: streak.lastActiveAt,
          lessonsCompleted,
          perfectBosses,
          unlockedAchievements: [...s.unlockedAchievements, ...newly],
        });
        return newly;
      },

      markTypeChallengeSolved: () =>
        set((s) => ({ typeChallengesSolved: s.typeChallengesSolved + 1 })),
    }),
    {
      name: "tsduo-progress",
      version: 2,
      migrate: (persisted, version) => {
        if (!persisted || typeof persisted !== "object") return persisted;
        const state = persisted as Record<string, unknown>;

        if (version < 2) {
          // Prefix old pre-v2 lesson IDs with "ts-"
          if (Array.isArray(state.lessonsCompleted)) {
            state.lessonsCompleted = (state.lessonsCompleted as string[]).map((id) =>
              /^junior-L\d+$/.test(id) ? `ts-${id}` : id,
            );
          }
          if (Array.isArray(state.perfectBosses)) {
            state.perfectBosses = (state.perfectBosses as string[]).map((id) =>
              /^junior-L\d+$/.test(id) ? `ts-${id}` : id,
            );
          }
          if (Array.isArray(state.unlockedAchievements)) {
            state.unlockedAchievements = (state.unlockedAchievements as string[]).map((id) =>
              id === "junior-complete" ? "ts-junior-complete" : id,
            );
          }
        }

        return state;
      },
    },
  ),
);
