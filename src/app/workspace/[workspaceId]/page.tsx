type Props = {
  params: Promise<{ workspaceId: string }>;
};

async function WorkspacePage({ params }: Props) {
  const { workspaceId } = await params;

  return (
    <div className="h-screen flex flex-col items-center justify-center gap-2">
      <h1 className="text-2xl font-semibold">Welcome 👋</h1>
      <p className="text-muted-foreground">Workspace ID: {workspaceId}</p>
      <p>This is your workspace home.</p>
    </div>
  );
}

export default WorkspacePage;
