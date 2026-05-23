import { useEffect, useRef, useState } from "react";
import { ConnectDialog } from "@/components/ConnectDialog";
import { ClipboardList, Zap, GraduationCap, Search, ArrowRight, ChevronDown, Shield, Globe, Mic } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ─── Mode definitions ──────────────────────────────────────────────────────

const MODES = [
  {
    num: "01", id: "plan", label: "Plan Mode",
    tagColor: "bg-violet-100 text-violet-700 border-violet-200",
    dotColor: "bg-violet-500", gradFrom: "from-violet-50", gradTo: "to-white",
    iconBg: "bg-violet-600", iconRing: "border-violet-100",
    icon: ClipboardList,
    headline: "Map the territory\nbefore you move.",
    desc: "Rehnuma audits the live portal, breaks the task into an ordered checklist, and tells you exactly what to prepare before submitting a single field.",
    points: [
      "Generated from real-time portal state",
      "Ordered by dependency — no skipped steps",
      "Exportable as shareable checklist PDF",
    ],
  },
  {
    num: "02", id: "agent", label: "Agent Mode",
    tagColor: "bg-blue-100 text-blue-700 border-blue-200",
    dotColor: "bg-blue-500", gradFrom: "from-blue-50", gradTo: "to-white",
    iconBg: "bg-blue-600", iconRing: "border-blue-100",
    icon: Zap,
    headline: "You watch.\nRehnuma acts.",
    desc: "The agent opens a dedicated browser, navigates forms, fills fields, and clicks buttons — all while you monitor and retain final-click authority.",
    points: [
      "End-to-end autonomous execution",
      "PII vault for secure, one-tap auto-fill",
      "You confirm every irreversible action",
    ],
  },
  {
    num: "03", id: "guide", label: "Guide Mode",
    tagColor: "bg-emerald-100 text-emerald-700 border-emerald-200",
    dotColor: "bg-emerald-500", gradFrom: "from-emerald-50", gradTo: "to-white",
    iconBg: "bg-emerald-600", iconRing: "border-emerald-100",
    icon: GraduationCap,
    headline: "Your hands.\nRehnuma's eyes.",
    desc: "Bilingual voice narration (Urdu + English) walks you through every click. Rehnuma spots your mistakes in real time and corrects before they cost you.",
    points: [
      "Live on-screen pointing and narration",
      "Catches common errors as they happen",
      "Perfect for first-time portal users",
    ],
  },
  {
    num: "04", id: "research", label: "Research Mode",
    tagColor: "bg-amber-100 text-amber-700 border-amber-200",
    dotColor: "bg-amber-500", gradFrom: "from-amber-50", gradTo: "to-white",
    iconBg: "bg-amber-600", iconRing: "border-amber-100",
    icon: Search,
    headline: "Authoritative answers\nin seconds.",
    desc: "Ask about eligibility, tax brackets, or NADRA rules. Rehnuma cross-references BISP, FBR, NADRA and court records — then delivers a cited, bilingual summary.",
    points: [
      "Cross-references BISP · FBR · NADRA · courts",
      "Every claim linked to its source",
      "Output in Urdu, English, or both",
    ],
  },
];

// ─── Page component ─────────────────────────────────────────────────────────

export default function Home() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [activeModeIdx, setActiveModeIdx] = useState(0);

  const heroRef     = useRef<HTMLDivElement>(null);
  const showcaseRef = useRef<HTMLDivElement>(null);
  const panelsRef   = useRef<HTMLDivElement[]>([]);
  const dotsRef     = useRef<HTMLDivElement[]>([]);

  // ── Hero entrance ─────────────────────────────────────────────────────────
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .fromTo(".h-badge",   { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.55 })
        .fromTo(".h-logo",    { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.4)" }, "-=0.3")
        .fromTo(".h-line1",   { opacity: 0, y: 56 }, { opacity: 1, y: 0, duration: 0.75 }, "-=0.25")
        .fromTo(".h-line2",   { opacity: 0, y: 56 }, { opacity: 1, y: 0, duration: 0.75 }, "-=0.6")
        .fromTo(".h-desc",    { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.55 }, "-=0.45")
        .fromTo(".h-cta",     { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 }, "-=0.35")
        .fromTo(".h-scroll",  { opacity: 0 },        { opacity: 1, duration: 0.4 }, "-=0.1");
    }, heroRef);
    return () => ctx.revert();
  }, []);

  // ── Scroll-stick showcase ─────────────────────────────────────────────────
  useEffect(() => {
    if (!showcaseRef.current) return;

    panelsRef.current.forEach((el, i) => {
      if (i !== 0) gsap.set(el, { xPercent: 100, opacity: 0 });
    });
    gsap.set(dotsRef.current[0], { width: 28, backgroundColor: "hsl(219,91%,53%)", opacity: 1 });
    dotsRef.current.slice(1).forEach(d => gsap.set(d, { width: 6, backgroundColor: "hsl(214,32%,85%)", opacity: 1 }));

    const N = MODES.length - 1;
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: showcaseRef.current,
        start: "top top",
        end: `+=${N * 100}%`,
        scrub: 0.8,
        pin: true,
        onUpdate: (self) => {
          setActiveModeIdx(Math.min(Math.round(self.progress * N), N));
        },
      },
    });

    for (let i = 0; i < N; i++) {
      const t = i;
      tl.to(panelsRef.current[i],     { xPercent: -22, opacity: 0, duration: 0.45, ease: "power2.inOut" }, t);
      tl.fromTo(panelsRef.current[i+1], { xPercent: 100, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.45, ease: "power2.inOut" }, t);
      tl.to(dotsRef.current[i],   { width: 6,  backgroundColor: "hsl(214,32%,85%)", duration: 0.3 }, t);
      tl.to(dotsRef.current[i+1], { width: 28, backgroundColor: "hsl(219,91%,53%)", duration: 0.3 }, t);
    }

    return () => { ScrollTrigger.getAll().forEach(t => t.kill()); tl.kill(); };
  }, []);

  return (
    <div className="overflow-x-hidden bg-background text-foreground">

      {/* ══ NAV ══════════════════════════════════════════════════════════════ */}
      <nav className="fixed top-0 inset-x-0 z-50 h-14 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-5 h-full flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img src="/logo-transparent.png" alt="" className="w-8 h-8 object-contain" />
            <span className="font-semibold text-[15px] tracking-tight">Rehnuma</span>
          </div>
          <div className="flex items-center gap-2">
            <a href="https://github.com/nexu-io/open-design" target="_blank" rel="noreferrer"
               className="hidden sm:flex items-center h-8 px-4 rounded-lg text-sm text-muted-foreground hover:text-foreground transition-colors">
              Docs
            </a>
            <button
              data-testid="button-start-nav"
              onClick={() => setDialogOpen(true)}
              className="flex items-center gap-1.5 h-9 px-5 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-primary/90 transition-colors shadow-sm"
            >
              Start Session <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </nav>

      {/* ══ HERO — dark surface ═══════════════════════════════════════════════ */}
      <section ref={heroRef} className="relative min-h-[100dvh] flex flex-col items-center justify-center pt-14 overflow-hidden" style={{ backgroundColor: "hsl(222 47% 5%)" }}>

        {/* Background: fine dot grid */}
        <div className="absolute inset-0 pointer-events-none select-none" style={{
          backgroundImage: "radial-gradient(circle at 1.5px 1.5px, hsl(210 40% 20%) 1.5px, transparent 0)",
          backgroundSize: "32px 32px",
          opacity: 0.55,
        }} />
        {/* Blue glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(ellipse at center, hsl(219 91% 53% / 0.15) 0%, transparent 70%)" }} />
        {/* Subtle horizon line */}
        <div className="absolute bottom-0 inset-x-0 h-px" style={{ background: "linear-gradient(to right, transparent, hsl(219 91% 53% / 0.3), transparent)" }} />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-7">

          {/* Status badge */}
          <div className="h-badge opacity-0 inline-flex items-center gap-2 h-7 px-3.5 rounded-full text-xs font-medium"
               style={{ background: "hsl(219 91% 53% / 0.12)", border: "1px solid hsl(219 91% 53% / 0.25)", color: "hsl(210 80% 78%)" }}>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            AI Companion · BISP · NADRA · FBR
          </div>

          {/* Logo mark */}
          <div className="h-logo opacity-0 flex justify-center">
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center shadow-2xl"
                 style={{ background: "hsl(219 91% 53% / 0.15)", border: "1px solid hsl(219 91% 53% / 0.3)" }}>
              <img src="/logo-transparent.png" alt="Rehnuma" className="w-12 h-12 object-contain brightness-0 invert" />
            </div>
          </div>

          {/* Headline */}
          <div className="overflow-hidden">
            <h1 className="font-extrabold tracking-tight" style={{ fontSize: "clamp(3rem,7.5vw,6rem)", lineHeight: 1.05, letterSpacing: "-0.03em" }}>
              <div className="h-line1 opacity-0" style={{ color: "hsl(210 40% 96%)" }}>Navigate Pakistan's</div>
              <div className="h-line2 opacity-0" style={{ color: "hsl(219 91% 62%)" }}>digital world.</div>
            </h1>
          </div>

          {/* Sub */}
          <p className="h-desc opacity-0 text-[1.125rem] leading-relaxed max-w-[38rem] mx-auto"
             style={{ color: "hsl(215 20% 60%)" }}>
            Rehnuma sees your screen, speaks Urdu or English, and guides you through government portals — step by step, start to finish.
          </p>

          {/* CTAs */}
          <div className="h-cta opacity-0 flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
            <button
              data-testid="button-start-session"
              onClick={() => setDialogOpen(true)}
              className="h-cta opacity-0 group flex items-center gap-2.5 h-12 px-8 rounded-xl font-semibold text-base transition-all hover:-translate-y-0.5 active:translate-y-0"
              style={{ background: "hsl(219 91% 53%)", color: "white", boxShadow: "0 0 0 0 hsl(219 91% 53% / 0.4), 0 4px 16px hsl(219 91% 53% / 0.4)" }}
            >
              <img src="/logo-transparent.png" alt="" className="w-5 h-5 object-contain brightness-0 invert" />
              Start Session
            </button>
            <button
              onClick={() => setDialogOpen(true)}
              className="h-cta opacity-0 flex items-center gap-2 h-12 px-8 rounded-xl font-medium text-base transition-colors"
              style={{ border: "1px solid hsl(210 40% 20%)", color: "hsl(210 40% 70%)", background: "transparent" }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = "hsl(210 40% 35%)")}
              onMouseLeave={e => (e.currentTarget.style.borderColor = "hsl(210 40% 20%)")}
            >
              Try Demo
            </button>
          </div>

          {/* Trust row */}
          <div className="h-cta opacity-0 flex items-center justify-center gap-6 pt-2">
            {[
              { icon: Shield, text: "PII-safe vault" },
              { icon: Globe, text: "Urdu + English" },
              { icon: Mic,  text: "Voice-first UX" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-1.5 text-xs" style={{ color: "hsl(215 16% 50%)" }}>
                <Icon className="w-3.5 h-3.5" style={{ color: "hsl(219 91% 55%)" }} />
                {text}
              </div>
            ))}
          </div>
        </div>

        {/* Scroll cue */}
        <div className="h-scroll opacity-0 absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2" style={{ color: "hsl(215 16% 40%)" }}>
          <span className="text-[10px] font-semibold uppercase tracking-widest">Scroll</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </div>
      </section>

      {/* ══ SCROLL-STICK SHOWCASE ════════════════════════════════════════════ */}
      <section
        id="modes-showcase"
        ref={showcaseRef}
        className="relative w-full"
        style={{ height: `${MODES.length * 100}vh` }}
      >
        <div className="w-full h-screen overflow-hidden flex flex-col bg-background">

          {/* Section label */}
          <div className="shrink-0 pt-16 pb-6 text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
              Four operating modes
            </p>
          </div>

          {/* Panels */}
          <div className="relative flex-1 w-full max-w-6xl mx-auto px-6 lg:px-10">
            {MODES.map((mode, i) => {
              const Icon = mode.icon;
              return (
                <div
                  key={mode.id}
                  ref={el => { if (el) panelsRef.current[i] = el; }}
                  className="absolute inset-0 flex flex-col lg:flex-row items-center gap-10 lg:gap-16"
                  style={{ willChange: "transform, opacity" }}
                >
                  {/* ── Left: text ── */}
                  <div className="flex-1 space-y-6 text-left">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-bold text-muted-foreground/60">{mode.num}</span>
                      <div className="flex-1 h-px bg-border" />
                      <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${mode.tagColor}`}>
                        {mode.label}
                      </span>
                    </div>

                    <h2
                      className="font-extrabold text-foreground whitespace-pre-line leading-[1.1]"
                      style={{ fontSize: "clamp(2.1rem, 4vw, 3.5rem)", letterSpacing: "-0.03em" }}
                    >
                      {mode.headline}
                    </h2>

                    <p className="text-[1rem] leading-relaxed text-muted-foreground max-w-[26rem]">
                      {mode.desc}
                    </p>

                    <ul className="space-y-3">
                      {mode.points.map((pt, j) => (
                        <li key={j} className="flex items-start gap-3 text-sm">
                          <span className={`mt-[5px] w-1.5 h-1.5 rounded-full shrink-0 ${mode.dotColor}`} />
                          <span className="text-foreground/80">{pt}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      onClick={() => setDialogOpen(true)}
                      className={`inline-flex items-center gap-2 h-10 px-5 rounded-lg text-sm font-semibold text-white transition-opacity hover:opacity-90 ${mode.iconBg}`}
                    >
                      Try {mode.label.split(" ")[0]}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* ── Right: visual slab ── */}
                  <div className="shrink-0 w-72 h-72 lg:w-88 lg:h-80 relative">
                    <div className={`w-full h-full rounded-3xl border-2 ${mode.iconRing} bg-gradient-to-br ${mode.gradFrom} ${mode.gradTo} shadow-xl overflow-hidden flex items-center justify-center`}>
                      {/* Background number watermark */}
                      <span
                        className="absolute font-black leading-none select-none pointer-events-none"
                        style={{ fontSize: "clamp(6rem, 14vw, 10rem)", color: mode.dotColor.replace("bg-", "text-").replace("500","100"), opacity: 0.6, bottom: "-0.1em", right: "0.1em" }}
                      >
                        {mode.num}
                      </span>
                      {/* Ring decoration */}
                      <div className={`absolute w-52 h-52 rounded-full border ${mode.iconRing} opacity-60`} />
                      <div className={`absolute w-36 h-36 rounded-full border ${mode.iconRing} opacity-80`} />
                      {/* Icon */}
                      <div className={`relative z-10 w-20 h-20 rounded-2xl ${mode.iconBg} flex items-center justify-center shadow-2xl`}>
                        <Icon className="w-10 h-10 text-white" strokeWidth={1.5} />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Progress dots */}
          <div className="shrink-0 pb-8 flex justify-center items-center gap-2">
            {MODES.map((_, i) => (
              <div
                key={i}
                ref={el => { if (el) dotsRef.current[i] = el; }}
                className="h-1.5 rounded-full"
              />
            ))}
          </div>
        </div>
      </section>

      {/* ══ STATS ════════════════════════════════════════════════════════════ */}
      <section className="py-20 border-t border-border" style={{ backgroundColor: "hsl(222 47% 5%)" }}>
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-12 text-center">
          {[
            { value: "3",   label: "Gov. Portals Covered",    sub: "BISP · NADRA · FBR" },
            { value: "4",   label: "Operating Modes",         sub: "Plan · Agent · Guide · Research" },
            { value: "2",   label: "Languages",               sub: "Urdu · English · Bilingual" },
          ].map((s, i) => (
            <div key={i} className="space-y-1.5">
              <div className="text-5xl font-black" style={{ color: "hsl(219 91% 62%)" }}>{s.value}</div>
              <div className="text-sm font-semibold" style={{ color: "hsl(210 40% 90%)" }}>{s.label}</div>
              <div className="text-xs" style={{ color: "hsl(215 16% 50%)" }}>{s.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ══ FINAL CTA ════════════════════════════════════════════════════════ */}
      <section className="py-28 px-6 text-center bg-background border-t border-border">
        <div className="max-w-xl mx-auto space-y-7">
          <div className="inline-flex items-center gap-2 px-3 h-7 rounded-full border border-border bg-card text-xs font-medium text-muted-foreground">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Ready when you are
          </div>
          <h2 className="font-extrabold text-foreground leading-tight tracking-tight"
              style={{ fontSize: "clamp(2rem,5vw,3rem)", letterSpacing: "-0.03em" }}>
            Start your first session.<br />
            <span className="text-primary">No setup required.</span>
          </h2>
          <p className="text-muted-foreground text-base leading-relaxed">
            Just say what you need — Rehnuma picks the right mode and takes you through it, voice-first, step by step.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              data-testid="button-cta-final"
              onClick={() => setDialogOpen(true)}
              className="flex items-center gap-2.5 h-12 px-8 rounded-xl bg-primary text-white font-semibold text-base hover:bg-primary/90 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
            >
              <img src="/logo-transparent.png" alt="" className="w-5 h-5 object-contain brightness-0 invert" />
              Start a Free Session
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ══ FOOTER ═══════════════════════════════════════════════════════════ */}
      <footer className="border-t border-border py-7 px-6" style={{ backgroundColor: "hsl(222 47% 5%)" }}>
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <img src="/logo-transparent.png" alt="" className="w-6 h-6 object-contain brightness-0 invert opacity-80" />
            <span className="text-sm font-semibold" style={{ color: "hsl(210 40% 80%)" }}>Rehnuma</span>
            <span className="text-xs" style={{ color: "hsl(215 16% 45%)" }}>— AI Companion for Pakistan</span>
          </div>
          <div className="flex items-center gap-4 text-xs" style={{ color: "hsl(215 16% 40%)" }}>
            <span>Built at YMF × Replit AI Buildathon 2026</span>
            <span className="w-1 h-1 rounded-full bg-current opacity-40" />
            <span>Apache-2.0</span>
          </div>
        </div>
      </footer>

      <ConnectDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </div>
  );
}
