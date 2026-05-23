import { useEffect } from "react";
import { useSession } from "@/context/SessionContext";
import { ModeSelector } from "@/components/ModeSelector";
import { AgentBrowserPanel } from "@/components/AgentBrowserPanel";
import { ChatTranscript } from "@/components/ChatTranscript";
import { PlanChecklist } from "@/components/PlanChecklist";
import { PushToTalkButton } from "@/components/PushToTalkButton";
import { PIIConfirmModal } from "@/components/PIIConfirmModal";
import { AudioVisualizerBars } from "@/components/AudioVisualizerBars";
import { StatusBar } from "@/components/StatusBar";
import { PersonaSwitcher } from "@/components/PersonaSwitcher";
import { Settings, LogOut } from "lucide-react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";

export default function Session() {
  const { isConnected, isDemoMode, disconnect, setIsDemoMode } = useSession();
  const [, setLocation] = useLocation();

  // Auto-start demo mode when navigating directly to /session without connecting
  useEffect(() => {
    if (!isConnected && !isDemoMode) {
      setIsDemoMode(true);
    }
  }, [isConnected, isDemoMode, setIsDemoMode]);

  const handleDisconnect = () => {
    disconnect();
    setLocation("/");
  };

  return (
    <div className="flex flex-col h-[100dvh] w-full bg-background text-foreground overflow-hidden">
      {/* Header */}
      <header className="h-14 border-b border-border/50 bg-card/50 flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center gap-3">
          <div className="flex items-baseline gap-2">
            <span className="font-urdu text-xl text-primary font-bold">رہنما</span>
            <span className="font-semibold tracking-wide">Rehnuma</span>
          </div>
          {isDemoMode && (
            <span className="text-[10px] uppercase font-bold tracking-wider bg-amber-500/20 text-amber-500 px-2 py-0.5 rounded-full border border-amber-500/30">
              Demo Mode
            </span>
          )}
        </div>
        
        <div className="flex items-center gap-4">
          <PersonaSwitcher />
          
          <div className="flex items-center gap-1 bg-muted/50 p-1 rounded-lg border border-border/50">
            <button className="text-xs px-2 py-1 rounded bg-background shadow-sm font-medium">EN</button>
            <button className="text-xs px-2 py-1 rounded text-muted-foreground hover:text-foreground font-urdu">اردو</button>
          </div>
          
          <div className="flex items-center gap-2 border-l border-border/50 pl-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground mr-2">
              <div className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
              </div>
              <span className="hidden sm:inline">Connected</span>
            </div>
            <Link href="/settings" className="p-2 hover:bg-muted rounded-full transition-colors">
              <Settings className="w-5 h-5 text-muted-foreground" />
            </Link>
            <button onClick={handleDisconnect} className="p-2 hover:bg-destructive/20 text-destructive rounded-full transition-colors" title="Disconnect">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <ModeSelector />

      {/* Main Workspace */}
      <main className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Left Column - Browser Panel */}
        <div className="flex-[3] p-4 flex flex-col min-h-0">
          <AgentBrowserPanel />
        </div>

        {/* Right Column - Controls Panel */}
        <div className="flex-[2] border-l border-border/50 bg-card/20 flex flex-col min-h-0 relative">
          <StatusBar />
          
          <div className="py-3 px-4 border-b border-border/30">
            <AudioVisualizerBars />
          </div>

          <ChatTranscript />
          
          <PlanChecklist />
          
          <PushToTalkButton />
        </div>
      </main>

      <PIIConfirmModal />
    </div>
  );
}
