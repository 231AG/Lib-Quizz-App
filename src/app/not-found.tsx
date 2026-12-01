import Link from "next/link";
export default function NotFound() {
  return (
    <main className="narrow">
      <h1>Page unavailable</h1>
      <p>Open the arena to continue with your local player.</p>
      <Link href="/">Return to QuizArena</Link>
    </main>
  );
}
