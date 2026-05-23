import { useSession, Mode } from "@/context/SessionContext";
import { ClipboardList, Zap, GraduationCap, Search } from "lucide-react";
import { cn } from "@/lib/utils";

const modes: {
  id: Mode;
  icon: React.ElementType;
  label: string;
  description: string;
  activeStyle: string;
  activeDot: string;
}[] = [
  {
    id: "plan",
    icon: ClipboardList,
    label: "Plan",
    description: "Step checklist",
    activeStyle:
      "bg-blue-50 text-blue-700 border border-blue-200 shadow-[0_2px_0_#1849b4,0_4px_14px_rgba(37,99,235,.18)]",
    activeDot: "bg-blue-600",
  },
  {
    id: "agent",
    icon: Zap,
    label: "Agent",
    description: "Autonomous execution",
    activeStyle:
      "bg-violet-50 text-violet-700 border border-violet-200 shadow-[0_2px_0_#5b21b6,0_4px_14px_rgba(124,58,237,.18)]",
    activeDot: "bg-violet-600",
  },
  {
    id: "guide",
    icon: GraduationCap,
    label: "Guide",
    description: "Step-by-step teaching",
    activeStyle:
      "bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-[0_2px_0_#047857,0_4px_14px_rgba(16,185,129,.18)]",
    activeDot: "bg-emerald-500",
  },
  {
    id: "research",
    icon: Search,
    label: "Research",
    description: "Multi-source lookup",
    activeStyle:
      "bg-cyan-50 text-cyan-700 border border-cyan-200 shadow-[0_2px_0_#0e7490,0_4px_14px_rgba(6,182,212,.18)]",
    activeDot: "bg-cyan-500",
  },
];

export function ModeSelector() {
  const { activeMode, setActiveMode } = useSession();

  return (
    <div className="w-full bg-card border-b border-border px-3 py-2 flex gap-1.5 overflow-x-auto">
      {modes.map((m) => {
        const Icon = m.icon;
        const isActive = activeMode === m.id;
        return (
          <button
            key={m.id}
            data-testid={`mode-${m.id}`}
            onClick={() => setActiveMode(m.id)}
            style={{
              transition:
                "transform 100ms ease, box-shadow 100ms ease, background 100ms ease",
            }}
            className={cn(
              "flex-shrink-0 flex items-center gap-2.5 px-4 py-2 rounded-lg text-sm font-medium select-none outline-none",
              isActive
                ? m.activeStyle
                : "text-muted-foreground hover:bg-secondary hover:text-foreground border border-transparent",
            )}
          >
            <Icon className="w-4 h-4 shrink-0" />
            <div className="flex flex-col items-start leading-none">
              <span className="font-semibold">{m.label}</span>
              <span
                className={cn(
                  "text-[11px] mt-0.5 font-normal",
                  isActive ? "opacity-70" : "text-muted-foreground/80",
                )}
              >
                {m.description}
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
