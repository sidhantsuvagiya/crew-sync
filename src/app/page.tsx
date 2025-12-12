import Link from "next/link";

function Home() {
  return (
    <main className="min-h-screen flex justify-center items-center">
      <Link href="/login">Login</Link>
    </main>
  );
}

export default Home;
