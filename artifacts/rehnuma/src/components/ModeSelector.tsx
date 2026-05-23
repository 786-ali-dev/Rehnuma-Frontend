import { useSession, Mode } from "@/context/SessionContext";
import { ClipboardList, Zap, GraduationCap, Search } from "lucide-react";
import { cn } from "@/lib/utils";

const modes: { id: Mode; icon: React.ElementType; label: string; description: string }[] = [
  { id: 'plan',     icon: ClipboardList, label: 'Plan',     description: 'Generate step checklist' },
  { id: 'agent',    icon: Zap,           label: 'Agent',    description: 'Autonomous execution'    },
  { id: 'guide',    icon: GraduationCap, label: 'Guide',    description: 'Step-by-step teaching'   },
  { id: 'research', icon: Search,        label: 'Research', description: 'Multi-source lookup'     },
];

export function ModeSelector() {
  const { activeMode, setActiveMode } = useSession();

  return (
    <div className="w-full bg-card border-b border-border px-4 py-2 flex gap-1.5 overflow-x-auto">
      {modes.map((m) => {
        const Icon = m.icon;
        const isActive = activeMode === m.id;
        return (
          <button
            key={m.id}
            data-testid={`mode-${m.id}`}
            onClick={() => setActiveMode(m.id)}
            className={cn(
              "flex-shrink-0 flex items-center gap-2.5 px-4 py-2 rounded-md text-sm transition-all",
              isActive
                ? "bg-primary text-primary-foreground font-medium shadow-sm"
                : "text-muted-foreground hover:bg-secondary hover:text-foreground"
            )}
          >
            <Icon className="w-4 h-4" />
            <div className="flex flex-col items-start leading-none">
              <span className="font-medium">{m.label}</span>
              <span className={cn("text-[11px] mt-0.5", isActive ? "text-primary-foreground/70" : "text-muted-foreground/80")}>
                {m.description}
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
