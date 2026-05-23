import { useEffect, useRef } from "react";
import { useSession } from "@/context/SessionContext";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";

export function ChatTranscript() {
  const { messages } = useSession();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      const el = scrollRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (el) el.scrollTop = el.scrollHeight;
    }
  }, [messages]);

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center text-muted-foreground text-sm">
        No messages yet.
      </div>
    );
  }

  return (
    <ScrollArea ref={scrollRef} className="flex-1 p-4">
      <div className="space-y-4 flex flex-col justify-end min-h-full">
        {messages.map((m) => (
          <div
            key={m.id}
            className={cn(
              "max-w-[85%] rounded-lg px-4 py-2 animate-in fade-in slide-in-from-bottom-2 text-sm",
              m.role === 'user' 
                ? "bg-primary text-primary-foreground self-end rounded-br-none" 
                : "bg-card border border-border self-start rounded-bl-none flex gap-3 items-start"
            )}
          >
            {m.role === 'agent' && (
              <div className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center flex-shrink-0 text-xs font-bold mt-0.5">
                R
              </div>
            )}
            <div className="leading-relaxed whitespace-pre-wrap">{m.text}</div>
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
