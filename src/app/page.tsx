import Link from "next/link";
import { SectionLabel } from "@/components/SectionLabel";
import { CTABanner } from "@/components/CTABanner";

const stats = [
  { value: "59%", label: "of the global workforce needs reskilling by 2030", source: "WEF Future of Jobs 2025" },
  { value: "63%", label: "of employers cite skill gaps as the #1 barrier to transformation", source: "WEF Future of Jobs 2025" },
  { value: "86%", label: "of organizations expect AI to transform their business by 2030", source: "McKinsey / State of AI 2025" },
  { value: "50%", label: "of executives see workforce capability as the biggest barrier to AI adoption", source: "McKinsey / State of AI 2025" },
  { value: "~2/3", label: "of organizations still struggling to scale AI beyond pilots", source: "State of AI 2025" },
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
  { tag: "TRANSFORM", color: "cyan", title: "Digital & AI", href: "/services/digital-ai", items: ["AI Literacy Programs", "AI for Functions & Leaders", "AI-enabled Ways of Working", "Digital Productivity & Collaboration"] },
  { tag: "LEAD", color: "purple", title: "Leadership & Management", href: "/services/leadership", items: ["First-time Manager Development", "Leadership & Executive Development", "Executive Coaching & Mentoring", "Strategic Thinking & Change Management"] },
  { tag: "GROW", color: "violet", title: "Sales & Service", href: "/services/sales-service", items: ["Sales Capability Academies", "Consultative Selling & Negotiation", "Customer Experience Excellence", "Key Account & Channel Management"] },
  { tag: "PERFORM", color: "blue", title: "Workforce Effectiveness", href: "/services/workforce-effectiveness", items: ["Communication & Collaboration", "High-Performance Teams", "Supervisory & Frontline Effectiveness", "Assessments & Certifications"] },
];

const techTiles = [
  { title: "Learning Analytics", items: ["Skill-gap analysis", "Effectiveness dashboards", "Workforce capability KPIs"] },
  { title: "Digital Learning Ecosystem", items: ["eLearning & microlearning", "Gamification & simulations", "Multilingual content"] },
  { title: "AI Coaching Platform", items: ["Continuous reinforcement", "Real-time feedback loops", "Behaviour change nudges"] },
  { title: "Learning Experience Platform", items: ["Personalised learning journeys", "Skill-based recommendations", "Anytime, anywhere learning"] },
  { title: "AR / VR Immersive Learning", items: ["Simulation-based learning", "Safe practice environments", "Experiential skill building"] },
];

const deliverySteps = [
  { step: "LEARN", desc: "Tech-enabled learning tailored to business context & role" },
  { step: "APPLY", desc: "Workplace application thru projects, simulations & digital tools" },
  { step: "REINFORCE", desc: "AI-powered coaching, nudges & continuous practice" },
  { step: "PERFORM", desc: "Capability adoption, behaviour change & performance improvement" },
  { step: "TRANSFORM", desc: "Measurable business outcomes — retention, revenue & agility" },
];

const impactMetrics = [
  { value: "3X ROI", context: "Reported by enterprises successfully scaling AI adoption" },
  { value: "30-45%", context: "Productivity gains across customer operations" },
  { value: "20-40%", context: "Productivity uplift through AI-enabled workflows" },
  { value: "14%", context: "Average employee productivity improvement with AI-assisted work" },
  { value: "25%", context: "Reduction in attrition & escalation requests" },
];

const differentiators = [
  { title: "Business-First Design", detail: "Every programme starts with business outcomes — not learning activities." },
  { title: "500+ Industry Practitioners", detail: "Not facilitators. Practitioners. Our trainer and SME network brings real domain experience." },
  { title: "AI-Powered Capability Building", detail: "We use Agentic AI, intelligent coaching platforms, and adaptive nudges to drive behaviour change." },
  { title: "Tech-Enabled Measurement", detail: "Track capability growth, behaviour change and business impact with real-time analytics." },
  { title: "Pan-India Delivery", detail: "Classroom, virtual, hybrid — in regional languages, across Metro, Tier 1 & Tier 2 cities." },
  { title: "One Integrated Partner", detail: "From programme design to delivery, technology and measurement — one partner, one accountability framework." },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(600px_400px_at_80%_20%,rgba(0,180,255,0.08),transparent_60%)]" />
        <div className="max-w-[1200px] mx-auto px-6 lg:px-14 py-20 lg:py-28 relative">
          <div className="max-w-[720px]">
            <div className="inline-block bg-light-bg text-blue text-[13px] font-semibold px-4 py-1.5 rounded-full mb-6">
              AI Readiness &middot; Managed Learning &middot; Workforce Capability &middot; Learning Technology
            </div>
            <h1 className="font-serif text-4xl lg:text-[52px] font-semibold text-dark leading-[1.15] mb-6">
              Building future-ready Workforce through{" "}
              <span className="gradient-text">Agentic AI</span> & new-age Learning
            </h1>
            <p className="text-[17px] leading-relaxed text-body max-w-[600px] mb-8">
              TnZ Solutions helps enterprises build AI-ready, high-performing workforces through managed learning services, workforce capability building and technology-enabled learning — turning learning investments into measurable business outcomes.
            </p>
            <div className="flex gap-4 flex-wrap">
              <Link
                href="/contact"
                className="gradient-bg text-white px-8 py-4 rounded-full font-bold text-[15px] shadow-[0_6px_20px_rgba(59,110,245,0.3)] hover:-translate-y-0.5 transition-transform"
              >
                Let&apos;s Design Your Capability Roadmap
              </Link>
              <Link
                href="/services"
                className="bg-white text-dark px-7 py-4 rounded-full font-semibold text-[15px] border-[1.5px] border-dark/15 hover:border-blue hover:text-blue transition-colors"
              >
                Explore Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Crisis Stats */}
      <section className="bg-light-bg px-6 lg:px-14 py-20">
        <div className="max-w-[1200px] mx-auto">
          <SectionLabel>The Challenge</SectionLabel>
          <h2 className="font-serif text-3xl lg:text-[38px] font-semibold text-dark mb-3 leading-tight">
            Workforce & AI Readiness Crisis is Real
          </h2>
          <p className="text-[16.5px] leading-relaxed text-body max-w-[720px] mb-10">
            Technology is evolving faster than organisations can build workforce capability. Organisations that continuously build skills, leadership and AI readiness will define tomorrow&apos;s competitive advantage.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-10">
            {stats.map((s) => (
              <div key={s.value} className="bg-white rounded-xl p-5 border-l-[3px] border-cyan shadow-sm">
                <div className="text-2xl font-bold text-dark mb-1">{s.value}</div>
                <p className="text-[13.5px] text-body leading-snug mb-2">{s.label}</p>
                <span className="text-[11.5px] text-muted">{s.source}</span>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6">
            <div>
              <h3 className="font-semibold text-dark text-[15px] mb-4">Enterprise Challenges We Solve</h3>
              <div className="flex flex-wrap gap-2.5">
                {challenges.map((c) => (
                  <span key={c} className="bg-white text-body text-[13.5px] px-4 py-2 rounded-full border border-dark/8">
                    {c}
                  </span>
                ))}
              </div>
            </div>
            <div className="gradient-bg-115 rounded-2xl p-6 text-white">
              <p className="text-[16px] leading-relaxed font-medium">
                How do you build workforce capability, accelerate AI adoption, improve business performance, & stay future-ready at scale?
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="bg-white px-6 lg:px-14 py-20">
        <div className="max-w-[1200px] mx-auto">
          <SectionLabel>What We Do</SectionLabel>
          <h2 className="font-serif text-3xl lg:text-[38px] font-semibold text-dark mb-3 leading-tight">
            Enterprise Capability Building Solutions
          </h2>
          <p className="text-[16.5px] leading-relaxed text-body max-w-[720px] mb-10">
            Integrated workforce capability building solutions designed to develop people, improve performance and prepare organisations for the future.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {services.map((s) => (
              <Link key={s.href} href={s.href} className="group bg-white rounded-xl border border-dark/8 p-6 hover:shadow-lg hover:border-blue/20 transition-all">
                <span className={`inline-block text-[11px] font-bold tracking-wider text-${s.color} bg-${s.color}/10 px-3 py-1 rounded-full mb-3`}>
                  {s.tag}
                </span>
                <h3 className="font-serif text-xl font-semibold text-dark mb-2 group-hover:text-blue transition-colors">
                  {s.title}
                </h3>
                <div className="flex flex-wrap gap-2 mb-3">
                  {s.items.map((item) => (
                    <span key={item} className="text-[12.5px] text-body bg-light-bg px-3 py-1 rounded-full">
                      {item}
                    </span>
                  ))}
                </div>
                <span className="text-blue text-sm font-semibold">Explore Solution &rarr;</span>
              </Link>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3 items-center justify-center text-[13.5px] text-muted">
            <span className="font-semibold text-dark">Outcome Focus:</span>
            {["Capability Growth", "Behaviour Change", "Performance Improvement", "Business Impact"].map((o) => (
              <span key={o} className="bg-light-bg px-3 py-1 rounded-full">{o}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Ecosystem */}
      <section className="bg-light-bg px-6 lg:px-14 py-20">
        <div className="max-w-[1200px] mx-auto">
          <SectionLabel>Technology</SectionLabel>
          <h2 className="font-serif text-3xl lg:text-[38px] font-semibold text-dark mb-3 leading-tight">
            Technology that Accelerates Capability Building
          </h2>
          <p className="text-[16.5px] leading-relaxed text-body max-w-[720px] mb-10">
            An AI-enabled learning ecosystem designed to accelerate workforce capability building, behaviour change and business performance.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {techTiles.map((t) => (
              <div key={t.title} className="bg-white rounded-xl p-5 border-t-[3px] border-blue shadow-sm">
                <h3 className="font-semibold text-dark text-[15px] mb-3">{t.title}</h3>
                <ul className="space-y-1.5">
                  {t.items.map((item) => (
                    <li key={item} className="text-[13px] text-body">{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Model */}
      <section className="bg-white px-6 lg:px-14 py-20">
        <div className="max-w-[1200px] mx-auto">
          <SectionLabel>Delivery Model</SectionLabel>
          <h2 className="font-serif text-3xl lg:text-[38px] font-semibold text-dark mb-3 leading-tight">
            From Capability Building to Business Impact
          </h2>
          <p className="text-[16.5px] leading-relaxed text-body max-w-[720px] mb-10">
            Capability is built through continuous learning, workplace application, reinforcement and measurable performance — not one-time interventions.
          </p>
          <div className="hidden lg:flex items-start justify-between relative">
            <div className="absolute top-8 left-[10%] right-[10%] h-0.5 gradient-bg" />
            {deliverySteps.map((s, i) => (
              <div key={s.step} className="relative text-center w-[18%]">
                <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center text-white font-bold text-sm mx-auto mb-3 relative z-10">
                  {i + 1}
                </div>
                <h4 className="font-bold text-dark text-[14px] mb-1">{s.step}</h4>
                <p className="text-[12.5px] text-body leading-snug">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="lg:hidden space-y-4">
            {deliverySteps.map((s, i) => (
              <div key={s.step} className="flex gap-4 items-start">
                <div className="w-10 h-10 gradient-bg rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0">
                  {i + 1}
                </div>
                <div>
                  <h4 className="font-bold text-dark text-[14px]">{s.step}</h4>
                  <p className="text-[13px] text-body">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="bg-dark px-6 lg:px-14 py-20">
        <div className="max-w-[1200px] mx-auto text-center">
          <SectionLabel>Our Impact</SectionLabel>
          <h2 className="font-serif text-3xl lg:text-[38px] font-semibold text-white mb-3 leading-tight">
            Workforce Capability That Delivers Business Results
          </h2>
          <p className="text-[16.5px] leading-relaxed text-white/75 max-w-[720px] mx-auto mb-12">
            Helping organisations accelerate AI adoption, improve workforce performance and deliver measurable business value.
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            {impactMetrics.map((m) => (
              <div key={m.value} className="bg-white/8 backdrop-blur-sm rounded-xl p-5 border border-white/10">
                <div className="text-2xl lg:text-3xl font-bold gradient-text mb-2">{m.value}</div>
                <p className="text-[13px] text-white/70 leading-snug">{m.context}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="bg-light-bg px-6 lg:px-14 py-20">
        <div className="max-w-[1200px] mx-auto">
          <SectionLabel>Why TnZ</SectionLabel>
          <h2 className="font-serif text-3xl lg:text-[38px] font-semibold text-dark mb-3 leading-tight">
            Why Enterprises Choose Us
          </h2>
          <p className="text-[16.5px] leading-relaxed text-body max-w-[720px] mb-10">
            A trusted workforce capability building partner combining learning, technology and Agentic AI to deliver measurable business outcomes.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {differentiators.map((d, i) => (
              <div key={d.title} className="bg-white rounded-xl p-6 border-l-[3px] border-blue shadow-sm">
                <span className="text-blue font-bold text-sm">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-semibold text-dark text-[16px] mt-1 mb-2">{d.title}</h3>
                <p className="text-[14px] text-body leading-relaxed">{d.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTABanner
        heading="Let's build future-ready Workforce together..."
        body="Future-ready workforces don't happen by chance. They are built through continuous capability building, AI adoption and measurable learning outcomes. Partner with TnZ to turn workforce potential into business performance."
        buttonText="Schedule a Consultation"
      />
    </>
  );
}
