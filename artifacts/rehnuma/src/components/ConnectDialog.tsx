import { useState } from "react";
import { useLocation } from "wouter";
import { useSession } from "@/context/SessionContext";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function ConnectDialog({ open, onOpenChange }: { open: boolean, onOpenChange: (o: boolean) => void }) {
  const { setLivekitToken, setIsConnected, setIsDemoMode } = useSession();
  const [, setLocation] = useLocation();
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleConnect = async () => {
    setLoading(true);
    // Simulate connection attempt
    setTimeout(() => {
      // Always fallback to demo mode for this demo
      setIsDemoMode(true);
      setLivekitToken(null);
      setIsConnected(true);
      setLoading(false);
      onOpenChange(false);
      setLocation("/session");
    }, 1000);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Connect to Rehnuma</DialogTitle>
          <DialogDescription>
            Enter your name to start the session.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="name">Your Name</Label>
            <Input id="name" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Ahmed" />
          </div>
        </div>
        <DialogFooter>
          <Button disabled={!name || loading} onClick={handleConnect} className="w-full">
            {loading ? "Connecting..." : "Start Session"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
