import type { Metadata } from "next";
import { Plus_Jakarta_Sans, DM_Sans } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "TnZ Solutions | AI Readiness & Managed Learning Partner India",
    template: "%s | TnZ Solutions",
  },
  description:
    "TnZ Solutions helps enterprises build AI-ready, high-performing workforces through managed learning services, workforce capability building and technology-enabled learning.",
  keywords: [
    "AI readiness training India",
    "managed learning services India",
    "agentic AI workforce",
    "enterprise training partner India",
    "corporate training",
    "sales training",
    "workforce capability development",
    "leadership development India",
    "Talent NxtZen",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${dmSans.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
