import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/site/PageHero";
import Arrow from "@/components/site/Arrow";

export const metadata: Metadata = {
  alternates: { canonical: "/nomos-protocol" },
  title: "NOMOS",
  description:
    "NOMOS makes institutional authority computable, and verifiable where the act takes effect. Authorize the act, not the agent.",
};

const STEPS = [
  [
    "Compile",
    "A law, regulation or policy is read into rules. Each rule cites the sentence it came from, a person reviews it, and the result is sealed with a signature anyone can check.",
  ],
  [
    "Ask",
    "Before an AI system acts, it asks. The answer is AUTHORIZED, DENIED or ESCALATED to a named person, and it states which rule decided. No model is involved in the decision.",
  ],
  [
    "Carry",
    "An Act is one exact action carried with its proof. The system that commits the change verifies it for itself, without having met the party that sent it.",
  ],
];

const OPEN = [
  ["An open specification", "The format and the checks are published, so anyone can build an independent implementation.", "https://github.com/nomos-spec/spec"],
  ["A verifier anyone can run", "A sealed rule set can be checked offline with a public key. No account, and no call to NOMOS.", "https://www.nomosprotocol.com/docs"],
  ["A public Exchange", "Laws such as the EU AI Act and Gulf data protection laws, published as authority that agents and systems can query.", "https://www.nomosprotocol.com/exchange"],
  ["The research", "Computable Authority: the papers behind the protocol, the proofs, and the questions that remain open.", "https://www.computableauthority.com/research"],
];

export default function NomosProtocolPage() {
  return (
    <main>
      <PageHero
        eyebrow="The mission · The working protocol of Computable Authority"
        title={<>NOMOS. <span className="sh-em">Enabling Computable Authority for the next era of civilisation.</span></>}
        lede="AI systems can act faster than institutions can explain their authority. NOMOS turns laws, regulations and policies into rules a machine can check and anyone can verify, so that an AI system acts only where an institution has said it may."
      >
        <a href="https://www.nomosprotocol.com" target="_blank" rel="noopener noreferrer" className="sh-btn sh-btn--gold">
          Visit nomosprotocol.com <Arrow out />
        </a>
        <a href="https://www.nomosprotocol.com/whitepaper" target="_blank" rel="noopener noreferrer" className="sh-btn sh-btn--line">
          Read the whitepaper <Arrow out />
        </a>
      </PageHero>

      <section className="sh-section">
        <div className="sh-wrap">
          <p className="sh-eyebrow">The principle</p>
          <p className="sh-display mt-6 max-w-5xl">
            Authorize the act, <span className="sh-em">not the agent.</span>
          </p>
          <div className="mt-14 grid lg:grid-cols-2 gap-x-16 gap-y-6">
            <p className="sh-body">
              Giving an AI agent a login tells a system who is acting. It
              says nothing about whether this particular action is allowed:
              this payment, this transfer of personal data, this decision
              about a person. Institutions answer that question with law
              and policy, written for people to read.
            </p>
            <p className="sh-body">
              Computable Authority is the discipline that studies this
              problem. NOMOS is its working protocol: it makes that
              authority something software can be held to.
              The rule that permits an action, the institution that issued
              it and the people who approved it travel with the action
              itself, and are checked at the point where it takes effect.
            </p>
          </div>
        </div>
      </section>

      <section className="sh-section on-paper-2">
        <div className="sh-wrap">
          <p className="sh-eyebrow">How it works</p>
          <h2 className="sh-h2 mt-6 max-w-3xl">From a written rule to a verified act.</h2>
          <ol className="mt-14 grid md:grid-cols-3 gap-x-12">
            {STEPS.map(([name, what], i) => (
              <li key={name} className="py-8 border-t-2 border-[var(--ink)]">
                <span className="sh-num">Step 0{i + 1}</span>
                <h3 className="font-serif text-3xl mt-3">{name}</h3>
                <p className="sh-body mt-4">{what}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sh-section">
        <div className="sh-wrap">
          <p className="sh-eyebrow">Built in the open</p>
          <h2 className="sh-h2 mt-6 max-w-3xl">Authority should not depend on trusting us.</h2>
          <div className="mt-14 grid md:grid-cols-2 gap-x-16">
            {OPEN.map(([name, what, href]) => (
              <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="group py-8 border-t border-[var(--line)] flex items-start justify-between gap-6">
                <span>
                  <span className="sh-h3 block">{name}</span>
                  <span className="sh-body block mt-2">{what}</span>
                </span>
                <span className="mt-2 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"><Arrow out className="w-5 h-5" /></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="sh-section on-ink">
        <div className="sh-wrap grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="sh-eyebrow">Why it belongs to SafeHaven</p>
            <h2 className="sh-h2 mt-6">Readiness has to end in something that holds.</h2>
            <p className="sh-lede mt-8">
              Dialogue, measurement and action tell a society what its rules
              should be. NOMOS is how those rules reach the machines that
              are expected to follow them.
            </p>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 flex flex-col gap-3 items-start">
            <a href="https://www.nomosprotocol.com/contact" target="_blank" rel="noopener noreferrer" className="sh-btn sh-btn--gold">Request a briefing <Arrow out /></a>
            <Link href="/computable-authority" className="sh-btn sh-btn--line">The discipline <Arrow /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
