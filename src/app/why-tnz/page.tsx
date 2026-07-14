import type { Metadata } from "next";
import { SectionLabel } from "@/components/SectionLabel";
import { CTABanner } from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "Why TnZ",
  description:
    "Why enterprises choose TnZ — business-first design, 500+ practitioners, AI-powered capability building and measurable outcomes.",
};

const differentiators = [
  { title: "Business-First Design", detail: "Every programme starts with business outcomes — not learning activities. We align capability building to your strategic priorities." },
  { title: "500+ Industry Practitioners", detail: "Not facilitators. Practitioners. Our trainer and SME network brings real domain experience across industries and functions." },
  { title: "AI-Powered Capability Building", detail: "We use Agentic AI, intelligent coaching platforms, and adaptive nudges to drive behaviour change — not just knowledge transfer." },
  { title: "Tech-Enabled Measurement", detail: "Track capability growth, behaviour change and business impact with real-time analytics and structured outcome frameworks." },
  { title: "Pan-India Delivery", detail: "Classroom, virtual, hybrid — in regional languages, across Metro, Tier 1 & Tier 2 cities." },
  { title: "One Integrated Partner", detail: "From programme design to delivery, technology and measurement — one partner, one governance model and one accountability framework." },
];

const deliverySteps = [
  { step: "LEARN", desc: "Tech-enabled learning tailored to business context & role" },
  { step: "APPLY", desc: "Workplace application thru projects, simulations & digital tools" },
  { step: "REINFORCE", desc: "AI-powered coaching, nudges & continuous practice" },
  { step: "PERFORM", desc: "Capability adoption, behaviour change & performance improvement" },
  { step: "TRANSFORM", desc: "Measurable business outcomes — retention, revenue & agility" },
];

const scaleCards = [
  { value: "500+", label: "Industry Practitioners" },
  { value: "Pan-India", label: "Metro, Tier 1 & Tier 2" },
  { value: "5+", label: "Delivery Models" },
  { value: "7+", label: "Regional Languages" },
  { value: "All Levels", label: "Frontline to CXO" },
  { value: "8+", label: "Industries Served" },
];

const impactMetrics = [
  { value: "3X ROI", context: "Enterprises scaling AI adoption" },
  { value: "30-45%", context: "Productivity gains in customer ops" },
  { value: "20-40%", context: "Uplift via AI-enabled workflows" },
  { value: "14%", context: "Avg productivity with AI-assist" },
  { value: "25%", context: "Reduction in attrition & escalations" },
];

export default function WhyTnZPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(600px_400px_at_80%_20%,rgba(0,180,255,0.08),transparent_60%)]" />
        <div className="max-w-[1200px] mx-auto px-6 lg:px-14 py-20 lg:py-28 relative">
          <SectionLabel>Why TnZ</SectionLabel>
          <h1 className="font-serif text-4xl lg:text-[48px] font-semibold text-dark leading-[1.15] mb-4 max-w-[800px]">
            Why Enterprises Choose TnZ
          </h1>
          <p className="text-[17px] leading-relaxed text-body max-w-[680px]">
            A trusted workforce capability building partner combining learning, technology and Agentic AI to deliver measurable business outcomes.
          </p>
        </div>
      </section>

      {/* Differentiators */}
      <section className="bg-light-bg px-6 lg:px-14 py-20">
        <div className="max-w-[1200px] mx-auto">
          <SectionLabel>Our Differentiators</SectionLabel>
          <h2 className="font-serif text-3xl lg:text-[38px] font-semibold text-dark mb-10 leading-tight">
            What Sets Us Apart
          </h2>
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

      {/* Delivery Model */}
      <section className="bg-white px-6 lg:px-14 py-20">
        <div className="max-w-[1200px] mx-auto">
          <SectionLabel>Delivery Model</SectionLabel>
          <h2 className="font-serif text-3xl lg:text-[38px] font-semibold text-dark mb-3 leading-tight">
            From Capability Building to Business Impact
          </h2>
          <p className="text-[16.5px] leading-relaxed text-body max-w-[720px] mb-10">
            Capability is built through continuous learning, workplace application, reinforcement and measurable performance.
          </p>
          {/* Desktop horizontal flow */}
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
          {/* Mobile vertical flow */}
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

      {/* Enterprise Scale */}
      <section className="bg-dark px-6 lg:px-14 py-20">
        <div className="max-w-[1200px] mx-auto text-center">
          <SectionLabel>Enterprise Scale</SectionLabel>
          <h2 className="font-serif text-3xl lg:text-[38px] font-semibold text-white mb-10 leading-tight">
            Built to Deliver at Scale
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {scaleCards.map((c) => (
              <div key={c.label} className="bg-white/8 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                <div className="text-2xl font-bold gradient-text mb-1">{c.value}</div>
                <p className="text-[14px] text-white/70">{c.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="bg-light-bg px-6 lg:px-14 py-20">
        <div className="max-w-[1200px] mx-auto text-center">
          <SectionLabel>Impact Metrics</SectionLabel>
          <h2 className="font-serif text-3xl lg:text-[38px] font-semibold text-dark mb-10 leading-tight">
            Measurable Business Impact
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            {impactMetrics.map((m) => (
              <div key={m.value} className="bg-white rounded-xl p-5 border-t-[3px] border-blue shadow-sm">
                <div className="text-2xl font-bold gradient-text mb-2">{m.value}</div>
                <p className="text-[13px] text-body leading-snug">{m.context}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        heading="Ready to Build a Future-Ready Workforce?"
        body="Partner with TnZ to accelerate workforce capability, AI adoption and measurable business outcomes."
        buttonText="Schedule a Consultation"
        secondaryText="Explore Our Solutions"
        secondaryHref="/services"
      />
    </>
  );
}
