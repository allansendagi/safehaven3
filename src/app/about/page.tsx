import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/site/PageHero";
import Arrow from "@/components/site/Arrow";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About",
  description:
    "SafeHaven builds civic infrastructure for the Intelligence Age: the systems societies need to understand AI, measure readiness, adapt, and govern.",
};

const BELIEFS = [
  ["The gap is the problem.", "The risk of this era is less the machine itself than the widening distance between what AI can do and what our institutions, laws and skills are ready for."],
  ["Readiness can be measured.", "What can be measured can be improved. A society should be able to see where it is unready, act, and check whether the action worked."],
  ["The public belongs in the room.", "Decisions about AI are decisions about how people live. Those people should be heard in a form that produces evidence, and not only sentiment."],
  ["Authority must be verifiable.", "When machines act, the rule that allows the act should be checkable by anyone, at the point where the act takes effect."],
];


export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="About SafeHaven"
        title={<>We build what a society needs <span className="sh-em">to keep pace with AI.</span></>}
        lede="SafeHaven is the organisation behind AI TownSquare, the Societal Readiness Index, the Readiness Institute, and Computable Authority with its protocol, NOMOS. Each is a working part of one idea: civic infrastructure for the Intelligence Age."
      />

      <section className="sh-section">
        <div className="sh-wrap grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p className="sh-eyebrow">Mission</p>
            <h2 className="sh-h2 mt-6">Preparing civilization for the age of AI.</h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="sh-body">
              AI advances exponentially. Human systems adapt linearly. For
              the industrial age we built infrastructure for physical
              power, and for the information age we built infrastructure
              for information. The Intelligence Age needs infrastructure
              for collective intelligence, societal adaptation and
              institutional authority.
            </p>
            <p className="sh-body mt-5">
              That infrastructure does not yet exist. SafeHaven is building
              it as four connected systems, each useful alone and stronger
              together: a place for society to think, a way to measure
              where it stands, an institute to close the gaps, and a
              discipline, Computable Authority, that makes the resulting
              rules hold for machines.
            </p>
            <Link href="/#system" className="sh-link mt-8">See the system <Arrow /></Link>
          </div>
        </div>
      </section>

      <section className="sh-section on-paper-2">
        <div className="sh-wrap">
          <p className="sh-eyebrow">What we hold to be true</p>
          <div className="mt-10 grid md:grid-cols-2 gap-x-16">
            {BELIEFS.map(([claim, why], i) => (
              <div key={claim} className="py-9 border-t border-[var(--line)]">
                <span className="sh-num">0{i + 1}</span>
                <h3 className="font-serif text-3xl mt-3 leading-tight">{claim}</h3>
                <p className="sh-body mt-4">{why}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sh-section on-ink">
        <div className="sh-wrap">
          <p className="sh-eyebrow">SafeHaven LLC</p>
          <Link href="/join" className="sh-btn sh-btn--gold mt-8">Work with us <Arrow /></Link>
        </div>
      </section>
    </main>
  );
}
