import { useSession, Mode } from "@/context/SessionContext";
import { ClipboardList, Zap, GraduationCap, Search } from "lucide-react";
import { cn } from "@/lib/utils";

const modes: { id: Mode; icon: React.ElementType; label: string; subtext: string }[] = [
  { id: 'plan', icon: ClipboardList, label: 'Plan', subtext: 'Plan banao' },
  { id: 'agent', icon: Zap, label: 'Agent', subtext: 'Execute karo' },
  { id: 'guide', icon: GraduationCap, label: 'Guide', subtext: 'Sikhao' },
  { id: 'research', icon: Search, label: 'Research', subtext: 'Research karo' },
];

export function ModeSelector() {
  const { activeMode, setActiveMode } = useSession();

  return (
    <div className="w-full bg-card/40 border-b border-border/50 backdrop-blur px-4 py-3 flex gap-2 overflow-x-auto no-scrollbar">
      {modes.map((m) => {
        const Icon = m.icon;
        const isActive = activeMode === m.id;
        return (
          <button
            key={m.id}
            data-testid={`mode-${m.id}`}
            onClick={() => setActiveMode(m.id)}
            className={cn(
              "flex-shrink-0 flex items-center gap-3 px-4 py-2 rounded-lg transition-all relative overflow-hidden",
              isActive ? "bg-primary/20 text-primary border border-primary/50" : "bg-card/50 text-muted-foreground hover:bg-card hover:text-foreground border border-transparent"
            )}
          >
            {isActive && (
              <div className="absolute inset-0 bg-primary/10 animate-pulse pointer-events-none" />
            )}
            <Icon className="w-5 h-5 z-10" />
            <div className="flex flex-col items-start z-10">
              <span className="text-sm font-medium leading-none">{m.label}</span>
              <span className="text-xs opacity-80 mt-0.5">{m.subtext}</span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
