import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "@fontsource-variable/gabarito";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";

const site = "https://nabiladib.vercel.app";

export const metadata: Metadata = {
  title: "Nabil Adib — Full Stack Developer",
  keywords: ["Portfolio", "Nabil Adib", "Web Developer", "Software Engineer", "Flutter Developer", "Next.js", "React"],
  description:
    "Full Stack developer building fast, modern web and mobile applications. Based in Selangor, Malaysia. Available for freelance and full-time roles.",
  metadataBase: new URL(site),
  openGraph: {
    title: "Nabil Adib — Full Stack Developer",
    description: "Full Stack developer building fast, modern web and mobile applications. Based in Selangor, Malaysia.",
    url: site,
    siteName: "Nabil Adib Portfolio",
    images: [{ url: "/assets/og-image.png", width: 1200, height: 630, alt: "Nabil Adib — Full Stack Developer" }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nabil Adib — Full Stack Developer",
    description: "Full Stack developer building fast, modern web and mobile applications.",
    images: ["/assets/og-image.png"],
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Nabil Adib",
  jobTitle: "Full Stack Developer",
  url: site,
  email: "nabiladib70@gmail.com",
  image: `${site}/assets/og-image.png`,
  sameAs: ["https://github.com/nebneb97", "https://linkedin.com/in/nabiladib"],
  address: { "@type": "PostalAddress", addressLocality: "Selangor", addressCountry: "MY" },
  knowsAbout: ["Next.js", "React", "TypeScript", "Node.js", "Flutter", "Firebase", "PostgreSQL", "AWS", "Prisma"],
};

// Runs before the first paint, so the opening animation never flashes.
const beforePaint = `document.documentElement.classList.add(matchMedia("(prefers-reduced-motion: reduce)").matches ? "still" : "waiting")`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: beforePaint }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
