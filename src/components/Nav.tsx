"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "What We Do", href: "/services", hasDropdown: true },
  { label: "Industries", href: "/industries" },
  { label: "Why TnZ", href: "/why-tnz" },
  { label: "Insights", href: "/insights" },
];

const serviceDropdown = [
  { label: "Digital & AI Capability", href: "/services/digital-ai" },
  { label: "Leadership & Management", href: "/services/leadership" },
  { label: "Sales & Service Excellence", href: "/services/sales-service" },
  { label: "Workforce Effectiveness", href: "/services/workforce-effectiveness" },
];

export function Nav() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/88 backdrop-blur-[12px] border-b border-dark/7">
      <div className="flex items-center justify-between px-6 lg:px-14 py-3.5 max-w-[1440px] mx-auto">
        <Link href="/" className="flex shrink-0">
          <Image
            src="/assets/tnz-logo.png"
            alt="TnZ — Talent NxtZen"
            width={176}
            height={44}
            className="h-10 lg:h-11 w-auto"
            priority
          />
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <div
              key={link.href}
              className="relative"
              onMouseEnter={() => link.hasDropdown && setDropdownOpen(true)}
              onMouseLeave={() => link.hasDropdown && setDropdownOpen(false)}
            >
              <Link
                href={link.href}
                className={`text-[15px] font-medium pb-0.5 border-b-2 transition-colors ${
                  isActive(link.href)
                    ? "border-cyan font-semibold text-dark"
                    : "border-transparent text-dark hover:text-blue"
                }`}
              >
                {link.label}
                {link.hasDropdown && " \u25BE"}
              </Link>
              {link.hasDropdown && dropdownOpen && (
                <div className="absolute top-full left-0 pt-2 z-50">
                  <div className="bg-white rounded-xl shadow-xl border border-dark/8 py-2 min-w-[260px]">
                    {serviceDropdown.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block px-5 py-3 text-[14.5px] text-dark hover:bg-light-bg hover:text-blue transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
          <Link
            href="/contact"
            className="gradient-bg text-white px-6 py-2.5 rounded-full font-semibold text-[15px] shadow-[0_4px_14px_rgba(59,110,245,0.28)] hover:brightness-108 transition"
          >
            Let&apos;s Talk
          </Link>
        </div>

        {/* Mobile hamburger */}
        <div className="flex lg:hidden items-center gap-4">
          <Link
            href="/contact"
            className="gradient-bg text-white px-5 py-2 rounded-full font-semibold text-sm shadow-[0_4px_14px_rgba(59,110,245,0.28)]"
          >
            Let&apos;s Talk
          </Link>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2"
            aria-label="Toggle menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileOpen ? (
                <path d="M6 6l12 12M6 18L18 6" />
              ) : (
                <path d="M3 6h18M3 12h18M3 18h18" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-dark/7 px-6 py-4">
          {navLinks.map((link) => (
            <div key={link.href}>
              <Link
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block py-3 text-[15px] font-medium ${
                  isActive(link.href) ? "text-blue font-semibold" : "text-dark"
                }`}
              >
                {link.label}
              </Link>
              {link.hasDropdown && (
                <div className="pl-4 pb-2">
                  {serviceDropdown.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-2 text-sm text-body"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </header>
  );
}
