import { useEffect, useCallback, useState } from "react";
import { useLocation, Link } from "wouter";
import { useSession } from "@/context/SessionContext";
import { ModeSelector } from "@/components/ModeSelector";
import { ChatTranscript } from "@/components/ChatTranscript";
import { PlanChecklist } from "@/components/PlanChecklist";
import { PIIConfirmModal } from "@/components/PIIConfirmModal";
import { AudioVisualizerBars } from "@/components/AudioVisualizerBars";
import { StatusBar } from "@/components/StatusBar";
import { PersonaSwitcher } from "@/components/PersonaSwitcher";
import { AgentBrowserPanel } from "@/components/AgentBrowserPanel";
import { Settings, LogOut, Mic, MicOff, Radio, Activity, Zap, AlertCircle, Server, MonitorPlay } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  LiveKitRoom,
  RoomAudioRenderer,
  BarVisualizer,
  useVoiceAssistant,
  ControlBar,
  useConnectionState,
  useParticipants,
} from "@livekit/components-react";
import "@livekit/components-styles";

// ─── Components used inside LiveKitRoom only ────────────────────────────────

function AgentStateCard() {
  const { state } = useVoiceAssistant();
  const connectionState = useConnectionState();

  const connColor = () => {
    switch (connectionState) {
      case "connected":    return "text-emerald-700 bg-emerald-50 border-emerald-200";
      case "connecting":   return "text-blue-700 bg-blue-50 border-blue-200";
      case "reconnecting": return "text-amber-700 bg-amber-50 border-amber-200";
      default:             return "text-slate-500 bg-slate-50 border-slate-200";
    }
  };

  const stateIcon = () => {
    switch (state) {
      case "speaking":  return <Mic className="w-4 h-4" />;
      case "listening": return <Radio className="w-4 h-4" />;
      case "thinking":  return <Zap className="w-4 h-4" />;
      default:          return <Activity className="w-4 h-4" />;
    }
  };

  const stateColor = () => {
    switch (state) {
      case "speaking":  return "text-emerald-700 bg-emerald-50 border-emerald-200";
      case "listening": return "text-blue-700 bg-blue-50 border-blue-200";
      case "thinking":  return "text-violet-700 bg-violet-50 border-violet-200";
      default:          return "text-slate-500 bg-slate-50 border-slate-200";
    }
  };

  return (
    <div className="flex gap-3">
      {/* Network */}
      <div className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-medium ${connColor()}`}>
        <Server className="w-3.5 h-3.5" />
        <span className="capitalize">{connectionState}</span>
      </div>
      {/* Agent state */}
      <div className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-medium ${stateColor()}`}>
        {stateIcon()}
        <span className="capitalize">{state === "idle" ? "Ready" : state}</span>
      </div>
    </div>
  );
}

function LiveKitVisualizer() {
  const { state, audioTrack } = useVoiceAssistant();

  const bgColor = {
    speaking:  "bg-emerald-100",
    listening: "bg-blue-100",
    thinking:  "bg-violet-100",
  }[state] ?? "bg-slate-100";

  return (
    <div className={`relative flex flex-col items-center justify-center rounded-xl border border-border overflow-hidden transition-colors duration-500 ${bgColor} p-6`}>
      <div className="h-24 w-full flex items-center justify-center">
        <BarVisualizer
          state={state}
          trackRef={audioTrack}
          barCount={24}
          className="w-full h-full"
          style={{ "--lk-bar-color": "hsl(221, 83%, 53%)" } as React.CSSProperties}
        />
      </div>
      <div className="mt-4 flex items-center gap-2 text-xs font-medium text-muted-foreground">
        <span className={`w-1.5 h-1.5 rounded-full ${
          state === "speaking"  ? "bg-emerald-500 animate-pulse" :
          state === "listening" ? "bg-blue-500 animate-pulse" :
          state === "thinking"  ? "bg-violet-500 animate-pulse" :
          "bg-slate-400"
        }`} />
        <span className="capitalize font-semibold text-foreground">{state === "idle" ? "Ready" : state}</span>
      </div>
    </div>
  );
}

function RealModeControls() {
  const { disconnect } = useSession();
  const [, setLocation] = useLocation();

  const handleDisconnect = useCallback(() => {
    disconnect();
    setLocation("/");
  }, [disconnect, setLocation]);

  return (
    <div className="flex flex-col h-full">
      <RoomAudioRenderer />

      {/* Left column: visualizer + status + agent browser notice */}
      <div className="flex-1 flex flex-col min-h-0">
        {/* Visualizer area */}
        <div className="p-4 border-b border-border shrink-0">
          <LiveKitVisualizer />
          <div className="mt-3">
            <AgentStateCard />
          </div>
        </div>

        {/* Agent browser notice */}
        <div className="p-4 border-b border-border shrink-0">
          <AgentBrowserPanel />
        </div>

        {/* Control bar */}
        <div className="p-4 mt-auto border-t border-border shrink-0 bg-card">
          <div className="flex items-center justify-between">
            <ControlBar
              controls={{ microphone: true, camera: false, screenShare: false, leave: false }}
              className="[&_.lk-button]:rounded-lg [&_.lk-button]:border [&_.lk-button]:text-sm [&_.lk-button]:px-4 [&_.lk-button]:py-2"
            />
            <Button
              data-testid="button-disconnect"
              variant="outline"
              size="sm"
              className="text-destructive border-destructive/30 hover:bg-destructive/10"
              onClick={handleDisconnect}
            >
              <LogOut className="w-4 h-4 mr-1.5" />
              End Session
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Demo mode left panel ────────────────────────────────────────────────────

function DemoLeftPanel() {
  const { isDemoMode, agentStatus, disconnect } = useSession();
  const [, setLocation] = useLocation();
  const [isActive, setIsActive] = useState(false);

  const handleDisconnect = useCallback(() => {
    disconnect();
    setLocation("/");
  }, [disconnect, setLocation]);

  // Spacebar push-to-talk in demo mode
  useEffect(() => {
    const down = (e: KeyboardEvent) => { if (e.code === "Space" && !e.repeat && e.target === document.body) { e.preventDefault(); setIsActive(true); } };
    const up   = (e: KeyboardEvent) => { if (e.code === "Space") { e.preventDefault(); setIsActive(false); } };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => { window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); };
  }, []);

  return (
    <div className="flex flex-col h-full">
      {/* Visualizer placeholder */}
      <div className="p-4 border-b border-border shrink-0">
        <div className="relative rounded-xl border border-border bg-blue-50 overflow-hidden p-6 flex flex-col items-center">
          <AudioVisualizerBars />
          <div className="mt-3 flex items-center gap-2 text-xs font-medium text-muted-foreground">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            <span className="font-semibold text-foreground">{agentStatus}</span>
          </div>
        </div>
        {/* Demo status badges */}
        <div className="flex gap-2 mt-3">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-amber-200 bg-amber-50 text-amber-700 text-xs font-medium">
            <Activity className="w-3.5 h-3.5" />
            <span>Demo Mode</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-500 text-xs font-medium">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>No Backend</span>
          </div>
        </div>
      </div>

      {/* Agent browser notice */}
      <div className="p-4 border-b border-border flex-1 min-h-0 overflow-auto">
        <div className="flex flex-col gap-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Agent Browser</p>
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-secondary/30 p-6 text-center gap-3">
            <MonitorPlay className="w-8 h-8 text-muted-foreground/40" />
            <p className="text-sm text-muted-foreground">
              In a real session, the agent opens a separate browser window to complete tasks on your behalf.
            </p>
          </div>
        </div>
      </div>

      {/* Push-to-talk */}
      <div className="p-4 border-t border-border shrink-0 bg-card flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            data-testid="ptt-button"
            onMouseDown={() => setIsActive(true)}
            onMouseUp={() => setIsActive(false)}
            onMouseLeave={() => setIsActive(false)}
            onTouchStart={() => setIsActive(true)}
            onTouchEnd={() => setIsActive(false)}
            className={`relative w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 ${
              isActive
                ? "bg-destructive text-white scale-95 shadow-lg"
                : "bg-primary text-white hover:bg-primary/90 shadow-md"
            }`}
          >
            {isActive ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            {isActive && <div className="absolute inset-0 rounded-full border-2 border-destructive animate-ping opacity-50" />}
          </button>
          <span className="text-xs text-muted-foreground font-medium">
            {isActive ? "Recording…" : "Hold SPACE to speak"}
          </span>
        </div>
        <Button
          data-testid="button-disconnect"
          variant="outline"
          size="sm"
          className="text-destructive border-destructive/30 hover:bg-destructive/10"
          onClick={handleDisconnect}
        >
          <LogOut className="w-4 h-4 mr-1.5" />
          End
        </Button>
      </div>
    </div>
  );
}

// ─── Session header ──────────────────────────────────────────────────────────

function SessionHeader() {
  const { isDemoMode } = useSession();
  return (
    <header className="h-14 border-b border-border bg-card flex items-center justify-between px-4 shrink-0 shadow-sm">
      <div className="flex items-center gap-3">
        <img src="/logo-transparent.png" alt="Rehnuma" className="w-7 h-7 object-contain" />
        <span className="font-semibold text-foreground tracking-tight text-base">Rehnuma</span>
        {isDemoMode && (
          <span className="text-[10px] uppercase font-bold tracking-wider bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full border border-amber-200">
            Demo
          </span>
        )}
      </div>
      <div className="flex items-center gap-3">
        <PersonaSwitcher />
        <div className="w-px h-4 bg-border" />
        <Link href="/settings" data-testid="link-settings">
          <button className="p-2 hover:bg-secondary rounded-md transition-colors" title="Settings">
            <Settings className="w-4 h-4 text-muted-foreground" />
          </button>
        </Link>
      </div>
    </header>
  );
}

// ─── Main page ───────────────────────────────────────────────────────────────

export default function Session() {
  const { isConnected, isDemoMode, setIsDemoMode, livekitToken, livekitUrl, disconnect } = useSession();
  const [, setLocation] = useLocation();

  // Auto-start demo mode when navigating directly to /session
  useEffect(() => {
    if (!isConnected && !isDemoMode) {
      setIsDemoMode(true);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleDisconnected = useCallback(() => {
    disconnect();
    setLocation("/");
  }, [disconnect, setLocation]);

  const leftPanel = (
    <div className="flex flex-col border-r border-border bg-card" style={{ width: 340, minWidth: 300, maxWidth: 400 }}>
      <SessionHeader />
      {isDemoMode ? (
        <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
          <DemoLeftPanel />
        </div>
      ) : (
        <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
          {/* Real mode: LiveKit hooks live inside the LiveKitRoom below */}
        </div>
      )}
    </div>
  );

  const rightPanel = (
    <div className="flex-1 flex flex-col min-h-0 bg-background">
      <StatusBar />
      <ModeSelector />
      <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
        <ChatTranscript />
        <PlanChecklist />
      </div>
    </div>
  );

  // ── Demo mode layout (no LiveKitRoom) ──
  if (isDemoMode) {
    return (
      <div className="flex h-[100dvh] w-full overflow-hidden">
        <PIIConfirmModal />
        <div className="flex-none flex flex-col border-r border-border bg-card" style={{ width: 340 }}>
          <SessionHeader />
          <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
            <DemoLeftPanel />
          </div>
        </div>
        <div className="flex-1 flex flex-col min-h-0">
          <StatusBar />
          <ModeSelector />
          <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
            <ChatTranscript />
            <PlanChecklist />
          </div>
        </div>
      </div>
    );
  }

  // ── Real LiveKit session ──
  if (!livekitToken || !livekitUrl) {
    return (
      <div className="flex h-[100dvh] w-full items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <p className="text-muted-foreground text-sm">No active session.</p>
          <Button onClick={() => setLocation("/")}>Go Home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-[100dvh] w-full overflow-hidden">
      <PIIConfirmModal />
      <LiveKitRoom
        serverUrl={livekitUrl}
        token={livekitToken}
        connect={true}
        audio={true}
        video={false}
        onDisconnected={handleDisconnected}
        className="flex w-full h-full overflow-hidden"
      >
        {/* Left panel — real mode */}
        <div className="flex-none flex flex-col border-r border-border bg-card" style={{ width: 340 }}>
          <SessionHeader />
          <RealModeControls />
        </div>
        {/* Right panel */}
        <div className="flex-1 flex flex-col min-h-0">
          <StatusBar />
          <ModeSelector />
          <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
            <ChatTranscript />
            <PlanChecklist />
          </div>
        </div>
      </LiveKitRoom>
    </div>
  );
}
