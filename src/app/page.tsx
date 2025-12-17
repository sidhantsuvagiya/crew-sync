"use client";

import UserMenu from "@/features/auth/components/UserMenu";

function Home() {
  return (
    <main className="min-h-screen flex flex-col justify-center items-center">
      <UserMenu />
    </main>
  );
}

export default Home;
