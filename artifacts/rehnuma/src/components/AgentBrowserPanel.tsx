import { useSession } from "@/context/SessionContext";
import { CursorOverlay } from "./CursorOverlay";
import { Loader2 } from "lucide-react";

export function AgentBrowserPanel() {
  const { agentScreenshot } = useSession();

  return (
    <div className="flex flex-col w-full h-full bg-card border border-border rounded-xl overflow-hidden shadow-sm">
      <div className="bg-muted/50 border-b border-border px-4 py-2 flex items-center">
        <div className="flex gap-1.5 mr-4">
          <div className="w-3 h-3 rounded-full bg-red-500/50" />
          <div className="w-3 h-3 rounded-full bg-amber-500/50" />
          <div className="w-3 h-3 rounded-full bg-green-500/50" />
        </div>
        <div className="flex-1 bg-background/50 rounded text-xs px-3 py-1.5 text-muted-foreground truncate border border-border/50">
          Agent Browser
        </div>
      </div>
      <div className="flex-1 relative bg-background flex items-center justify-center overflow-hidden" style={{ aspectRatio: '16/9' }}>
        {agentScreenshot ? (
          <img src={agentScreenshot} alt="Agent View" className="w-full h-full object-contain" />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground opacity-50 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at center, var(--color-border) 1px, transparent 1px)', backgroundSize: '24px 24px' }}>
            <Loader2 className="w-8 h-8 animate-spin mb-4" />
            <p className="text-sm">Waiting for agent screen...</p>
          </div>
        )}
        <CursorOverlay />
      </div>
    </div>
  );
}
