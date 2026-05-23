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
      <div className="flex-1 flex flex-col items-center justify-center gap-3 text-muted-foreground/50 select-none p-8">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <img src="/logo-transparent.png" alt="" className="w-6 h-6 object-contain opacity-60" />
        </div>
        <p className="text-sm text-center max-w-[16rem] leading-relaxed">
          Say something or press Space to speak. Rehnuma is listening.
        </p>
      </div>
    );
  }

  return (
    <ScrollArea ref={scrollRef} className="flex-1 px-4 py-3">
      <div className="space-y-3 flex flex-col justify-end min-h-full">
        {messages.map((m) => (
          <div
            key={m.id}
            className={cn(
              "max-w-[88%] animate-in fade-in slide-in-from-bottom-2 duration-200",
              m.role === 'user' ? "self-end" : "self-start"
            )}
          >
            {m.role === 'agent' && (
              <div className="flex items-start gap-2.5">
                <div className="w-6 h-6 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                  <img src="/logo-transparent.png" alt="" className="w-3.5 h-3.5 object-contain" />
                </div>
                <div className="rounded-2xl rounded-tl-none px-4 py-2.5 text-sm leading-relaxed bg-card border border-border text-foreground shadow-sm">
                  {m.text}
                </div>
              </div>
            )}
            {m.role === 'user' && (
              <div className="rounded-2xl rounded-tr-none px-4 py-2.5 text-sm leading-relaxed bg-primary text-white">
                {m.text}
              </div>
            )}
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
