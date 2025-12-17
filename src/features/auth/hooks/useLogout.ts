"use client";

import { useRouter } from "next/navigation";
import { useAuthActions } from "@convex-dev/auth/react";

import routes from "@/lib/routes";

function useLogout() {
  const router = useRouter();
  const { signOut } = useAuthActions();

  return async function logout() {
    await signOut();
    router.replace(routes.login);
  };
}

export default useLogout;
