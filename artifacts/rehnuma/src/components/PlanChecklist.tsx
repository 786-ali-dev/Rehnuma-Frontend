import { useSession } from "@/context/SessionContext";
import { CheckCircle2, Loader2, Circle, XCircle, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

export function PlanChecklist() {
  const { planSteps } = useSession();
  const [open, setOpen] = useState(true);

  if (planSteps.length === 0) return null;

  const doneCount = planSteps.filter(s => s.status === 'done').length;

  return (
    <Collapsible open={open} onOpenChange={setOpen} className="bg-card/50 border border-border rounded-lg overflow-hidden m-4 shrink-0">
      <CollapsibleTrigger className="w-full flex items-center justify-between p-3 hover:bg-card/80 transition-colors">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-sm">Action Plan</span>
          <span className="text-xs text-muted-foreground bg-background px-2 py-0.5 rounded-full border border-border">
            {doneCount}/{planSteps.length}
          </span>
        </div>
        {open ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
      </CollapsibleTrigger>
      
      <CollapsibleContent>
        <div className="p-3 pt-0 space-y-2">
          {planSteps.map((step, idx) => (
            <div key={step.id} className="flex items-start gap-3 text-sm group animate-in slide-in-from-top-1" style={{ animationDelay: `${idx * 50}ms`, animationFillMode: 'both' }}>
              <div className="mt-0.5 shrink-0">
                {step.status === 'done' && <CheckCircle2 className="w-4 h-4 text-green-500" />}
                {step.status === 'active' && <Loader2 className="w-4 h-4 text-amber-500 animate-spin" />}
                {step.status === 'error' && <XCircle className="w-4 h-4 text-destructive" />}
                {step.status === 'pending' && <Circle className="w-4 h-4 text-muted-foreground" />}
              </div>
              <span className={step.status === 'done' ? 'text-muted-foreground line-through opacity-80' : step.status === 'active' ? 'text-foreground font-medium' : 'text-muted-foreground'}>
                {step.text}
              </span>
            </div>
          ))}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
