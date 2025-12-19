import { useMutation } from "convex/react";
import { api } from "@/../convex/_generated/api";

function useCreateWorkspace() {
  const createWorkspace = useMutation(api.workspaces.create);

  return { createWorkspace };
}

export default useCreateWorkspace;
