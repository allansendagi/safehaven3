"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/sh/marks";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function Footer() {
  const pathname = usePathname() || "/";

  // AI TownSquare keeps its own quiet line, pointing back to the whole loop.
  if (pathname.startsWith("/ai-townsquare")) {
    return (
      <footer className="sh-ink" style={{ padding: "48px 0", borderTop: "1px solid var(--sh-hair-dark)" }}>
        <div className="sh-wrap sh-footer__base" style={{ border: 0, paddingTop: 0 }}>
          <span>AI TOWNSQUARE IS PART OF SAFEHAVEN · AITOWNSQUARE.ORG</span>
          <Link href="/" className="sh-a">
            ← SAFEHAVEN
          </Link>
        </div>
      </footer>
    );
  }

  return (
    <footer className="sh-footer">
      <div className="sh-wrap" style={{ display: "flex", flexDirection: "column", gap: 56 }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 40, flexWrap: "wrap", alignItems: "flex-end" }}>
          <p className="sh-serif sh-dark" style={{ margin: 0, fontSize: "clamp(32px,4vw,56px)", fontWeight: 500, lineHeight: 1.04, letterSpacing: "-.035em", maxWidth: 760 }}>
            Civic infrastructure for <span className="sh-g">the Intelligence Age.</span>
          </p>
          <span className="sh-footer__logo"><Logo height={110} /></span>
        </div>

        <div className="sh-footer__cols sh-dark">
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <span className="sh-eyebrow">Our work</span>
            <Link href="/ai-townsquare">AI TownSquare</Link>
            <Link href="/readiness">Societal Readiness Index</Link>
            <Link href="/readiness-institute">Readiness Institute</Link>
            <Link href="/computable-authority">Computable Authority</Link>
            <Link href="/nomos-protocol">NOMOS</Link>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <span className="sh-eyebrow">Read</span>
            <Link href="/book">The Self-Correcting Future</Link>
            <a href="https://www.computableauthority.com/research" {...ext}>Research library</a>
            <a href="https://www.aitownsquare.org/briefs/" target="_blank" rel="noopener noreferrer">Civic Briefs</a>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <span className="sh-eyebrow">Elsewhere</span>
            <a href="https://aitownsquare.org" {...ext}>aitownsquare.org</a>
            <a href="https://www.computableauthority.com" {...ext}>computableauthority.com</a>
            <a href="https://www.nomosprotocol.com" {...ext}>nomosprotocol.com</a>
            <span>
              <a href="https://linkedin.com/company/safehavenai" {...ext}>LinkedIn</a>&nbsp;·&nbsp;<a href="https://x.com/AITownSquare" {...ext}>X</a>
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <span className="sh-eyebrow">SafeHaven</span>
            <span style={{ userSelect: "all", overflowWrap: "anywhere" }}>allan@safehavenai.world</span>
            <span>+974 5017 6561</span>
            <Link href="/about">About</Link>
            <Link href="/#join">Work with us</Link>
          </div>
        </div>

        <div className="sh-footer__base">
          <span>© 2026 SAFEHAVEN</span>
          <span>SAFEHAVEN LLC</span>
        </div>
      </div>
    </footer>
  );
}
