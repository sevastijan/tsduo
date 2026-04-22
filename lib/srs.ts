const DAY_MS = 24 * 60 * 60 * 1000;
const INTERVALS_DAYS = [1, 3, 7, 30];

export interface ReviewItem {
  exerciseId: string;
  stage: number; // 0..3
  dueAt: number;
}

export interface ReviewInput {
  correct: boolean;
  now: number;
}

export function scheduleNext(current: ReviewItem | null, input: ReviewInput): ReviewItem {
  const exerciseId = current?.exerciseId ?? "";
  if (!input.correct) {
    return {
      exerciseId,
      stage: 0,
      dueAt: input.now + INTERVALS_DAYS[0]! * DAY_MS,
    };
  }
  const curStage = current?.stage ?? 0;
  const nextStage = Math.min(curStage + 1, INTERVALS_DAYS.length - 1);
  return {
    exerciseId,
    stage: nextStage,
    dueAt: input.now + INTERVALS_DAYS[nextStage]! * DAY_MS,
  };
}

export function dueNow(items: ReviewItem[], now: number): ReviewItem[] {
  return items.filter((i) => i.dueAt <= now);
}
