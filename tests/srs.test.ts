import { describe, expect, it } from "vitest";
import { scheduleNext, dueNow, type ReviewItem } from "@/lib/srs";

const baseItem = (overrides: Partial<ReviewItem> = {}): ReviewItem => ({
  exerciseId: "ex-1",
  stage: 0,
  dueAt: 0,
  ...overrides,
});

describe("scheduleNext", () => {
  it("first failure → due in 1 day, stage 0", () => {
    const now = Date.UTC(2026, 3, 22);
    const r = scheduleNext(null, { correct: false, now });
    expect(r.stage).toBe(0);
    expect(r.dueAt - now).toBe(24 * 60 * 60 * 1000);
  });

  it("correct on stage 0 → stage 1 (3 days)", () => {
    const now = Date.UTC(2026, 3, 22);
    const r = scheduleNext(baseItem({ stage: 0 }), { correct: true, now });
    expect(r.stage).toBe(1);
    expect(r.dueAt - now).toBe(3 * 24 * 60 * 60 * 1000);
  });

  it("correct on stage 1 → stage 2 (7 days)", () => {
    const now = Date.UTC(2026, 3, 22);
    const r = scheduleNext(baseItem({ stage: 1 }), { correct: true, now });
    expect(r.stage).toBe(2);
    expect(r.dueAt - now).toBe(7 * 24 * 60 * 60 * 1000);
  });

  it("correct on stage 2 → stage 3 (30 days, graduated)", () => {
    const now = Date.UTC(2026, 3, 22);
    const r = scheduleNext(baseItem({ stage: 2 }), { correct: true, now });
    expect(r.stage).toBe(3);
    expect(r.dueAt - now).toBe(30 * 24 * 60 * 60 * 1000);
  });

  it("incorrect at any stage → back to stage 0 (1 day)", () => {
    const now = Date.UTC(2026, 3, 22);
    const r = scheduleNext(baseItem({ stage: 2 }), { correct: false, now });
    expect(r.stage).toBe(0);
    expect(r.dueAt - now).toBe(24 * 60 * 60 * 1000);
  });
});

describe("dueNow", () => {
  it("returns only items with dueAt <= now", () => {
    const now = Date.UTC(2026, 3, 22);
    const items: ReviewItem[] = [
      { exerciseId: "a", stage: 0, dueAt: now - 1000 },
      { exerciseId: "b", stage: 1, dueAt: now + 1000 },
      { exerciseId: "c", stage: 2, dueAt: now },
    ];
    const due = dueNow(items, now);
    expect(due.map((i) => i.exerciseId)).toEqual(["a", "c"]);
  });
});
