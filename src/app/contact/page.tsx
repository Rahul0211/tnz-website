import type { Metadata } from "next";
import { SectionLabel } from "@/components/SectionLabel";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Talent NxtZen — tell us about your workforce challenge and we'll respond within 24 hours.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(600px_400px_at_80%_20%,rgba(0,180,255,0.08),transparent_60%)]" />
        <div className="max-w-[1200px] mx-auto px-6 lg:px-14 pt-20 pb-6 relative">
          <SectionLabel>Contact Us</SectionLabel>
          <h1 className="font-serif text-4xl lg:text-[48px] font-semibold text-dark leading-[1.15] mb-4">
            Let&apos;s build future-ready Workforce together...
          </h1>
          <p className="text-[17px] leading-relaxed text-body max-w-[680px]">
            Tell us about your workforce challenge, we&apos;ll respond within 24 hours with initial thinking.
          </p>
        </div>
      </section>

      {/* Form + Sidebar */}
      <section className="bg-white px-6 lg:px-14 pb-20">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8">
          {/* Form */}
          <ContactForm />

          {/* Sidebar */}
          <div className="space-y-5">
            <div className="bg-dark rounded-xl p-7 text-white">
              <h3 className="font-semibold text-lg mb-4">Reach Us</h3>
              <div className="space-y-3 text-[14.5px]">
                <div>
                  <span className="text-white/50 text-[12px] uppercase tracking-wider block mb-0.5">Website</span>
                  <span className="text-white/90">www.talentnxtzen.in</span>
                </div>
                <div>
                  <span className="text-white/50 text-[12px] uppercase tracking-wider block mb-0.5">Email</span>
                  <a href="mailto:hello@talentnxtzen.in" className="text-cyan hover:underline">hello@talentnxtzen.in</a>
                </div>
              </div>
            </div>

            <div className="bg-light-bg rounded-xl p-7 border border-dark/6">
              <h3 className="font-semibold text-dark text-lg mb-2">Book a Call</h3>
              <p className="text-[14px] text-body leading-relaxed mb-4">
                Prefer a conversation? Schedule a 30-minute consultation with our team to discuss your workforce capability needs.
              </p>
              <span className="inline-block text-blue font-semibold text-sm cursor-pointer hover:underline">
                Schedule Call &rarr;
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
