import { useEffect, useRef, useState } from "react";
import { ConnectDialog } from "@/components/ConnectDialog";
import {
  ClipboardList,
  Zap,
  GraduationCap,
  Search,
  ArrowRight,
  ChevronDown,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ─── Mode data ───────────────────────────────────────────────────────────────

const MODES = [
  {
    num: "01",
    id: "plan",
    label: "Plan Mode",
    color: "bg-violet-600",
    lightBg: "bg-violet-50",
    lightBorder: "border-violet-200",
    textColor: "text-violet-600",
    icon: ClipboardList,
    headline: "Break it down\nbefore you begin.",
    desc: "Rehnuma analyzes the task, consults the relevant portal, and produces a numbered checklist you can track step by step — before touching anything.",
    points: [
      "Auto-generated from live portal data",
      "Numbered, ordered, dependency-aware",
      "Exported as shareable PDF",
    ],
  },
  {
    num: "02",
    id: "agent",
    label: "Agent Mode",
    color: "bg-blue-600",
    lightBg: "bg-blue-50",
    lightBorder: "border-blue-200",
    textColor: "text-blue-600",
    icon: Zap,
    headline: "Sit back.\nLet the agent act.",
    desc: "Rehnuma takes control of a separate browser window, navigates the form, fills fields, clicks buttons — you just watch and confirm critical decisions.",
    points: [
      "Autonomous multi-step execution",
      "PII vault for secure auto-fill",
      "You retain final-click control",
    ],
  },
  {
    num: "03",
    id: "guide",
    label: "Guide Mode",
    color: "bg-emerald-600",
    lightBg: "bg-emerald-50",
    lightBorder: "border-emerald-200",
    textColor: "text-emerald-600",
    icon: GraduationCap,
    headline: "Do it yourself,\nwith an expert beside you.",
    desc: "Rehnuma narrates each step in Urdu or English, points to exactly where to click, and catches your mistakes before they become errors.",
    points: [
      "Voice-guided, bilingual narration",
      "Screen-aware live corrections",
      "Ideal for first-time portal users",
    ],
  },
  {
    num: "04",
    id: "research",
    label: "Research Mode",
    color: "bg-amber-600",
    lightBg: "bg-amber-50",
    lightBorder: "border-amber-200",
    textColor: "text-amber-600",
    icon: Search,
    headline: "Deep answers\nfrom authoritative sources.",
    desc: "Query eligibility rules, tax brackets, or NADRA procedures. Rehnuma searches official sources, cross-references, and delivers a concise cited answer.",
    points: [
      "Multi-source: BISP, FBR, NADRA, courts",
      "Citations with direct links",
      "Urdu & English output",
    ],
  },
];

// ─── Home page ────────────────────────────────────────────────────────────────

export default function Home() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [activeModeIdx, setActiveModeIdx] = useState(0);

  const heroRef = useRef<HTMLDivElement>(null);
  const showcaseRef = useRef<HTMLDivElement>(null);
  const panelsRef = useRef<HTMLDivElement[]>([]);
  const dotsRef = useRef<HTMLDivElement[]>([]);

  // ── Entrance animation ──
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        ".hero-eyebrow",
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.5 },
      )
        .fromTo(
          ".hero-line-1",
          { opacity: 0, y: 48 },
          { opacity: 1, y: 0, duration: 0.7 },
          "-=0.2",
        )
        .fromTo(
          ".hero-line-2",
          { opacity: 0, y: 48 },
          { opacity: 1, y: 0, duration: 0.7 },
          "-=0.5",
        )
        .fromTo(
          ".hero-desc",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6 },
          "-=0.4",
        )
        .fromTo(
          ".hero-cta-wrap",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.5 },
          "-=0.35",
        )
        .fromTo(
          ".hero-scroll",
          { opacity: 0 },
          { opacity: 1, duration: 0.4 },
          "-=0.1",
        );
    }, heroRef);
    return () => ctx.revert();
  }, []);

  // ── Showcase scroll-stick animation ──
  useEffect(() => {
    if (!showcaseRef.current) return;

    // Initialize: all panels except first are offset to the right
    panelsRef.current.forEach((el, i) => {
      if (i !== 0) gsap.set(el, { xPercent: 100, opacity: 0 });
    });

    // Set first dot active
    gsap.set(dotsRef.current[0], {
      width: 24,
      backgroundColor: "hsl(221,83%,53%)",
    });

    const numTransitions = MODES.length - 1; // 3 transitions for 4 panels

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: showcaseRef.current,
        start: "top top",
        end: `+=${numTransitions * 100}%`,
        scrub: 0.8,
        pin: true,
        onUpdate: (self) => {
          const idx = Math.round(self.progress * numTransitions);
          setActiveModeIdx(Math.min(idx, MODES.length - 1));
        },
      },
    });

    for (let i = 0; i < numTransitions; i++) {
      const entering = panelsRef.current[i + 1];
      const leaving = panelsRef.current[i];
      const leaveDot = dotsRef.current[i];
      const enterDot = dotsRef.current[i + 1];
      const t = i; // timeline position

      // Outgoing panel: slide left + fade
      tl.to(
        leaving,
        { xPercent: -18, opacity: 0, duration: 0.5, ease: "power2.inOut" },
        t,
      );
      // Incoming panel: slide in from right
      tl.fromTo(
        entering,
        { xPercent: 100, opacity: 0 },
        { xPercent: 0, opacity: 1, duration: 0.5, ease: "power2.inOut" },
        t,
      );
      // Dot: shrink active → expand new
      tl.to(
        leaveDot,
        { width: 6, backgroundColor: "hsl(220,13%,85%)", duration: 0.3 },
        t,
      );
      tl.to(
        enterDot,
        { width: 24, backgroundColor: "hsl(221,83%,53%)", duration: 0.3 },
        t,
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      tl.kill();
    };
  }, []);

  return (
    <div className="overflow-x-hidden bg-background text-foreground">
      {/* ── Nav ─────────────────────────────────────────────────── */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img src="/logo-transparent.png" alt="Rehnuma" className="w-8 h-8 object-contain" />
            <span className="font-semibold text-base tracking-tight">Rehnuma</span>
          </div>
          <button
            data-testid="button-start-nav"
            onClick={() => setDialogOpen(true)}
            className="flex items-center gap-2 h-9 px-5 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors shadow-sm"
          >
            Start Session
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </nav>

      {/* ── Hero ────────────────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="relative min-h-[100dvh] flex flex-col items-center justify-center pt-14 px-6 overflow-hidden"
      >
        {/* Background grid */}
        <div className="absolute inset-0 z-0 pointer-events-none select-none">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, hsl(220,13%,91%) 1px, transparent 0)",
              backgroundSize: "40px 40px",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
          {/* Blue glow behind hero text */}
          <div className="absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-primary/8 blur-3xl" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          <div>
            <h1
              className="font-bold tracking-tight"
              style={{
                fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
                lineHeight: 1.08,
              }}
            >
              <div className="hero-line-1 opacity-0">Navigate Pakistan's</div>
              <div className="hero-line-2 opacity-0 text-primary">
                digital world.
              </div>
            </h1>
          </div>

          <p className="hero-desc opacity-0 text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Rehnuma sees your screen, speaks in Urdu or English, and guides you
            through government portals — step by step.
          </p>

          <div className="hero-cta-wrap opacity-0 flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              data-testid="button-start-session"
              onClick={() => setDialogOpen(true)}
              className="flex items-center gap-2.5 h-12 px-8 rounded-xl bg-primary text-white text-base font-semibold hover:bg-primary/90 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
            >
              <img src="/logo-transparent.png" alt="" className="w-5 h-5 object-contain brightness-0 invert" />
              Start Session
            </button>
            <button
              onClick={() => setDialogOpen(true)}
              className="flex items-center gap-2 h-12 px-8 rounded-xl border border-border bg-card text-base font-medium text-foreground hover:bg-secondary transition-colors"
            >
              Try Demo
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="hero-scroll opacity-0 absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground/60">
          <span className="text-[11px] font-medium uppercase tracking-widest">
            Scroll
          </span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </div>
      </section>

      {/* ── Scroll-stick Mode Showcase ──────────────────────────── */}
      {/* Outer wrapper provides scroll height for pinning */}
      <section
        id="modes-showcase"
        ref={showcaseRef}
        className="relative w-full min-h-[100vh]"
        style={{ height: `${MODES.length * 100}vh` }}
      >
        {/* This will be pinned by GSAP ScrollTrigger */}
        <div className="w-full h-screen overflow-hidden flex flex-col">
          {/* Section label */}
          <div className="shrink-0 pt-16 pb-8 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Four operating modes
            </p>
          </div>

          {/* Panels stacked absolutely */}
          <div className="relative flex-1 mx-auto w-full max-w-6xl px-6">
            {MODES.map((mode, i) => {
              const Icon = mode.icon;
              return (
                <div
                  key={mode.id}
                  ref={(el) => {
                    if (el) panelsRef.current[i] = el;
                  }}
                  className="absolute inset-0 flex flex-col lg:flex-row items-center gap-12 lg:gap-20 px-0"
                  style={{ willChange: "transform, opacity" }}
                >
                  {/* Left: text content */}
                  <div className="flex-1 space-y-5 text-left">
                    <div className="flex items-center gap-3">
                      <span
                        className={`text-xs font-bold uppercase tracking-widest ${mode.textColor}`}
                      >
                        {mode.num}
                      </span>
                      <div className={`h-px flex-1 ${mode.lightBg}`} />
                      <span
                        className={`text-xs font-semibold ${mode.textColor} ${mode.lightBg} ${mode.lightBorder} border px-2.5 py-1 rounded-full`}
                      >
                        {mode.label}
                      </span>
                    </div>

                    <h2
                      className="font-bold text-foreground whitespace-pre-line"
                      style={{
                        fontSize: "clamp(2rem, 4vw, 3.2rem)",
                        lineHeight: 1.12,
                      }}
                    >
                      {mode.headline}
                    </h2>

                    <p className="text-base text-muted-foreground leading-relaxed max-w-md">
                      {mode.desc}
                    </p>

                    <ul className="space-y-2.5">
                      {mode.points.map((pt, j) => (
                        <li
                          key={j}
                          className="flex items-start gap-2.5 text-sm text-foreground/80"
                        >
                          <div
                            className={`mt-1 w-1.5 h-1.5 rounded-full ${mode.color} shrink-0`}
                          />
                          {pt}
                        </li>
                      ))}
                    </ul>

                    <button
                      onClick={() => setDialogOpen(true)}
                      className={`inline-flex items-center gap-2 h-10 px-5 rounded-lg ${mode.color} text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-sm mt-2`}
                    >
                      Try {mode.label.split(" ")[0]} Mode
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Right: icon card */}
                  <div className="shrink-0 flex items-center justify-center w-72 h-72 lg:w-96 lg:h-80">
                    <div
                      className={`relative w-full h-full rounded-3xl ${mode.lightBg} border-2 ${mode.lightBorder} flex items-center justify-center shadow-xl overflow-hidden`}
                    >
                      {/* Decorative rings */}
                      <div
                        className={`absolute w-56 h-56 rounded-full border ${mode.lightBorder} opacity-40`}
                      />
                      <div
                        className={`absolute w-40 h-40 rounded-full border ${mode.lightBorder} opacity-60`}
                      />
                      {/* Icon */}
                      <div
                        className={`relative z-10 w-24 h-24 rounded-2xl ${mode.color} flex items-center justify-center shadow-2xl`}
                      >
                        <Icon
                          className="w-12 h-12 text-white"
                          strokeWidth={1.5}
                        />
                      </div>
                      {/* Corner number */}
                      <span
                        className={`absolute top-5 right-6 font-black ${mode.textColor} opacity-20`}
                        style={{ fontSize: "4rem", lineHeight: 1 }}
                      >
                        {mode.num}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Progress dots */}
          <div className="shrink-0 pb-10 flex justify-center items-center gap-2">
            {MODES.map((_, i) => (
              <div
                key={i}
                ref={(el) => {
                  if (el) dotsRef.current[i] = el;
                }}
                className="h-1.5 rounded-full transition-colors duration-300"
                style={{
                  width: i === 0 ? 24 : 6,
                  backgroundColor:
                    i === 0 ? "hsl(221,83%,53%)" : "hsl(220,13%,85%)",
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats row ──────────────────────────────────────────── */}
      <section className="py-20 border-t border-border bg-card">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-10 text-center">
          {[
            {
              value: "3",
              label: "Government Portals",
              sub: "BISP · NADRA · FBR",
            },
            {
              value: "4",
              label: "Operating Modes",
              sub: "Plan · Agent · Guide · Research",
            },
            { value: "2", label: "Languages", sub: "Urdu · English" },
          ].map((stat, i) => (
            <div key={i} className="space-y-1">
              <div className="text-5xl font-black text-primary">
                {stat.value}
              </div>
              <div className="text-sm font-semibold text-foreground">
                {stat.label}
              </div>
              <div className="text-xs text-muted-foreground">{stat.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Final CTA ───────────────────────────────────────────── */}
      <section className="py-24 px-6 text-center bg-background border-t border-border">
        <div className="max-w-2xl mx-auto space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
            Ready to get started?
          </h2>
          <p className="text-muted-foreground text-base leading-relaxed">
            Open a session and let Rehnuma guide you through your next
            government task. No setup required — just your voice.
          </p>
          <button
            data-testid="button-cta-final"
            onClick={() => setDialogOpen(true)}
            className="inline-flex items-center gap-2.5 h-13 px-10 rounded-xl bg-primary text-white text-base font-semibold hover:bg-primary/90 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 py-3"
          >
            <img src="/logo-transparent.png" alt="" className="w-5 h-5 object-contain brightness-0 invert" />
            Start a Free Session
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────────────── */}
      <footer className="border-t border-border py-6 px-6 bg-card">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <img src="/logo-transparent.png" alt="Rehnuma" className="w-5 h-5 object-contain" />
            <span className="font-medium text-foreground">Rehnuma</span>
            <span>— AI Companion for Pakistan</span>
          </div>
          <span>YMF × Replit AI Buildathon · 2026</span>
        </div>
      </footer>

      <ConnectDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </div>
  );
}
