import type React from "react";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { CertificateProvider } from "@/components/protected-certificate";
import { MotionProvider } from "@/components/motion/motion-provider";
import { NavProgress } from "@/components/nav-progress";
import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/footer";
import { CustomCursor } from "@/components/site/custom-cursor";
import { generalData } from "@/lib/generalData";
import { SITE_URL } from "@/lib/site";

// Interface and reading text
const fontSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

// Display headings
const fontDisplay = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

// Labels, data and status lines
const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const BASE_URL = `${SITE_URL}/`;

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f2ec" },
    { media: "(prefers-color-scheme: dark)", color: "#0f0f0e" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Nathnael Tesfaye | Senior Software Engineer",
    template: "%s | Nathnael Tesfaye",
  },
  description:
    "Senior Software Engineer with 5+ years shipping production systems: founding engineer of a multi-module enterprise ERP, builder of a live member management platform with 18 roles, and the YeneCart SaaS. Node.js, Express.js, Next.js, PostgreSQL, and MongoDB.",
  keywords: [
    "Senior Software Engineer",
    "Senior Backend Engineer",
    "Founding Engineer",
    "Full Stack Developer",
    "Node.js",
    "Next.js",
    "PostgreSQL",
    "MongoDB",
    "Monorepo",
    "ERP",
    "Supabase",
    "System Design",
    "Addis Ababa",
    "Ethiopia",
    "Remote",
    "Software Consultant",
  ],
  icons: {
    icon: [{ url: "/logo.svg", type: "image/svg+xml" }],
    shortcut: "/logo.svg",
    apple: "/logo.svg",
  },
  authors: [{ name: "Nathnael Tesfaye Woldekidan", url: BASE_URL }],
  creator: "Nathnael Tesfaye Woldekidan",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BASE_URL,
    title: "Nathnael Tesfaye Woldekidan | Senior Software Engineer",
    description:
      "I build multi-tenant backends people rely on day to day: an enterprise ERP, a member management platform, and a SaaS that served 300+ people daily.",
    siteName: "Nathnael Tesfaye",
  },
  robots: {
    index: true,
    follow: true,
  },
};

/** Describes Nathnael to search engines as a Person. */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: generalData.name,
  jobTitle: generalData.title,
  url: BASE_URL,
  image: `${SITE_URL}/opengraph-image`,
  address: { "@type": "PostalAddress", addressLocality: "Addis Ababa", addressCountry: "ET" },
  sameAs: [generalData.socials.linkedin, generalData.socials.github],
  knowsAbout: generalData.heroStack,
  knowsLanguage: generalData.languages,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${fontSans.variable} ${fontDisplay.variable} ${fontMono.variable}`}
    >
      <body className="flex min-h-screen flex-col antialiased">
        <script
          type="application/ld+json"
          // Escaped so no value can close the script tag.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[100] focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-background"
        >
          Skip to content
        </a>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <MotionProvider>
            <CertificateProvider>
              <NavProgress />
              <CustomCursor />
              <SiteHeader />
              <main id="main" tabIndex={-1} className="flex-1 outline-none">
                {children}
              </main>
              <SiteFooter />
            </CertificateProvider>
          </MotionProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
