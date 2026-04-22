import { describe, expect, it } from "vitest";
import { checkAchievements, ACHIEVEMENTS, type ProgressSnapshot } from "@/lib/achievements";

const snap = (overrides: Partial<ProgressSnapshot> = {}): ProgressSnapshot => ({
  totalXp: 0,
  currentStreak: 0,
  lessonsCompleted: new Set(),
  perfectBoss: false,
  typeChallengesSolved: 0,
  unlocked: new Set(),
  ...overrides,
});

describe("checkAchievements", () => {
  it("unlocks 'First 100 XP' at 100+", () => {
    const r = checkAchievements(snap({ totalXp: 120 }));
    expect(r).toContain("xp-100");
  });

  it("doesn't re-unlock already earned", () => {
    const r = checkAchievements(
      snap({ totalXp: 120, unlocked: new Set(["xp-100"]) }),
    );
    expect(r).not.toContain("xp-100");
  });

  it("unlocks 'Junior Complete' when all 15 junior lessons done", () => {
    const ids = new Set(
      Array.from({ length: 15 }, (_, i) => `junior-L${String(i + 1).padStart(2, "0")}`),
    );
    const r = checkAchievements(snap({ lessonsCompleted: ids }));
    expect(r).toContain("junior-complete");
  });

  it("does NOT unlock 'Junior Complete' if 14 done", () => {
    const ids = new Set(
      Array.from({ length: 14 }, (_, i) => `junior-L${String(i + 1).padStart(2, "0")}`),
    );
    const r = checkAchievements(snap({ lessonsCompleted: ids }));
    expect(r).not.toContain("junior-complete");
  });

  it("has definitions for all achievements", () => {
    const ids = ACHIEVEMENTS.map((a) => a.id);
    expect(ids).toContain("xp-100");
    expect(ids).toContain("xp-1000");
    expect(ids).toContain("junior-complete");
    expect(ids).toContain("streak-7");
    expect(ids).toContain("streak-30");
    expect(ids).toContain("perfect-boss");
    expect(ids).toContain("type-challenge-solver");
  });
});
