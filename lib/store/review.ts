import { create } from "zustand";
import { persist } from "zustand/middleware";
import { scheduleNext, dueNow, type ReviewItem } from "@/lib/srs";

interface ReviewState {
  items: Record<string, ReviewItem>;
  record: (exerciseId: string, correct: boolean) => void;
  getDue: (now: number) => ReviewItem[];
  remove: (exerciseId: string) => void;
}

export const useReview = create<ReviewState>()(
  persist(
    (set, get) => ({
      items: {},

      record: (exerciseId, correct) =>
        set((s) => {
          const current = s.items[exerciseId] ?? null;
          const next = scheduleNext(current, { correct, now: Date.now() });
          return {
            items: { ...s.items, [exerciseId]: { ...next, exerciseId } },
          };
        }),

      getDue: (now) => dueNow(Object.values(get().items), now),

      remove: (exerciseId) =>
        set((s) => {
          const next = { ...s.items };
          delete next[exerciseId];
          return { items: next };
        }),
    }),
    { name: "tsduo-review", version: 1 },
  ),
);
