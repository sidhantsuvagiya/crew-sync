import { useQuery } from "convex/react";
import { api } from "@/../convex/_generated/api";

function useWorkspaces() {
  const workspaces = useQuery(api.workspaces.get);

  return { workspaces, isLoading: workspaces === undefined };
}

export default useWorkspaces;
