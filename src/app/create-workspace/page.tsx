"use client";

import { useState } from "react";

import { toast } from "sonner";
import { useRouter } from "next/navigation";

import useCreateWorkspace from "@/features/workspaces/hooks/useCreateWorkspace";

function CreateWorkspacePage() {
  const router = useRouter();
  const { createWorkspace } = useCreateWorkspace();

  const [name, setName] = useState("");

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!name) return;

    const workspaceId = await createWorkspace({ name });

    if (workspaceId) {
      toast.success("Workspace created successfully");
      router.push(`/workspace/${workspaceId}`);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md space-y-4 border rounded-lg p-6">
        <h1 className="text-2xl font-semibold">Create a workspace</h1>
        <form className="space-y-4" onSubmit={handleCreate}>
          <input
            placeholder="Workspace name"
            className="w-full border px-3 py-2 rounded"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button
            type="submit"
            className="w-full bg-black text-white py-2 rounded"
          >
            Create workspace
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateWorkspacePage;
