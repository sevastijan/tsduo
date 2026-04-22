export interface LessonXpInput {
  isBoss: boolean;
  mistakes: number;
  combo: number;
}

export function calcComboBonus(combo: number): number {
  return Math.floor(combo / 3);
}

export function calcLessonXp(input: LessonXpInput): number {
  const base = input.isBoss ? 20 : 10;
  const perfect = input.mistakes === 0 ? 5 : 0;
  return base + perfect + calcComboBonus(input.combo);
}

export interface StreakInput {
  lastActiveAt: number | null;
  currentStreak: number;
  now: number;
}

export interface StreakResult {
  currentStreak: number;
  lastActiveAt: number;
}

const DAY_MS = 24 * 60 * 60 * 1000;

function startOfDayUtc(ts: number): number {
  const d = new Date(ts);
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
}

export function computeStreak(input: StreakInput): StreakResult {
  const { lastActiveAt, currentStreak, now } = input;
  if (lastActiveAt === null) {
    return { currentStreak: 1, lastActiveAt: now };
  }
  const lastDay = startOfDayUtc(lastActiveAt);
  const today = startOfDayUtc(now);
  const diffDays = Math.round((today - lastDay) / DAY_MS);

  if (diffDays === 0) {
    return { currentStreak, lastActiveAt: now };
  }
  if (diffDays === 1) {
    return { currentStreak: currentStreak + 1, lastActiveAt: now };
  }
  return { currentStreak: 1, lastActiveAt: now };
}
