"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/sh/marks";

type Item = { href: string; label: string };

const MAIN: Item[] = [
  { href: "/nomos-protocol", label: "NOMOS" },
  { href: "/ai-townsquare", label: "AI TownSquare" },
  { href: "/readiness", label: "Readiness Index" },
  { href: "/readiness-institute", label: "Institute" },
  { href: "/computable-authority", label: "Computable Authority" },
  { href: "/about", label: "About" },
];

const TOWNSQUARE: Item[] = [
  { href: "#how", label: "How it works" },
  { href: "#dubai", label: "Dubai record" },
  { href: "#cities", label: "Cities" },
  { href: "#host", label: "Host one" },
];

/** One header, four treatments: over the home hero, paper on inner pages,
 *  ink on AI TownSquare (with its own section nav), and a quiet bar on the letter. */
export default function Header() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => setOpen(false), [pathname]);

  const isHome = pathname === "/";
  const isTS = pathname.startsWith("/ai-townsquare");
  const isLetter = pathname.startsWith("/letter");

  const tone = isHome ? "sh-header--over" : isTS ? "sh-header--dark" : "";
  const nav = isTS ? TOWNSQUARE : MAIN;
  const cta = isTS ? { href: "#host", label: "Apply for a seat", v: "sh-btn--gold" } : { href: "/join", label: "Work with us", v: "sh-btn--gold" };
  const dark = isHome || isTS;

  if (isLetter) {
    return (
      <header className="sh-header">
        <div className="sh-wrap sh-header__bar">
          <Link href="/" className="sh-header__brand" aria-label="SafeHaven, home">
            <Logo height={56} />
          </Link>
          <Link href="/" className="sh-a" style={{ fontSize: 15, color: "#fff" }}>
            ← SafeHaven
          </Link>
        </div>
      </header>
    );
  }

  return (
    <>
    <a href="#main" className="sh-skip">Skip to content</a>
    <header className={`sh-header ${tone}`}>
      <div className="sh-wrap sh-header__bar">
        <Link href="/" className="sh-header__brand" aria-label="SafeHaven, home">
          <Logo height={56} />
          {isTS && <span className="sh-header__sub">/ 01 · AI TOWNSQUARE</span>}
        </Link>

        <nav className="sh-header__nav" aria-label={isTS ? "AI TownSquare" : "Main"}>
          {nav.map((i) => (
            <Link key={i.href} href={i.href} aria-current={pathname === i.href ? "page" : undefined}>
              {i.label}
            </Link>
          ))}
        </nav>

        <Link href={cta.href} className={`sh-btn sh-btn--sm ${cta.v} sh-header__cta`}>
          {cta.label}
        </Link>

        <button
          className="sh-header__menu"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="sh-drawer"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            {open ? (
              <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.5" />
            ) : (
              <path d="M2 6h14M2 12h14" stroke="currentColor" strokeWidth="1.5" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="sh-drawer" className="sh-header__drawer" aria-label="Menu">
          <div className="sh-wrap" style={{ paddingBlock: "8px 24px" }}>
            {(isTS ? [...TOWNSQUARE, { href: "/", label: "SafeHaven home" }] : MAIN).map((i) => (
              <Link key={i.href} href={i.href} className="item" onClick={() => setOpen(false)}>
                {i.label}
              </Link>
            ))}
            <Link href={cta.href} className="sh-btn sh-btn--gold" style={{ width: "100%", marginTop: 20 }} onClick={() => setOpen(false)}>
              {cta.label}
            </Link>
          </div>
        </nav>
      )}
    </header>
    </>
  );
}
