import type { Metadata } from "next";
import { SectionLabel } from "@/components/SectionLabel";
import { CTABanner } from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Insights on AI Readiness, Workforce Capability & New-Age Learning — perspectives from practitioners who have built capability at scale.",
};

const categories = ["All", "Articles & Blogs", "Case Studies", "Research & Reports", "Webinars & Events"];

const articles = [
  {
    type: "Article",
    title: "Why AI Readiness Starts with Workforce Capability",
    excerpt: "Organisations investing in AI tools without building workforce capability are leaving value on the table. Here's how to close the gap.",
    date: "Coming Soon",
  },
  {
    type: "Case Study",
    title: "Building Sales Capability at Scale for a Leading BFSI Enterprise",
    excerpt: "How a structured sales capability academy improved conversion rates and revenue performance across 200+ branches.",
    date: "Coming Soon",
  },
  {
    type: "Webinar",
    title: "Agentic AI & the Future of Enterprise Learning",
    excerpt: "Join our practitioners for a deep dive into how Agentic AI is transforming workforce capability building.",
    date: "Coming Soon",
  },
];

const typeColors: Record<string, string> = {
  Article: "cyan",
  "Case Study": "blue",
  Webinar: "violet",
};

export default function InsightsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(600px_400px_at_80%_20%,rgba(0,180,255,0.08),transparent_60%)]" />
        <div className="max-w-[1200px] mx-auto px-6 lg:px-14 py-20 lg:py-28 relative">
          <SectionLabel>Insights</SectionLabel>
          <h1 className="font-serif text-4xl lg:text-[48px] font-semibold text-dark leading-[1.15] mb-4 max-w-[800px]">
            Insights on Workforce Capability, AI Readiness & New-Age Learning
          </h1>
          <p className="text-[17px] leading-relaxed text-body max-w-[680px]">
            Perspectives from practitioners who have built capability at scale.
          </p>
        </div>
      </section>

      {/* Filter + Articles */}
      <section className="bg-light-bg px-6 lg:px-14 py-20">
        <div className="max-w-[1200px] mx-auto">
          {/* Filters */}
          <div className="flex flex-wrap gap-2.5 mb-10">
            {categories.map((cat, i) => (
              <span
                key={cat}
                className={`text-[13.5px] font-medium px-5 py-2 rounded-full cursor-pointer transition-colors ${
                  i === 0
                    ? "gradient-bg text-white"
                    : "bg-white text-body border border-dark/10 hover:border-blue hover:text-blue"
                }`}
              >
                {cat}
              </span>
            ))}
          </div>

          {/* Article Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {articles.map((a) => (
              <div key={a.title} className="bg-white rounded-xl overflow-hidden border border-dark/8 shadow-sm hover:shadow-md transition-shadow">
                <div className="h-44 bg-dark/5" />
                <div className="p-6">
                  <span className={`inline-block text-[11px] font-bold tracking-wider text-${typeColors[a.type]} bg-${typeColors[a.type]}/10 px-3 py-1 rounded-full mb-3`}>
                    {a.type}
                  </span>
                  <h3 className="font-semibold text-dark text-[17px] mb-2 leading-snug">{a.title}</h3>
                  <p className="text-[14px] text-body leading-relaxed mb-3">{a.excerpt}</p>
                  <span className="text-[13px] text-muted">{a.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gated Report */}
      <section className="bg-dark px-6 lg:px-14 py-20">
        <div className="max-w-[800px] mx-auto text-center">
          <SectionLabel>Research</SectionLabel>
          <h2 className="font-serif text-3xl lg:text-[38px] font-semibold text-white mb-4 leading-tight">
            Download Our AI Readiness Guide
          </h2>
          <p className="text-[16.5px] leading-relaxed text-white/75 mb-8">
            Get our latest research on workforce AI readiness, capability gaps and enterprise adoption strategies.
          </p>
          <span className="inline-block gradient-bg text-white px-8 py-4 rounded-full font-bold text-[15px] shadow-[0_6px_20px_rgba(59,110,245,0.3)] cursor-pointer hover:-translate-y-0.5 transition-transform">
            Download Report — Coming Soon
          </span>
        </div>
      </section>

      <CTABanner
        heading="Have a workforce capability challenge?"
        body="Let's talk about how TnZ can help your organisation build AI-ready, high-performing workforces."
        buttonText="Let's Talk"
      />
    </>
  );
}
