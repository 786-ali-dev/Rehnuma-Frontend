import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ConnectDialog } from "@/components/ConnectDialog";
import { ClipboardList, Zap, GraduationCap, Search } from "lucide-react";

export default function Home() {
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <div className="min-h-[100dvh] w-full flex flex-col items-center justify-center bg-background text-foreground relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />

      <div className="z-10 flex flex-col items-center space-y-8 max-w-4xl px-6 text-center">
        <div className="space-y-2">
          <h1 className="font-urdu text-primary" style={{ fontSize: 'clamp(3rem, 8vw, 7rem)', lineHeight: 1.2 }}>
            رہنما
          </h1>
          <h2 className="text-3xl font-medium tracking-tight text-foreground/90">
            Rehnuma
          </h2>
          <p className="text-xl text-muted-foreground mt-4 max-w-2xl mx-auto">
            Your voice-first AI companion for Pakistan's digital world
          </p>
        </div>

        <Button size="lg" className="h-14 px-8 text-lg rounded-full font-medium" onClick={() => setDialogOpen(true)}>
          Start Session
        </Button>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full mt-12">
          <ModeCard icon={<ClipboardList className="w-8 h-8 text-primary" />} title="Plan Mode" desc="Step-by-step checklists" />
          <ModeCard icon={<Zap className="w-8 h-8 text-primary" />} title="Agent Mode" desc="Autonomous execution" />
          <ModeCard icon={<GraduationCap className="w-8 h-8 text-primary" />} title="Guide Mode" desc="Learn by doing" />
          <ModeCard icon={<Search className="w-8 h-8 text-primary" />} title="Research Mode" desc="Deep information gathering" />
        </div>
      </div>

      <ConnectDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </div>
  );
}

function ModeCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <Card className="bg-card/50 border-border/50 backdrop-blur">
      <CardContent className="p-6 flex flex-col items-center text-center space-y-3">
        <div className="p-3 rounded-full bg-primary/10">
          {icon}
        </div>
        <h3 className="font-medium text-lg">{title}</h3>
        <p className="text-sm text-muted-foreground">{desc}</p>
      </CardContent>
    </Card>
  );
}
