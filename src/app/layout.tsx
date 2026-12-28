import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./site.css";
import { asset } from "@/lib/asset";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { copy } from "@/lib/content";
import { photo } from "@/lib/photos";
import { SITE_URL } from "@/lib/site-url";

/**
 * Brandbook type is Gotham Black for titles and Gotham for body. Gotham is a
 * licensed Hoefler face with no web-embedding rights here, so Montserrat
 * stands in for both weights: the same geometric construction and wide caps,
 * and it covers 400 through 900 from a single variable family.
 */
// Served from src/fonts rather than fetched from Google Fonts at build time
// (see src/fonts/README.md).
const montserrat = localFont({
  src: [{ path: "../fonts/montserrat/montserrat-normal.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-body",
  display: "swap",
  fallback: ["Arial", "Helvetica", "sans-serif"],
});

// Sheet-driven, so the org name and one-liner are editable without a deploy
// from a developer.
const TITLE = copy("org_name");
const DESCRIPTION = copy("org_tagline");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: `%s — ${TITLE}` },
  description: DESCRIPTION,
  applicationName: TITLE,
  icons: { apple: asset("/brand/apple-touch-icon.png") },
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    siteName: TITLE,
    type: "website",
    url: "/",
    locale: "en_PH",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.jpg"],
  },
};

export const viewport = { themeColor: "#003078" };

/**
 * Organization + WebSite structured data. Lives site-wide in the layout
 * rather than per-page since it describes the org itself, not any one
 * page's content — Search Console reads this regardless of which page a
 * crawler lands on first.
 */
// Shorthand students and search engines actually use — Ateneo Celadon
// doesn't appear in its own copy anywhere otherwise, so nothing signals to
// Google that these queries should resolve here.
const ALTERNATE_NAMES = [
  "ADMU Celadon",
  "ADMU Cela",
  "ADMU CLDN",
  "Ateneo Cela",
  "Ateneo CLDN",
];

function OrganizationJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: TITLE,
        alternateName: ALTERNATE_NAMES,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/brand/dreagle-mark.png`,
          width: 775,
          height: 775,
        },
        description: DESCRIPTION,
        foundingDate: "1985",
        sameAs: [copy("org_instagram"), copy("org_facebook"), copy("org_tiktok")].filter(
          (url) => url && !url.startsWith("org_")
        ),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: TITLE,
        alternateName: ALTERNATE_NAMES,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${montserrat.variable} h-full antialiased`}>
      <body className="grain flex min-h-full flex-col bg-background">
        <OrganizationJsonLd />
        <a
          href="#main"
          className="sr-only rounded-full focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-navy focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-white"
        >
          Skip to content
        </a>
        <SiteHeader logo={photo("/brand/dreagle-mark.png")} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
