import type { Metadata } from "next";
import { SectionLabel } from "@/components/SectionLabel";
import { CTABanner } from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Industry-specific capability solutions for BFSI, Telecom, Retail, Manufacturing, Pharma, IT & ITeS, FMCG, and Consumer Durables.",
};

const industries = [
  { name: "BFSI", focus: ["Sales", "Leadership", "Customer Experience", "Compliance", "AI Readiness for BFSI"] },
  { name: "Telecom", focus: ["Sales Enablement", "Customer Service", "Retail Excellence", "Channel Capability", "AI Readiness"] },
  { name: "Retail & Consumer", focus: ["Store Leadership", "In-Store Conversion", "Customer Experience", "Frontline Excellence"] },
  { name: "Manufacturing", focus: ["Supervisory Development", "Safety Culture", "Operational Excellence", "Technical Upskilling"] },
  { name: "Pharma & Life Sciences", focus: ["Field Force Effectiveness", "Medical Knowledge", "Compliance", "KAM"] },
  { name: "IT & ITeS", focus: ["Leadership Dev", "Future Skills", "AI Readiness", "High-Potential Programmes"] },
  { name: "FMCG", focus: ["Sales Capability", "Distributor Development", "Category Management", "Frontline Excellence"] },
  { name: "Consumer Durables", focus: ["Retail & Channel Excellence", "Product Knowledge", "Service Capability"] },
];

const colors = ["cyan", "blue", "violet", "purple", "cyan", "blue", "violet", "purple"];

export default function IndustriesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(600px_400px_at_80%_20%,rgba(0,180,255,0.08),transparent_60%)]" />
        <div className="max-w-[1200px] mx-auto px-6 lg:px-14 py-20 lg:py-28 relative">
          <SectionLabel>Industries</SectionLabel>
          <h1 className="font-serif text-4xl lg:text-[48px] font-semibold text-dark leading-[1.15] mb-4 max-w-[800px]">
            Industry-Specific Capability Solutions
          </h1>
          <p className="text-[17px] leading-relaxed text-body max-w-[680px]">
            Every industry has unique capability and AI readiness challenges. We understand yours.
          </p>
        </div>
      </section>

      {/* Industry Grid */}
      <section className="bg-light-bg px-6 lg:px-14 py-20">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {industries.map((ind, i) => (
              <div
                key={ind.name}
                className={`bg-white rounded-xl p-6 border-t-[3px] border-${colors[i]} shadow-sm hover:shadow-md transition-shadow`}
              >
                <h3 className="font-serif text-xl font-semibold text-dark mb-3">{ind.name}</h3>
                <ul className="space-y-1.5">
                  {ind.focus.map((f) => (
                    <li key={f} className="text-[13.5px] text-body flex items-start gap-2">
                      <span className={`mt-1.5 w-1.5 h-1.5 rounded-full bg-${colors[i]} shrink-0`} />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        heading="Transform workforce capability across your enterprise"
        body="Industry expertise combined with AI-enabled learning to build workforces that perform. Let's discuss how we can address your sector-specific workforce challenges."
        buttonText="Talk to Us"
        secondaryText="Explore Solutions"
        secondaryHref="/services"
      />
    </>
  );
}
