import { describe, expect, it } from "vitest";
import { grade } from "@/lib/exercises/grade";
import type { Exercise } from "@/lib/curriculum/types";

describe("grade()", () => {
  it("multiple-choice: correct index passes", () => {
    const ex: Exercise = {
      id: "1",
      kind: "multiple-choice",
      prompt: "?",
      options: ["a", "b"],
      answerIndex: 1,
    };
    expect(grade(ex, { kind: "multiple-choice", index: 1 }).correct).toBe(true);
    expect(grade(ex, { kind: "multiple-choice", index: 0 }).correct).toBe(false);
  });

  it("fill-blank: trims and compares", () => {
    const ex: Exercise = {
      id: "2",
      kind: "fill-blank",
      prompt: "?",
      template: "const x: ___ = 5",
      answer: "number",
    };
    expect(grade(ex, { kind: "fill-blank", value: " number " }).correct).toBe(true);
    expect(grade(ex, { kind: "fill-blank", value: "Number" }).correct).toBe(false);
  });

  it("type-output: exact string match", () => {
    const ex: Exercise = {
      id: "3",
      kind: "type-output",
      prompt: "?",
      code: "console.log(1+1)",
      answer: "2",
    };
    expect(grade(ex, { kind: "type-output", value: "2" }).correct).toBe(true);
    expect(grade(ex, { kind: "type-output", value: "two" }).correct).toBe(false);
  });

  it("match-pairs: all pairs must match", () => {
    const ex: Exercise = {
      id: "4",
      kind: "match-pairs",
      prompt: "?",
      pairs: [
        { left: "string", right: "hello" },
        { left: "number", right: "42" },
      ],
    };
    expect(
      grade(ex, {
        kind: "match-pairs",
        pairs: [
          { left: "string", right: "hello" },
          { left: "number", right: "42" },
        ],
      }).correct,
    ).toBe(true);
    expect(
      grade(ex, {
        kind: "match-pairs",
        pairs: [
          { left: "string", right: "42" },
          { left: "number", right: "hello" },
        ],
      }).correct,
    ).toBe(false);
  });

  it("reorder: exact order required", () => {
    const ex: Exercise = {
      id: "5",
      kind: "reorder",
      prompt: "?",
      items: ["a", "b", "c"],
    };
    expect(grade(ex, { kind: "reorder", items: ["a", "b", "c"] }).correct).toBe(true);
    expect(grade(ex, { kind: "reorder", items: ["b", "a", "c"] }).correct).toBe(false);
  });
});
