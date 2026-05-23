import { useSession, Persona } from "@/context/SessionContext";
import { Badge } from "@/components/ui/badge";

const personas: Record<Persona, { label: string, color: string }> = {
  rehnuma: { label: 'Rehnuma (Friendly)', color: 'bg-primary/20 text-primary border-primary/30' },
  madadgar: { label: 'Madadgar (Direct)', color: 'bg-blue-500/20 text-blue-500 border-blue-500/30' },
  ustaad: { label: 'Ustaad (Teacher)', color: 'bg-amber-500/20 text-amber-500 border-amber-500/30' },
};

export function PersonaSwitcher() {
  const { activePersona } = useSession();
  const config = personas[activePersona];

  return (
    <Badge variant="outline" className={config.color}>
      {config.label}
    </Badge>
  );
}
