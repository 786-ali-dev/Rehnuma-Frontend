import { useSession } from "@/context/SessionContext";
import { cn } from "@/lib/utils";

export function CursorOverlay() {
  const { cursor } = useSession();

  if (!cursor.visible) return null;

  return (
    <div
      className="absolute pointer-events-none z-[9999]"
      style={{
        left: `${cursor.x}%`,
        top: `${cursor.y}%`,
        transform: 'translate(-50%, -50%)',
        transition: 'left 0.15s ease-out, top 0.15s ease-out',
      }}
    >
      <div className="relative flex items-center">
        <div className="w-5 h-5 rounded-full border-2 border-primary bg-primary/20 shadow-[0_0_10px_rgba(var(--primary),0.5)]">
          <div className="absolute inset-0 rounded-full animate-ping bg-primary/50" />
        </div>
        <div className="absolute left-6 bg-primary text-primary-foreground text-xs px-2 py-1 rounded shadow-lg whitespace-nowrap">
          {cursor.label}
        </div>
      </div>
    </div>
  );
}
