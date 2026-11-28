"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/ai-townsquare", label: "AI TownSquare" },
  { href: "/readiness", label: "Readiness Index" },
  { href: "/readiness-institute", label: "Institute" },
  { href: "/computable-authority", label: "Computable Authority" },
  { href: "/nomos-protocol", label: "NOMOS" },
  { href: "/about", label: "About" },
];

const Header = () => {
  const [open, setOpen] = React.useState(false);
  const pathname = usePathname();

  // Close the phone menu when the page changes.
  React.useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-50 bg-paper/90 backdrop-blur border-b border-[var(--line)]">
      <div className="sh-wrap flex items-center justify-between h-[68px]">
        <Link href="/" className="flex items-center" aria-label="SafeHaven, home">
          <Image
            src="/images/logo/SafeHaven_Logo_Black.png"
            alt="SafeHaven"
            width={863}
            height={616}
            priority
            className="h-14 w-auto"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-5 xl:gap-8" aria-label="Main">
          {NAV.map((item) => {
            const active = pathname === item.href || pathname?.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`text-[0.93rem] font-medium transition-colors ${
                  active ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Link href="/join" className="sh-btn sh-btn--ink !py-2.5 !px-5">
            Work with us
          </Link>
        </div>

        <button
          className="lg:hidden -mr-2 p-2 text-ink"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            {open ? (
              <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" d="M4 8h16M4 16h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" className="lg:hidden border-t border-[var(--line)] bg-paper" aria-label="Main">
          <div className="sh-wrap py-4 flex flex-col">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="py-3 font-serif text-2xl border-b border-[var(--line)]"
              >
                {item.label}
              </Link>
            ))}
            <Link href="/book" className="py-3 font-serif text-2xl border-b border-[var(--line)]">
              The Book
            </Link>
            <Link href="/join" className="sh-btn sh-btn--ink mt-5 justify-center">
              Work with us
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
