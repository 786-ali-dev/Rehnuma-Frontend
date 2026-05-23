import { useSession } from "@/context/SessionContext";
import { cn } from "@/lib/utils";

const modeStyles: Record<string, { label: string; cls: string }> = {
  plan:     { label: "Plan",     cls: "text-violet-700 bg-violet-50 border-violet-200" },
  agent:    { label: "Agent",    cls: "text-blue-700 bg-blue-50 border-blue-200" },
  guide:    { label: "Guide",    cls: "text-emerald-700 bg-emerald-50 border-emerald-200" },
  research: { label: "Research", cls: "text-amber-700 bg-amber-50 border-amber-200" },
};

export function StatusBar() {
  const { activeMode, activePersona, agentStatus, isDemoMode } = useSession();
  const mode = modeStyles[activeMode] ?? { label: activeMode, cls: "text-muted-foreground bg-muted border-border" };

  return (
    <div className="h-10 border-b border-border bg-card flex items-center justify-between px-4 shrink-0 gap-3">
      <div className="flex items-center gap-2 text-xs">
        <span className={cn("px-2 py-0.5 rounded border font-semibold capitalize", mode.cls)}>
          {mode.label}
        </span>
        <span className="text-muted-foreground/60">·</span>
        <span className="text-muted-foreground capitalize">{activePersona}</span>
        {isDemoMode && (
          <>
            <span className="text-muted-foreground/60">·</span>
            <span className="px-2 py-0.5 rounded border text-amber-700 bg-amber-50 border-amber-200 font-semibold text-[11px] uppercase tracking-wide">
              Demo
            </span>
          </>
        )}
      </div>
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <span className="relative flex w-1.5 h-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-50" />
          <span className="relative inline-flex rounded-full w-1.5 h-1.5 bg-primary" />
        </span>
        <span>{agentStatus}</span>
      </div>
    </div>
  );
}
