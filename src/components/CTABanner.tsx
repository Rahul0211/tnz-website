import Link from "next/link";

interface CTABannerProps {
  heading: string;
  body: string;
  buttonText: string;
  buttonHref?: string;
  secondaryText?: string;
  secondaryHref?: string;
}

export function CTABanner({
  heading,
  body,
  buttonText,
  buttonHref = "/contact",
  secondaryText,
  secondaryHref,
}: CTABannerProps) {
  return (
    <section className="bg-light-bg px-6 lg:px-14 py-22">
      <div className="max-w-[1200px] mx-auto gradient-bg-115 rounded-3xl px-8 lg:px-15 py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(500px_300px_at_20%_0%,rgba(255,255,255,0.15),transparent_55%)]" />
        <h2 className="relative font-serif text-3xl lg:text-[40px] font-semibold text-white mb-4 leading-tight">
          {heading}
        </h2>
        <p className="relative text-[16.5px] leading-relaxed text-white/88 max-w-[680px] mx-auto mb-8">
          {body}
        </p>
        <div className="relative flex gap-4 justify-center flex-wrap">
          <Link
            href={buttonHref}
            className="inline-block bg-white text-blue px-8 py-4 rounded-full font-bold text-base shadow-[0_10px_28px_rgba(0,0,0,0.18)] hover:-translate-y-0.5 transition-transform"
          >
            {buttonText}
          </Link>
          {secondaryText && secondaryHref && (
            <Link
              href={secondaryHref}
              className="inline-block text-dark bg-white px-7 py-4 rounded-full font-semibold text-base border-[1.5px] border-dark/18 hover:border-blue hover:text-blue transition-colors"
            >
              {secondaryText}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
