"use client";

import React from "react";
import Link from "next/link";
import { Logo } from "@/components/sh/marks";

type L = { label: string; href: string };

const COLUMNS: { title: string; links: L[] }[] = [
  {
    title: "Our work",
    links: [
      { label: "NOMOS", href: "/nomos-protocol" },
      { label: "AI TownSquare", href: "/ai-townsquare" },
      { label: "Societal Readiness Index", href: "/readiness" },
      { label: "Readiness Institute", href: "/readiness-institute" },
      { label: "Computable Authority", href: "/computable-authority" },
    ],
  },
  {
    title: "Research",
    links: [
      { label: "Research library", href: "https://www.computableauthority.com/research" },
      { label: "Civic Briefs", href: "https://www.aitownsquare.org/briefs/" },
      { label: "Towards Societal Readiness", href: "/readiness/white-paper" },
      { label: "The Self-Correcting Future", href: "/book" },
    ],
  },
  {
    title: "Sites",
    links: [
      { label: "nomosprotocol.com", href: "https://www.nomosprotocol.com" },
      { label: "computableauthority.com", href: "https://www.computableauthority.com" },
      { label: "aitownsquare.org", href: "https://www.aitownsquare.org" },
    ],
  },
  {
    title: "SafeHaven",
    links: [
      { label: "About", href: "/about" },
      { label: "Work with us", href: "/join" },
      { label: "Host an AI TownSquare", href: "/ai-townsquare#host" },
    ],
  },
];

const SOCIAL = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/safehavenai",
    d: "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z",
  },
  {
    label: "X",
    href: "https://x.com/AITownSquare",
    d: "M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.64 7.58H.48l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93zm-1.29 19.5h2.04L6.48 3.24H4.3l13.31 17.41z",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@AITownSquare",
    d: "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z",
  },
];

const EMAILS = ["allan@safehavenai.world", "bassel@nomosprotocol.com"];

function FooterLink({ l }: { l: L }) {
  if (l.href.startsWith("http"))
    return (
      <a href={l.href} target="_blank" rel="noopener noreferrer" className="sh-f__link">
        {l.label}
        <svg className="sh-f__ext" width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
          <path d="M3 1h6v6M9 1 1 9" fill="none" stroke="currentColor" strokeWidth="1.3" />
        </svg>
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  return (
    <Link href={l.href} className="sh-f__link">
      {l.label}
    </Link>
  );
}

function Subscribe() {
  const [email, setEmail] = React.useState("");
  const [state, setState] = React.useState<{ kind: "idle" | "busy" | "ok" | "err"; msg?: string }>({ kind: "idle" });
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState({ kind: "busy" });
    try {
      const r = await fetch("/api/newsletter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || "Could not subscribe just now. Please try again later.");
      setState({ kind: "ok", msg: j.message || "Subscribed. Thank you." });
      setEmail("");
    } catch (err) {
      setState({ kind: "err", msg: (err as Error).message });
    }
  };
  return (
    <form onSubmit={submit} className="sh-f__form" aria-label="Newsletter">
      <label htmlFor="footer-email" className="sr-only">Email address</label>
      <input id="footer-email" type="email" required autoComplete="email" placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <button type="submit" disabled={state.kind === "busy"}>{state.kind === "busy" ? "Subscribing…" : "Subscribe"}</button>
      <p role="status" aria-live="polite" className={`sh-f__status${state.kind === "err" ? " err" : ""}`}>{state.msg}</p>
    </form>
  );
}

export default function Footer() {
  const [copied, setCopied] = React.useState<string | null>(null);
  const copy = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(email);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      /* the address stays visible and selectable */
    }
  };
  const toTop = () =>
    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });

  return (
    <footer className="sh-f">
      <div className="sh-wrap">
        <div className="sh-f__top">
          <p className="sh-f__mission">
            Preparing civilisation for the advent of artificial intelligence <span>and superintelligence.</span>
          </p>
          <div className="sh-f__news">
            <span className="sh-f__kicker">The Readiness Institute newsletter</span>
            <p>Research, Civic Briefs and Index results, as they are published.</p>
            <Subscribe />
          </div>
        </div>

        <div className="sh-f__grid">
          {COLUMNS.map((c) => (
            <nav key={c.title} aria-label={c.title} className="sh-f__col">
              <span className="sh-f__kicker">{c.title}</span>
              <ul>
                {c.links.map((l) => (
                  <li key={l.label}>
                    <FooterLink l={l} />
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="sh-f__col sh-f__contact">
            <span className="sh-f__kicker">Contact</span>
            {EMAILS.map((email) => (
              <button key={email} type="button" className="sh-f__email" onClick={() => copy(email)} aria-label={`Copy email address ${email}`}>
                <span>{email}</span>
                <span className="sh-f__copy" aria-hidden="true">{copied === email ? "Copied" : "Copy"}</span>
              </button>
            ))}
            <span className="sh-f__plain">+974 5017 6561</span>
            <div className="sh-f__social">
              {SOCIAL.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`SafeHaven on ${s.label}`}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="currentColor" d={s.d} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="sh-f__sig" aria-hidden="true">
          <Logo height={260} vector />
        </div>

        <div className="sh-f__base">
          <span>© {new Date().getFullYear()} SafeHaven LLC</span>
          <span className="sh-f__tag">Civic infrastructure for the Intelligence Age</span>
          <button type="button" onClick={toTop} className="sh-f__top-btn">
            Back to top
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
              <path d="M6 10V2M2 6l4-4 4 4" fill="none" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}
