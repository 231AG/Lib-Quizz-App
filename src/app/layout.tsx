import type { Metadata } from "next";
import "./style.css";
export const metadata: Metadata = {
  title: "QuizArena",
  description:
    "Practice trivia and challenge an adaptive bot with Liberian History and General Knowledge.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
