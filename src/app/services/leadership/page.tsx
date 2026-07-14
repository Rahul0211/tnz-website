import type { Metadata } from "next";
import { SectionLabel } from "@/components/SectionLabel";
import { CTABanner } from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "Leadership & Management",
  description:
    "Develop leaders who inspire people, drive change and deliver business results — from first-time managers to executive leadership.",
};

const solutions = [
  "First-Time Manager Development",
  "Leadership Development Programmes",
  "Executive Development",
  "Executive Coaching & Mentoring",
  "Strategic Thinking & Change Leadership",
  "High-Potential (HiPo) Development",
  "Development Centres & Leadership Assessments",
];

const outcomes = [
  { outcome: "Leadership Effectiveness", measurement: "360-degree feedback and capability assessments" },
  { outcome: "Employee Engagement", measurement: "Team engagement and satisfaction scores" },
  { outcome: "Internal Promotions", measurement: "Promotion readiness and internal mobility rates" },
  { outcome: "Succession Readiness", measurement: "Leadership pipeline strength and coverage" },
  { outcome: "Manager Capability", measurement: "Manager effectiveness and team performance" },
];

export default function LeadershipPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(600px_400px_at_80%_20%,rgba(106,61,232,0.08),transparent_60%)]" />
        <div className="max-w-[1200px] mx-auto px-6 lg:px-14 py-20 lg:py-28 relative">
          <span className="inline-block text-[11px] font-bold tracking-wider text-purple bg-purple/10 px-3 py-1 rounded-full mb-4">
            LEAD
          </span>
          <h1 className="font-serif text-4xl lg:text-[48px] font-semibold text-dark leading-[1.15] mb-4 max-w-[800px]">
            Leadership & Management
          </h1>
          <p className="text-xl text-purple font-medium mb-4">Developing leaders who inspire people, drive change and deliver business results.</p>
          <p className="text-[17px] leading-relaxed text-body max-w-[680px]">
            Develop leaders at every level — from first-time managers to senior executives — through practical learning, coaching and real-world application.
          </p>
        </div>
      </section>

      {/* Business Challenge */}
      <section className="bg-light-bg px-6 lg:px-14 py-20">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div>
            <SectionLabel>Business Challenge</SectionLabel>
            <h2 className="font-serif text-3xl font-semibold text-dark mb-4 leading-tight">
              Leadership capability is a critical driver of business performance.
            </h2>
            <p className="text-[16.5px] leading-relaxed text-body">
              As organisations grow and transform, future-ready organisations need leaders who can navigate complexity, build high-performing teams and lead confidently through change.
            </p>
          </div>
          <div className="bg-purple/5 border-l-[3px] border-purple rounded-2xl p-7">
            <h3 className="font-semibold text-dark text-lg mb-3">Our Solution</h3>
            <p className="text-[15px] leading-relaxed text-body">
              TnZ designs leadership capability journeys that combine practical learning, workplace application, coaching and continuous reinforcement — from first-time managers to executive leadership teams.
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
              <div key={s} className="bg-light-bg rounded-xl p-5 border-l-[3px] border-purple">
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
              <div key={o.outcome} className="bg-white rounded-xl p-6 border-t-[3px] border-purple shadow-sm">
                <h3 className="font-semibold text-dark text-[16px] mb-2">{o.outcome}</h3>
                <p className="text-[14px] text-body leading-relaxed">{o.measurement}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        heading="Develop Leaders Who Drive Performance and Change"
        body="Strong organisations are built by capable leaders. From first-time managers to senior executives, TnZ helps organisations build leadership capability that inspires teams, strengthens execution and prepares leaders for the future."
        buttonText="Design Your Leadership Journey"
      />
    </>
  );
}
