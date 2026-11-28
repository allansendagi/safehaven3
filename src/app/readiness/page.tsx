import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/site/PageHero";
import Arrow from "@/components/site/Arrow";

export const metadata: Metadata = {
  alternates: { canonical: "/readiness" },
  title: "Societal Readiness Index",
  description:
    "A six-pillar benchmark of how prepared a society is for AI, built on policy and infrastructure data and on structured civic dialogue.",
};

// Pilot baseline as published at aitownsquare.org/sri. Dubai/UAE is the only
// fully scored cohort; the global average is illustrative.
const PILLARS = [
  { name: "Governance Agility", weight: 25, pilot: 72, avg: 45, what: "Regulatory frameworks, policy readiness and institutional capacity for AI oversight." },
  { name: "Citizen Empowerment", weight: 20, pilot: 58, avg: 38, what: "Public awareness, digital literacy and citizen participation in AI governance." },
  { name: "Ethical Infrastructure", weight: 20, pilot: 65, avg: 42, what: "Ethical guidelines, bias mitigation, transparency and accountability." },
  { name: "Economic Adaptability", weight: 15, pilot: 70, avg: 50, what: "Workforce transition, reskilling infrastructure and economic resilience." },
  { name: "Technological Infrastructure", weight: 10, pilot: 82, avg: 55, what: "Digital infrastructure, data governance and technical capacity." },
  { name: "Inclusive Foresight", weight: 10, pilot: 60, avg: 35, what: "Future planning, scenario analysis and policy that adapts." },
];

export default function ReadinessPage() {
  return (
    <main>
      <PageHero
        eyebrow="02 · Measurement"
        title={<>Societal Readiness Index. <span className="sh-em">Know where we stand.</span></>}
        lede="Good AI readiness indices already exist, and none of them ask the public. The SRI scores governance, ethics, infrastructure and the economy alongside structured civic dialogue, so that readiness reflects what citizens experience and not policy documents alone."
      >
        <Link href="/readiness/white-paper" className="sh-btn sh-btn--gold">
          Read the manifesto <Arrow />
        </Link>
        <a href="/documents/Towards Societal Readiness-Manifesto.pdf" download className="sh-btn sh-btn--line">
          Download PDF
        </a>
      </PageHero>

      <section className="sh-section">
        <div className="sh-wrap grid lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-6">
            <p className="sh-eyebrow">Pilot baseline</p>
            <h2 className="sh-h2 mt-6">The first scored cohort: Dubai and the UAE.</h2>
            <p className="sh-body mt-8">
              This is a pilot baseline, not yet a global ranking. Dubai and
              the UAE are the first cohort to be fully scored, benchmarked
              against an illustrative global average. Scores are revised as
              new AI TownSquare sessions are held and new cities are added.
              Doha is planned for 2026.
            </p>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 grid grid-cols-2 border-t border-[var(--line)]">
            <div className="py-8 pr-6">
              <p className="font-serif text-8xl leading-none tracking-[-0.04em]">67</p>
              <p className="sh-num mt-4">Dubai / UAE · out of 100</p>
            </div>
            <div className="py-8 pl-6 border-l border-[var(--line)]">
              <p className="font-serif text-8xl leading-none tracking-[-0.04em] text-muted">44</p>
              <p className="sh-num mt-4">Global average · illustrative</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sh-section on-paper-2">
        <div className="sh-wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="sh-eyebrow">What is measured</p>
              <h2 className="sh-h2 mt-6">Six pillars of readiness.</h2>
            </div>
            <p className="sh-num flex items-center gap-5">
              <span className="flex items-center gap-2"><span className="inline-block w-6 h-[6px] bg-[var(--ink-2)]" /> Dubai / UAE pilot</span>
              <span className="flex items-center gap-2"><span className="inline-block w-[2px] h-4 bg-[var(--gold-deep)]" /> Global average</span>
            </p>
          </div>

          <div className="mt-12">
            {PILLARS.map((p, i) => (
              <div key={p.name} className="grid lg:grid-cols-12 gap-x-8 gap-y-3 py-8 border-t border-[var(--line)] last:border-b items-center">
                <div className="lg:col-span-5">
                  <span className="sh-num">0{i + 1} · Weight {p.weight}%</span>
                  <h3 className="sh-h3 mt-2">{p.name}</h3>
                  <p className="text-[0.98rem] text-muted mt-2 leading-relaxed max-w-md">{p.what}</p>
                </div>
                <div className="lg:col-span-6 lg:col-start-7 flex items-center gap-5">
                  <div
                    className="relative flex-1 h-[6px] bg-[rgba(11,22,34,0.1)]"
                    role="img"
                    aria-label={`${p.name}: Dubai and UAE pilot ${p.pilot} out of 100, illustrative global average ${p.avg}`}
                  >
                    <div className="absolute inset-y-0 left-0 bg-[var(--ink-2)]" style={{ width: `${p.pilot}%` }} />
                    <div className="absolute -top-[6px] h-[18px] w-[2px] bg-[var(--gold-deep)]" style={{ left: `${p.avg}%` }} />
                  </div>
                  <span className="font-serif text-4xl w-14 text-right tabular-nums">{p.pilot}</span>
                </div>
              </div>
            ))}
          </div>
          <a href="https://www.aitownsquare.org/sri/" target="_blank" rel="noopener noreferrer" className="sh-link mt-10">
            Indicators, sources and methodology <Arrow out />
          </a>
        </div>
      </section>

      <section className="sh-section">
        <div className="sh-wrap grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p className="sh-eyebrow">How a score is built</p>
            <h2 className="sh-h2 mt-6">Evidence from records, and from the room.</h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="sh-body">
              Each indicator is normalised to a scale of 0 to 100 against a
              best case and a worst case, then weighted by pillar.
              Governance carries the most weight because regulatory and
              institutional frameworks set the conditions for everything
              else.
            </p>
            <ul className="mt-8">
              {[
                "Public policy and legislative records",
                "Institutional and infrastructure metrics: connectivity, cybersecurity posture, digital identity coverage",
                "Structured civic dialogue, captured in the Civic Briefs from AI TownSquare sessions",
              ].map((src, i) => (
                <li key={src} className="flex gap-5 py-4 border-t border-[var(--line)] last:border-b">
                  <span className="sh-num pt-1">0{i + 1}</span>
                  <span className="text-[1.05rem] leading-relaxed">{src}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="sh-section on-ink">
        <div className="sh-wrap grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="sh-eyebrow">For governments and institutions</p>
            <h2 className="sh-h2 mt-6">Find out where your society, or your organisation, is unready.</h2>
            <p className="sh-lede mt-8">
              We work with cities, regulators and institutions to score
              readiness, identify the weakest pillars, and plan what to do
              about them.
            </p>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 flex flex-col gap-3 items-start">
            <Link href="/join" className="sh-btn sh-btn--gold">Request an assessment <Arrow /></Link>
            <Link href="/readiness-institute" className="sh-btn sh-btn--line">03 · The Readiness Institute <Arrow /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
