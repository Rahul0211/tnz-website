import type { Metadata } from "next";
import { SectionLabel } from "@/components/SectionLabel";
import { CTABanner } from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "Workforce Effectiveness",
  description:
    "Build the communication, collaboration and workplace effectiveness capabilities that enable teams to perform consistently.",
};

const solutions = [
  "Communication Excellence",
  "Collaboration & Team Effectiveness",
  "High-Performance Teams",
  "Supervisory Development",
  "Frontline Capability",
  "Workplace Productivity",
  "Personal Effectiveness",
  "Assessments & Certifications",
];

const outcomes = [
  { outcome: "Workplace Productivity", measurement: "Output quality and efficiency improvements" },
  { outcome: "Team Collaboration", measurement: "Cross-functional effectiveness and team cohesion" },
  { outcome: "Employee Engagement", measurement: "Engagement scores and workplace satisfaction" },
  { outcome: "Quality of Execution", measurement: "Consistency and accuracy in task delivery" },
  { outcome: "Capability Growth", measurement: "Skill assessments and certification completion" },
];

export default function WorkforceEffectivenessPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(600px_400px_at_80%_20%,rgba(59,110,245,0.08),transparent_60%)]" />
        <div className="max-w-[1200px] mx-auto px-6 lg:px-14 py-20 lg:py-28 relative">
          <span className="inline-block text-[11px] font-bold tracking-wider text-blue bg-blue/10 px-3 py-1 rounded-full mb-4">
            PERFORM
          </span>
          <h1 className="font-serif text-4xl lg:text-[48px] font-semibold text-dark leading-[1.15] mb-4 max-w-[800px]">
            Workforce Effectiveness
          </h1>
          <p className="text-xl text-blue font-medium mb-4">Building effective teams that consistently perform and deliver.</p>
          <p className="text-[17px] leading-relaxed text-body max-w-[680px]">
            Build the communication, collaboration and workplace effectiveness capabilities that enable teams to perform consistently.
          </p>
        </div>
      </section>

      {/* Business Challenge */}
      <section className="bg-light-bg px-6 lg:px-14 py-20">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div>
            <SectionLabel>Business Challenge</SectionLabel>
            <h2 className="font-serif text-3xl font-semibold text-dark mb-4 leading-tight">
              Technical expertise gets people hired. Workplace capability determines performance.
            </h2>
            <p className="text-[16.5px] leading-relaxed text-body">
              How effectively teams communicate, collaborate and execute determines everyday business performance. These capabilities need structured development, not ad-hoc interventions.
            </p>
          </div>
          <div className="bg-blue/5 border-l-[3px] border-blue rounded-2xl p-7">
            <h3 className="font-semibold text-dark text-lg mb-3">Our Solution</h3>
            <p className="text-[15px] leading-relaxed text-body">
              TnZ builds the human capabilities that strengthen workplace effectiveness through practical learning, application and continuous reinforcement.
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {solutions.map((s) => (
              <div key={s} className="bg-light-bg rounded-xl p-5 border-l-[3px] border-blue">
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
              <div key={o.outcome} className="bg-white rounded-xl p-6 border-t-[3px] border-blue shadow-sm">
                <h3 className="font-semibold text-dark text-[16px] mb-2">{o.outcome}</h3>
                <p className="text-[14px] text-body leading-relaxed">{o.measurement}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        heading="Empower Your Workforce to Perform Every Day"
        body="High-performing organisations are built on strong communication, collaboration and workplace effectiveness. TnZ helps teams build the capabilities that improve productivity, strengthen execution and deliver consistent business performance."
        buttonText="Strengthen Workforce Capability"
      />
    </>
  );
}
