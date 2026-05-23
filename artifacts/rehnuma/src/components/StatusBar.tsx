import { useSession } from "@/context/SessionContext";
import { cn } from "@/lib/utils";

const MODE_STYLE: Record<string, { pill: string; dot: string }> = {
  plan:     { pill: 'text-blue-700 bg-blue-50 border-blue-200',    dot: 'bg-blue-500'    },
  agent:    { pill: 'text-violet-700 bg-violet-50 border-violet-200', dot: 'bg-violet-500' },
  guide:    { pill: 'text-emerald-700 bg-emerald-50 border-emerald-200', dot: 'bg-emerald-500' },
  research: { pill: 'text-cyan-700 bg-cyan-50 border-cyan-200',    dot: 'bg-cyan-500'    },
};

export function StatusBar() {
  const { activeMode, activePersona, agentStatus, isDemoMode } = useSession();
  const style = MODE_STYLE[activeMode] ?? MODE_STYLE.plan;

  return (
    <div className="px-4 py-2 bg-card border-b border-border flex items-center justify-between text-xs font-medium gap-3 shrink-0 flex-wrap">
      <div className="flex items-center gap-2">
        <span className={cn(
          "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border capitalize font-semibold",
          style.pill
        )}>
          <span className={cn("w-1.5 h-1.5 rounded-full", style.dot)} />
          {activeMode}
        </span>
        <span className="text-border">·</span>
        <span className="text-muted-foreground capitalize">{activePersona}</span>
        {isDemoMode && (
          <>
            <span className="text-border">·</span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-amber-700 bg-amber-50 border-amber-200 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              Demo
            </span>
          </>
        )}
      </div>
      <div className="flex items-center gap-1.5">
        <span className="relative flex h-1.5 w-1.5">
          <span className={cn("animate-ping absolute inline-flex h-full w-full rounded-full opacity-60", style.dot)} />
          <span className={cn("relative inline-flex rounded-full h-1.5 w-1.5", style.dot)} />
        </span>
        <span className="text-muted-foreground">{agentStatus}</span>
      </div>
    </div>
  );
}
