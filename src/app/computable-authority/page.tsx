import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/site/PageHero";
import { MissionBand } from "@/components/sh/ui";
import Arrow from "@/components/site/Arrow";
import Equation, { TERMS } from "@/components/site/Equation";

export const metadata: Metadata = {
  alternates: { canonical: "/computable-authority" },
  title: "Computable Authority",
  description:
    "Computable Authority is the emerging discipline of making institutional authority executable by machines and verifiable by anyone who did not write it.",
};

const CA = "https://www.computableauthority.com";

const VERBS = ["Represented", "Compiled", "Versioned", "Resolved", "Executed", "Verified", "Audited", "Exchanged"];

const TODAY = ["Policy document", "Human interpretation", "Human decision", "Manual enforcement"];
const NEXT = ["Institutional authority", "Machine-readable policy", "Deterministic execution", "Independent verification"];

const HUMAN = [
  ["The Issuer", "Someone has to grant authority."],
  ["The Escalation Target", "Someone has to decide the cases it reserves."],
  ["The Sovereign", "Someone has to answer for it."],
];

const PAPERS = [
  ["R-19", "Authorize the Act, Not the Agent", "An authorized action is defined by an equation with no term for the agent. Proved in Lean 4.", "/research/authorize-the-act-not-the-agent"],
  ["R-20", "Resolve the Law, Not the Catalogue", "Which authorities govern an act, worked out from sources the agent does not choose.", "/research/resolve-the-law-not-the-catalogue"],
  ["R-21", "Seal the Decision, Not the Document", "A seal should prove the institution decided, and not only that its key was used.", "/research/seal-the-decision-not-the-document"],
  ["R-18", "What Remains Human", "Granting authority, deciding reserved cases and answering for the result cannot be computed into existence.", "/research/what-remains-human"],
  ["R-25", "Resolution: a briefing for regulators", "A public, signed record of which law governs an automated act, kept by the authorities themselves.", "/research/resolution-a-briefing-for-regulators"],
];

export default function ComputableAuthorityPage() {
  return (
    <main>
      <PageHero
        eyebrow="04 · Authority · An emerging discipline"
        title={<>Computable Authority. <span className="sh-em">Authorize the act, not the agent.</span></>}
        lede="Making institutional authority executable by machines and verifiable by anyone who did not write it. SafeHaven founded the discipline, publishes its research in the open, and builds NOMOS, its working protocol."
      >
        <a href={`${CA}/manifesto`} target="_blank" rel="noopener noreferrer" className="sh-btn sh-btn--gold">
          Understand the discipline <Arrow out />
        </a>
        <a href={`${CA}/research`} target="_blank" rel="noopener noreferrer" className="sh-btn sh-btn--line">
          The research library <Arrow out />
        </a>
      </PageHero>
      <MissionBand label="The mission" mission="To transition the world’s governance from passive text to active code, establishing machine-enforced human sovereignty." vision="Through an open, machine-executable standard, we envision a world where machines execute exactly the authority people grant, while humans retain the power to authorize it, decide the cases it reserves, and remain accountable for the outcomes." />

      <section className="sh-section">
        <div className="sh-wrap grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6">
            <p className="sh-eyebrow">The question</p>
            <h2 className="sh-h2 mt-6">
              What has to be true of an institution&rsquo;s writing for a
              machine to run it, and for a stranger to check the run?
            </h2>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="sh-body">
              Institutions already write their authority down: policy,
              regulation, standard, contract, procedure. All of it was
              written for people to interpret, and the interpretation is
              the one step that leaves no record.
            </p>
            <p className="sh-body mt-5">
              AI systems can now carry out decisions at a scale no
              institution was designed for. A machine has to be able to
              determine what it can do and also what it is authorised to
              do. Authority became readable with writing. It now needs to
              become computable.
            </p>
          </div>
        </div>
      </section>

      <section className="sh-section on-ink">
        <div className="sh-wrap">
          <p className="sh-eyebrow">The equation</p>
          <Equation className="mt-10 text-[clamp(3rem,10vw,8.5rem)]" />
          <dl className="mt-16 grid sm:grid-cols-2 lg:grid-cols-5 border-t border-[var(--line-on-ink)]">
            {TERMS.map(([sym, means], i) => (
              <div key={sym} className={`py-7 lg:pr-6 border-b lg:border-b-0 border-[var(--line-on-ink)] ${i > 0 ? "lg:border-l lg:pl-6" : ""}`}>
                <dt className="font-serif italic text-4xl text-gold">{sym}</dt>
                <dd className="mt-3 text-[0.98rem] leading-snug opacity-80">{means}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-14 grid lg:grid-cols-2 gap-x-16 gap-y-6">
            <p className="font-serif text-3xl md:text-4xl leading-tight">
              The agent that asks is <span className="sh-em">not an input.</span>
            </p>
            <div>
              <p className="sh-body">
                An action is authorized when an institution&rsquo;s sealed
                authority, applied to proven facts about that exact action
                at that moment, says so, and the system the action would
                change computes the answer for itself. That the agent can
                be left out is a proved result and not a design
                preference: it is proved in Lean, under stated
                assumptions.
              </p>
              <a href={`${CA}/carrier-indifference`} target="_blank" rel="noopener noreferrer" className="sh-link mt-6">
                Carrier indifference, with its assumptions <Arrow out />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="sh-section">
        <div className="sh-wrap">
          <p className="sh-eyebrow">The missing layer</p>
          <h2 className="sh-h2 mt-6 max-w-4xl">
            Institutions have intelligence. Machines have capability. The
            missing layer is authority.
          </h2>
          <div className="mt-14 grid md:grid-cols-2 gap-x-16 gap-y-10">
            {[
              ["Today", TODAY, false],
              ["With computable authority", NEXT, true],
            ].map(([label, steps, strong]) => (
              <div key={label as string}>
                <p className="sh-num">{label as string}</p>
                <ol className="mt-3">
                  {(steps as string[]).map((s, i) => (
                    <li key={s} className={`flex gap-5 items-baseline py-4 border-t ${strong ? "border-[var(--ink)]" : "border-[var(--line)]"}`}>
                      <span className="sh-num">0{i + 1}</span>
                      <span className={`font-serif text-2xl ${strong ? "" : "text-muted"}`}>{s}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
          <p className="mt-14 sh-num">The discipline studies how authority can be</p>
          <p className="mt-4 font-serif text-3xl md:text-[2.6rem] leading-[1.2] max-w-5xl">
            {VERBS.map((v, i) => (
              <span key={v}>
                {v.toLowerCase()}
                {i < VERBS.length - 2 ? ", " : i === VERBS.length - 2 ? " and " : "."}
              </span>
            ))}
          </p>
        </div>
      </section>

      <section className="sh-section on-paper-2">
        <div className="sh-wrap grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p className="sh-eyebrow">What remains human</p>
            <h2 className="sh-h2 mt-6">Machine-enforced. <span className="sh-em">Human-sovereign.</span></h2>
            <p className="sh-body mt-8">
              Three roles confer authority and do not merely exercise it,
              so none of them can be handed to a machine. None requires
              people to be more intelligent than the machine. Each
              requires that people hold the authority.
            </p>
            <a href={`${CA}/research/what-remains-human`} target="_blank" rel="noopener noreferrer" className="sh-link mt-8">
              Read What Remains Human <Arrow out />
            </a>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            {HUMAN.map(([role, why], i) => (
              <div key={role} className="py-7 border-t border-[var(--line)] last:border-b flex gap-6 items-baseline">
                <span className="sh-num">0{i + 1}</span>
                <div>
                  <h3 className="font-serif text-3xl">{role}</h3>
                  <p className="sh-body mt-2">{why}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sh-section">
        <div className="sh-wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="sh-eyebrow">The research</p>
              <h2 className="sh-h2 mt-6">A field being written in the open.</h2>
              <p className="sh-body mt-6">
                Twenty-five entries so far, from definitions to full
                papers. The central results are machine-checked, and the
                gaps our own proofs found in our drafts are published
                beside them.
              </p>
            </div>
            <a href={`${CA}/research`} target="_blank" rel="noopener noreferrer" className="sh-btn sh-btn--ink">
              All 25 entries <Arrow out />
            </a>
          </div>
          <div className="mt-12">
            {PAPERS.map(([id, title, what, path]) => (
              <a key={id} href={`${CA}${path}`} target="_blank" rel="noopener noreferrer" className="sh-index-row !grid-cols-1 lg:!grid-cols-[5rem_minmax(0,1fr)_minmax(0,1.2fr)_2.5rem]">
                <span className="sh-num">{id}</span>
                <span className="font-serif text-2xl md:text-[1.7rem] leading-tight">{title}</span>
                <span className="text-[1rem] leading-relaxed text-[#2b3644]">{what}</span>
                <span className="go hidden lg:block justify-self-end self-center"><Arrow out className="w-5 h-5" /></span>
              </a>
            ))}
          </div>
          <div className="mt-12 grid md:grid-cols-2 gap-x-16">
            <a href={`${CA}/syllabus`} target="_blank" rel="noopener noreferrer" className="group py-7 border-t border-[var(--line)] block">
              <span className="sh-h3 block">The 40-day syllabus</span>
              <span className="sh-body block mt-2">Six modules and forty lessons, from why documents fail machines to what institutions look like when authority is computable.</span>
            </a>
            <a href={`${CA}/examples`} target="_blank" rel="noopener noreferrer" className="group py-7 border-t border-[var(--line)] block">
              <span className="sh-h3 block">Worked examples</span>
              <span className="sh-body block mt-2">The EU AI Act, taken from 144 pages of regulation to a versioned authority that can be run and independently verified.</span>
            </a>
          </div>
        </div>
      </section>

      <section className="sh-section on-ink">
        <div className="sh-wrap grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="sh-eyebrow">The discipline and its protocol</p>
            <h2 className="sh-h2 mt-6">
              Computable Authority defines the discipline. NOMOS is the
              working protocol.
            </h2>
            <p className="sh-lede mt-8">
              Every claim in the field should be demonstrable on a real
              instrument. NOMOS is where the theory is built, tested and
              used.
            </p>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 flex flex-col gap-3 items-start">
            <Link href="/nomos-protocol" className="sh-btn sh-btn--gold">NOMOS <Arrow /></Link>
            <a href={CA} target="_blank" rel="noopener noreferrer" className="sh-btn sh-btn--line">computableauthority.com <Arrow out /></a>
          </div>
        </div>
      </section>
    </main>
  );
}
