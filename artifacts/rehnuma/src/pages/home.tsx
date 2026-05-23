import { useEffect, useRef, useState } from "react";
import { ConnectDialog } from "@/components/ConnectDialog";
import Prism from "@/components/Prism";
import {
  ArrowRight,
  ChevronDown,
  Mic,
  Eye,
  Languages,
  ShieldCheck,
  Sparkles,
  Cpu,
  Lock,
  Globe2,
  CheckCircle2,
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
    btnClass: "btn-mode-plan",
    hex: "#2563EB",
    lightBg: "bg-blue-50",
    lightBorder: "border-blue-200",
    textColor: "text-blue-700",
    svg: "https://illustrations.popsy.co/blue/taking-notes.svg",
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
    btnClass: "btn-mode-agent",
    hex: "#7C3AED",
    lightBg: "bg-violet-50",
    lightBorder: "border-violet-200",
    textColor: "text-violet-700",
    svg: "https://illustrations.popsy.co/violet/digital-nomad.svg",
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
    btnClass: "btn-mode-guide",
    hex: "#10B981",
    lightBg: "bg-emerald-50",
    lightBorder: "border-emerald-200",
    textColor: "text-emerald-700",
    svg: "https://illustrations.popsy.co/green/work-from-home.svg",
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
    btnClass: "btn-mode-research",
    hex: "#06B6D4",
    lightBg: "bg-cyan-50",
    lightBorder: "border-cyan-200",
    textColor: "text-cyan-700",
    svg: "https://illustrations.popsy.co/sky/web-design.svg",
    headline: "Deep answers\nfrom authoritative sources.",
    desc: "Query eligibility rules, tax brackets, or NADRA procedures. Rehnuma searches official sources, cross-references, and delivers a concise cited answer.",
    points: [
      "Multi-source: BISP, FBR, NADRA, courts",
      "Citations with direct links",
      "Urdu & English output",
    ],
  },
];

// ─── Feature data ────────────────────────────────────────────────────────────

const FEATURES = [
  {
    icon: Mic,
    title: "Voice-first interaction",
    desc: "Speak naturally in Urdu, English, or a mix. Rehnuma listens, transcribes, and replies in real-time using LiveKit + Whisper.",
  },
  {
    icon: Eye,
    title: "Sees your screen",
    desc: "A vision model watches the portal as you scroll, so guidance is anchored to exactly what you're looking at — no guessing, no misclicks.",
  },
  {
    icon: Languages,
    title: "Bilingual by default",
    desc: "Native Urdu support with Noto Nastaliq Urdu typography. Speech & text both directions, with cultural context built in.",
  },
  {
    icon: ShieldCheck,
    title: "PII vault & redaction",
    desc: "Your CNIC, phone, and account numbers stay encrypted on-device. The agent fills forms without ever leaking values to the LLM.",
  },
  {
    icon: Cpu,
    title: "Four deterministic modes",
    desc: "Plan, Agent, Guide, Research — switched by you, never by ambiguous NLP. Predictable, transparent, debuggable.",
  },
  {
    icon: Globe2,
    title: "BISP · NADRA · FBR ready",
    desc: "Pre-trained playbooks for Ehsaas Programme, CNIC renewal, tax filing, and more. New portals added every week.",
  },
];

// ─── How it works steps ─────────────────────────────────────────────────────

const STEPS = [
  {
    n: "01",
    title: "Start a session",
    desc: "Click Start Session, give Rehnuma microphone permission, and pick the portal you need — BISP, NADRA, or FBR.",
  },
  {
    n: "02",
    title: "Choose a mode",
    desc: "Plan to draft a checklist, Agent to delegate, Guide for hand-held help, or Research to look up rules and policy.",
  },
  {
    n: "03",
    title: "Speak in Urdu or English",
    desc: "Hold space to talk. Rehnuma understands code-switching and responds in your preferred script.",
  },
  {
    n: "04",
    title: "Watch the magic",
    desc: "Live cursor overlay, plan checklist, and bilingual transcript update in real-time as the agent works alongside you.",
  },
];

// ─── About / Trust stats ────────────────────────────────────────────────────

const TRUST = [
  { v: "256-bit", label: "AES encryption", sub: "PII vault on-device" },
  { v: "0", label: "Data sold", sub: "Privacy-first by design" },
  { v: "<200ms", label: "Voice latency", sub: "LiveKit edge network" },
  { v: "24/7", label: "Available", sub: "No queue, no waiting" },
];

// ─── Home page ────────────────────────────────────────────────────────────────

export default function Home() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [, setActiveModeIdx] = useState(0);

  const heroRef = useRef<HTMLDivElement>(null);
  const showcaseRef = useRef<HTMLDivElement>(null);
  const panelsRef = useRef<HTMLDivElement[]>([]);
  const dotsRef = useRef<HTMLDivElement[]>([]);

  // ── Hero entrance animation ──
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .fromTo(".hero-eyebrow", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5 })
        .fromTo(".hero-line-1", { opacity: 0, y: 48 }, { opacity: 1, y: 0, duration: 0.7 }, "-=0.2")
        .fromTo(".hero-line-2", { opacity: 0, y: 48 }, { opacity: 1, y: 0, duration: 0.7 }, "-=0.5")
        .fromTo(".hero-desc",   { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, "-=0.4")
        .fromTo(".hero-cta-wrap", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5 }, "-=0.35")
        .fromTo(".hero-scroll", { opacity: 0 }, { opacity: 1, duration: 0.4 }, "-=0.1");
    }, heroRef);
    return () => ctx.revert();
  }, []);

  // ── Scroll-stick showcase ──
  useEffect(() => {
    if (!showcaseRef.current) return;

    panelsRef.current.forEach((el, i) => {
      if (i !== 0) gsap.set(el, { xPercent: 100, opacity: 0 });
    });
    if (dotsRef.current[0]) {
      gsap.set(dotsRef.current[0], { width: 24, backgroundColor: "hsl(221,83%,53%)" });
    }

    const numTransitions = MODES.length - 1;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: showcaseRef.current,
        start: "top top",
        end: `+=${numTransitions * 100}%`,
        scrub: 0.8,
        pin: true,
        anticipatePin: 1,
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
      const t = i;

      tl.to(leaving, { xPercent: -18, opacity: 0, duration: 0.5, ease: "power2.inOut" }, t)
        .fromTo(entering, { xPercent: 100, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.5, ease: "power2.inOut" }, t)
        .to(leaveDot, { width: 6, backgroundColor: "hsl(220,13%,85%)", duration: 0.3 }, t)
        .to(enterDot, { width: 24, backgroundColor: "hsl(221,83%,53%)", duration: 0.3 }, t);
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      tl.kill();
    };
  }, []);

  return (
    <div className="overflow-x-hidden bg-background text-foreground">
      {/* ═══════════════════════════════════════════
          NAV — translucent, blurs over any bg
          ═══════════════════════════════════════════ */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-white/70 border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2.5">
            <img src="/logo-transparent.png" alt="Rehnuma" className="w-8 h-8 object-contain" />
            <span className="font-semibold text-base tracking-tight">
              Rehnuma <span className="text-muted-foreground text-sm font-normal ml-1">رہنما</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a href="#features"     className="hover:text-primary transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-primary transition-colors">How it works</a>
            <a href="#modes-showcase" className="hover:text-primary transition-colors">Modes</a>
            <a href="#about"        className="hover:text-primary transition-colors">About</a>
          </div>

          <div className="flex items-center gap-2">
            <a href="#features" className="hidden sm:inline-flex btn btn-sm btn-ghost">
              Learn more
            </a>
            <button
              data-testid="button-start-nav"
              onClick={() => setDialogOpen(true)}
              className="btn btn-sm btn-primary"
            >
              Start Session
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </nav>

      {/* ═══════════════════════════════════════════
          HERO — DARK with Prism animated bg
          ═══════════════════════════════════════════ */}
      <section
        id="top"
        ref={heroRef}
        className="relative min-h-[100dvh] flex flex-col items-center justify-center pt-16 px-6 overflow-hidden bg-slate-950 text-white"
      >
        {/* CSS gradient fallback — always renders, looks great if WebGL fails */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-1/3 w-[700px] h-[700px] rounded-full bg-blue-600/40 blur-[120px] animate-pulse" style={{ animationDuration: "6s" }} />
          <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] rounded-full bg-violet-600/40 blur-[120px] animate-pulse" style={{ animationDuration: "8s", animationDelay: "1s" }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-cyan-500/30 blur-[100px] animate-pulse" style={{ animationDuration: "10s", animationDelay: "2s" }} />
        </div>
        {/* Prism WebGL background (on top of fallback, hides it when WebGL works) */}
        <div className="absolute inset-0 z-[1] pointer-events-none opacity-90">
          <Prism
            animationType="rotate"
            timeScale={0.4}
            height={3.5}
            baseWidth={5.5}
            scale={3.4}
            glow={1.2}
            noise={0.3}
            bloom={1.1}
            hueShift={0}
            colorFrequency={1}
            transparent
          />
        </div>
        {/* Soft vignette for text readability */}
        <div className="absolute inset-0 z-[2] pointer-events-none bg-gradient-to-b from-slate-950/40 via-transparent to-slate-950" />

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          <div className="hero-eyebrow opacity-0 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/15 bg-white/5 backdrop-blur text-xs font-medium text-white/80">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Built for the YMF × Replit AI Buildathon 2026
          </div>

          <h1
            className="font-bold tracking-tight"
            style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)", lineHeight: 1.08 }}
          >
            <div className="hero-line-1 opacity-0">Navigate Pakistan's</div>
            <div className="hero-line-2 opacity-0 bg-gradient-to-r from-blue-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">
              digital world.
            </div>
          </h1>

          <p className="hero-desc opacity-0 text-lg text-white/70 max-w-xl mx-auto leading-relaxed">
            Rehnuma sees your screen, speaks in Urdu or English, and guides you
            through government portals — step by step.
          </p>

          <div className="hero-cta-wrap opacity-0 flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              data-testid="button-start-session"
              onClick={() => setDialogOpen(true)}
              className="btn btn-md btn-primary"
            >
              <img src="/logo-transparent.png" alt="" className="w-5 h-5 object-contain brightness-0 invert" />
              Start Session
            </button>
            <button
              onClick={() => setDialogOpen(true)}
              className="btn btn-md btn-secondary"
              style={{
                background: "rgba(255,255,255,0.08)",
                color: "#fff",
                borderColor: "rgba(255,255,255,0.2)",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.1), inset 0 -2px 0 rgba(255,255,255,0.1)",
              }}
            >
              Try Demo
            </button>
          </div>

          {/* Tiny social proof row */}
          <div className="hero-cta-wrap opacity-0 flex items-center justify-center gap-6 pt-6 text-[11px] uppercase tracking-widest text-white/40 font-semibold">
            <span>BISP</span>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <span>NADRA</span>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <span>FBR</span>
          </div>
        </div>

        <div className="hero-scroll opacity-0 absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
          <span className="text-[11px] font-medium uppercase tracking-widest">Scroll</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          FEATURES — WHITE bg
          ═══════════════════════════════════════════ */}
      <section id="features" className="bg-white py-24 px-6 border-y border-slate-200">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-16 space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">Features</p>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900">
              Built for the way<br />
              <span className="text-primary">Pakistanis actually work.</span>
            </h2>
            <p className="text-base text-slate-600 leading-relaxed pt-2">
              Voice, vision, language, and privacy — fused into a single companion
              that respects your time and your data.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f, i) => {
              const Icon = f.icon;
              return (
                <div
                  key={i}
                  className="group relative bg-white border border-slate-200 rounded-2xl p-6 hover:border-blue-300 transition-all"
                  style={{
                    boxShadow: "inset 0 1px 0 #fff, 0 1px 2px rgba(15,23,42,0.04), 0 8px 24px -12px rgba(37,99,235,0.08)",
                  }}
                >
                  <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:border-primary transition-colors">
                    <Icon className="w-5 h-5 text-primary group-hover:text-white transition-colors" strokeWidth={2} />
                  </div>
                  <h3 className="font-semibold text-slate-900 text-base mb-1.5">{f.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          HOW IT WORKS — DARK bg
          ═══════════════════════════════════════════ */}
      <section id="how-it-works" className="relative bg-slate-950 text-white py-24 px-6 overflow-hidden">
        {/* Subtle grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
        {/* Blue ambient glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />

        <div className="relative max-w-6xl mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-16 space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-400">How it works</p>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
              Four steps,<br />
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                from zero to done.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {STEPS.map((s, i) => (
              <div
                key={i}
                className="relative rounded-2xl p-6 bg-white/[0.03] border border-white/10 hover:border-white/25 hover:bg-white/[0.06] transition-all"
              >
                <div className="text-[3rem] font-black leading-none text-white/10 mb-3">
                  {s.n}
                </div>
                <h3 className="font-semibold text-white text-lg mb-2">{s.title}</h3>
                <p className="text-sm text-white/60 leading-relaxed">{s.desc}</p>
                {i < STEPS.length - 1 && (
                  <ArrowRight className="hidden lg:block absolute top-1/2 -right-3 w-5 h-5 text-white/20" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          MODES SHOWCASE — WHITE bg, scroll-pinned
          (h-screen + GSAP pinSpacing handles scroll)
          ═══════════════════════════════════════════ */}
      <section
        id="modes-showcase"
        ref={showcaseRef}
        className="relative w-full h-screen bg-white overflow-hidden"
      >
        <div className="w-full h-full flex flex-col">
          <div className="shrink-0 pt-16 pb-8 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">
              Four operating modes
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mt-2">
              Pick the right tool for the moment.
            </h2>
          </div>

          <div className="relative flex-1 mx-auto w-full max-w-6xl px-6">
            {MODES.map((mode, i) => (
              <div
                key={mode.id}
                ref={(el) => { if (el) panelsRef.current[i] = el; }}
                className="absolute inset-0 flex flex-col lg:flex-row items-center gap-8 lg:gap-16 px-0"
                style={{ willChange: "transform, opacity" }}
              >
                {/* Text */}
                <div className="flex-1 space-y-5 text-left">
                  <div className="flex items-center gap-3">
                    <span className={`text-xs font-bold uppercase tracking-widest ${mode.textColor}`}>
                      {mode.num}
                    </span>
                    <div className={`h-px flex-1 ${mode.lightBg}`} />
                    <span className={`text-xs font-semibold ${mode.textColor} ${mode.lightBg} ${mode.lightBorder} border px-2.5 py-1 rounded-full`}>
                      {mode.label}
                    </span>
                  </div>

                  <h2
                    className="font-bold text-slate-900 whitespace-pre-line"
                    style={{ fontSize: "clamp(1.8rem, 3.6vw, 2.8rem)", lineHeight: 1.12 }}
                  >
                    {mode.headline}
                  </h2>

                  <p className="text-base text-slate-600 leading-relaxed max-w-md">
                    {mode.desc}
                  </p>

                  <ul className="space-y-2">
                    {mode.points.map((pt, j) => (
                      <li key={j} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="mt-0.5 w-4 h-4 shrink-0" style={{ color: mode.hex }} />
                        {pt}
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => setDialogOpen(true)}
                    className={`btn btn-sm mt-2 ${mode.btnClass}`}
                  >
                    Try {mode.label.split(" ")[0]} Mode
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Illustration card — SVG from internet */}
                <div className="shrink-0 flex items-center justify-center w-72 h-72 lg:w-[26rem] lg:h-[22rem]">
                  <div
                    className={`relative w-full h-full rounded-3xl ${mode.lightBg} border-2 ${mode.lightBorder} flex items-center justify-center overflow-hidden`}
                    style={{
                      boxShadow: `inset 0 1px 0 rgba(255,255,255,.9), 0 20px 60px -20px ${mode.hex}40`,
                    }}
                  >
                    <div className={`absolute w-72 h-72 rounded-full border ${mode.lightBorder} opacity-40`} />
                    <div className={`absolute w-52 h-52 rounded-full border ${mode.lightBorder} opacity-60`} />
                    <img
                      src={mode.svg}
                      alt={`${mode.label} illustration`}
                      loading="lazy"
                      className="relative z-10 w-3/4 h-3/4 object-contain drop-shadow-xl"
                    />
                    <span
                      className={`absolute top-5 right-6 font-black ${mode.textColor} opacity-15`}
                      style={{ fontSize: "4rem", lineHeight: 1 }}
                    >
                      {mode.num}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="shrink-0 pb-10 flex justify-center items-center gap-2">
            {MODES.map((_, i) => (
              <div
                key={i}
                ref={(el) => { if (el) dotsRef.current[i] = el; }}
                className="h-1.5 rounded-full"
                style={{
                  width: i === 0 ? 24 : 6,
                  backgroundColor: i === 0 ? "hsl(221,83%,53%)" : "hsl(220,13%,85%)",
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          ABOUT / TRUST — DARK bg
          ═══════════════════════════════════════════ */}
      <section id="about" className="relative bg-slate-900 text-white py-24 px-6 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="absolute bottom-1/2 right-1/4 w-[400px] h-[400px] rounded-full bg-violet-500/10 blur-3xl pointer-events-none" />

        <div className="relative max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="space-y-5">
              <p className="text-xs font-bold uppercase tracking-widest text-violet-400">About Rehnuma</p>
              <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
                A companion built<br />
                <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
                  for everyone.
                </span>
              </h2>
              <p className="text-base text-white/70 leading-relaxed">
                Government portals shouldn't require a degree to use. Rehnuma was born
                from late-night calls with parents trying to renew CNICs, file taxes, or
                apply for Ehsaas — and the realisation that voice + vision could bridge
                that gap for tens of millions of Pakistanis.
              </p>
              <p className="text-base text-white/70 leading-relaxed">
                We're privacy-first, open about our limits, and committed to the
                idea that AI should disappear into the background — only stepping
                forward when you actually need it.
              </p>

              <div className="flex flex-wrap gap-3 pt-3">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium">
                  <Lock className="w-3.5 h-3.5 text-emerald-400" />
                  On-device PII vault
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium">
                  <Sparkles className="w-3.5 h-3.5 text-violet-400" />
                  Powered by LiveKit + Replit AI
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {TRUST.map((t, i) => (
                <div
                  key={i}
                  className="rounded-2xl p-6 bg-white/[0.04] border border-white/10 hover:bg-white/[0.07] hover:border-white/20 transition-all"
                >
                  <div className="text-3xl font-black text-white tracking-tight">{t.v}</div>
                  <div className="text-sm font-semibold text-white mt-1">{t.label}</div>
                  <div className="text-xs text-white/50 mt-1">{t.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          FINAL CTA — WHITE bg
          ═══════════════════════════════════════════ */}
      <section className="bg-white py-24 px-6 text-center border-y border-slate-200">
        <div className="max-w-2xl mx-auto space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Ready to get started?
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            Open a session and let Rehnuma guide you through your next
            government task. No setup required — just your voice.
          </p>
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <button
              data-testid="button-cta-final"
              onClick={() => setDialogOpen(true)}
              className="btn btn-lg btn-primary"
            >
              <img src="/logo-transparent.png" alt="" className="w-5 h-5 object-contain brightness-0 invert" />
              Start a Free Session
              <ArrowRight className="w-4 h-4" />
            </button>
            <a href="#features" className="btn btn-lg btn-secondary">
              Learn more
            </a>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          FOOTER — DARK bg
          ═══════════════════════════════════════════ */}
      <footer className="bg-slate-950 text-white/60 py-10 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-3">
            <img src="/logo-transparent.png" alt="Rehnuma" className="w-6 h-6 object-contain" />
            <span className="font-semibold text-white">Rehnuma</span>
            <span className="text-white/40 hidden sm:inline">— AI Companion for Pakistan</span>
          </div>
          <div className="flex items-center gap-5 text-xs">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-white transition-colors">How it works</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <span className="text-white/30">YMF × Replit · 2026</span>
          </div>
        </div>
      </footer>

      <ConnectDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </div>
  );
}
