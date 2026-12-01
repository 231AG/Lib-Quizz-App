import { z } from "zod";

export const categories = ["Liberian History", "General Knowledge"];
const text = z.string().trim().min(1);
const source = z
  .object({
    title: text,
    url: z.url({ protocol: /^https?$/ }).nullable(),
    evidenceType: z.enum([
      "mathematical_check",
      "reference_to_recheck",
      "search_excerpt",
      "page_text",
    ]),
  })
  .refine((s) => s.url !== null || s.evidenceType === "mathematical_check");
const question = z
  .object({
    id: text,
    category: z.enum(categories),
    subcategory: text,
    difficulty: z.enum(["easy", "medium", "hard"]),
    type: z.literal("single_choice"),
    question: text,
    options: z.array(z.object({ id: text, text })).length(4),
    correctOptionId: text,
    explanation: text,
    sources: z.array(source).min(1),
    version: z.number().int().positive(),
    reviewStatus: z.enum([
      "approved",
      "pending_independent_approval",
      "rejected",
    ]),
  })
  .refine(
    (q) =>
      new Set(q.options.map((o) => o.id)).size === 4 &&
      new Set(q.options.map((o) => o.text.toLowerCase())).size === 4 &&
      q.options.some((o) => o.id === q.correctOptionId),
  );
const decision = z.object({
  id: text,
  version: z.number().int().positive(),
  reviewer: text,
  date: z.iso.date(),
  locator: text,
  decision: z.literal("approved"),
});

export function selectContent(input, mode, evidence = []) {
  if (!["public", "preview"].includes(mode))
    throw new Error("Unknown content mode");
  const bank = z.array(question).parse(input);
  for (const values of [
    bank.map((q) => q.id),
    bank.map((q) => q.question.toLowerCase()),
  ]) {
    if (new Set(values).size !== values.length)
      throw new Error("Duplicate question ID or stem");
  }
  const questions = bank.filter((q) =>
    mode === "public"
      ? q.reviewStatus === "approved"
      : q.reviewStatus !== "rejected",
  );
  if (mode === "public") {
    const approvals = new Set(
      z
        .array(decision)
        .parse(evidence)
        .map((e) => JSON.stringify([e.id, e.version])),
    );
    for (const category of categories) {
      const eligible = questions.filter((q) => q.category === category);
      if (
        eligible.length < 100 ||
        ["easy", "medium", "hard"].some(
          (d) => eligible.filter((q) => q.difficulty === d).length < 5,
        )
      ) {
        throw new Error(
          "Public build blocked: each category needs 100 approved questions and at least 5 per difficulty.",
        );
      }
    }
    if (
      questions.some((q) => !approvals.has(JSON.stringify([q.id, q.version])))
    )
      throw new Error("Missing documented approval");
  }
  return { mode, questions };
}
