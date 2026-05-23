import { useSession } from "@/context/SessionContext";

export function StatusBar() {
  const { activeMode, activePersona, agentStatus } = useSession();

  return (
    <div className="px-4 py-2 bg-card border-b border-border flex items-center justify-between text-xs font-medium shrink-0">
      <div className="flex items-center gap-4 text-muted-foreground">
        <span>Mode: <span className="text-foreground capitalize">{activeMode}</span></span>
        <span>Persona: <span className="text-foreground capitalize">{activePersona}</span></span>
      </div>
      <div className="flex items-center gap-2">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
        </span>
        <span className="text-primary">{agentStatus}</span>
      </div>
    </div>
  );
}
