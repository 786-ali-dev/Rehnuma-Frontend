import { useState, useEffect } from "react";
import { useSession } from "@/context/SessionContext";
import { cn } from "@/lib/utils";

export function AudioVisualizerBars() {
  const { isDemoMode } = useSession();
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    if (isDemoMode) {
      // Toggle speaking state randomly in demo mode for visual effect
      const interval = setInterval(() => {
        setIsSpeaking(Math.random() > 0.5);
      }, 3000);
      return () => clearInterval(interval);
    }
    // Real mode would use useRemoteParticipants to set isSpeaking
  }, [isDemoMode]);

  return (
    <div className="flex items-center justify-center h-8 gap-1">
      {[...Array(7)].map((_, i) => (
        <div
          key={i}
          className={cn(
            "w-1.5 rounded-full bg-primary/60 transition-all duration-300",
            isSpeaking ? "animate-[sound_0.8s_ease-in-out_infinite]" : "h-1"
          )}
          style={{
            animationDelay: isSpeaking ? `${i * 0.1}s` : '0s',
            height: isSpeaking ? '100%' : undefined
          }}
        />
      ))}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes sound {
          0% { height: 20%; opacity: 0.6; }
          50% { height: 100%; opacity: 1; }
          100% { height: 20%; opacity: 0.6; }
        }
      `}} />
    </div>
  );
}
