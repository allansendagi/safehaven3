import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/site/PageHero";
import Arrow from "@/components/site/Arrow";

export const metadata: Metadata = {
  title: "AI TownSquare",
  description:
    "A civic protocol that turns dialogue into public insight: 25 participants, one question, 60 minutes, and a published Civic Brief.",
};

const PHASES = [
  ["Prime", "Frame the question"],
  ["Complicate", "Surface competing assumptions"],
  ["Position", "Introduce an alternative framing"],
  ["Breakout", "Cross-sector inquiry"],
  ["Shareback", "Surface insights"],
  ["Synthesize", "Identify themes"],
  ["Capture", "Produce the Civic Brief"],
];

const FIGURES = [
  ["25", "Curated participants", "Builders, users, regulators and citizens"],
  ["60", "Minutes", "Structured, facilitated dialogue"],
  ["7", "Protocol phases", "From Prime to Capture"],
  ["48h", "To a public record", "The Civic Brief"],
];

const SECTORS = [
  ["Healthcare", "AI diagnostics, patient trust, clinical decision support and fair access to AI-assisted care."],
  ["Finance and banking", "Algorithmic lending, fraud detection, financial inclusion and the rules for AI in finance."],
  ["Government", "Public service automation, surveillance, policy readiness and democratic accountability."],
  ["Education", "AI tutoring, assessment integrity, workforce preparation and literacy across generations."],
];

export default function AITownSquarePage() {
  return (
    <main>
      <PageHero
        eyebrow="01 · Dialogue"
        title={<>AI TownSquare. <span className="sh-em">Give society a place to think together.</span></>}
        lede="Not a conference and not a webinar. A structured civic format in which twenty-five people from across a society examine one question about AI for an hour, and leave a public record of what they found."
      >
        <a href="https://www.aitownsquare.org/waitlist/" target="_blank" rel="noopener noreferrer" className="sh-btn sh-btn--gold">
          Apply for a seat <Arrow out />
        </a>
        <a href="https://aitownsquare.org" target="_blank" rel="noopener noreferrer" className="sh-btn sh-btn--line">
          aitownsquare.org <Arrow out />
        </a>
      </PageHero>

      <section className="border-b border-[var(--line)]">
        <div className="sh-wrap grid grid-cols-2 lg:grid-cols-4">
          {FIGURES.map(([n, label, note], i) => (
            <div key={label} className={`py-10 pr-6 ${i % 2 === 1 ? "pl-6 border-l" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""} ${i > 0 ? "lg:border-l lg:pl-8" : ""} border-[var(--line)]`}>
              <p className="font-serif text-6xl md:text-7xl leading-none tracking-[-0.03em]">{n}</p>
              <p className="mt-4 font-semibold">{label}</p>
              <p className="text-muted text-[0.95rem] mt-1">{note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="sh-section">
        <div className="sh-wrap grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p className="sh-eyebrow">Why it exists</p>
            <h2 className="sh-h2 mt-6">The people who live with AI are rarely in the room where it is decided.</h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="sh-body">
              The defining challenge of the AI era is not people against
              machines. It is exponential technological growth meeting
              linear societal adaptation. Closing that distance starts with
              knowing what a society actually thinks, fears and needs, and
              that cannot be learned from policy documents alone.
            </p>
            <p className="sh-body mt-5">
              AI TownSquare convenes builders, users, regulators and citizens
              around one pressing question. Many speak to many. A fixed
              protocol keeps every session comparable, wherever it is held
              and whoever hosts it. Within 48 hours the session is published
              as a Civic Brief: the themes, the tensions, the words people
              used, and the signals for those who make policy.
            </p>
          </div>
        </div>
      </section>

      <section className="sh-section on-paper-2">
        <div className="sh-wrap">
          <p className="sh-eyebrow">The protocol</p>
          <h2 className="sh-h2 mt-6 max-w-3xl">Seven phases, from a question to a public record.</h2>
          <ol className="mt-14 grid sm:grid-cols-2 lg:grid-cols-7 border-t border-[var(--line)]">
            {PHASES.map(([name, what], i) => (
              <li key={name} className={`py-7 lg:pr-4 border-b lg:border-b-0 border-[var(--line)] ${i > 0 ? "lg:border-l lg:pl-4" : ""}`}>
                <span className="sh-num">0{i + 1}</span>
                <h3 className="font-serif text-2xl mt-3">{name}</h3>
                <p className="text-[0.95rem] text-muted mt-2 leading-snug">{what}</p>
              </li>
            ))}
          </ol>
          <a href="https://www.aitownsquare.org/protocol/" target="_blank" rel="noopener noreferrer" className="sh-link mt-10">
            Read the full methodology <Arrow out />
          </a>
        </div>
      </section>

      <section className="sh-section">
        <div className="sh-wrap grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6">
            <p className="sh-eyebrow">The first node</p>
            <h2 className="sh-h2 mt-6">Dubai, 3 April 2026.</h2>
            <p className="sh-body mt-8">
              The first AI TownSquare was convened at the Dubai International
              Financial Centre. Twenty-five participants from across sectors
              examined what AI means for employment. The dialogue was
              streamed, and the Civic Brief is published.
            </p>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
              <a href="https://www.aitownsquare.org/briefs/CB-DXB-001/" target="_blank" rel="noopener noreferrer" className="sh-link">
                Read Civic Brief CB-DXB-001 <Arrow out />
              </a>
              <a href="https://www.aitownsquare.org/dubai/" target="_blank" rel="noopener noreferrer" className="sh-link">
                Watch the dialogue <Arrow out />
              </a>
            </div>
          </div>
          <figure className="lg:col-span-5 lg:col-start-8 border-l-2 border-[var(--gold-deep)] pl-8">
            <blockquote className="font-serif text-3xl md:text-4xl leading-tight">
              &ldquo;The question isn&rsquo;t whether AI takes jobs. It&rsquo;s whether we&rsquo;ve prepared workers for what comes next.&rdquo;
            </blockquote>
            <figcaption className="sh-num mt-6">Participant, AI TownSquare Dubai</figcaption>
          </figure>
        </div>
      </section>

      <section className="sh-section on-ink">
        <div className="sh-wrap">
          <p className="sh-eyebrow">Year one</p>
          <h2 className="sh-h2 mt-6 max-w-3xl">Four sectors where the question is most urgent.</h2>
          <div className="mt-14 grid md:grid-cols-2 gap-x-16">
            {SECTORS.map(([name, what], i) => (
              <div key={name} className="py-7 border-t border-[var(--line-on-ink)]">
                <span className="sh-num">0{i + 1}</span>
                <h3 className="sh-h3 mt-2">{name}</h3>
                <p className="sh-body mt-2">{what}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sh-section">
        <div className="sh-wrap grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6">
            <p className="sh-eyebrow">Where it leads</p>
            <h2 className="sh-h2 mt-6">Every session makes the system smarter.</h2>
            <p className="sh-body mt-8">
              A Civic Brief does not end as a document. What citizens say in
              the room becomes evidence in the Societal Readiness Index,
              which shows the Readiness Institute where to act.
            </p>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 flex flex-col">
            <Link href="/readiness" className="sh-index-row !grid-cols-[1fr_auto] !items-center">
              <span><span className="sh-num block">Next · 02 Measurement</span><span className="font-serif text-2xl mt-1 block">Societal Readiness Index</span></span>
              <span className="go"><Arrow className="w-5 h-5" /></span>
            </Link>
            <Link href="/join" className="sh-index-row !grid-cols-[1fr_auto] !items-center">
              <span><span className="sh-num block">Host a node</span><span className="font-serif text-2xl mt-1 block">Bring AI TownSquare to your city</span></span>
              <span className="go"><Arrow className="w-5 h-5" /></span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
