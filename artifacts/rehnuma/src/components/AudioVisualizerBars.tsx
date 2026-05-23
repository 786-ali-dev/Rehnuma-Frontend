// This component is kept for demo mode only.
// In real mode, BarVisualizer from @livekit/components-react is used directly inside LiveKitRoom.
import { useState, useEffect } from "react";
import { useSession } from "@/context/SessionContext";
import { cn } from "@/lib/utils";

export function AudioVisualizerBars() {
  const { isDemoMode } = useSession();
  const [heights, setHeights] = useState([20, 40, 60, 80, 60, 40, 20]);

  useEffect(() => {
    if (!isDemoMode) return;
    const id = setInterval(() => {
      setHeights(prev => prev.map(() => Math.floor(Math.random() * 80) + 15));
    }, 400);
    return () => clearInterval(id);
  }, [isDemoMode]);

  return (
    <div className="flex items-center justify-center gap-1 h-10 px-2">
      {heights.map((h, i) => (
        <div
          key={i}
          className={cn("w-1.5 rounded-full bg-primary/70 transition-all duration-300")}
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  );
}
