"use client";

import { useQuery } from "convex/react";
import { api } from "@/../convex/_generated/api";

function useUser() {
  const user = useQuery(api.users.getCurrentUser);

  return { user, isLoading: user === undefined };
}

export default useUser;
