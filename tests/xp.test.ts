import { describe, expect, it } from "vitest";
import { calcLessonXp, calcComboBonus, computeStreak } from "@/lib/xp";

describe("calcLessonXp", () => {
  it("base 10 XP for lesson", () => {
    expect(calcLessonXp({ isBoss: false, mistakes: 1, combo: 0 })).toBe(10);
  });

  it("perfect adds +5", () => {
    expect(calcLessonXp({ isBoss: false, mistakes: 0, combo: 0 })).toBe(15);
  });

  it("boss adds +10", () => {
    expect(calcLessonXp({ isBoss: true, mistakes: 1, combo: 0 })).toBe(20);
  });

  it("boss perfect adds +5 more", () => {
    expect(calcLessonXp({ isBoss: true, mistakes: 0, combo: 0 })).toBe(25);
  });

  it("combo adds +1 per 3 correct in a row", () => {
    expect(calcLessonXp({ isBoss: false, mistakes: 0, combo: 9 })).toBe(15 + 3);
  });
});

describe("calcComboBonus", () => {
  it("returns floor(combo/3)", () => {
    expect(calcComboBonus(0)).toBe(0);
    expect(calcComboBonus(2)).toBe(0);
    expect(calcComboBonus(3)).toBe(1);
    expect(calcComboBonus(9)).toBe(3);
  });
});

describe("computeStreak", () => {
  const day = (iso: string) => new Date(iso).getTime();

  it("first-ever lesson → streak 1", () => {
    expect(computeStreak({ lastActiveAt: null, currentStreak: 0, now: day("2026-04-22") })).toEqual({
      currentStreak: 1,
      lastActiveAt: day("2026-04-22"),
    });
  });

  it("same day — streak unchanged", () => {
    expect(
      computeStreak({
        lastActiveAt: day("2026-04-22T09:00:00Z"),
        currentStreak: 5,
        now: day("2026-04-22T20:00:00Z"),
      }),
    ).toEqual({ currentStreak: 5, lastActiveAt: day("2026-04-22T20:00:00Z") });
  });

  it("next day — streak +1", () => {
    expect(
      computeStreak({
        lastActiveAt: day("2026-04-22"),
        currentStreak: 5,
        now: day("2026-04-23"),
      }).currentStreak,
    ).toBe(6);
  });

  it("2+ days gap — streak resets to 1", () => {
    expect(
      computeStreak({
        lastActiveAt: day("2026-04-20"),
        currentStreak: 5,
        now: day("2026-04-23"),
      }).currentStreak,
    ).toBe(1);
  });
});
