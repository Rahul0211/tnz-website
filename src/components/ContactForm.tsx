"use client";

import { useState } from "react";

const lookingForOptions = [
  "Digital & AI Capability",
  "Leadership Development",
  "Sales & Service Excellence",
  "Workforce Effectiveness",
  "Learning Technology",
  "Managed Learning",
  "Other",
];

const orgSizes = ["< 500", "500 – 2,000", "2,000 – 10,000", "10,000+"];

export function ContactForm() {
  const [selected, setSelected] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const toggle = (opt: string) =>
    setSelected((prev) =>
      prev.includes(opt) ? prev.filter((o) => o !== opt) : [...prev, opt]
    );

  if (submitted) {
    return (
      <div className="bg-white rounded-xl p-10 border border-dark/8 shadow-sm text-center">
        <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-4">
          &#10003;
        </div>
        <h3 className="font-serif text-2xl font-semibold text-dark mb-2">
          Thank you for reaching out!
        </h3>
        <p className="text-body text-[15px]">
          We&apos;ll respond within 24 hours with initial thinking on your workforce challenge.
        </p>
      </div>
    );
  }

  return (
    <form
      className="bg-white rounded-xl p-7 border border-dark/8 shadow-sm space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[13px] font-medium text-dark mb-1.5">Full Name *</label>
          <input required type="text" className="w-full border border-dark/12 rounded-lg px-4 py-3 text-[15px] focus:border-blue focus:ring-1 focus:ring-blue outline-none transition" />
        </div>
        <div>
          <label className="block text-[13px] font-medium text-dark mb-1.5">Designation *</label>
          <input required type="text" className="w-full border border-dark/12 rounded-lg px-4 py-3 text-[15px] focus:border-blue focus:ring-1 focus:ring-blue outline-none transition" />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[13px] font-medium text-dark mb-1.5">Organisation Name *</label>
          <input required type="text" className="w-full border border-dark/12 rounded-lg px-4 py-3 text-[15px] focus:border-blue focus:ring-1 focus:ring-blue outline-none transition" />
        </div>
        <div>
          <label className="block text-[13px] font-medium text-dark mb-1.5">Work Email *</label>
          <input required type="email" className="w-full border border-dark/12 rounded-lg px-4 py-3 text-[15px] focus:border-blue focus:ring-1 focus:ring-blue outline-none transition" />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[13px] font-medium text-dark mb-1.5">Phone Number *</label>
          <input required type="tel" className="w-full border border-dark/12 rounded-lg px-4 py-3 text-[15px] focus:border-blue focus:ring-1 focus:ring-blue outline-none transition" />
        </div>
        <div>
          <label className="block text-[13px] font-medium text-dark mb-1.5">Organisation Size</label>
          <select className="w-full border border-dark/12 rounded-lg px-4 py-3 text-[15px] focus:border-blue focus:ring-1 focus:ring-blue outline-none transition bg-white">
            <option value="">Select</option>
            {orgSizes.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Multi-select pills */}
      <div>
        <label className="block text-[13px] font-medium text-dark mb-2.5">What Are You Looking For?</label>
        <div className="flex flex-wrap gap-2">
          {lookingForOptions.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => toggle(opt)}
              className={`text-[13px] px-4 py-2 rounded-full border transition-colors ${
                selected.includes(opt)
                  ? "gradient-bg text-white border-transparent"
                  : "bg-white text-body border-dark/12 hover:border-blue"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-[13px] font-medium text-dark mb-1.5">Tell Us About Your Challenge</label>
        <textarea
          maxLength={500}
          rows={4}
          className="w-full border border-dark/12 rounded-lg px-4 py-3 text-[15px] focus:border-blue focus:ring-1 focus:ring-blue outline-none transition resize-none"
          placeholder="Briefly describe your workforce challenge..."
        />
      </div>

      <button
        type="submit"
        className="w-full gradient-bg text-white py-4 rounded-full font-bold text-[15px] shadow-[0_6px_20px_rgba(59,110,245,0.3)] hover:-translate-y-0.5 transition-transform"
      >
        Let&apos;s Talk
      </button>
    </form>
  );
}
