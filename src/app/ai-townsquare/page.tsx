import type { Metadata } from "next";
import { Button, Eyebrow, PhotoFrame, Stat, MissionBand } from "@/components/sh/ui";
import { ApplyForm } from "@/components/sh/interactive";

export const metadata: Metadata = {
  alternates: { canonical: "/ai-townsquare" },
  title: "AI TownSquare",
  description:
    "Twenty-five people, one question, sixty minutes: AI TownSquare turns civic dialogue on AI into a public Civic Brief within 48 hours.",
};

/* Phase timings from aitownsquare.org/protocol. */
const MINUTES = [5, 7, 6, 17, 10, 10, 5];
const PHASES: [string, string][] = [
  ["Prime", "The question, and the facts everyone needs to begin from the same place."],
  ["Complicate", "The case against the easy answer."],
  ["Position", "Each person says where they stand, before discussion sways them."],
  ["Breakout", "Small groups, mixed on purpose, work the hardest part."],
  ["Shareback", "Each group reports to the room, disagreements included."],
  ["Synthesize", "What the room agrees on, and what it doesn't."],
  ["Capture", "Recorded for the Civic Brief, published within 48 hours."],
];

export default function AITownSquarePage() {
  return (
    <main className="sh-ink">
      {/* ── hero photo ───────────────────────────────────── */}
      <PhotoFrame caption="" src="/images/difc-dubai.webp" alt="The Dubai International Financial Centre, venue of the Dubai node" position="center 35%" style={{ minHeight: "clamp(560px, 82vh, 780px)", display: "flex" }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(0deg,rgba(18,35,26,.96) 6%,rgba(18,35,26,.2) 60%,rgba(18,35,26,.5))" }} />
        <div className="sh-wrap sh-dark" style={{ position: "relative", width: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 26, paddingBottom: "clamp(40px,6vw,72px)", paddingTop: 120 }}>
          <Eyebrow className="sh-in">01 · Dialogue</Eyebrow>
          <h1 className="sh-display sh-in sh-in--1" style={{ fontSize: "clamp(44px,7vw,104px)", lineHeight: 1, maxWidth: 1080 }}>
            Give society a place <span className="sh-g">to think together.</span>
          </h1>
          <p className="sh-lede sh-in sh-in--2" style={{ maxWidth: 640 }}>
            AI TownSquare brings twenty-five people from across a society into one room for one hour, on one question. What they conclude is published within two days, in their words, for anyone to read.
          </p>
        </div>
      </PhotoFrame>

      {/* ── numbers ──────────────────────────────────────── */}
      <section className="sh-wrap" style={{ paddingBlock: "clamp(48px,6vw,72px) clamp(56px,8vw,96px)" }}>
        <div className="sh-stats sh-stats--lg">
          <Stat n="25" label="people, chosen so no one group fills the room" />
          <Stat n="60" label="minutes, so it fits a working day" />
          <Stat n="7" label="phases, identical in every city, so cities can be compared" />
          <Stat n="48" suffix="h" label="to a public Civic Brief, numbered and permanent" />
        </div>
      </section>

      <MissionBand label="The mission" mission="To bridge the gap between AI advancement and societal readiness." />

      {/* ── how: seven phases on a ring ──────────────────── */}
      <section id="how" className="sh-paper sh-pad" style={{ scrollMarginTop: 72 }}>
        <div className="sh-wrap" style={{ display: "flex", flexWrap: "wrap", gap: 64, alignItems: "center" }}>
          <div style={{ flex: "1 1 400px", minWidth: 0, display: "flex", justifyContent: "center" }}>
            <svg className="sh-chart" viewBox="-75 10 670 490" width="100%" style={{ maxWidth: 500 }} role="img" aria-label="The seven phases of an AI TownSquare arranged around a ring: Prime, Complicate, Position, Breakout, Shareback, Synthesize, Capture">
              <circle cx="260" cy="260" r="190" fill="none" stroke="#182D21" strokeOpacity=".3" />
              <circle cx="264" cy="255" r="190" fill="none" stroke="#182D21" strokeOpacity=".18" />
              <path d="M260 70 A190 190 0 0 1 408 141" fill="none" stroke="#FFD60A" strokeWidth="4" />
              <g fontSize="20" fill="#182D21">
                <circle cx="260" cy="70" r="7" fill="#182D21" />
                <text className="serif" x="260" y="44" textAnchor="middle">1 · Prime</text>
                <circle cx="408" cy="141" r="6" fill="#F1EDE8" stroke="#182D21" strokeWidth="1.5" />
                <text className="serif" x="424" y="134">2 · Complicate</text>
                <circle cx="445" cy="302" r="6" fill="#F1EDE8" stroke="#182D21" strokeWidth="1.5" />
                <text className="serif" x="462" y="308">3 · Position</text>
                <circle cx="342" cy="431" r="6" fill="#F1EDE8" stroke="#182D21" strokeWidth="1.5" />
                <text className="serif" x="352" y="466">4 · Breakout</text>
                <circle cx="178" cy="431" r="6" fill="#F1EDE8" stroke="#182D21" strokeWidth="1.5" />
                <text className="serif" x="168" y="466" textAnchor="end">5 · Shareback</text>
                <circle cx="75" cy="302" r="6" fill="#F1EDE8" stroke="#182D21" strokeWidth="1.5" />
                <text className="serif" x="58" y="308" textAnchor="end">6 · Synthesize</text>
                <circle cx="112" cy="141" r="6" fill="#F1EDE8" stroke="#182D21" strokeWidth="1.5" />
                <text className="serif" x="96" y="134" textAnchor="end">7 · Capture</text>
              </g>
              <text className="serif" x="260" y="252" textAnchor="middle" fontWeight="500" fontSize="30" fill="#182D21">One question</text>
              <text className="mono" x="260" y="284" textAnchor="middle" fontSize="12" fill="#5E6B63" letterSpacing="1.4">60 MINUTES</text>
            </svg>
          </div>
          <div style={{ flex: "1 1 500px", minWidth: 0, display: "flex", flexDirection: "column", gap: 24 }}>
            <Eyebrow>How it works</Eyebrow>
            <h2 className="sh-h2" style={{ fontSize: "clamp(32px,4vw,54px)" }}>The same seven phases, in every city.</h2>
            <div>
              {PHASES.map(([name, text], i) => (
                <div key={name} className="sh-ph">
                  <span className="sh-mono" style={{ fontSize: 13, color: "#5E6B63" }}>{i + 1}</span>
                  <span className="sh-serif" style={{ fontSize: 22 }}>{name}</span>
                  <span style={{ fontSize: 15, color: "#3A4A40", lineHeight: 1.55 }}>{text}</span>
                  <span className="sh-mono" style={{ fontSize: 12, color: "#5E6B63", textAlign: "right" }} >{MINUTES[i]} MIN</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Dubai record ─────────────────────────────────── */}
      <section id="dubai" className="sh-wrap sh-pad sh-dark" style={{ display: "flex", flexDirection: "column", gap: 48, scrollMarginTop: 72 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 28, flexWrap: "wrap" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 760 }}>
            <Eyebrow>The record · CB-DXB-001</Eyebrow>
            <h2 className="sh-h2">
              Dubai, 3 April 2026. <span className="sh-g">AI and the future of work.</span>
            </h2>
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Button href="https://www.aitownsquare.org/briefs/CB-DXB-001/" blockOnPhone>Read the Civic Brief →</Button>
            <Button href="https://www.youtube.com/watch?v=dW4XoVqgIXU" variant="line-d" blockOnPhone>Watch the dialogue</Button>
          </div>
        </div>
        <div className="sh-ts-grid">
          <PhotoFrame caption="" src="https://images.unsplash.com/photo-1632835223280-8ef429ec3eba?w=1600&q=70&auto=format&fit=crop" alt="A small group in discussion around a table" style={{ minHeight: 320 }} />
          <div style={{ display: "grid", gridTemplateRows: "1fr 1fr", gap: 20 }}>
            <PhotoFrame caption="" src="https://images.unsplash.com/photo-1769798643237-8642a3fbe5bc?w=1600&q=70&auto=format&fit=crop" alt="" className="sh-photo--mono" style={{ minHeight: 200 }} />
            <PhotoFrame caption="" src="/images/ai-townsquare-dubai.jpg" alt="Participants seated in a circle during the AI TownSquare dialogue at DIFC, Dubai" position="58% center" style={{ minHeight: 200 }} />
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(320px,100%),1fr))", gap: 40, paddingTop: 12 }}>
          <blockquote style={{ margin: 0, display: "flex", flexDirection: "column", gap: 14, borderTop: "1px solid rgba(245,242,234,.3)", paddingTop: 22 }}>
            <p className="sh-serif" style={{ margin: 0, fontSize: "clamp(24px,2.4vw,30px)", fontWeight: 500, lineHeight: 1.3 }}>
              “The question isn&apos;t whether AI takes jobs. It&apos;s whether we&apos;ve prepared workers for what comes next.”
            </p>
            <span className="sh-label">PARTICIPANT · DUBAI</span>
          </blockquote>
          <div style={{ display: "flex", flexDirection: "column", gap: 14, borderTop: "1px solid rgba(245,242,234,.3)", paddingTop: 22 }}>
            <span className="sh-label">WHAT THE ROOM CONCLUDED</span>
            <ol className="sh-findings">
              <li><b>Accountability cannot be automated.</b> Every AI decision must trace back to a named person or institution with legal standing: documented decision trails and mandatory appeal, not oversight in principle.</li>
              <li><b>The upskilling paradox.</b> Fiduciary logic and civic logic give opposite answers on who pays for workforce transition, and no institution yet assigns those costs.</li>
              <li><b>AI is reshaping cognition, not just employment.</b> The readiness gap is not only institutional; it is in how people judge, decide and take responsibility.</li>
            </ol>
            <span style={{ fontSize: 14.5, color: "#9AA8A0" }}>Held at DIFC with partners and recognised by Lord Darzi (WISH) and Dr. Jagat Narula.</span>
          </div>
        </div>
      </section>

      {/* ── cities ───────────────────────────────────────── */}
      <section id="cities" className="sh-ink-2 sh-pad" style={{ scrollMarginTop: 72 }}>
        <div className="sh-wrap" style={{ display: "flex", flexDirection: "column", gap: 44 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <Eyebrow>Cities</Eyebrow>
            <h2 className="sh-h2 sh-h2--sm">Global in voice. Local in presence. Civic by design.</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(190px,100%),1fr))", gap: "28px 24px" }}>
            <div style={{ borderTop: "2px solid #A9C7B4", paddingTop: 18, display: "flex", flexDirection: "column", gap: 8 }}>
              <span className="sh-serif" style={{ fontSize: 30 }}>Doha</span>
              <span className="sh-label">19 SEPT 2024 · CONVENED</span>
              <span style={{ fontSize: 14.5, color: "#D4DAD6" }}>150+ registered for the first gathering</span>
            </div>
            <div style={{ borderTop: "2px solid #FFD60A", paddingTop: 18, display: "flex", flexDirection: "column", gap: 8 }}>
              <span className="sh-serif" style={{ fontSize: 30 }}>Dubai</span>
              <span className="sh-label" style={{ color: "#FFD60A" }}>3 APR 2026 · BRIEF PUBLISHED</span>
              <span style={{ fontSize: 14.5, color: "#D4DAD6" }}>CB-DXB-001</span>
            </div>
            {["Singapore", "London", "New York"].map((c) => (
              <div key={c} style={{ borderTop: "1px dashed rgba(245,242,234,.5)", paddingTop: 18, display: "flex", flexDirection: "column", gap: 8 }}>
                <span className="sh-serif" style={{ fontSize: 30 }}>{c}</span>
                <span className="sh-label">2027 · PLANNED</span>
              </div>
            ))}
          </div>
          <p style={{ margin: 0, fontSize: 15, color: "#9AA8A0", maxWidth: 760 }}>
            The running series is <em>The Questions We Must Answer</em>. Its first: what should we still do ourselves?
          </p>
        </div>
      </section>

      {/* ── host / apply ─────────────────────────────────── */}
      <section id="host" className="sh-paper sh-pad" style={{ scrollMarginTop: 72 }}>
        <div className="sh-wrap" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(420px,100%),1fr))", gap: 56 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <Eyebrow>Take part</Eyebrow>
            <h2 className="sh-h2" style={{ fontSize: "clamp(32px,4vw,54px)" }}>Take a seat, or bring the room to your city.</h2>
            <p className="sh-text" style={{ fontSize: 17, maxWidth: 500 }}>
              Seats are given so that no one group fills the room. Hosts get the full protocol, facilitation and the Civic Brief, and the city&apos;s results join the Readiness Index.
            </p>
          </div>
          <ApplyForm />
        </div>
      </section>
    </main>
  );
}
