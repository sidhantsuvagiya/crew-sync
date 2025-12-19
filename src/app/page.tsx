"use client";

import Link from "next/link";

import UserMenu from "@/features/auth/components/UserMenu";

function Home() {
  return (
    <main className="min-h-screen flex flex-col justify-center items-center">
      <UserMenu />
      <Link href="/create-workspace">Create Workspace</Link>
    </main>
  );
}

export default Home;
