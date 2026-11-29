import React from "react";
import Link from "next/link";

type Variant = "gold" | "ink" | "line" | "line-d";

/** Pill button. Internal hrefs use next/link; anything else is a plain anchor. */
export function Button({
  href,
  variant = "gold",
  small = false,
  blockOnPhone = false,
  className = "",
  children,
}: {
  href: string;
  variant?: Variant;
  small?: boolean;
  blockOnPhone?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const cls = `sh-btn sh-btn--${variant}${small ? " sh-btn--sm" : ""}${blockOnPhone ? " sh-btn--block-phone" : ""} ${className}`;
  if (href.startsWith("/") || href.startsWith("#")) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <span className={`sh-eyebrow ${className}`}>{children}</span>;
}

/** A photograph, or a hatched frame naming the photograph still to supply.
 *  Stock photos carry no event caption, so they never pose as a real session. */
export function PhotoFrame({
  caption,
  className = "",
  style,
  children,
  src,
  alt = "",
  position = "center",
}: {
  caption: string;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  src?: string;
  alt?: string;
  position?: string;
}) {
  if (src)
    return (
      <div className={`sh-photo sh-photo--img ${className}`} style={style}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} loading="lazy" decoding="async" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: position }} />
        {children}
      </div>
    );
  return (
    <div className={`sh-photo ${className}`} style={style} role="img" aria-label={`Placeholder: ${caption}`}>
      <span className="sh-photo__cap">{caption}</span>
      {children}
    </div>
  );
}

export function Stat({
  n,
  suffix,
  plus = false,
  label,
  tag,
}: {
  n: string;
  suffix?: string;
  plus?: boolean;
  label: string;
  tag?: string;
}) {
  return (
    <div className="sh-stat">
      <span className="sh-stat__n">
        {n}
        {suffix && <small>{suffix}</small>}
        {plus && <small className="plus">+</small>}
      </span>
      <span className="sh-stat__l">{label}</span>
      {tag && <span className="sh-stat__tag">{tag}</span>}
    </div>
  );
}

/** One Readiness Index pillar: the pilot score as a bar, the illustrative
 *  global average as a tick. */
export function PillarBar({ label, value, avg }: { label: string; value: number; avg: number }) {
  return (
    <div className="sh-bar">
      <span>{label}</span>
      <span className="sh-bar__track" role="img" aria-label={`${label}: ${value} pilot, ${avg} illustrative average`}>
        <span className="sh-bar__fill" style={{ width: `${value}%` }} />
        <span className="sh-bar__avg" style={{ left: `${avg}%` }} />
      </span>
      <span className="sh-bar__v">
        {value} · {avg}
      </span>
    </div>
  );
}

export const ArrowR = () => <span aria-hidden="true">→</span>;

/** A mission, stated large: the opening promise of each part of SafeHaven. */
export function MissionBand({ label, mission, vision, tone = "paper" }: { label: string; mission: string; vision?: string; tone?: "paper" | "ink" }) {
  return (
    <section className={`sh-mission ${tone === "ink" ? "sh-ink sh-dark" : "sh-paper"}`} aria-label={label}>
      <div className="sh-wrap sh-mission__in">
        <span className="sh-eyebrow">{label}</span>
        <p className="sh-mission__text">{mission}</p>
        {vision && <p className="sh-mission__vision">{vision}</p>}
      </div>
    </section>
  );
}
