import { useSession } from "@/context/SessionContext";
import { CheckCircle2, Loader2, Circle, XCircle, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";

export function PlanChecklist() {
  const { planSteps } = useSession();
  const [open, setOpen] = useState(true);

  if (planSteps.length === 0) return null;

  const doneCount = planSteps.filter(s => s.status === 'done').length;
  const progress = Math.round((doneCount / planSteps.length) * 100);

  return (
    <Collapsible open={open} onOpenChange={setOpen} className="mx-3 mb-3 rounded-xl border border-border bg-card shadow-sm overflow-hidden shrink-0">
      <CollapsibleTrigger className="w-full flex items-center justify-between px-4 py-2.5 hover:bg-secondary/50 transition-colors">
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold">Action Plan</span>
          {/* Progress bar */}
          <div className="w-20 h-1.5 rounded-full bg-border overflow-hidden">
            <div
              className="h-full rounded-full bg-primary transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-xs text-muted-foreground tabular-nums">{doneCount}/{planSteps.length}</span>
        </div>
        {open ? <ChevronUp className="w-3.5 h-3.5 text-muted-foreground" /> : <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />}
      </CollapsibleTrigger>

      <CollapsibleContent>
        <div className="px-4 pb-3 pt-0.5 space-y-1.5">
          {planSteps.map((step, idx) => (
            <div
              key={step.id}
              className={cn(
                "flex items-start gap-2.5 py-1.5 px-2 rounded-lg text-sm transition-colors animate-in slide-in-from-top-1",
                step.status === 'active' ? "bg-primary/5 border border-primary/10" : ""
              )}
              style={{ animationDelay: `${idx * 40}ms`, animationFillMode: 'both' }}
            >
              <div className="mt-0.5 shrink-0">
                {step.status === 'done'    && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                {step.status === 'active'  && <Loader2 className="w-4 h-4 text-primary animate-spin" />}
                {step.status === 'error'   && <XCircle className="w-4 h-4 text-destructive" />}
                {step.status === 'pending' && <Circle className="w-4 h-4 text-muted-foreground/40" />}
              </div>
              <span className={cn(
                "leading-snug",
                step.status === 'done'    ? "text-muted-foreground line-through" :
                step.status === 'active'  ? "text-foreground font-medium" :
                step.status === 'error'   ? "text-destructive" :
                "text-muted-foreground"
              )}>
                {step.text}
              </span>
            </div>
          ))}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
