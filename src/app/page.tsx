import type { Metadata } from "next";
import Link from "next/link";
import { Button, Eyebrow, PhotoFrame, PillarBar } from "@/components/sh/ui";
import { RingMark } from "@/components/sh/marks";
import { LoopExplorer, type LoopPart } from "@/components/sh/loop-explorer";
import { Film, RecordCarousel, AudienceTabs, NewsletterForm, type RecordItem, type Audience } from "@/components/sh/interactive";

/* Homepage: the mission, NOMOS, The Self-Correcting Future, the research,
   the audiences, the public record and the evidence. */


export const metadata: Metadata = { alternates: { canonical: "/" } };

const RECORD: RecordItem[] = [
  { href: "https://www.aitownsquare.org/briefs/CB-DXB-001/", kind: "Civic Brief", date: "5 Apr 2026", title: "CB-DXB-001: what AI means for employment, from the room at DIFC", media: "photo", src: "/images/difc-dubai.webp" },
  { href: "https://www.computableauthority.com/research/seal-the-decision-not-the-document", kind: "Research", date: "Nov 2026", title: "Seal the Decision, Not the Document. Computable Authority, Part IV", media: "q4" },
  { href: "#index", kind: "Readiness Index", date: "2026", title: "Dubai and the UAE, the first scored cohort: a pilot baseline of 67", media: "bars" },
  { href: "https://www.nomosprotocol.com/exchange", kind: "NOMOS", date: "Exchange", title: "The EU AI Act, published as authority any system can be held to", media: "seal" },
  { href: "https://www.aitownsquare.org/doha/", kind: "AI TownSquare", date: "19 Sept 2024", title: "Doha convenes the first AI TownSquare: 150+ registered", media: "q1" },
];

const RESEARCH = [
  { id: "R-25", date: "17 Nov 2026", kind: "Briefing", title: "Resolution: A Public Record of Which Law Governs an Automated Act", line: "Moves the decision of which laws apply from the party being checked to a signed public record kept by the authorities themselves.", href: "https://www.computableauthority.com/research/resolution-a-briefing-for-regulators" },
  { id: "R-21", date: "12 Nov 2026", kind: "Paper", title: "Seal the Decision, Not the Document", line: "Custody is not authorization: officer indifference, so a valid seal implies the institution's own procedure authorized it.", href: "https://www.computableauthority.com/research/seal-the-decision-not-the-document" },
  { id: "R-20", date: "12 Nov 2026", kind: "Paper", title: "Resolve the Law, Not the Catalogue", line: "Choice-of-law indifference: the complete set of authorities an act must satisfy, computed from sources the carrier does not choose.", href: "https://www.computableauthority.com/research/resolve-the-law-not-the-catalogue" },
  { id: "R-18", date: "13 Oct 2026", kind: "Position Paper", title: "What Remains Human", line: "The Issuer, the Escalation Target and the Sovereign: the three roles that keep authority human at machine speed.", href: "https://www.computableauthority.com/research/what-remains-human" },
];

const NOMOS = [
  { k: "01 · Seal", t: "Policy becomes authority", d: "An institution's written policy is compiled, reviewed and sealed into a versioned authority with its own key.", code: "" },
  { k: "02 · Check", t: "One question, computed", d: "AUTHORIZED, DENIED or ESCALATED: computed from the sealed rules and the facts, never written by a model.", code: "nomos.can(action, facts)" },
  { k: "03 · Carry", t: "An Act travels with its proof", d: "One exact action, bound to the rules, the facts and the approvals it needs, carried to a system that has never met the agent.", code: "act() → accept()" },
  { k: "04 · Publish", t: "Law any system can be held to", d: "The Exchange publishes regulation as authority: the EU AI Act first, ready for any agent or system to check against.", code: "" },
];


const PARTS: LoopPart[] = [
  {
    id: "hear", n: "01", kind: "Dialogue", name: "AI TownSquare", line: "Give society a place to think together.",
    body: "Twenty-five people from across a society, one question, sixty minutes, and a public Civic Brief within 48 hours. First convened in Doha in 2024; most recently at DIFC, Dubai.",
    built: [
      { name: "The AI TownSquare protocol", note: "Seven phases, the same in every city: Prime, Complicate, Position, Breakout, Shareback, Synthesize, Capture.", href: "/ai-townsquare" },
      { name: "Civic Briefs", note: "What the room concluded, in its own words. Numbered and permanent, starting with CB-DXB-001.", href: "https://www.aitownsquare.org/briefs/" },
      { name: "aitownsquare.org", note: "The series, the cities and how to take a seat.", href: "https://aitownsquare.org" },
    ],
    evidence: [
      { n: "25", label: "people in every room" },
      { n: "48h", label: "to a public Civic Brief" },
      { n: "2", label: "cities convened, Doha and Dubai; three more planned for 2027" },
    ],
  },
  {
    id: "measure", n: "02", kind: "Measurement", name: "Societal Readiness Index", line: "Know where we stand.",
    body: "Six pillars of a society's capacity to adapt to AI, scored from policy and infrastructure data and from what citizens say in the room. Good indices already exist, and none of them ask the public. This one does.",
    built: [
      { name: "The Index", note: "Governance agility, citizen empowerment, ethical infrastructure, economic adaptability, technological infrastructure, inclusive foresight.", href: "/readiness" },
      { name: "The manifesto", note: "Societal Readiness as a discipline, and the method behind the scores.", href: "/readiness/white-paper" },
    ],
    evidence: [
      { n: "6", label: "pillars, citizen voice included" },
      { n: "67", label: "Dubai and the UAE, out of 100", tag: "PILOT BASELINE" },
      { n: "1st", label: "scored cohort: Dubai and the UAE" },
    ],
  },
  {
    id: "act", n: "03", kind: "Action", name: "Readiness Institute", line: "Close the gaps, then measure again.",
    body: "Research and programmes aimed at the weakest pillars the Index finds, in healthcare, finance, government and education. Its work is judged the way it begins: by measuring again.",
    built: [
      { name: "Institute programmes", note: "Readiness reviews and programmes for institutions adopting AI.", href: "/readiness-institute" },
      { name: "The 40-day syllabus", note: "Computable Authority taught openly, in six modules.", href: "https://www.computableauthority.com" },
      { name: "The Self-Correcting Future", note: "The book: prepared acceleration, and the framework this site is built on.", href: "/book" },
    ],
    evidence: [
      { n: "4", label: "focus sectors: healthcare, finance, government, education" },
      { n: "40", label: "days, six modules, published openly" },
    ],
  },
  {
    id: "bind", n: "04", kind: "Authority", name: "Computable Authority", line: "Authorize the act, not the agent.",
    body: "The discipline of making institutional authority executable by machines and verifiable by anyone who did not write it. NOMOS, its protocol, makes what a society decides hold where machines act.",
    built: [
      { name: "NOMOS", note: "Every agent action checked against signed institutional authority.", href: "#nomos" },
      { name: "The NOMOS Exchange", note: "The EU AI Act, published as authority any system can be held to.", href: "https://www.nomosprotocol.com/exchange/eu-ai-act" },
      { name: "The research series", note: "25 entries, from the equation to the proofs.", href: "https://www.computableauthority.com/research" },
      { name: "Open specifications", note: "NOMOS-SPEC-004 to 008 on GitHub; the verifier and SDK on npm.", href: "https://github.com/nomos-spec/spec" },
    ],
    evidence: [
      { n: "186", label: "rules: the EU AI Act, compiled" },
      { n: "11", label: "gaps found by our own proofs, all closed" },
      { n: "~1 ms", label: "to verify an Act, offline" },
    ],
  },
];

const PILLARS: [string, number, number][] = [
  ["Governance Agility", 72, 45],
  ["Citizen Empowerment", 58, 38],
  ["Ethical Infrastructure", 65, 42],
  ["Economic Adaptability", 70, 50],
  ["Technological Infrastructure", 82, 55],
  ["Inclusive Foresight", 60, 35],
];

const AUDIENCES: Audience[] = [
  {
    id: "cities", label: "Cities & regulators",
    title: "Host an AI TownSquare, benchmark readiness, or publish your rules as authority.",
    body: "SafeHaven helps public institutions hear their citizens, measure how ready their society is, and make policy binding on the AI systems that act within their jurisdiction.",
    points: [
      { lead: "Host an AI TownSquare:", text: "twenty-five citizens, one question, sixty minutes, and a public Civic Brief within 48 hours." },
      { lead: "Benchmark with the Index:", text: "six pillars, scored from policy and infrastructure data and from what citizens say in the room, with the method published beside the numbers." },
      { lead: "Act on the gaps:", text: "Readiness Institute programmes aimed at the weakest pillars, then measured again." },
      { lead: "Publish your rules as authority:", text: "Computable Authority makes regulation executable by machines and verifiable by anyone who did not write it." },
    ],
    cta: { href: "/join", label: "Talk to us" },
    photo: "",
  },
  {
    id: "institutions", label: "Institutions",
    title: "Find where you are unready, and make your policies enforceable where your systems act.",
    body: "For hospitals, banks, ministries and schools adopting AI: find where you are unready, hear the people your systems affect, and turn policy into authority your systems can be checked against.",
    points: [
      { lead: "Find where you are unready:", text: "a readiness review of your organisation, built on the Index's pillars." },
      { lead: "Hear the people your systems affect:", text: "a private TownSquare for staff, patients, customers or students." },
      { lead: "Policy as verifiable authority:", text: "your rules sealed with NOMOS, enforceable in the systems that act on them." },
      { lead: "Four focus sectors:", text: "healthcare, finance and banking, government, and education." },
    ],
    cta: { href: "/join", label: "Book a readiness review" },
    photo: "",
  },
  {
    id: "citizens", label: "Citizens & researchers",
    title: "Take a seat in the dialogue, contribute to the Index, or work with the Institute.",
    body: "The people who live with AI are rarely asked about it. AI TownSquare gives them a seat, and the loop makes sure what they say is measured and acted on. Every brief is numbered and permanent, and every score carries its method.",
    points: [
      { lead: "Apply for a seat:", text: "seats are given so that no one group fills the room." },
      { lead: "Read what your city concluded:", text: "every Civic Brief is public, in participants' own words, and comparable across cities." },
      { lead: "Contribute to the Index:", text: "its indicators and method are open to scrutiny, limits included." },
      { lead: "Work with the Institute:", text: "joint research on the pillars where societies lag, and the Computable Authority series, now at Part IV." },
    ],
    cta: { href: "/ai-townsquare#host", label: "Apply for a seat" },
    photo: "",
  },
];

const Ticks = () => (
  <span className="sh-mark" aria-hidden="true">
    <RingMark size={34} stroke={1.3} />
  </span>
);

export default function Home() {
  return (
    <main>
      {/* ── Hero: the mission ───────────────────────────────── */}
      <section className="sh-hero sh-dark" aria-labelledby="mission">
        <div className="sh-wrap sh-hero__body">
          <a href="https://www.computableauthority.com/research/resolution-a-briefing-for-regulators" target="_blank" rel="noopener noreferrer" className="sh-announce sh-in">
            <span className="sh-announce__tag">New research</span>
            <span className="sh-announce__long">R-25 · Resolution: a public record of which law governs an automated act</span>
            <span className="sh-announce__short">R-25 · Resolution</span>
            <span aria-hidden="true">→</span>
          </a>
          <Eyebrow className="sh-in">SafeHaven · Civic infrastructure for the Intelligence Age</Eyebrow>
          <h1 id="mission" className="sh-display sh-hero__title sh-in sh-in--1">
            Preparing civilisation for the advent of artificial intelligence and superintelligence.
          </h1>
          <p className="sh-hero__sub sh-in sh-in--2">
            AI advances exponentially. Human systems adapt linearly. We build the loop that closes the gap.
          </p>
          <div className="sh-in sh-in--3" style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
            <Button href="#nomos">Explore NOMOS</Button>
            <Button href="#research" variant="line-d">Read the latest research</Button>
          </div>
          <svg className="sh-hero__object" viewBox="0 0 600 600" aria-hidden="true">
            <defs>
              <radialGradient id="hg">
                <stop offset="0" stopColor="#A9C7B4" stopOpacity=".28" />
                <stop offset="1" stopColor="#A9C7B4" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle className="sh-halo" cx="300" cy="300" r="250" fill="url(#hg)" />
            <g className="sh-spin" fill="none" stroke="#FFFFFF" strokeOpacity=".55" strokeWidth="1.2">
              <circle cx="300" cy="300" r="226" />
              <circle cx="307" cy="292" r="226" />
            </g>
            <g className="sh-spinr" fill="none" stroke="#FFFFFF" strokeOpacity=".3">
              <circle cx="293" cy="307" r="221" />
              <circle cx="300" cy="300" r="240" strokeDasharray="1 8" />
            </g>
            <path d="M300 74 A226 226 0 0 1 526 300" fill="none" stroke="#A9C7B4" strokeWidth="4" />
            <g className="sh-orbit">
              <circle cx="300" cy="74" r="9" fill="#FFD60A" />
              <circle cx="300" cy="74" r="22" fill="none" stroke="#FFD60A" strokeOpacity=".45" />
            </g>
          </svg>
        </div>
      </section>
      <div className="sh-hero__after">
        <div className="sh-wrap">
          <div id="film" className="sh-hero__film">
            <Film id="DfFzAlDSeUY" title="Preparing civilisation for the advent of AI and superintelligence" label="The film" />
          </div>
        </div>
      </div>

      {/* ── The thesis, from The Self-Correcting Future ───────── */}
      <section className="sh-paper" style={{ paddingBottom: "clamp(32px,5vw,64px)" }}>
        <div className="sh-wrap">
          <p className="sh-statement">
            The real conflict of the Intelligence Age is not man versus machine. It is exponential AI against linear adaptation.{" "}
            <span className="sh-statement__hi">The answer is neither reckless acceleration nor fearful stagnation. It is prepared acceleration.</span>
          </p>
        </div>
      </section>

      {/* ── Mission-driven: one mission, carried by each part ── */}
      <section className="sh-paper sh-pad" aria-labelledby="missions-title">
        <div className="sh-wrap" style={{ display: "flex", flexDirection: "column", gap: 48 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 1000 }}>
            <span className="sh-eyebrow">Everything we do is mission-driven</span>
            <h2 id="missions-title" className="sh-h2">One mission, carried by every part of SafeHaven.</h2>
          </div>
          <div className="sh-missions">
            <Link href="/ai-townsquare" className="sh-missions__item">
              <span className="sh-missions__who">AI TownSquare</span>
              <span className="sh-missions__what">To bridge the gap between AI advancement and societal readiness.</span>
              <span className="sh-missions__go">The mission in practice →</span>
            </Link>
            <Link href="/computable-authority" className="sh-missions__item">
              <span className="sh-missions__who">Computable Authority</span>
              <span className="sh-missions__what">To transition the world’s governance from passive text to active code, establishing machine-enforced human sovereignty.</span>
              <span className="sh-missions__go">The discipline →</span>
            </Link>
            <Link href="/nomos-protocol" className="sh-missions__item">
              <span className="sh-missions__who">NOMOS</span>
              <span className="sh-missions__what">Enabling Computable Authority for the next era of civilisation.</span>
              <span className="sh-missions__go">The protocol →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── The Self-Correcting Future: the framework ─────────── */}
      <section id="framework" className="sh-paper sh-pad" style={{ scrollMarginTop: 80 }}>
        <div className="sh-wrap" style={{ display: "flex", flexDirection: "column", gap: 56 }}>
          <div className="sh-head">
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <span className="sh-eyebrow">The framework · The Self-Correcting Future</span>
              <h2 className="sh-h2">A society that finds its errors quickly, and has the means to fix them.</h2>
            </div>
            <div>
            <p className="sh-text">
              A self-correcting mechanism, built to multiply collective wisdom at the pace AI multiplies computational power. Four parts: dialogue, where a society hears itself; measurement, where it sees where it stands; action, where it closes the gaps; and authority, which binds the result to the machines that act for it. Each part works alone; together they correct.
            </p>
            <p className="sh-text sh-flow">
              What citizens say becomes evidence in the Index. The Index shows the Institute where to act. Authority makes the result binding on machines. Then the room meets again.
            </p>
            </div>
          </div>
          <LoopExplorer parts={PARTS} />
        </div>
      </section>

      {/* ── NOMOS: enabling Computable Authority ────────────── */}
      <section id="nomos" className="sh-ink sh-pad" style={{ scrollMarginTop: 80 }}>
        <div className="sh-wrap" style={{ display: "flex", flexDirection: "column", gap: 56 }}>
          <div className="sh-head sh-dark">
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <span className="nomos-wordmark sh-nomos-mark" aria-label="NOMOS">nomos</span>
              <h2 className="sh-h2">Enabling Computable Authority for the next era of civilisation.</h2>
              <p className="sh-nomos__tag">Authorize the act, not the agent.</p>
            </div>
            <p className="sh-text">
              NOMOS is the working protocol of Computable Authority. It checks every AI agent action against signed institutional authority, with proof any system can verify: authority agents carry to institutions they have never met.
            </p>
          </div>
          <div className="sh-nomos">
            {NOMOS.map((n) => (
              <div key={n.k} className="sh-nomos__card">
                <span className="sh-nomos__k">{n.k}</span>
                <span className="sh-nomos__t">{n.t}</span>
                <p>{n.d}</p>
                {n.code && <code className="sh-nomos__code">{n.code}</code>}
              </div>
            ))}
          </div>
          <div className="sh-research__foot">
            <div className="sh-for__stat"><b>186</b><span>rules: the EU AI Act, compiled and published on the Exchange</span></div>
            <div className="sh-for__stat"><b>4</b><span>open specifications, from composition to Act binding</span></div>
            <div className="sh-for__stat"><b>~1 ms</b><span>to verify an Act, offline, where the change is committed</span></div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "flex-end" }}>
              <Button href="https://www.nomosprotocol.com">nomosprotocol.com</Button>
              <Button href="https://github.com/nomos-spec/spec" variant="line-d">The specification</Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Latest research ─────────────────────────────────── */}
      <section id="research" className="sh-black sh-pad" style={{ scrollMarginTop: 80 }}>
        <div className="sh-wrap" style={{ display: "flex", flexDirection: "column", gap: 48 }}>
          <div className="sh-head sh-dark">
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <Ticks />
              <h2 className="sh-h2">Research: Computable Authority</h2>
            </div>
            <p className="sh-text">
              The discipline of making institutional authority executable by machines and verifiable by anyone who did not write it. Every claim a machine can check is proved, and every proof is published.
            </p>
          </div>
          <div className="sh-research">
            <a href="https://www.computableauthority.com/carrier-indifference" target="_blank" rel="noopener noreferrer" className="sh-feature">
              <div className="sh-feature__art" aria-hidden="true">
                <span className="sh-feature__eq">V = Eval<sub>A</sub>(a, F, t)</span>
              </div>
              <div className="sh-feature__body">
                <span className="sh-eyebrow" style={{ color: "#FFD60A" }}>Central result · R-19</span>
                <span className="sh-feature__title">Carrier indifference, proved in Lean.</span>
                <p>
                  The verdict on an action does not depend on who or what carries it. Four conditions achieve it, each obligation is necessary, and the proof states what it assumes.
                </p>
                <span className="sh-band__go">Read the result →</span>
              </div>
            </a>
            <ul className="sh-papers">
              {RESEARCH.map((r) => (
                <li key={r.id}>
                  <a href={r.href} target="_blank" rel="noopener noreferrer">
                    <span className="sh-papers__meta">{r.id} · {r.date} · {r.kind}</span>
                    <span className="sh-papers__title">{r.title}</span>
                    <span className="sh-papers__line">{r.line}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="sh-research__foot">
            <div className="sh-for__stat"><b>25</b><span>published entries</span></div>
            <div className="sh-for__stat"><b>11</b><span>gaps found by our own proofs, all closed. None found by an incident.</span></div>
            <div className="sh-for__stat"><b>Lean 4</b><span>every claim a machine can check, proved and published</span></div>
            <div style={{ display: "flex", alignItems: "flex-end" }}>
              <Button href="https://www.computableauthority.com/research">The research library</Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Who it's for ───────────────────────────────────── */}
      <section id="for" className="sh-ink sh-pad" style={{ scrollMarginTop: 80 }}>
        <div className="sh-wrap" style={{ display: "flex", flexDirection: "column", gap: 56 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 900, paddingBottom: 28, borderBottom: "1px solid #A9C7B4" }}>
            <h2 className="sh-h2 sh-h2--sm">Help build the Intelligence Age.</h2>
            <p className="sh-text" style={{ fontSize: 15 }}>None of this is built by one organisation.</p>
          </div>
          <AudienceTabs
            items={AUDIENCES}
            stats={[
              { n: "25", label: "people in every room" },
              { n: "150+", label: "registered for the first gathering, in Doha" },
              { n: "67", label: "Dubai and UAE readiness, out of 100", tag: "PILOT BASELINE" },
            ]}
          />
        </div>
      </section>

      {/* ── The public record ───────────────────────────────── */}
      <section id="record" className="sh-paper sh-pad" style={{ scrollMarginTop: 80 }}>
        <div className="sh-wrap" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 20, flexWrap: "wrap" }}>
            <h2 className="sh-h2 sh-h2--sm">The public record</h2>
            <a href="https://www.aitownsquare.org/briefs/" target="_blank" rel="noopener noreferrer" className="sh-a" style={{ fontSize: 14, fontWeight: 600, letterSpacing: ".06em", textTransform: "uppercase" }}>
              Every brief, score and paper →
            </a>
          </div>
          <RecordCarousel items={RECORD} />
        </div>
      </section>

      {/* ── The evidence: dark split bands ──────────────────── */}
      <section aria-label="Why it matters">
        <div className="sh-paper" style={{ textAlign: "center", paddingBottom: 48 }}>
          <h2 className="sh-h2 sh-h2--sm sh-wrap">Why it matters</h2>
        </div>

        <div>
          {/* In the room */}
          <div className="sh-band">
            <div className="sh-band__text">
              <span className="sh-eyebrow" style={{ color: "#FFD60A" }}>01 · Dialogue · In the room</span>
              <span className="sh-band__rule" />
              <h3 className="sh-band__name">The people who live with AI are rarely in the room where it is decided. We put them there.</h3>
              <p className="sh-band__body">
                “The question isn&apos;t whether AI takes jobs. It&apos;s whether we&apos;ve prepared workers for what comes next.”
                <span style={{ display: "block", marginTop: 8, fontSize: 12, fontWeight: 600, letterSpacing: ".08em", color: "#9AA8A0" }}>PARTICIPANT · DUBAI · 3 APR 2026</span>
              </p>
              <Link href="/ai-townsquare" className="sh-band__go">The AI TownSquare protocol →</Link>
            </div>
            <div className="sh-band__media">
              <PhotoFrame caption="" src="https://images.unsplash.com/photo-1632835223280-8ef429ec3eba?w=2000&q=80&sat=-100&auto=format&fit=crop" alt="People in conversation around a shared table" position="center 40%" className="sh-photo--mono" style={{ position: "absolute", inset: 0 }} />
            </div>
          </div>

          {/* The argument */}
          <div className="sh-band sh-band--data">
            <div className="sh-band__text">
              <span className="sh-eyebrow" style={{ color: "#FFD60A" }}>The argument</span>
              <span className="sh-band__rule" />
              <h3 className="sh-band__name">The Intelligence Age needs more than intelligence.</h3>
              <p className="sh-band__body">
                AI is becoming capable of reasoning, creating, predicting and acting. The institutions, laws and skills meant to keep pace move at the speed they always have. Each year the distance between the two grows. For the industrial age we built infrastructure for power; for the information age, for information. This age needs infrastructure for adaptation.
              </p>
            </div>
            <figure className="sh-band__media" style={{ margin: 0, display: "flex", flexDirection: "column", justifyContent: "center", gap: 12, padding: "clamp(24px,4vw,56px)" }}>
              <svg className="sh-chart" viewBox="0 0 600 380" width="100%" role="img" aria-label="Illustration: AI capability curves upward while institutional readiness rises slowly, opening a widening gap">
                <defs>
                  <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                    <line x1="0" y1="0" x2="0" y2="7" stroke="#FFD60A" strokeWidth="1.2" strokeOpacity=".6" />
                  </pattern>
                </defs>
                <line x1="40" y1="330" x2="570" y2="330" stroke="#FFFFFF" strokeOpacity=".35" />
                <path d="M190 296 C 320 290 430 250 540 50 L540 236 L190 296 Z" fill="url(#hatch)" />
                <path d="M40 318 C 300 312 430 262 540 50" fill="none" stroke="#A9C7B4" strokeWidth="2.5" />
                <path d="M40 318 L540 236" fill="none" stroke="#FFFFFF" strokeOpacity=".7" strokeWidth="2.5" />
                <line x1="450" y1="40" x2="450" y2="330" stroke="#FFFFFF" strokeDasharray="3 5" strokeOpacity=".5" />
                <text className="mono" x="456" y="352" fontSize="12" fill="#FFFFFF">TODAY</text>
                <text className="mono" x="40" y="352" fontSize="12" fill="#9AA8A0">TIME →</text>
                <text className="sans" x="380" y="60" fontSize="18" fontWeight="500" fill="#A9C7B4">What AI can do</text>
                <text className="sans" x="300" y="300" fontSize="16" fill="#D4DAD6" transform="rotate(-9 300 300)">What our institutions are ready for</text>
                <text className="sans" x="528" y="222" textAnchor="end" fontSize="18" fontWeight="600" fill="#FFD60A">the readiness gap</text>
              </svg>
              <figcaption className="sh-mono" style={{ fontSize: 11, color: "#9AA8A0", letterSpacing: ".06em" }}>
                AN ILLUSTRATION OF THE ARGUMENT, NOT A MEASUREMENT. THE MEASUREMENT IS THE INDEX, BELOW.
              </figcaption>
            </figure>
          </div>

          {/* The Index */}
          <div className="sh-band sh-band--data" id="index" style={{ scrollMarginTop: 80 }}>
            <div className="sh-band__text">
              <span className="sh-eyebrow" style={{ color: "#FFD60A" }}>02 · Measurement</span>
              <span className="sh-band__rule" />
              <h3 className="sh-band__name">Dubai and the UAE, scored first.</h3>
              <div style={{ display: "flex", alignItems: "baseline", gap: 20, flexWrap: "wrap" }}>
                <span style={{ fontSize: "clamp(88px,10vw,128px)", fontWeight: 500, lineHeight: 0.9, letterSpacing: "-.05em" }}>67</span>
                <span style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <span style={{ fontSize: 15.5, fontWeight: 600 }}>pilot baseline, out of 100</span>
                  <span style={{ fontSize: 14.5, color: "#9AA8A0" }}>against 44, an illustrative global average</span>
                </span>
              </div>
              <p className="sh-band__body">
                Good AI readiness indices already exist, and none of them ask the public. The SRI scores policy and infrastructure alongside what citizens say in the room. This is a pilot, not a ranking; the method and its limits are published beside the numbers.
              </p>
              <Link href="/readiness" className="sh-band__go">Indicators and method →</Link>
            </div>
            <div className="sh-band__media" style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "clamp(24px,4vw,56px)" }}>
              <div className="sh-mono" style={{ display: "flex", justifyContent: "flex-end", gap: 22, flexWrap: "wrap", fontSize: 12, color: "#9AA8A0", paddingBottom: 12 }}>
                <span><span style={{ color: "#A9C7B4" }}>▬</span> DUBAI &amp; UAE PILOT</span>
                <span><span style={{ color: "#FFD60A" }}>│</span> ILLUSTRATIVE GLOBAL AVERAGE</span>
              </div>
              {PILLARS.map(([l, v, a]) => (
                <PillarBar key={l} label={l} value={v} avg={a} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Where the loop has turned ───────────────────────── */}
      <section className="sh-paper sh-pad">
        <div className="sh-wrap" style={{ display: "flex", flexDirection: "column", gap: 56 }}>
          <div className="sh-head">
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <Ticks />
              <h2 className="sh-h2 sh-h2--sm">Global in voice. Local in presence.</h2>
            </div>
            <div>
              <Button href="/ai-townsquare#host" variant="ink" blockOnPhone>Bring it to your city</Button>
            </div>
          </div>
          <div className="sh-cities">
            <div className="sh-city">
              <span className="sh-city__dot sh-city__dot--done" />
              <span className="sh-city__name">Doha</span>
              <span className="sh-label">Sept 2024 · Convened</span>
              <span style={{ fontSize: 14.5, color: "#3A4A40" }}>150+ registered for the first gathering</span>
            </div>
            <div className="sh-city">
              <span className="sh-city__dot sh-city__dot--now" />
              <span className="sh-city__name">Dubai</span>
              <span className="sh-label" style={{ color: "#182D21" }}>3 Apr 2026 · DIFC</span>
              <span style={{ fontSize: 14.5, color: "#3A4A40" }}>First Civic Brief, CB-DXB-001</span>
            </div>
            {["Singapore", "London", "New York"].map((c) => (
              <div key={c} className="sh-city">
                <span className="sh-city__dot" />
                <span className="sh-city__name">{c}</span>
                <span className="sh-label">2027 · Planned</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Closing call, over a photograph ─────────────────── */}
      <section id="join" className="sh-cta" style={{ scrollMarginTop: 80 }}>
        <PhotoFrame caption="" src="https://images.unsplash.com/photo-1769798643237-8642a3fbe5bc?w=1600&q=70&auto=format&fit=crop" alt="" style={{ position: "absolute", inset: 0 }} />
        <div className="sh-cta__shade" />
        <div className="sh-cta__body sh-dark">
          <span className="sh-mark" aria-hidden="true"><RingMark size={34} stroke={1.3} /></span>
          <h2 className="sh-h2" style={{ maxWidth: 1000 }}>Take a seat, or bring the room to your city.</h2>
          <p className="sh-lede">Seats are given so that no one group fills the room. Hosts get the full protocol, facilitation and the Civic Brief, and the city&apos;s results join the Readiness Index.</p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
            <Button href="/join">Work with us</Button>
            <Button href="/ai-townsquare#host" variant="line-d">Apply for a seat</Button>
          </div>
        </div>
      </section>

      {/* ── Stay updated · Connect ──────────────────────────── */}
      <section id="newsletter" className="sh-paper sh-pad" aria-label="Stay updated" style={{ scrollMarginTop: 80 }}>
        <div className="sh-wrap">
          <div className="sh-news">
            <div className="sh-news__col">
              <h2 className="sh-news__title">Stay updated</h2>
              <p className="sh-text">Field notes from the Readiness Institute: new research, Civic Briefs and Index results as they are published.</p>
              <NewsletterForm />
              <p className="sh-news__note">One email when there is something worth reading. Unsubscribe in one click.</p>
            </div>
            <div className="sh-news__col">
              <h2 className="sh-news__title">Connect with us</h2>
              <p className="sh-text">Follow the work as it happens, from the room in Dubai to the next paper.</p>
              <div className="sh-social">
                <a href="https://www.linkedin.com/company/safehavenai" target="_blank" rel="noopener noreferrer" aria-label="SafeHaven on LinkedIn">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>
                  <span>LinkedIn</span>
                </a>
                <a href="https://x.com/AITownSquare" target="_blank" rel="noopener noreferrer" aria-label="AI TownSquare on X">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.64 7.58H.48l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93zm-1.29 19.5h2.04L6.48 3.24H4.3l13.31 17.41z"/></svg>
                  <span>X</span>
                </a>
                <a href="https://www.youtube.com/watch?v=DfFzAlDSeUY" target="_blank" rel="noopener noreferrer" aria-label="The SafeHaven film on YouTube">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/></svg>
                  <span>YouTube</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
