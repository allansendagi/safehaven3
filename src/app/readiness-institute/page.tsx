import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/site/PageHero";
import Arrow from "@/components/site/Arrow";

export const metadata: Metadata = {
  alternates: { canonical: "/readiness-institute" },
  title: "Readiness Institute",
  description:
    "The Readiness Institute turns what the Societal Readiness Index finds into research, programmes and new models for adapting to AI.",
};

const AREAS = [
  ["Technical", "Open tools that make readiness visible and AI systems easier to inspect: literacy dashboards, bias detection libraries, public audit trails."],
  ["Social", "Work with local governments and communities on job transition programmes and AI literacy materials in the languages people speak."],
  ["Policy", "Ways to test a rule before it reaches the real world, so policymakers can see the likely effect of a proposal while it can still be changed."],
];

const LOOP = [
  ["Diagnose", "A society scores 47 out of 100. Ethical Infrastructure, at 20, and Inclusive Foresight, at 30, are its weakest pillars."],
  ["Intervene", "Civic dialogue sessions surface the gaps directly. Policymakers partner on open audit tooling and expand reskilling support."],
  ["Re-measure", "The Index is recalculated. Gains in literacy and new policy commitments move the weakest pillars, and the score rises towards 68."],
];

export default function ReadinessInstitutePage() {
  return (
    <main>
      <PageHero
        eyebrow="03 · Action"
        title={<>The Readiness Institute. <span className="sh-em">Turn the gaps into progress.</span></>}
        lede="A measurement changes nothing by itself. The Institute takes the gaps the Societal Readiness Index finds and works with institutions and communities on research, programmes and new models that close them."
      >
        <Link href="/join" className="sh-btn sh-btn--gold">Partner with the Institute <Arrow /></Link>
        <a href="https://readinessinstitute.substack.com" target="_blank" rel="noopener noreferrer" className="sh-btn sh-btn--line">
          Read the newsletter <Arrow out />
        </a>
      </PageHero>

      <section className="sh-section">
        <div className="sh-wrap grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p className="sh-eyebrow">Mission</p>
            <h2 className="sh-h2 mt-6">From an index to an intervention.</h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="sh-body">
              The Institute exists to carry the Societal Readiness Index
              from theory into practice. It looks for the gaps the Index
              identifies, whether technical, such as the need for more
              transparent AI systems, or social, such as the need for new
              models of welfare and work, and it builds the response across
              disciplines.
            </p>
            <p className="sh-body mt-5">
              Its work is judged the same way it begins: by measuring
              again.
            </p>
          </div>
        </div>
      </section>

      <section className="sh-section on-paper-2">
        <div className="sh-wrap">
          <p className="sh-eyebrow">Areas of work</p>
          <h2 className="sh-h2 mt-6 max-w-3xl">Three kinds of gap, three kinds of response.</h2>
          <div className="mt-14 grid md:grid-cols-3 border-t border-[var(--line)]">
            {AREAS.map(([name, what], i) => (
              <div key={name} className={`py-9 md:pr-8 border-[var(--line)] ${i > 0 ? "border-t md:border-t-0 md:border-l md:pl-8" : ""}`}>
                <span className="sh-num">0{i + 1}</span>
                <h3 className="font-serif text-3xl mt-3">{name}</h3>
                <p className="sh-body mt-4">{what}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sh-section">
        <div className="sh-wrap">
          <div className="max-w-3xl">
            <p className="sh-eyebrow">The self-correcting loop</p>
            <h2 className="sh-h2 mt-6">Diagnose, intervene, measure again.</h2>
            <p className="sh-body mt-8">
              The white paper walks through a worked example of how the
              loop is meant to run. It is an illustration of the method,
              not a published result.
            </p>
          </div>
          <ol className="mt-14 grid md:grid-cols-3 gap-x-12">
            {LOOP.map(([name, what], i) => (
              <li key={name} className="py-8 border-t-2 border-[var(--ink)]">
                <span className="sh-num">Step 0{i + 1}</span>
                <h3 className="font-serif text-3xl mt-3">{name}</h3>
                <p className="sh-body mt-4">{what}</p>
              </li>
            ))}
          </ol>
          <Link href="/readiness/white-paper" className="sh-link mt-8">
            Read Towards Societal Readiness <Arrow />
          </Link>
        </div>
      </section>

      <section className="sh-section on-ink">
        <div className="sh-wrap grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="sh-eyebrow">Work with the Institute</p>
            <h2 className="sh-h2 mt-6">Bring us a gap worth closing.</h2>
            <p className="sh-lede mt-8">
              We partner with governments, universities, foundations and
              companies on research and pilot programmes.
            </p>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 flex flex-col gap-3 items-start">
            <Link href="/join" className="sh-btn sh-btn--gold">Start a conversation <Arrow /></Link>
            <Link href="/computable-authority" className="sh-btn sh-btn--line">04 · Computable Authority <Arrow /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
