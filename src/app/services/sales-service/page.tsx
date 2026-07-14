import type { Metadata } from "next";
import { SectionLabel } from "@/components/SectionLabel";
import { CTABanner } from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "Sales & Service Excellence",
  description:
    "Build customer-facing teams that consistently deliver business growth through sales capability academies, coaching and performance measurement.",
};

const solutions = [
  "Sales Capability Academies",
  "Consultative Selling",
  "Negotiation Excellence",
  "Customer Experience Excellence",
  "Key Account Management",
  "Channel Sales Excellence",
  "Retail Sales Excellence",
  "Sales Manager Effectiveness",
];

const outcomes = [
  { outcome: "Revenue per Salesperson", measurement: "Revenue growth attributed to capability improvement" },
  { outcome: "Sales Productivity", measurement: "Pipeline velocity and conversion efficiency" },
  { outcome: "Win Rate", measurement: "Improvement in deal closure rates" },
  { outcome: "Customer NPS", measurement: "Customer satisfaction and loyalty scores" },
  { outcome: "Faster Sales Ramp-up", measurement: "Time to productivity for new sales hires" },
  { outcome: "Coaching Effectiveness", measurement: "Manager coaching frequency and quality" },
];

export default function SalesServicePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(600px_400px_at_80%_20%,rgba(106,61,232,0.06),transparent_60%)]" />
        <div className="max-w-[1200px] mx-auto px-6 lg:px-14 py-20 lg:py-28 relative">
          <span className="inline-block text-[11px] font-bold tracking-wider text-violet bg-violet/10 px-3 py-1 rounded-full mb-4">
            GROW
          </span>
          <h1 className="font-serif text-4xl lg:text-[48px] font-semibold text-dark leading-[1.15] mb-4 max-w-[800px]">
            Sales & Service Excellence
          </h1>
          <p className="text-xl text-violet font-medium mb-4">Building customer-facing teams that consistently deliver business growth.</p>
          <p className="text-[17px] leading-relaxed text-body max-w-[680px]">
            Strengthen sales capability, customer engagement and revenue performance through structured capability academies and coaching.
          </p>
        </div>
      </section>

      {/* Business Challenge */}
      <section className="bg-light-bg px-6 lg:px-14 py-20">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div>
            <SectionLabel>Business Challenge</SectionLabel>
            <h2 className="font-serif text-3xl font-semibold text-dark mb-4 leading-tight">
              Sustainable growth depends on capable sales teams and exceptional customer experiences.
            </h2>
            <p className="text-[16.5px] leading-relaxed text-body">
              Organisations need structured capability building — not one-time sales training — to improve commercial performance. Capable sales teams, effective managers and exceptional customer experiences drive sustainable business growth.
            </p>
          </div>
          <div className="bg-violet/5 border-l-[3px] border-violet rounded-2xl p-7">
            <h3 className="font-semibold text-dark text-lg mb-3">Our Solution</h3>
            <p className="text-[15px] leading-relaxed text-body">
              TnZ combines capability academies, coaching, workplace reinforcement and performance measurement to strengthen sales capability across the customer lifecycle.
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
              <div key={s} className="bg-light-bg rounded-xl p-5 border-l-[3px] border-violet">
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
              <div key={o.outcome} className="bg-white rounded-xl p-6 border-t-[3px] border-violet shadow-sm">
                <h3 className="font-semibold text-dark text-[16px] mb-2">{o.outcome}</h3>
                <p className="text-[14px] text-body leading-relaxed">{o.measurement}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        heading="Build High-Performing Sales & Customer Teams"
        body="Sustainable growth comes from capable sales teams and exceptional customer experiences. Partner with TnZ to strengthen commercial capability, improve customer engagement and drive measurable business growth."
        buttonText="Build Your Sales Capability Academy"
      />
    </>
  );
}
