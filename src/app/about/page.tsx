import type { Metadata } from "next";
import { SectionLabel } from "@/components/SectionLabel";
import { CTABanner } from "@/components/CTABanner";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { ScrollReveal } from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "About Talent NxtZen — India's workforce capability & AI readiness partner. Founded by industry veterans combining deep domain expertise with Agentic AI.",
};

const values = [
  "Outcomes over activity",
  "Accountability over promises",
  "AI-powered, human-led",
  "Expertise over Generalism",
  "Long-term Partnerships over Transactions",
];

const builtFor = [
  { title: "Business-First Design", desc: "Every engagement begins with business objectives — not course catalogues. Success is defined by capability growth and business outcomes." },
  { title: "AI-Powered Reinforcement", desc: "Learning continues beyond the classroom through Agentic AI, intelligent coaching and continuous workplace reinforcement." },
  { title: "Technology-Enabled Capability", desc: "Digital learning platforms, learning analytics and AI-enabled experiences create personalised, scalable capability building journeys." },
  { title: "Measurable Business Impact", desc: "From learning engagement to business performance, we measure what matters through structured capability and outcome frameworks." },
  { title: "Enterprise Delivery at Scale", desc: "A nationwide delivery network, experienced practitioners and flexible learning modalities ensure consistent execution across locations." },
];

const scaleCards = [
  { value: "500+", label: "Industry Practitioners", detail: "Trainers, Coaches & Subject Matter Experts" },
  { value: "Pan-India", label: "Delivery", detail: "Metro, Tier 1 and Tier 2 cities" },
  { value: "5+", label: "Delivery Models", detail: "Classroom, Virtual, Hybrid, Blended, Self-Paced Digital" },
  { value: "7+", label: "Languages", detail: "English, Hindi, Tamil, Telugu, Kannada, Marathi, Bengali" },
  { value: "All Levels", label: "Enterprise Coverage", detail: "Frontline to CXOs & Board Members" },
  { value: "8+", label: "Industries", detail: "BFSI, Telecom, Retail, Manufacturing, Pharma, IT & more" },
];

const measureSteps = [
  { stage: "Learning", desc: "Engagement, completion and learner experience" },
  { stage: "Capability", desc: "Skill growth, assessments and certifications" },
  { stage: "Behaviour", desc: "Workplace application, manager observations and behaviour change" },
  { stage: "Business", desc: "Productivity, revenue, retention, customer experience and AI adoption" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(600px_400px_at_80%_20%,rgba(0,180,255,0.08),transparent_60%)]" />
        <div className="max-w-[1200px] mx-auto px-6 lg:px-14 py-20 lg:py-28 relative">
          <SectionLabel>About Us</SectionLabel>
          <h1 className="font-serif text-4xl lg:text-[48px] font-bold text-dark leading-[1.15] mb-4 tracking-[-0.02em]">
            India&apos;s Workforce Capability &amp; AI Readiness Partner
          </h1>
          <p className="text-xl text-blue font-medium mb-4">Experienced. Proven. Accountable.</p>
          <p className="text-[17px] leading-relaxed text-body max-w-[680px]">
            TnZ Solutions LLP (Talent NxtZen) helps enterprises build AI-ready, capable and high-performing workforces through managed learning services, workforce capability building and technology-enabled learning. Founded by industry veterans, we combine deep domain expertise with Agentic AI to deliver measurable business outcomes.
          </p>
        </div>
        <div className="h-[2px] gradient-bg opacity-20" />
      </section>

      {/* Our Story */}
      <section className="bg-light-bg px-6 lg:px-14 py-20">
        <div className="max-w-[1200px] mx-auto">
          <ScrollReveal>
            <SectionLabel>Our Story</SectionLabel>
            <div className="max-w-[780px] space-y-5 text-[16.5px] leading-relaxed text-body">
              <p>
                Every year, organisations invest significantly in learning and development. Yet many continue to struggle with workforce capability, AI adoption and measurable business impact.
              </p>
              <p>
                Having led enterprise learning, capability and business transformation initiatives ourselves, we experienced this challenge firsthand. We recognised that lasting capability isn&apos;t built through one-time training — it requires workplace application, continuous reinforcement, technology and accountability.
              </p>
              <p>
                That&apos;s why we founded TnZ: to help organisations move beyond conventional learning programmes and build workforce capability that delivers measurable business performance.
              </p>
              <p>
                Today, TnZ partners with leading enterprises to design, deliver and manage workforce capability building programmes powered by technology, Agentic AI and experienced practitioners.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Purpose */}
      <section className="bg-white px-6 lg:px-14 py-20 relative">
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue/10 to-transparent" />
        <div className="max-w-[1200px] mx-auto">
          <ScrollReveal>
            <SectionLabel>Our Purpose</SectionLabel>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
              <div className="bg-light-bg rounded-xl p-7 border-l-[3px] border-blue card-hover">
                <h3 className="font-semibold text-dark text-lg mb-2">Mission</h3>
                <p className="text-[15px] text-body leading-relaxed">
                  To build measurably capable workforces that drive business performance through structured learning, AI-powered reinforcement and outcome-accountable capability building.
                </p>
              </div>
              <div className="bg-light-bg rounded-xl p-7 border-l-[3px] border-purple card-hover">
                <h3 className="font-semibold text-dark text-lg mb-2">Vision</h3>
                <p className="text-[15px] text-body leading-relaxed">
                  To become India&apos;s most trusted workforce capability building and AI readiness partner for enterprises navigating workforce transformation.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <h3 className="font-semibold text-dark text-lg mb-4">Our Values</h3>
            <div className="flex flex-wrap gap-3">
              {values.map((v) => (
                <span key={v} className="bg-light-bg text-body text-[14px] px-5 py-2.5 rounded-full border border-dark/6 hover:border-blue/30 hover:text-blue transition-colors cursor-default">
                  {v}
                </span>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Built for Enterprise */}
      <section className="bg-light-bg px-6 lg:px-14 py-20 relative">
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue/10 to-transparent" />
        <div className="max-w-[1200px] mx-auto">
          <ScrollReveal>
            <SectionLabel>Built for Enterprise</SectionLabel>
            <h2 className="font-serif text-3xl lg:text-[38px] font-bold text-dark mb-3 leading-tight tracking-[-0.01em]">
              Built for Enterprise Capability Building
            </h2>
            <p className="text-[16.5px] leading-relaxed text-body max-w-[720px] mb-10">
              Unlike traditional training providers, we don&apos;t stop at learning delivery. We combine capability building, technology, AI and measurement into one integrated model.
            </p>
          </ScrollReveal>

          <ScrollReveal stagger>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {builtFor.map((b) => (
                <div key={b.title} className="bg-white rounded-xl p-6 border-l-[3px] border-cyan shadow-sm card-hover">
                  <h3 className="font-semibold text-dark text-[16px] mb-2">{b.title}</h3>
                  <p className="text-[14px] text-body leading-relaxed">{b.desc}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Enterprise Scale */}
      <section className="bg-dark px-6 lg:px-14 py-20 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(0,180,255,0.08),transparent_60%)]" />
          <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(139,47,201,0.06),transparent_60%)]" />
        </div>
        <div className="max-w-[1200px] mx-auto text-center relative z-10">
          <ScrollReveal>
            <SectionLabel>Enterprise Scale</SectionLabel>
            <h2 className="font-serif text-3xl lg:text-[38px] font-bold text-white mb-10 leading-tight tracking-[-0.01em]">
              Built to Deliver at Enterprise Scale
            </h2>
          </ScrollReveal>

          <ScrollReveal stagger>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
              {scaleCards.map((c) => (
                <div key={c.label} className="bg-white/[0.06] backdrop-blur-sm rounded-xl p-5 border border-white/10 kpi-glow card-hover">
                  <div className="text-2xl font-bold mb-1">
                    <AnimatedCounter value={c.value} className="gradient-text" />
                  </div>
                  <h3 className="font-semibold text-white text-[15px] mb-1">{c.label}</h3>
                  <p className="text-[13px] text-white/60">{c.detail}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* How We Measure */}
      <section className="bg-white px-6 lg:px-14 py-20 relative">
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue/10 to-transparent" />
        <div className="max-w-[1200px] mx-auto">
          <ScrollReveal>
            <SectionLabel>Measurement</SectionLabel>
            <h2 className="font-serif text-3xl lg:text-[38px] font-bold text-dark mb-3 leading-tight tracking-[-0.01em]">
              How We Measure Success
            </h2>
            <p className="text-[16.5px] leading-relaxed text-body max-w-[720px] mb-10">
              We believe capability building creates value only when it delivers measurable business outcomes.
            </p>
          </ScrollReveal>

          <ScrollReveal stagger>
            <div className="flex flex-col lg:flex-row gap-4">
              {measureSteps.map((s, i) => (
                <div key={s.stage} className="flex-1 relative">
                  <div className="bg-light-bg rounded-xl p-6 border-t-[3px] border-blue card-hover">
                    <span className="text-blue font-bold text-sm">Step {i + 1}</span>
                    <h3 className="font-semibold text-dark text-lg mt-1 mb-2">{s.stage}</h3>
                    <p className="text-[14px] text-body leading-relaxed">{s.desc}</p>
                  </div>
                  {i < measureSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-3 text-blue text-xl">&rarr;</div>
                  )}
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Closing */}
      <section className="bg-light-bg px-6 lg:px-14 py-16">
        <ScrollReveal>
          <div className="max-w-[800px] mx-auto text-center">
            <p className="text-[16.5px] leading-relaxed text-body mb-4">
              Our commitment is simple:
            </p>
            <p className="font-serif text-xl lg:text-2xl font-bold text-dark tracking-[-0.01em]">
              One Partner. One Governance Model. One Capability Framework. Measurable Business Outcomes.
            </p>
          </div>
        </ScrollReveal>
      </section>

      <CTABanner
        heading="Let's Build Future-Ready Workforces Together"
        body="Building workforce capability isn't about delivering more learning — it's about enabling people to perform, adapt and thrive in a rapidly changing world. Partner with TnZ to build AI-ready, future-ready workforces that create lasting business value."
        buttonText="Schedule a Strategy Consultation"
        secondaryText="Explore Our Solutions"
        secondaryHref="/services"
      />
    </>
  );
}
