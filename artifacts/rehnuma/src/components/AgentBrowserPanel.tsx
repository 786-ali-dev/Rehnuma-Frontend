import { ExternalLink, MonitorPlay } from "lucide-react";

export function AgentBrowserPanel() {
  return (
    <div className="flex flex-col items-center justify-center h-full w-full bg-secondary/40 rounded-xl border border-border text-center p-8 gap-4">
      <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
        <MonitorPlay className="w-7 h-7 text-primary" />
      </div>
      <div>
        <p className="text-sm font-semibold text-foreground">Agent Browser Window</p>
        <p className="text-xs text-muted-foreground mt-1 max-w-xs">
          The agent opens a separate browser window to perform actions. Watch the agent's screen on your desktop.
        </p>
      </div>
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground border border-border rounded-md px-3 py-1.5 bg-card">
        <ExternalLink className="w-3.5 h-3.5" />
        <span>Agent running in external window</span>
      </div>
    </div>
  );
}
