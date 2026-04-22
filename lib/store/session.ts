import { create } from "zustand";

interface SessionState {
  lessonId: string | null;
  hearts: number;
  maxHearts: number;
  currentIndex: number;
  combo: number;
  mistakes: number;

  startLesson: (lessonId: string, opts: { isBoss: boolean }) => void;
  answer: (correct: boolean) => void;
  advance: () => void;
  end: () => void;
}

export const useSession = create<SessionState>((set) => ({
  lessonId: null,
  hearts: 5,
  maxHearts: 5,
  currentIndex: 0,
  combo: 0,
  mistakes: 0,

  startLesson: (lessonId, opts) =>
    set({
      lessonId,
      hearts: opts.isBoss ? 3 : 5,
      maxHearts: opts.isBoss ? 3 : 5,
      currentIndex: 0,
      combo: 0,
      mistakes: 0,
    }),

  answer: (correct) =>
    set((s) => ({
      hearts: correct ? s.hearts : Math.max(0, s.hearts - 1),
      combo: correct ? s.combo + 1 : 0,
      mistakes: correct ? s.mistakes : s.mistakes + 1,
    })),

  advance: () => set((s) => ({ currentIndex: s.currentIndex + 1 })),

  end: () =>
    set({
      lessonId: null,
      hearts: 5,
      maxHearts: 5,
      currentIndex: 0,
      combo: 0,
      mistakes: 0,
    }),
}));
