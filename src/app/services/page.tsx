import type { Metadata } from "next";
import Link from "next/link";
import { SectionLabel } from "@/components/SectionLabel";
import { CTABanner } from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "What We Do",
  description:
    "AI Readiness, Leadership, Sales & Managed Learning Solutions. End-to-end workforce capability building for enterprise growth.",
};

const solutions = [
  {
    tag: "TRANSFORM",
    color: "cyan",
    title: "Digital & AI Capability",
    outcome: "Build AI-ready workforces",
    body: "Equip employees, managers and leaders with the knowledge, skills and confidence to adopt AI, improve productivity and work effectively in an AI-enabled world.",
    href: "/services/digital-ai",
  },
  {
    tag: "LEAD",
    color: "purple",
    title: "Leadership & Management",
    outcome: "Build confident leaders",
    body: "Develop leaders at every level — from first-time managers to senior executives — through practical learning, coaching and real-world application.",
    href: "/services/leadership",
  },
  {
    tag: "GROW",
    color: "violet",
    title: "Sales & Service Excellence",
    outcome: "Accelerate commercial performance",
    body: "Strengthen sales capability, customer engagement and revenue performance through structured capability academies and coaching.",
    href: "/services/sales-service",
  },
  {
    tag: "PERFORM",
    color: "blue",
    title: "Workforce Effectiveness",
    outcome: "Improve everyday performance",
    body: "Build the communication, collaboration and workplace effectiveness capabilities that enable teams to perform consistently.",
    href: "/services/workforce-effectiveness",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(600px_400px_at_80%_20%,rgba(0,180,255,0.08),transparent_60%)]" />
        <div className="max-w-[1200px] mx-auto px-6 lg:px-14 py-20 lg:py-28 relative">
          <SectionLabel>What We Do</SectionLabel>
          <h1 className="font-serif text-4xl lg:text-[48px] font-semibold text-dark leading-[1.15] mb-4 max-w-[800px]">
            End-to-End Workforce Capability Building Solutions for Enterprise Growth
          </h1>
          <p className="text-[17px] leading-relaxed text-body max-w-[680px]">
            Every engagement begins with your business priorities, workforce needs and performance goals. We combine experienced practitioners, Agentic AI and technology-enabled learning to build workforce capability that improves performance, accelerates AI adoption and creates lasting business impact.
          </p>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="bg-light-bg px-6 lg:px-14 py-20">
        <div className="max-w-[1200px] mx-auto">
          <SectionLabel>Capability Building Solutions</SectionLabel>
          <h2 className="font-serif text-3xl lg:text-[38px] font-semibold text-dark mb-3 leading-tight">
            Capability Building Solutions
          </h2>
          <p className="text-[16.5px] leading-relaxed text-body max-w-[720px] mb-10">
            Integrated solutions designed to strengthen workforce capability, improve business performance and prepare organisations for the future.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {solutions.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="group bg-white rounded-xl p-7 border border-dark/8 hover:shadow-lg hover:border-blue/20 transition-all"
              >
                <span className={`inline-block text-[11px] font-bold tracking-wider text-${s.color} bg-${s.color}/10 px-3 py-1 rounded-full mb-3`}>
                  {s.tag}
                </span>
                <h3 className="font-serif text-2xl font-semibold text-dark mb-1 group-hover:text-blue transition-colors">
                  {s.title}
                </h3>
                <p className="text-blue text-sm font-medium mb-3">Outcome: {s.outcome}</p>
                <p className="text-[15px] text-body leading-relaxed mb-4">{s.body}</p>
                <span className="text-blue text-sm font-semibold">Explore Solution &rarr;</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        heading="Let's Build Workforce Capability That Delivers Results"
        body="Every organisation's workforce challenges are unique. Whether you're building AI readiness, developing leaders, strengthening sales capability or scaling enterprise learning, TnZ designs capability building solutions aligned to your business goals."
        buttonText="Schedule a Strategy Consultation"
      />
    </>
  );
}
