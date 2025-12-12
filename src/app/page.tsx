"use client";

import Link from "next/link";
import { useAuthActions } from "@convex-dev/auth/react";

import { Button } from "@/components/ui/button";

function Home() {
  const { signOut } = useAuthActions();

  return (
    <main className="min-h-screen flex flex-col justify-center items-center">
      <h1 className="text-3xl">Home</h1>
      <Link className="py-4" href="/login">
        Login
      </Link>
      <Button onClick={() => signOut()}>Logout</Button>
    </main>
  );
}

export default Home;
