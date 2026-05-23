import { useSession } from "@/context/SessionContext";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Shield } from "lucide-react";

export function PIIConfirmModal() {
  const { piiConfirmRequest, resolvePiiConfirm } = useSession();

  return (
    <Dialog open={!!piiConfirmRequest} onOpenChange={() => piiConfirmRequest && resolvePiiConfirm(false)}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-amber-500" />
            Rehnuma Request
          </DialogTitle>
          <DialogDescription>
            Rehnuma needs to use your stored information for the current step.
          </DialogDescription>
        </DialogHeader>
        <div className="py-6 flex flex-col items-center justify-center bg-muted/30 rounded-lg border border-border">
          <span className="text-sm text-muted-foreground mb-1">Requested Data</span>
          <span className="font-mono text-lg font-medium tracking-wider">{piiConfirmRequest?.masked}</span>
        </div>
        <DialogFooter className="flex sm:justify-between sm:space-x-2">
          <Button variant="destructive" onClick={() => resolvePiiConfirm(false)} className="flex-1">
            Deny
          </Button>
          <Button variant="default" onClick={() => resolvePiiConfirm(true)} className="flex-1 bg-green-600 hover:bg-green-700 text-white">
            Allow
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
