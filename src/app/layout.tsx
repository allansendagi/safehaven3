import type { Metadata } from "next";
// Fonts are self-hosted from npm (no request to a font service at build or
// in the browser): Newsreader for headings, Public Sans for text and
// interface, IBM Plex Mono for labels.
import "@fontsource-variable/newsreader";
import "@fontsource-variable/newsreader/wght-italic.css";
import "@fontsource-variable/public-sans";
import "@fontsource-variable/inter-tight";
import "@fontsource/playfair-display/700.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";
import "./sh.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/react";

const mission = "Preparing civilisation for the advent of artificial intelligence and superintelligence.";
const description =
  "SafeHaven builds civic infrastructure for the Intelligence Age: AI TownSquare, the Societal Readiness Index, the Readiness Institute and NOMOS.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.safehavenai.world"),
  title: {
    default: "SafeHaven: Preparing civilisation for AI and superintelligence",
    template: "%s | SafeHaven",
  },
  description,
  applicationName: "SafeHaven",
  keywords: [
    "SafeHaven", "AI readiness", "superintelligence", "AI governance", "civic infrastructure",
    "AI TownSquare", "Societal Readiness Index", "Readiness Institute", "Computable Authority", "NOMOS",
  ],
  themeColor: "#182D21",
  openGraph: {
    title: "SafeHaven",
    description: mission,
    url: "https://www.safehavenai.world",
    siteName: "SafeHaven",
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "SafeHaven",
    description: mission,
    site: "@AITownSquare",
  },
  formatDetection: { telephone: false },
};

/* Organisation details for search engines (schema.org). */
const ORG_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "SafeHaven",
  url: "https://www.safehavenai.world",
  logo: "https://www.safehavenai.world/icon-512.png",
  slogan: mission,
  description,
  email: "allan@safehavenai.world",
  contactPoint: [
    { "@type": "ContactPoint", contactType: "general enquiries", name: "Allan Sendagi", email: "allan@safehavenai.world", areaServed: "Worldwide" },
    { "@type": "ContactPoint", contactType: "sales", name: "Bassel Mahmoud", email: "bassel@nomosprotocol.com", areaServed: "Worldwide" },
  ],
  sameAs: [
    "https://aitownsquare.org",
    "https://www.computableauthority.com",
    "https://www.nomosprotocol.com",
    "https://www.linkedin.com/company/safehavenai",
    "https://x.com/AITownSquare",
  ],
  legalName: "SafeHaven LLC",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_LD) }} />
        <Header />
        <div id="main" tabIndex={-1} style={{ outline: "none" }}>
          {children}
        </div>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
