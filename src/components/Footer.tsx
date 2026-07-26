import Link from "next/link";
import Image from "next/image";

const capabilities = [
  { label: "Digital & AI", href: "/services/digital-ai" },
  { label: "Workforce Effectiveness", href: "/services/workforce-effectiveness" },
  { label: "Sales & Service Excellence", href: "/services/sales-service" },
  { label: "Leadership & Management", href: "/services/leadership" },
];

const company = [
  { label: "About Us", href: "/about" },
  { label: "Industries", href: "/industries" },
  { label: "Contact Us", href: "/contact" },
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Use", href: "#" },
];

export function Footer() {
  return (
    <footer className="bg-dark text-white/75">
      <div className="h-1 gradient-bg" />
      <div className="max-w-[1200px] mx-auto px-6 lg:px-14 pt-16 pb-10 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Brand */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <Image
              src="/assets/tnz-mark.png"
              alt="TnZ"
              width={42}
              height={42}
              className="h-10 w-auto"
            />
            <span className="text-white font-bold text-[17px]">
              Talent <span className="gradient-text">NxtZen</span>
            </span>
          </div>
          <p className="text-[14.5px] leading-relaxed max-w-[320px]">
            Building future-ready Workforce through Agentic AI &amp; new-age
            Learning
          </p>
          <a
            href="#"
            className="text-cyan text-sm font-semibold hover:underline"
          >
            LinkedIn &#8599;
          </a>
        </div>

        {/* Capabilities */}
        <div className="flex flex-col gap-3">
          <div className="text-white font-bold text-[13px] tracking-wider uppercase mb-1">
            Capabilities
          </div>
          {capabilities.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-white/75 hover:text-white text-[14.5px] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Company */}
        <div className="flex flex-col gap-3">
          <div className="text-white font-bold text-[13px] tracking-wider uppercase mb-1">
            Company
          </div>
          {company.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-white/75 hover:text-white text-[14.5px] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="border-t border-white/10 px-6 lg:px-14 py-5 text-center text-[13.5px] text-white/50">
        &copy; 2025 TnZ Solutions LLP &nbsp;&middot;&nbsp; www.talentnxtzen.in
        &nbsp;&middot;&nbsp; hello@talentnxtzen.in
      </div>
    </footer>
  );
}
