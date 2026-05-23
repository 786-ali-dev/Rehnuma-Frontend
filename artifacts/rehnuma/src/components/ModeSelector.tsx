import { useSession, Mode } from "@/context/SessionContext";
import { ClipboardList, Zap, GraduationCap, Search } from "lucide-react";
import { cn } from "@/lib/utils";

const modes: {
  id: Mode; icon: React.ElementType; label: string; description: string;
  active: string; dot: string;
}[] = [
  { id: 'plan',     icon: ClipboardList, label: 'Plan',     description: 'Build a checklist',
    active: 'bg-violet-600 text-white shadow-sm', dot: 'bg-violet-500' },
  { id: 'agent',    icon: Zap,           label: 'Agent',    description: 'Autonomous execution',
    active: 'bg-blue-600 text-white shadow-sm', dot: 'bg-blue-500' },
  { id: 'guide',    icon: GraduationCap, label: 'Guide',    description: 'Step-by-step teaching',
    active: 'bg-emerald-600 text-white shadow-sm', dot: 'bg-emerald-500' },
  { id: 'research', icon: Search,        label: 'Research', description: 'Multi-source lookup',
    active: 'bg-amber-600 text-white shadow-sm', dot: 'bg-amber-500' },
];

export function ModeSelector() {
  const { activeMode, setActiveMode } = useSession();

  return (
    <div className="w-full bg-card border-b border-border px-3 py-2 flex gap-1 overflow-x-auto no-scrollbar">
      {modes.map((m) => {
        const Icon = m.icon;
        const isActive = activeMode === m.id;
        return (
          <button
            key={m.id}
            data-testid={`mode-${m.id}`}
            onClick={() => setActiveMode(m.id)}
            className={cn(
              "flex-shrink-0 flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-sm transition-all duration-150",
              isActive ? m.active : "text-muted-foreground hover:bg-secondary hover:text-foreground"
            )}
          >
            <Icon className="w-4 h-4 shrink-0" />
            <div className="flex flex-col items-start leading-none">
              <span className="font-semibold text-[13px]">{m.label}</span>
              <span className={cn("text-[11px] mt-0.5", isActive ? "opacity-75" : "text-muted-foreground/70")}>
                {m.description}
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
