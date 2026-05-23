import { useSession } from "@/context/SessionContext";
import { cn } from "@/lib/utils";

export function StatusBar() {
  const { activeMode, activePersona, agentStatus, isDemoMode } = useSession();

  const modeColor: Record<string, string> = {
    plan:     'text-violet-600 bg-violet-50 border-violet-200',
    agent:    'text-blue-600 bg-blue-50 border-blue-200',
    guide:    'text-emerald-600 bg-emerald-50 border-emerald-200',
    research: 'text-amber-600 bg-amber-50 border-amber-200',
  };

  return (
    <div className="px-4 py-2 bg-card border-b border-border flex items-center justify-between text-xs font-medium gap-3 shrink-0 flex-wrap">
      <div className="flex items-center gap-2">
        <span className={cn("px-2 py-0.5 rounded border capitalize font-semibold", modeColor[activeMode])}>
          {activeMode}
        </span>
        <span className="text-muted-foreground">·</span>
        <span className="text-muted-foreground capitalize">{activePersona}</span>
        {isDemoMode && (
          <>
            <span className="text-muted-foreground">·</span>
            <span className="px-2 py-0.5 rounded border text-amber-600 bg-amber-50 border-amber-200 font-semibold">
              Demo
            </span>
          </>
        )}
      </div>
      <div className="flex items-center gap-1.5">
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-60" />
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-primary" />
        </span>
        <span className="text-muted-foreground">{agentStatus}</span>
      </div>
    </div>
  );
}
