import { useState, useEffect } from "react";
import { useSession } from "@/context/SessionContext";

export function AudioVisualizerBars() {
  const { isDemoMode } = useSession();
  const BAR_COUNT = 20;

  const makeHeights = () =>
    Array.from({ length: BAR_COUNT }, () => Math.floor(Math.random() * 70) + 12);

  const [heights, setHeights] = useState(makeHeights);

  useEffect(() => {
    if (!isDemoMode) return;
    const id = setInterval(() => setHeights(makeHeights()), 320);
    return () => clearInterval(id);
  }, [isDemoMode]);

  return (
    <div className="flex items-center justify-center gap-[3px] h-14">
      {heights.map((h, i) => (
        <div
          key={i}
          className="rounded-full transition-all duration-300"
          style={{
            width: 3,
            height: `${h}%`,
            background: `hsl(219 91% ${50 + (h / 100) * 20}%)`,
            opacity: 0.7 + (h / 100) * 0.3,
          }}
        />
      ))}
    </div>
  );
}
