import Link from "next/link";
import Image from "next/image";
import { SectionLabel } from "@/components/SectionLabel";
import { CTABanner } from "@/components/CTABanner";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { ScrollReveal } from "@/components/ScrollReveal";

/* ─── Data ─── */

const stats = [
  { value: "59%", label: "of the global workforce needs reskilling by 2030", source: "WEF Future of Jobs 2025", icon: "users" },
  { value: "63%", label: "of employers cite skill gaps as the #1 barrier to transformation", source: "WEF Future of Jobs 2025", icon: "alert" },
  { value: "86%", label: "of organizations expect AI to transform their business by 2030", source: "McKinsey / State of AI 2025", icon: "brain" },
  { value: "50%", label: "of executives see workforce capability as the biggest barrier to AI adoption", source: "McKinsey / State of AI 2025", icon: "barrier" },
  { value: "66%", label: "of organizations still struggling to scale AI beyond pilots", source: "State of AI 2025", icon: "scale" },
];

const challenges = [
  "AI & Digital Disruption",
  "AI Adoption at Scale",
  "Leadership Capability Gaps",
  "Sales Productivity Pressure",
  "Rising Customer Expectations",
  "Continuous Reskilling Needs",
  "Workforce Attrition & Capability Loss",
  "Change Management Challenges",
];

const services = [
  {
    tag: "TRANSFORM",
    color: "cyan",
    title: "Digital & AI Capability",
    href: "/services/digital-ai",
    items: ["AI Literacy Programs", "AI for Functions & Leaders", "AI-enabled Ways of Working", "Digital Productivity & Collaboration"],
    icon: "cpu",
  },
  {
    tag: "LEAD",
    color: "purple",
    title: "Leadership & Management",
    href: "/services/leadership",
    items: ["First-time Manager Development", "Leadership & Executive Development", "Executive Coaching & Mentoring", "Strategic Thinking & Change Management"],
    icon: "crown",
  },
  {
    tag: "GROW",
    color: "violet",
    title: "Sales & Service Excellence",
    href: "/services/sales-service",
    items: ["Sales Capability Academies", "Consultative Selling & Negotiation", "Customer Experience Excellence", "Key Account & Channel Management"],
    icon: "trending",
  },
  {
    tag: "PERFORM",
    color: "blue",
    title: "Workforce Effectiveness",
    href: "/services/workforce-effectiveness",
    items: ["Communication & Collaboration", "High-Performance Teams", "Supervisory & Frontline Effectiveness", "Assessments & Certifications"],
    icon: "target",
  },
];

const techTiles = [
  { title: "Learning Analytics", items: ["Skill-gap analysis", "Effectiveness dashboards", "Workforce capability KPIs"], icon: "chart" },
  { title: "Digital Learning Ecosystem", items: ["eLearning & microlearning", "Gamification & simulations", "Multilingual content"], icon: "monitor" },
  { title: "AI Coaching Platform", items: ["Continuous reinforcement", "Real-time feedback loops", "Behaviour change nudges"], icon: "bot" },
  { title: "Learning Experience Platform", items: ["Personalised learning journeys", "Skill-based recommendations", "Anytime, anywhere learning"], icon: "path" },
  { title: "AR / VR Immersive Learning", items: ["Simulation-based learning", "Safe practice environments", "Experiential skill building"], icon: "vr" },
];

const deliverySteps = [
  { step: "LEARN", desc: "Tech-enabled learning tailored to business context & role", icon: "book" },
  { step: "APPLY", desc: "Workplace application thru projects, simulations & digital tools", icon: "rocket" },
  { step: "REINFORCE", desc: "AI-powered coaching, nudges & continuous practice", icon: "refresh" },
  { step: "PERFORM", desc: "Capability adoption, behaviour change & performance improvement", icon: "gauge" },
  { step: "TRANSFORM", desc: "Measurable business outcomes — retention, revenue & agility", icon: "lightning" },
];

const impactMetrics = [
  { value: "3X", suffix: " ROI", context: "Reported by enterprises successfully scaling AI adoption" },
  { value: "45%", suffix: "", context: "Productivity gains across customer operations" },
  { value: "40%", suffix: "", context: "Productivity uplift through AI-enabled workflows" },
  { value: "14%", suffix: "", context: "Average employee productivity improvement with AI-assisted work" },
  { value: "25%", suffix: "", context: "Reduction in attrition & escalation requests" },
];

const differentiators = [
  { title: "Business-First Design", detail: "Every programme starts with business outcomes — not learning activities.", icon: "crosshair" },
  { title: "500+ Industry Practitioners", detail: "Not facilitators. Practitioners. Our trainer and SME network brings real domain experience.", icon: "users" },
  { title: "AI-Powered Capability Building", detail: "We use Agentic AI, intelligent coaching platforms, and adaptive nudges to drive behaviour change.", icon: "sparkle" },
  { title: "Tech-Enabled Measurement", detail: "Track capability growth, behaviour change and business impact with real-time analytics.", icon: "barchart" },
  { title: "Pan-India Delivery", detail: "Classroom, virtual, hybrid — in regional languages, across Metro, Tier 1 & Tier 2 cities.", icon: "mappin" },
  { title: "One Integrated Partner", detail: "From programme design to delivery, technology and measurement — one partner, one accountability framework.", icon: "link" },
];

/* ─── Icon Components ─── */

function Icon({ name, size = 24, className = "" }: { name: string; size?: number; className?: string }) {
  const props = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, className };

  switch (name) {
    case "cpu":
      return <svg {...props}><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M9 4V2M15 4V2M9 22v-2M15 22v-2M2 9h2M2 15h2M22 9h-2M22 15h-2" /><rect x="9" y="9" width="6" height="6" rx="1" /></svg>;
    case "crown":
      return <svg {...props}><path d="M2 20h20M4 17l2-12 4 5 2-6 2 6 4-5 2 12" /></svg>;
    case "trending":
      return <svg {...props}><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></svg>;
    case "target":
      return <svg {...props}><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>;
    case "users":
      return <svg {...props}><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" /></svg>;
    case "alert":
      return <svg {...props}><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>;
    case "brain":
      return <svg {...props}><path d="M12 2a5 5 0 015 5c0 1.5-.5 2.5-1.5 3.5L12 14l-3.5-3.5C7.5 9.5 7 8.5 7 7a5 5 0 015-5z" /><path d="M12 14v8" /><path d="M8 18h8" /><circle cx="8" cy="8" r="1" fill="currentColor" stroke="none" /><circle cx="16" cy="8" r="1" fill="currentColor" stroke="none" /></svg>;
    case "barrier":
      return <svg {...props}><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M3 15h18M9 3v18M15 3v18" /></svg>;
    case "scale":
      return <svg {...props}><path d="M16 18l6-12H8L2 18" /><path d="M12 2v20" /><path d="M2 18h20" /></svg>;
    case "chart":
      return <svg {...props}><path d="M18 20V10M12 20V4M6 20v-6" /></svg>;
    case "monitor":
      return <svg {...props}><rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>;
    case "bot":
      return <svg {...props}><rect x="3" y="8" width="18" height="12" rx="2" /><path d="M12 2v6" /><circle cx="9" cy="14" r="1" fill="currentColor" stroke="none" /><circle cx="15" cy="14" r="1" fill="currentColor" stroke="none" /><path d="M1 14h2M21 14h2" /></svg>;
    case "path":
      return <svg {...props}><circle cx="5" cy="6" r="3" /><path d="M5 9v2a4 4 0 004 4h2" /><circle cx="19" cy="18" r="3" /><path d="M19 15v-2a4 4 0 00-4-4h-2" /></svg>;
    case "vr":
      return <svg {...props}><path d="M2 10a3 3 0 013-3h14a3 3 0 013 3v4a3 3 0 01-3 3h-2.5l-2 2-1.5-2h-2l-1.5 2-2-2H5a3 3 0 01-3-3z" /><circle cx="8" cy="12" r="2" /><circle cx="16" cy="12" r="2" /></svg>;
    case "book":
      return <svg {...props}><path d="M4 19.5A2.5 2.5 0 016.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" /></svg>;
    case "rocket":
      return <svg {...props}><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 00-2.91-.09z" /><path d="M12 15l-3-3a22 22 0 012-3.95A12.88 12.88 0 0122 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 01-4 2z" /><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" /></svg>;
    case "refresh":
      return <svg {...props}><polyline points="23 4 23 10 17 10" /><polyline points="1 20 1 14 7 14" /><path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15" /></svg>;
    case "gauge":
      return <svg {...props}><path d="M12 2a10 10 0 100 20 10 10 0 000-20z" /><path d="M12 6v6l4 2" /></svg>;
    case "lightning":
      return <svg {...props}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>;
    case "crosshair":
      return <svg {...props}><circle cx="12" cy="12" r="10" /><line x1="22" y1="12" x2="18" y2="12" /><line x1="6" y1="12" x2="2" y2="12" /><line x1="12" y1="6" x2="12" y2="2" /><line x1="12" y1="22" x2="12" y2="18" /></svg>;
    case "sparkle":
      return <svg {...props}><path d="M12 3l1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5z" /><path d="M19 2l.5 2 2 .5-2 .5-.5 2-.5-2-2-.5 2-.5z" /></svg>;
    case "barchart":
      return <svg {...props}><line x1="12" y1="20" x2="12" y2="10" /><line x1="18" y1="20" x2="18" y2="4" /><line x1="6" y1="20" x2="6" y2="16" /></svg>;
    case "mappin":
      return <svg {...props}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" /></svg>;
    case "link":
      return <svg {...props}><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" /></svg>;
    default:
      return <svg {...props}><circle cx="12" cy="12" r="10" /></svg>;
  }
}

/* ─── Page ─── */

export default function Home() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative bg-white overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
          <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(0,180,255,0.09),transparent_65%)] float-slow" />
          <div className="absolute bottom-[-15%] left-[5%] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(106,61,232,0.07),transparent_65%)] float-medium" />
          <div className="absolute top-[15%] left-[55%] w-[350px] h-[350px] bg-[radial-gradient(circle,rgba(59,110,245,0.06),transparent_65%)] float-fast" />
          {/* Geometric shapes */}
          <div className="absolute top-16 right-[18%] w-20 h-20 border-2 border-cyan/15 rounded-2xl rotate-12 float-slow" />
          <div className="absolute top-[45%] right-[6%] w-14 h-14 border-2 border-violet/12 rounded-full float-medium" />
          <div className="absolute bottom-20 right-[28%] w-8 h-8 bg-blue/8 rounded-lg rotate-45 float-fast" />
          <div className="absolute top-[28%] left-[4%] w-5 h-5 bg-cyan/15 rounded-full pulse-glow" />
          <div className="absolute bottom-[25%] left-[12%] w-12 h-12 border border-purple/10 rounded-full float-slow" style={{ animationDelay: "1s" }} />
          <div className="absolute top-[60%] left-[45%] w-6 h-6 border border-blue/10 rounded rotate-45 float-medium" style={{ animationDelay: "2s" }} />
          {/* Dot grid */}
          <svg className="absolute top-14 left-[42%] opacity-[0.04]" width="140" height="100">
            {Array.from({ length: 35 }, (_, i) => (
              <circle key={i} cx={(i % 7) * 20 + 10} cy={Math.floor(i / 7) * 20 + 10} r="1.5" fill="#3B6EF5" />
            ))}
          </svg>
        </div>

        <div className="max-w-[1200px] mx-auto px-6 lg:px-14 py-20 lg:py-28 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Text column */}
            <div>
              <div className="inline-flex items-center gap-2 bg-blue/[0.06] border border-blue/10 text-blue text-[13px] font-semibold px-4 py-2 rounded-full mb-6">
                <span className="w-2 h-2 bg-cyan rounded-full pulse-glow inline-block" />
                Enterprise AI Readiness &amp; Workforce Capability Partner
              </div>
              <h1 className="font-serif text-4xl lg:text-[50px] font-bold text-dark leading-[1.12] mb-6 tracking-[-0.02em]">
                Building future-ready Workforce through{" "}
                <span className="gradient-text">Agentic AI</span> &amp; new-age Learning
              </h1>
              <p className="text-[17px] leading-relaxed text-body max-w-[520px] mb-8">
                TnZ Solutions helps enterprises build AI-ready, high-performing workforces through managed learning services, workforce capability building and technology-enabled learning — turning learning investments into measurable business outcomes.
              </p>
              <div className="flex gap-4 flex-wrap">
                <Link
                  href="/contact"
                  className="gradient-bg text-white px-8 py-4 rounded-full font-bold text-[15px] shadow-[0_6px_24px_rgba(59,110,245,0.3)] hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(59,110,245,0.4)] transition-all"
                >
                  Design Your Capability Roadmap
                </Link>
                <Link
                  href="/services"
                  className="bg-white text-dark px-7 py-4 rounded-full font-semibold text-[15px] border-[1.5px] border-dark/12 hover:border-blue hover:text-blue transition-colors shadow-sm"
                >
                  Explore Services
                </Link>
              </div>
            </div>

            {/* Hero image column */}
            <div className="relative hidden lg:block">
              <div className="relative rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(30,30,46,0.15)]">
                <Image
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80"
                  alt="Enterprise team collaborating on digital transformation"
                  width={640}
                  height={420}
                  className="w-full h-auto object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/30 via-transparent to-transparent" />
              </div>
              {/* Floating stat badges */}
              <div className="absolute -bottom-5 -left-5 bg-white rounded-xl px-5 py-3.5 shadow-xl border border-dark/5 float-slow z-10">
                <div className="text-xl font-bold gradient-text">500+</div>
                <div className="text-[11.5px] text-body font-medium">Industry Practitioners</div>
              </div>
              <div className="absolute -top-4 -right-4 bg-white rounded-xl px-5 py-3.5 shadow-xl border border-dark/5 float-medium z-10" style={{ animationDelay: "0.5s" }}>
                <div className="text-xl font-bold gradient-text">8+</div>
                <div className="text-[11.5px] text-body font-medium">Industries Served</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom gradient line */}
        <div className="h-[2px] gradient-bg opacity-20" />
      </section>

      {/* ============ CRISIS STATS ============ */}
      <section className="bg-light-bg px-6 lg:px-14 py-20">
        <div className="max-w-[1200px] mx-auto">
          <ScrollReveal>
            <SectionLabel>The Challenge</SectionLabel>
            <h2 className="font-serif text-3xl lg:text-[38px] font-bold text-dark mb-3 leading-tight tracking-[-0.01em]">
              Workforce &amp; AI Readiness Crisis is Real
            </h2>
            <p className="text-[16.5px] leading-relaxed text-body max-w-[720px] mb-10">
              Technology is evolving faster than organisations can build workforce capability. Organisations that continuously build skills, leadership and AI readiness will define tomorrow&apos;s competitive advantage.
            </p>
          </ScrollReveal>

          <ScrollReveal stagger>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-10">
              {stats.map((s) => (
                <div key={s.value} className="bg-white rounded-xl p-5 border-l-[3px] border-cyan shadow-sm card-hover">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-cyan/10 text-cyan flex items-center justify-center shrink-0">
                      <Icon name={s.icon} size={16} />
                    </div>
                    <AnimatedCounter value={s.value} className="text-2xl font-bold text-dark" />
                  </div>
                  <p className="text-[13.5px] text-body leading-snug mb-2">{s.label}</p>
                  <span className="text-[11.5px] text-muted">{s.source}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6">
              <div>
                <h3 className="font-semibold text-dark text-[15px] mb-4 flex items-center gap-2">
                  <Icon name="lightning" size={18} className="text-blue" />
                  Enterprise Challenges We Solve
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {challenges.map((c) => (
                    <span key={c} className="bg-white text-body text-[13.5px] px-4 py-2 rounded-full border border-dark/8 hover:border-blue/30 hover:text-blue transition-colors cursor-default">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
              <div className="gradient-bg-115 rounded-2xl p-6 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(300px_200px_at_90%_10%,rgba(255,255,255,0.12),transparent_55%)]" />
                <p className="text-[16px] leading-relaxed font-medium relative">
                  How do you build workforce capability, accelerate AI adoption, improve business performance, &amp; stay future-ready at scale?
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ============ SERVICES ============ */}
      <section className="bg-white px-6 lg:px-14 py-20 relative">
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue/10 to-transparent" />
        <div className="max-w-[1200px] mx-auto">
          <ScrollReveal>
            <SectionLabel>What We Do</SectionLabel>
            <h2 className="font-serif text-3xl lg:text-[38px] font-bold text-dark mb-3 leading-tight tracking-[-0.01em]">
              Enterprise Capability Building Solutions
            </h2>
            <p className="text-[16.5px] leading-relaxed text-body max-w-[720px] mb-10">
              Integrated workforce capability building solutions designed to develop people, improve performance and prepare organisations for the future.
            </p>
          </ScrollReveal>

          <ScrollReveal stagger>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {services.map((s) => (
                <Link key={s.href} href={s.href} className="group bg-white rounded-xl border border-dark/8 p-6 card-hover hover:border-blue/20 relative overflow-hidden">
                  <div className={`absolute top-0 left-0 right-0 h-[3px] bg-${s.color} opacity-0 group-hover:opacity-100 transition-opacity`} />
                  <div className="flex items-start gap-4">
                    <div className={`w-11 h-11 rounded-xl bg-${s.color}/10 text-${s.color} flex items-center justify-center shrink-0 mt-0.5 icon-target transition-transform`}>
                      <Icon name={s.icon} size={20} />
                    </div>
                    <div className="flex-1">
                      <span className={`inline-block text-[11px] font-bold tracking-wider text-${s.color} bg-${s.color}/8 px-3 py-1 rounded-full mb-2`}>
                        {s.tag}
                      </span>
                      <h3 className="font-serif text-xl font-bold text-dark mb-2 group-hover:text-blue transition-colors">
                        {s.title}
                      </h3>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {s.items.map((item) => (
                          <span key={item} className="text-[12.5px] text-body bg-light-bg px-3 py-1 rounded-full">
                            {item}
                          </span>
                        ))}
                      </div>
                      <span className="text-blue text-sm font-semibold inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                        Explore Solution
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="mt-8 flex flex-wrap gap-3 items-center justify-center text-[13.5px] text-muted">
              <span className="font-semibold text-dark flex items-center gap-1.5">
                <Icon name="target" size={14} className="text-blue" />
                Outcome Focus:
              </span>
              {["Capability Growth", "Behaviour Change", "Performance Improvement", "Business Impact"].map((o) => (
                <span key={o} className="bg-light-bg px-3 py-1 rounded-full hover:bg-blue/8 hover:text-blue transition-colors cursor-default">{o}</span>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ============ TECH ECOSYSTEM ============ */}
      <section className="bg-[#F6F8FE] px-6 lg:px-14 py-20 relative">
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue/10 to-transparent" />
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-12 items-start">
            <div>
              <ScrollReveal>
                <SectionLabel>Technology</SectionLabel>
                <h2 className="font-serif text-3xl lg:text-[38px] font-bold text-dark mb-3 leading-tight tracking-[-0.01em]">
                  Technology that Accelerates Capability Building
                </h2>
                <p className="text-[16.5px] leading-relaxed text-body max-w-[600px] mb-10">
                  An AI-enabled learning ecosystem designed to accelerate workforce capability building, behaviour change and business performance.
                </p>
              </ScrollReveal>

              <ScrollReveal stagger>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {techTiles.map((t) => (
                    <div key={t.title} className="bg-white rounded-xl p-5 border border-dark/6 card-hover group">
                      <div className="w-10 h-10 rounded-lg bg-blue/8 text-blue flex items-center justify-center mb-3 icon-target transition-transform group-hover:bg-blue/12">
                        <Icon name={t.icon} size={20} />
                      </div>
                      <h3 className="font-semibold text-dark text-[15px] mb-3">{t.title}</h3>
                      <ul className="space-y-1.5">
                        {t.items.map((item) => (
                          <li key={item} className="text-[13px] text-body flex items-start gap-1.5">
                            <span className="w-1 h-1 rounded-full bg-blue/40 mt-[7px] shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>

            {/* Accent image */}
            <ScrollReveal className="hidden lg:block">
              <div className="rounded-2xl overflow-hidden shadow-lg sticky top-28">
                <Image
                  src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=500&q=80"
                  alt="AI and technology powering workforce development"
                  width={340}
                  height={460}
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/40 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="text-white text-sm font-semibold">AI-Powered Learning Ecosystem</p>
                  <p className="text-white/70 text-xs mt-1">Technology-enabled capability building at scale</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ============ DELIVERY MODEL — INFOGRAPHIC ============ */}
      <section className="bg-white px-6 lg:px-14 py-20 relative">
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue/10 to-transparent" />
        <div className="max-w-[1200px] mx-auto">
          <ScrollReveal>
            <SectionLabel>Delivery Model</SectionLabel>
            <h2 className="font-serif text-3xl lg:text-[38px] font-bold text-dark mb-3 leading-tight tracking-[-0.01em]">
              From Capability Building to Business Impact
            </h2>
            <p className="text-[16.5px] leading-relaxed text-body max-w-[720px] mb-12">
              Capability is built through continuous learning, workplace application, reinforcement and measurable performance — not one-time interventions.
            </p>
          </ScrollReveal>

          {/* Desktop infographic */}
          <ScrollReveal stagger className="hidden lg:block">
            <div className="relative">
              {/* Connector line */}
              <div className="absolute top-[40px] left-[10%] right-[10%] h-[3px] rounded-full gradient-bg opacity-30" />
              <div className="flex items-start justify-between">
                {deliverySteps.map((s, i) => (
                  <div key={s.step} className="relative text-center w-[18%] group">
                    {/* Icon circle */}
                    <div className="w-20 h-20 gradient-bg rounded-2xl flex items-center justify-center text-white mx-auto mb-4 relative z-10 shadow-[0_4px_16px_rgba(59,110,245,0.25)] group-hover:shadow-[0_6px_24px_rgba(59,110,245,0.35)] group-hover:-translate-y-1 transition-all">
                      <Icon name={s.icon} size={28} />
                    </div>
                    {/* Step number */}
                    <div className="absolute -top-2 -right-1 w-7 h-7 bg-white border-2 border-blue rounded-full flex items-center justify-center text-blue text-xs font-bold shadow-sm z-20">
                      {i + 1}
                    </div>
                    <h4 className="font-bold text-dark text-[14px] mb-1.5 tracking-wide">{s.step}</h4>
                    <p className="text-[12.5px] text-body leading-snug">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Mobile steps */}
          <ScrollReveal stagger className="lg:hidden">
            <div className="space-y-4">
              {deliverySteps.map((s, i) => (
                <div key={s.step} className="flex gap-4 items-start bg-light-bg rounded-xl p-4">
                  <div className="w-12 h-12 gradient-bg rounded-xl flex items-center justify-center text-white shrink-0 shadow-md">
                    <Icon name={s.icon} size={20} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-blue text-[11px] font-bold">STEP {i + 1}</span>
                      <h4 className="font-bold text-dark text-[14px]">{s.step}</h4>
                    </div>
                    <p className="text-[13px] text-body">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ============ IMPACT METRICS ============ */}
      <section className="bg-dark px-6 lg:px-14 py-20 relative overflow-hidden">
        {/* Background accents */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(0,180,255,0.08),transparent_60%)]" />
          <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(139,47,201,0.06),transparent_60%)]" />
        </div>

        <div className="max-w-[1200px] mx-auto text-center relative z-10">
          <ScrollReveal>
            <SectionLabel>Our Impact</SectionLabel>
            <h2 className="font-serif text-3xl lg:text-[38px] font-bold text-white mb-3 leading-tight tracking-[-0.01em]">
              Workforce Capability That Delivers Business Results
            </h2>
            <p className="text-[16.5px] leading-relaxed text-white/70 max-w-[720px] mx-auto mb-12">
              Helping organisations accelerate AI adoption, improve workforce performance and deliver measurable business value.
            </p>
          </ScrollReveal>

          <ScrollReveal stagger>
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
              {impactMetrics.map((m) => (
                <div key={m.value} className="bg-white/[0.06] backdrop-blur-sm rounded-xl p-5 border border-white/10 kpi-glow card-hover group">
                  <div className="text-2xl lg:text-3xl font-bold mb-2">
                    <AnimatedCounter value={m.value} className="gradient-text" />
                    {m.suffix && <span className="gradient-text">{m.suffix}</span>}
                  </div>
                  <div className="h-[2px] w-8 gradient-bg rounded-full mx-auto mb-3 opacity-40 group-hover:w-12 group-hover:opacity-70 transition-all" />
                  <p className="text-[13px] text-white/65 leading-snug">{m.context}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ============ WHY US ============ */}
      <section className="bg-light-bg px-6 lg:px-14 py-20 relative">
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue/10 to-transparent" />
        <div className="max-w-[1200px] mx-auto">
          <ScrollReveal>
            <SectionLabel>Why TnZ</SectionLabel>
            <h2 className="font-serif text-3xl lg:text-[38px] font-bold text-dark mb-3 leading-tight tracking-[-0.01em]">
              Why Enterprises Choose Us
            </h2>
            <p className="text-[16.5px] leading-relaxed text-body max-w-[720px] mb-10">
              A trusted workforce capability building partner combining learning, technology and Agentic AI to deliver measurable business outcomes.
            </p>
          </ScrollReveal>

          <ScrollReveal stagger>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {differentiators.map((d, i) => (
                <div key={d.title} className="bg-white rounded-xl p-6 border border-dark/6 card-hover group relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-[3px] h-full gradient-bg opacity-60" />
                  <div className="flex items-start gap-3.5 pl-3">
                    <div className="w-10 h-10 rounded-lg bg-blue/8 text-blue flex items-center justify-center shrink-0 icon-target transition-transform group-hover:bg-blue/12">
                      <Icon name={d.icon} size={18} />
                    </div>
                    <div>
                      <span className="text-blue font-bold text-[11px] tracking-wider">{String(i + 1).padStart(2, "0")}</span>
                      <h3 className="font-semibold text-dark text-[16px] mt-0.5 mb-2">{d.title}</h3>
                      <p className="text-[14px] text-body leading-relaxed">{d.detail}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <CTABanner
        heading="Let's build future-ready Workforce together..."
        body="Future-ready workforces don't happen by chance. They are built through continuous capability building, AI adoption and measurable learning outcomes. Partner with TnZ to turn workforce potential into business performance."
        buttonText="Schedule a Consultation"
      />
    </>
  );
}
