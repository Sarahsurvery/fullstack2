import Link from "next/link";

export default function Home() {
  return (
    <main className="home">
      <h1>Hackathon Todo App 🚀</h1>
      <p>FastAPI + Next.js + JWT</p>

      <div className="btn-group">
        <Link href="/auth/login" className="btn">
          Login
        </Link>

        <Link href="/auth/register" className="btn secondary">
          Register
        </Link>
      </div>
    </main>
  );
}
