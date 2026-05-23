import { useState } from "react";
import { useLocation } from "wouter";
import { useSession } from "@/context/SessionContext";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";

export function ConnectDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const { setLivekitToken, setLivekitUrl, setIsConnected, setIsDemoMode, setRoomName, userId } = useSession();
  const [, setLocation] = useLocation();
  const [name, setName] = useState(() => localStorage.getItem('rehnuma-display-name') || "");
  const [loading, setLoading] = useState(false);

  const handleConnect = async () => {
    if (!name.trim()) return;
    setLoading(true);
    localStorage.setItem('rehnuma-display-name', name.trim());

    const livekitUrl = import.meta.env.VITE_LIVEKIT_URL;
    const apiBase = import.meta.env.VITE_API_BASE_URL || '/api';
    const room = `rehnuma-${userId}`;

    if (livekitUrl) {
      try {
        const res = await fetch(`${apiBase}/livekit/token?roomName=${room}&participantName=${encodeURIComponent(name.trim())}`);
        if (res.ok) {
          const data = await res.json();
          setLivekitToken(data.token);
          setLivekitUrl(data.url || livekitUrl);
          setRoomName(room);
          setIsConnected(true);
          setIsDemoMode(false);
          setLoading(false);
          onOpenChange(false);
          setLocation("/session");
          return;
        }
      } catch {
        // fall through to demo mode
      }
    }

    // Demo mode fallback
    setIsDemoMode(true);
    setLivekitToken(null);
    setLivekitUrl(null);
    setRoomName(room);
    setLoading(false);
    onOpenChange(false);
    setLocation("/session");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Start Session</DialogTitle>
          <DialogDescription>
            Enter your name to connect to the Rehnuma AI agent.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="space-y-1.5">
            <Label htmlFor="connect-name">Display Name</Label>
            <Input
              id="connect-name"
              data-testid="input-display-name"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Ahmed"
              onKeyDown={e => e.key === 'Enter' && name.trim() && handleConnect()}
              autoFocus
            />
          </div>
          <p className="text-xs text-muted-foreground">
            If a backend is not available, the session will run in demo mode automatically.
          </p>
        </div>
        <DialogFooter>
          <button
            data-testid="button-connect"
            disabled={!name.trim() || loading}
            onClick={handleConnect}
            className="btn btn-md btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
          >
            {loading ? (
              <><Loader2 className="w-4 h-4 animate-spin" />Connecting…</>
            ) : (
              "Connect"
            )}
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
