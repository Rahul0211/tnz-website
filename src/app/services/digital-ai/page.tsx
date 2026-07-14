import type { Metadata } from "next";
import Link from "next/link";
import { SectionLabel } from "@/components/SectionLabel";
import { CTABanner } from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "Digital & AI Capability",
  description:
    "Build AI-ready workforces — AI literacy programs, AI for business functions, AI-enabled ways of working & digital productivity solutions.",
};

const solutions = [
  "AI Literacy Programmes",
  "AI for Business Functions",
  "AI for Leaders & Executives",
  "AI-enabled Ways of Working",
  "Digital Productivity & Collaboration",
  "Agentic AI Adoption",
  "Change Management for AI Transformation",
];

const outcomes = [
  { outcome: "AI Adoption", measurement: "Active AI usage after 30, 60 and 90 days" },
  { outcome: "Workforce Productivity", measurement: "Improvement in productivity and output quality" },
  { outcome: "AI Capability", measurement: "AI literacy and capability assessments" },
  { outcome: "Time-to-Value", measurement: "Speed of AI adoption and ROI realisation" },
  { outcome: "Employee Confidence", measurement: "Self-assessed confidence in using AI at work" },
];

export default function DigitalAIPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(600px_400px_at_80%_20%,rgba(0,180,255,0.08),transparent_60%)]" />
        <div className="max-w-[1200px] mx-auto px-6 lg:px-14 py-20 lg:py-28 relative">
          <span className="inline-block text-[11px] font-bold tracking-wider text-cyan bg-cyan/10 px-3 py-1 rounded-full mb-4">
            TRANSFORM
          </span>
          <h1 className="font-serif text-4xl lg:text-[48px] font-semibold text-dark leading-[1.15] mb-4 max-w-[800px]">
            Digital & AI Capability
          </h1>
          <p className="text-xl text-blue font-medium mb-4">Building AI-ready workforces for the future of work.</p>
          <p className="text-[17px] leading-relaxed text-body max-w-[680px]">
            Equip employees, managers and leaders with the knowledge, skills and confidence to adopt AI, improve productivity and work effectively in an AI-enabled world.
          </p>
        </div>
      </section>

      {/* Business Challenge */}
      <section className="bg-light-bg px-6 lg:px-14 py-20">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div>
            <SectionLabel>Business Challenge</SectionLabel>
            <h2 className="font-serif text-3xl font-semibold text-dark mb-4 leading-tight">
              AI isn&apos;t a technology challenge — it&apos;s a workforce capability challenge.
            </h2>
            <p className="text-[16.5px] leading-relaxed text-body">
              Many organisations invest in AI platforms and tools, yet struggle to achieve meaningful adoption because employees lack the confidence, skills and practical understanding to use them effectively. Building workforce capability is the key to turning AI investments into business value.
            </p>
          </div>
          <div className="gradient-bg-115 rounded-2xl p-7 text-white">
            <h3 className="font-semibold text-lg mb-3">Our Solution</h3>
            <p className="text-[15px] leading-relaxed text-white/90">
              TnZ helps organisations build AI capability across every level of the enterprise through structured learning, workplace application, AI-powered reinforcement and measurable adoption.
            </p>
          </div>
        </div>
      </section>

      {/* Capability Solutions */}
      <section className="bg-white px-6 lg:px-14 py-20">
        <div className="max-w-[1200px] mx-auto">
          <SectionLabel>Solutions</SectionLabel>
          <h2 className="font-serif text-3xl font-semibold text-dark mb-8 leading-tight">
            Capability Building Solutions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {solutions.map((s) => (
              <div key={s} className="bg-light-bg rounded-xl p-5 border-l-[3px] border-cyan">
                <span className="text-[15px] font-medium text-dark">{s}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Business Outcomes */}
      <section className="bg-light-bg px-6 lg:px-14 py-20">
        <div className="max-w-[1200px] mx-auto">
          <SectionLabel>Business Outcomes</SectionLabel>
          <h2 className="font-serif text-3xl font-semibold text-dark mb-8 leading-tight">
            Measurable Business Outcomes
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {outcomes.map((o) => (
              <div key={o.outcome} className="bg-white rounded-xl p-6 border-t-[3px] border-cyan shadow-sm">
                <h3 className="font-semibold text-dark text-[16px] mb-2">{o.outcome}</h3>
                <p className="text-[14px] text-body leading-relaxed">{o.measurement}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        heading="Build an AI-Ready Workforce That Delivers Business Value"
        body="AI investments create impact only when people have the confidence and capability to use them effectively. Partner with TnZ to accelerate AI adoption, strengthen workforce capability and turn AI initiatives into measurable business outcomes."
        buttonText="Build Your AI Capability Roadmap"
      />
    </>
  );
}
