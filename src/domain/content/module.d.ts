declare module "quiz-content" {
  const bank: {
    mode: "public" | "preview";
    questions: {
      id: string;
      category: string;
      difficulty: string;
      version: number;
      question: string;
      options: { id: string; text: string }[];
      correctOptionId: string;
      explanation: string;
      sources: { title: string; url: string | null; evidenceType: string }[];
    }[];
  };
  export default bank;
}
