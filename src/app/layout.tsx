import type { Metadata } from "next";
// Fonts are self-hosted from npm (no request to a font service at build or
// in the browser): Newsreader for headings, Public Sans for text and
// interface, IBM Plex Mono for labels.
import "@fontsource-variable/newsreader";
import "@fontsource-variable/newsreader/wght-italic.css";
import "@fontsource-variable/public-sans";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/react";

const description =
  "AI advances exponentially. Human systems adapt linearly. SafeHaven builds the civic infrastructure that closes the gap: dialogue, measurement, action and computable authority.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.safehavenai.world"),
  title: {
    default: "SafeHaven: Preparing civilization for the age of AI",
    template: "%s | SafeHaven",
  },
  description,
  keywords:
    "SafeHaven, societal readiness, AI governance, AI TownSquare, Societal Readiness Index, Readiness Institute, Computable Authority, NOMOS",
  openGraph: {
    title: "SafeHaven: Preparing civilization for the age of AI",
    description,
    url: "https://www.safehavenai.world",
    siteName: "SafeHaven",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SafeHaven: Preparing civilization for the age of AI",
    description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
