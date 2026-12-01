import { describe, expect, it } from "vitest";
import bank from "../../data/questions.json";
import { selectContent } from "../../src/domain/content/bank.mjs";
import { nickname } from "../../src/features/onboarding/profile";

describe("canonical question repository", () => {
  it("selects drafts only in an explicit preview and excludes rejected items", () => {
    const preview = selectContent(
      [...bank.slice(1), { ...bank[0], reviewStatus: "rejected" }],
      "preview",
    );
    expect(preview.questions.length).toBe(199);
    expect(preview.questions.some((q) => q.id === bank[0].id)).toBe(false);
    expect(preview.questions[0].options).toEqual(bank[1].options);
    expect(() => selectContent(bank, "public")).toThrow(/100 approved/);
    expect(() => selectContent(bank, "unknown")).toThrow(/Unknown/);
  });
  it("retains direct mathematical citations with no URL", () => {
    expect(
      selectContent(bank, "preview").questions.filter(
        (q) => q.sources[0].url === null,
      ),
    ).toHaveLength(19);
  });
  it.each([
    { ...bank[0], correctOptionId: "missing" },
    { ...bank[0], version: 0 },
    {
      ...bank[0],
      sources: [{ ...bank[0].sources[0], url: "javascript:void(0)" }],
    },
    { ...bank[0], options: Array(4).fill(bank[0].options[0]) },
  ])("rejects invalid question metadata", (q) =>
    expect(() => selectContent([q], "preview")).toThrow(),
  );
  it("rejects duplicate IDs and stems", () =>
    expect(() => selectContent([bank[0], bank[0]], "preview")).toThrow(
      /Duplicate/,
    ));
  it("requires version-specific evidence and excludes pending entries before bundling", () => {
    const fixtures = bank.map((q) => ({
      ...q,
      reviewStatus: "approved",
      question: "Fixture " + q.id,
    }));
    const records = fixtures.map((q) => ({
      id: q.id,
      version: 1,
      reviewer: "Test fixture",
      date: "2026-01-01",
      locator: "Synthetic evidence",
      decision: "approved",
    }));
    expect(() => selectContent(fixtures, "public", records.slice(1))).toThrow(
      /documented approval/,
    );
    const pending = {
      ...bank[0],
      id: "TEST-PENDING",
      question: "DRAFT_SENTINEL",
    };
    expect(
      JSON.stringify(selectContent([...fixtures, pending], "public", records)),
    ).not.toContain("DRAFT_SENTINEL");
  });
});
describe("local nickname", () => {
  it("trims and accepts inclusive boundaries", () => {
    expect(nickname.parse("  Fa  ")).toBe("Fa");
    expect(nickname.parse("x".repeat(20))).toHaveLength(20);
  });
  it.each(["x", "   ", "x".repeat(21), "bad\u0000value"])(
    "rejects invalid entry",
    (s) => expect(nickname.safeParse(s).success).toBe(false),
  );
});
