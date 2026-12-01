import bank from "quiz-content";
export const contentMode = bank.mode;
export function getCategoryQuestions(category: string) {
  return bank.questions.filter((q) => q.category === category);
}
