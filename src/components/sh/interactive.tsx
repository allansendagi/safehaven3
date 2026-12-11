"use client";

import React from "react";
import Link from "next/link";
import { QuadrantMark } from "@/components/sh/marks";

const reduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ── Film: the original site's video, loaded only when asked for ───────── */
export function Film({ id, title, label }: { id: string; title: string; label: string }) {
  const [play, setPlay] = React.useState(false);
  return (
    <div className="sh-film">
      {play ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <>
          {/* A designed poster rather than YouTube's thumbnail, which for this
              video is a pillarboxed frame of an interviewee. */}
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 68% 38%, #2C5A40 0, #182D21 45%, #0E1C14 80%)" }} />
          <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
            <g className="sh-spin" fill="none" stroke="#FFFFFF" strokeOpacity=".2">
              <circle cx="1080" cy="400" r="500" />
              <circle cx="1092" cy="388" r="500" />
            </g>
            <circle cx="1080" cy="400" r="520" fill="none" stroke="#FFFFFF" strokeOpacity=".1" strokeDasharray="1 9" />
            <path d="M1080 -100 A500 500 0 0 1 1580 400" fill="none" stroke="#A9C7B4" strokeWidth="3" />
            <circle cx="1080" cy="-100" r="10" fill="#FFD60A" />
          </svg>
          <div className="sh-film__shade" />
          <button className="sh-film__play" onClick={() => setPlay(true)} aria-label={`Play the film: ${title}`}>
            <span className="sh-eyebrow" style={{ color: "#FFD60A" }}>{label}</span>
            <span className="sh-film__row">
              <span className="sh-film__btn">
                <svg width="18" height="20" viewBox="0 0 12 14" aria-hidden="true">
                  <path d="M1 1l10 6-10 6z" fill="#FFFFFF" />
                </svg>
              </span>
              <span className="sh-film__title">{title}</span>
            </span>
          </button>
        </>
      )}
    </div>
  );
}

/* ── The public record, as a carousel ─────────────────────────────────── */
export type RecordItem = {
  href: string;
  kind: string;
  date: string;
  title: string;
  media: "photo" | "q1" | "q2" | "q4" | "bars" | "seal";
  caption?: string;
  src?: string;
};

function RecordMedia({ item }: { item: RecordItem }) {
  const dark: React.CSSProperties = { background: "#182D21", display: "flex", alignItems: "center", justifyContent: "center" };
  if (item.media === "photo")
    return item.src ? (
      <div className="sh-card__media sh-photo" style={{ position: "relative" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.src} alt="" loading="lazy" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    ) : (
      <div className="sh-card__media sh-photo">
        <span className="sh-photo__cap">{item.caption}</span>
      </div>
    );
  if (item.media === "bars")
    return (
      <div className="sh-card__media" style={{ ...dark, alignItems: "flex-end", gap: 10, padding: "28px 28px 0" }}>
        {[72, 58, 65, 70, 82, 60].map((h, i) => (
          <span key={i} style={{ flex: 1, height: `${h}%`, background: "#A9C7B4" }} />
        ))}
      </div>
    );
  if (item.media === "seal")
    return (
      <div className="sh-card__media" style={dark}>
        <span style={{ fontSize: 12.5, fontWeight: 600, letterSpacing: ".12em", color: "#fff", border: "1px solid rgba(255,255,255,.35)", padding: "10px 14px", borderRadius: 4 }}>
          SEALED · VERIFIABLE
        </span>
      </div>
    );
  const q = item.media === "q1" ? 1 : item.media === "q2" ? 2 : 4;
  return (
    <div className="sh-card__media" style={dark}>
      <QuadrantMark q={q as 1 | 2 | 4} size={96} dark />
    </div>
  );
}

export function RecordCarousel({ items }: { items: RecordItem[] }) {
  const track = React.useRef<HTMLDivElement>(null);
  const [edge, setEdge] = React.useState({ start: true, end: false });

  const update = React.useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  }, []);
  React.useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const move = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(300, el.clientWidth * 0.8), behavior: reduced() ? "auto" : "smooth" });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
      <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
        <button className="sh-round" onClick={() => move(-1)} disabled={edge.start} aria-label="Previous items" aria-controls="sh-record-track">
          ←
        </button>
        <button className="sh-round" onClick={() => move(1)} disabled={edge.end} aria-label="Next items" aria-controls="sh-record-track">
          →
        </button>
      </div>
      <div className="sh-track" id="sh-record-track" ref={track} onScroll={update} role="list" aria-label="The public record">
        {items.map((it) => (
          <Link key={it.title} href={it.href} className="sh-card" role="listitem">
            <RecordMedia item={it} />
            <span className="sh-card__kind">
              {it.kind} <span style={{ color: "#5E6B63" }}>/ {it.date}</span>
            </span>
            <span className="sh-card__title">{it.title}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

/* ── Who it's for: list, content, numbers (an accessible tablist) ──────── */
export type Audience = {
  id: string;
  label: string;
  title: string;
  body: string;
  points: { lead: string; text: string }[];
  cta: { href: string; label: string };
  photo: string;
};

export function AudienceTabs({
  items,
  stats,
}: {
  items: Audience[];
  stats: { n: string; label: string; tag?: string }[];
}) {
  const [cur, setCur] = React.useState(0);
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const a = items[cur];

  const onKey = (e: React.KeyboardEvent, i: number) => {
    let n = -1;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") n = (i + 1) % items.length;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") n = (i - 1 + items.length) % items.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = items.length - 1;
    if (n < 0) return;
    e.preventDefault();
    setCur(n);
    refs.current[n]?.focus();
  };

  return (
    <div className="sh-for">
      <div role="tablist" aria-label="Who it's for" aria-orientation="vertical" className="sh-for__list">
        {items.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={i === cur}
            aria-controls={`panel-${t.id}`}
            tabIndex={i === cur ? 0 : -1}
            className="sh-for__tab"
            onClick={() => setCur(i)}
            onKeyDown={(e) => onKey(e, i)}
          >
            {t.label}
            <span className="pm" aria-hidden="true">{i === cur ? "–" : "+"}</span>
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`panel-${a.id}`} aria-labelledby={`tab-${a.id}`} tabIndex={0} style={{ display: "flex", flexDirection: "column", gap: 22, minWidth: 0, outlineOffset: 8 }}>
        <h3 style={{ margin: 0, fontSize: "clamp(24px,2.4vw,32px)", fontWeight: 500, lineHeight: 1.15, letterSpacing: "-.025em" }}>{a.title}</h3>
        <p className="sh-text" style={{ fontSize: 15.5 }}>{a.body}</p>
        <ul className="sh-points">
          {a.points.map((p) => (
            <li key={p.lead}>
              <b>{p.lead}</b> {p.text}
            </li>
          ))}
        </ul>
        <Link href={a.cta.href} className="sh-btn sh-btn--gold sh-btn--sm" style={{ alignSelf: "flex-start" }}>
          {a.cta.label}
        </Link>
      </div>

      <div className="sh-for__stats">
        {stats.map((s) => (
          <div key={s.label} className="sh-for__stat">
            <b>{s.n}</b>
            <span>{s.label}</span>
            {s.tag && <em>{s.tag}</em>}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Newsletter: posts to the existing /api/newsletter ─────────────────── */
export function NewsletterForm({ id = "nl" }: { id?: string }) {
  const [email, setEmail] = React.useState("");
  const [state, setState] = React.useState<{ kind: "idle" | "busy" | "ok" | "err"; msg?: string }>({ kind: "idle" });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState({ kind: "busy" });
    try {
      const r = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || "Could not subscribe just now. Please try again later.");
      setState({ kind: "ok", msg: j.message || "Subscribed." });
      setEmail("");
    } catch (err) {
      setState({ kind: "err", msg: (err as Error).message });
    }
  };

  return (
    <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 440 }}>
      <label htmlFor={id} className="sr-only">
        Email address
      </label>
      <input id={id} type="email" required className="sh-input" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <button className="sh-btn sh-btn--gold sh-btn--sm" style={{ alignSelf: "flex-start" }} disabled={state.kind === "busy"}>
        {state.kind === "busy" ? "Subscribing…" : "Subscribe"}
      </button>
      <p className="sh-note" role="status" aria-live="polite" style={{ margin: 0, color: state.kind === "err" ? "#B42318" : "#3A4A40", minHeight: "1.5em" }}>
        {state.msg}
      </p>
    </form>
  );
}

/* ── AI TownSquare: apply for a seat / host, via the existing /api/contact ─ */
export function ApplyForm() {
  const [kind, setKind] = React.useState<"seat" | "host">("seat");
  const [state, setState] = React.useState<{ kind: "idle" | "busy" | "ok" | "err"; msg?: string }>({ kind: "idle" });

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const name = String(f.get("name") || "").trim();
    const [firstName, ...rest] = name.split(/\s+/);
    setState({ kind: "busy" });
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          lastName: rest.join(" ") || "-",
          email: f.get("email"),
          organization: "",
          subject: kind === "seat" ? "AI TownSquare: apply for a seat" : "AI TownSquare: host in my city",
          message: String(f.get("about") || ""),
          newsletter: false,
        }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || "Could not send just now. Please write to allan@safehavenai.world or bassel@nomosprotocol.com.");
      setState({ kind: "ok", msg: "Thank you. We'll be in touch." });
      form.reset();
    } catch (err) {
      setState({ kind: "err", msg: (err as Error).message });
    }
  };

  return (
    <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div role="radiogroup" aria-label="I want to" style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <label className="sh-choice">
          <input type="radio" name="kind" checked={kind === "seat"} onChange={() => setKind("seat")} />
          Apply for a seat
        </label>
        <label className="sh-choice">
          <input type="radio" name="kind" checked={kind === "host"} onChange={() => setKind("host")} />
          Host in my city
        </label>
      </div>
      <label className="sh-field">
        Name
        <input name="name" required autoComplete="name" />
      </label>
      <label className="sh-field">
        Email
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label className="sh-field">
        City and what you do
        <input name="about" required />
      </label>
      <button className="sh-btn sh-btn--gold" style={{ alignSelf: "flex-start" }} disabled={state.kind === "busy"}>
        {state.kind === "busy" ? "Sending…" : "Send"}
      </button>
      <p className="sh-note" role="status" aria-live="polite" style={{ margin: 0, color: state.kind === "err" ? "#B42318" : "#3A4A40", minHeight: "1.5em" }}>
        {state.msg}
      </p>
    </form>
  );
}
