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
    {
      name: "tsduo-review",
      version: 2,
      migrate: (persisted, version) => {
        if (!persisted || typeof persisted !== "object") return persisted;
        const state = persisted as Record<string, unknown>;

        if (version < 2) {
          // Re-key old exercise IDs (e.g. "L01-E1") to prefixed "ts-L01-E1"
          if (state.items && typeof state.items === "object") {
            const oldItems = state.items as Record<string, ReviewItem>;
            const newItems: Record<string, ReviewItem> = {};
            for (const [key, value] of Object.entries(oldItems)) {
              if (/^L\d+-E\d+$/.test(key)) {
                const newKey = `ts-${key}`;
                newItems[newKey] = { ...value, exerciseId: newKey };
              } else {
                newItems[key] = value;
              }
            }
            state.items = newItems;
          }
        }

        return state;
      },
    },
  ),
);
