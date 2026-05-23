import { useSession, Persona } from "@/context/SessionContext";
import { ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const personas: { id: Persona; label: string; role: string }[] = [
  { id: 'rehnuma',  label: 'Rehnuma',  role: 'General Companion' },
  { id: 'madadgar', label: 'Madadgar', role: 'Patient Guide'      },
  { id: 'ustaad',   label: 'Ustaad',   role: 'Coding Tutor'       },
];

export function PersonaSwitcher() {
  const { activePersona, setActivePersona } = useSession();
  const current = personas.find(p => p.id === activePersona)!;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        data-testid="persona-switcher"
        className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-border bg-card text-sm font-medium text-foreground hover:bg-secondary transition-colors outline-none"
      >
        <span>{current.label}</span>
        <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        {personas.map(p => (
          <DropdownMenuItem
            key={p.id}
            data-testid={`persona-${p.id}`}
            onClick={() => setActivePersona(p.id)}
            className="flex flex-col items-start gap-0.5 cursor-pointer"
          >
            <span className="font-medium text-sm">{p.label}</span>
            <span className="text-xs text-muted-foreground">{p.role}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
