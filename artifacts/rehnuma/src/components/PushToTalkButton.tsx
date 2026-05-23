import { useState, useEffect, useCallback } from "react";
import { useSession } from "@/context/SessionContext";
import { Mic } from "lucide-react";
import { cn } from "@/lib/utils";

export function PushToTalkButton() {
  const { isConnected, isDemoMode } = useSession();
  const [isActive, setIsActive] = useState(false);

  const startTalking = useCallback(() => {
    if (!isConnected) return;
    setIsActive(true);
    // In real mode, enable microphone here
  }, [isConnected]);

  const stopTalking = useCallback(() => {
    if (!isConnected) return;
    setIsActive(false);
    // In real mode, disable microphone here
  }, [isConnected]);

  useEffect(() => {
    const downHandler = (e: KeyboardEvent) => {
      if (e.code === 'Space' && !e.repeat && e.target === document.body) {
        e.preventDefault();
        startTalking();
      }
    };
    const upHandler = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        stopTalking();
      }
    };

    window.addEventListener('keydown', downHandler);
    window.addEventListener('keyup', upHandler);
    return () => {
      window.removeEventListener('keydown', downHandler);
      window.removeEventListener('keyup', upHandler);
    };
  }, [startTalking, stopTalking]);

  return (
    <div className="p-4 flex flex-col items-center gap-2 border-t border-border bg-card/30">
      <button
        data-testid="ptt-button"
        onMouseDown={startTalking}
        onMouseUp={stopTalking}
        onMouseLeave={stopTalking}
        onTouchStart={startTalking}
        onTouchEnd={stopTalking}
        disabled={!isConnected}
        className={cn(
          "w-16 h-16 rounded-full flex items-center justify-center transition-all duration-200 relative group outline-none focus-visible:ring-2 ring-primary ring-offset-2 ring-offset-background",
          !isConnected ? "opacity-50 cursor-not-allowed bg-muted" :
          isActive ? "bg-destructive text-destructive-foreground scale-95" : "bg-primary text-primary-foreground hover:scale-105"
        )}
      >
        {isActive && (
          <div className="absolute inset-0 rounded-full border-[3px] border-destructive animate-ping opacity-50" />
        )}
        <Mic className={cn("w-6 h-6", isActive && "animate-pulse")} />
      </button>
      <span className="text-xs text-muted-foreground font-medium">
        {isActive ? "Recording..." : "Hold SPACE to speak"}
      </span>
    </div>
  );
}
