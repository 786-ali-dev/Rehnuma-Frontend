import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ConnectDialog } from "@/components/ConnectDialog";
import { ClipboardList, Zap, GraduationCap, Search, Radio } from "lucide-react";

export default function Home() {
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <div className="min-h-[100dvh] w-full flex flex-col bg-background text-foreground">
      {/* Top nav bar */}
      <nav className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center">
              <Radio className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-base tracking-tight">Rehnuma</span>
          </div>
          <Button
            data-testid="button-start-nav"
            size="sm"
            onClick={() => setDialogOpen(true)}
          >
            Start Session
          </Button>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center px-6 py-20 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-secondary text-xs font-medium text-muted-foreground mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            Voice-first AI Companion · Pakistan
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-tight">
            Navigate Pakistan's digital world<br />
            <span className="text-primary">with your voice</span>
          </h1>

          <p className="text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Rehnuma sees your screen, speaks to you in Urdu or English, and guides you through BISP, NADRA, and FBR portals — step by step.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Button
              data-testid="button-start-session"
              size="lg"
              className="h-12 px-8 text-base font-medium"
              onClick={() => setDialogOpen(true)}
            >
              <Radio className="w-4 h-4 mr-2" />
              Start Session
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-12 px-8 text-base font-medium"
              onClick={() => setDialogOpen(true)}
            >
              Try Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Mode cards */}
      <section className="pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-6">
            Four operating modes
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <ModeCard
              icon={<ClipboardList className="w-6 h-6 text-violet-600" />}
              color="bg-violet-50 border-violet-200"
              badge="Plan"
              title="Plan Mode"
              desc="Break any task into a clear, ordered checklist before executing."
            />
            <ModeCard
              icon={<Zap className="w-6 h-6 text-blue-600" />}
              color="bg-blue-50 border-blue-200"
              badge="Agent"
              title="Agent Mode"
              desc="Let the agent execute tasks autonomously while you watch."
            />
            <ModeCard
              icon={<GraduationCap className="w-6 h-6 text-emerald-600" />}
              color="bg-emerald-50 border-emerald-200"
              badge="Guide"
              title="Guide Mode"
              desc="Learn step by step with on-screen pointing and voice instructions."
            />
            <ModeCard
              icon={<Search className="w-6 h-6 text-amber-600" />}
              color="bg-amber-50 border-amber-200"
              badge="Research"
              title="Research Mode"
              desc="Gather information from multiple sources simultaneously with citations."
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-6 px-6">
        <div className="max-w-5xl mx-auto flex items-center justify-between text-xs text-muted-foreground">
          <span>Rehnuma — AI Companion for Pakistan</span>
          <span>YMF × Replit AI Buildathon · Islamabad · 2026</span>
        </div>
      </footer>

      <ConnectDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </div>
  );
}

function ModeCard({
  icon, color, badge, title, desc
}: {
  icon: React.ReactNode;
  color: string;
  badge: string;
  title: string;
  desc: string;
}) {
  return (
    <Card className="bg-card border-border shadow-sm hover:shadow-md transition-shadow">
      <CardContent className="p-5 flex flex-col gap-3">
        <div className={`w-10 h-10 rounded-lg border flex items-center justify-center ${color}`}>
          {icon}
        </div>
        <div>
          <h3 className="font-semibold text-sm text-foreground">{title}</h3>
          <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{desc}</p>
        </div>
      </CardContent>
    </Card>
  );
}
