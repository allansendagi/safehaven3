import Link from "next/link";
import GapChart from "@/components/site/GapChart";
import Arrow from "@/components/site/Arrow";
import HomeNewsletterSignup from "@/components/HomeNewsletterSignup";
import Equation, { TERMS } from "@/components/site/Equation";

const SYSTEMS = [
  {
    n: "01",
    role: "Dialogue",
    name: "AI TownSquare",
    line: "Give society a place to think together.",
    now: "Twenty-five people from across a society, one question, sixty minutes, and a public Civic Brief within 48 hours. First convened at DIFC, Dubai, in April 2026.",
    href: "/ai-townsquare",
  },
  {
    n: "02",
    role: "Measurement",
    name: "Societal Readiness Index",
    line: "Know where we stand.",
    now: "Six pillars of a society's capacity to adapt to AI, scored from policy and infrastructure data and from what citizens say in the room. In pilot, with Dubai and the UAE as the first cohort.",
    href: "/readiness",
  },
  {
    n: "03",
    role: "Action",
    name: "Readiness Institute",
    line: "Turn the gaps into progress.",
    now: "Research and programmes aimed at the weakest pillars the Index finds, then measured again to see what moved.",
    href: "/readiness-institute",
  },
  {
    n: "04",
    role: "Authority",
    name: "Computable Authority",
    line: "Authorize the act, not the agent.",
    now: "The discipline of making institutional authority executable by machines and verifiable by anyone who did not write it. Its research is published in the open, and NOMOS is its working protocol.",
    href: "/computable-authority",
  },
];

const QUESTIONS = [
  "What should we do?",
  "Who gets to decide?",
  "Are people ready?",
  "What authority governs the action?",
  "How do we know the system acted correctly?",
];

const RECORD = [
  {
    when: "April 2026",
    what: "AI TownSquare Dubai",
    detail: "Twenty-five cross-sector participants met at the Dubai International Financial Centre to examine AI and employment. The Civic Brief is public.",
    href: "https://www.aitownsquare.org/briefs/CB-DXB-001/",
    label: "Read the Civic Brief",
    out: true,
  },
  {
    when: "In pilot",
    what: "Societal Readiness Index",
    detail: "The first cohort is scored across six pillars as a pilot baseline, with the method and its limits published beside the numbers.",
    href: "/readiness",
    label: "See the Index",
    out: false,
  },
  {
    when: "25 entries",
    what: "Computable Authority",
    detail: "A research library that defines the field, with its central result, that the agent is not an input to the verdict, proved in Lean.",
    href: "https://www.computableauthority.com/research",
    label: "Read the research",
    out: true,
  },
  {
    when: "Live",
    what: "NOMOS",
    detail: "An open specification, a verifier anyone can run, and a public exchange where laws such as the EU AI Act and Gulf data protection laws are published as verifiable authority.",
    href: "https://www.nomosprotocol.com",
    label: "Visit nomosprotocol.com",
    out: true,
  },
  {
    when: "Published",
    what: "Towards Societal Readiness",
    detail: "The manifesto and white paper that set out the argument: the defining problem of the AI era is exponential technology meeting linear adaptation.",
    href: "/readiness/white-paper",
    label: "Read the manifesto",
    out: false,
  },
];

const DOORS = [
  {
    who: "Governments and regulators",
    what: "Host an AI TownSquare, benchmark readiness, or publish your rules as authority that AI systems can be held to.",
  },
  {
    who: "Institutions",
    what: "Find where your organisation is unready, and make your own policies enforceable where your systems act.",
  },
  {
    who: "Researchers and citizens",
    what: "Take a seat in the dialogue, contribute to the Index, or work with the Institute on what closes the gap.",
  },
];

export default function Home() {
  return (
    <main>
      {/* 01. The claim */}
      <section className="on-ink overflow-hidden">
        <div className="sh-wrap pt-16 pb-14 md:pt-24 md:pb-20">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-6 items-end">
            <div className="lg:col-span-7">
              <p className="sh-eyebrow sh-fade">Civic infrastructure for the Intelligence Age</p>
              <h1 className="sh-display mt-7 sh-fade sh-fade--1">
                Preparing civilization for the <span className="sh-em">age of AI.</span>
              </h1>
              <p className="sh-lede mt-8 sh-fade sh-fade--2">
                AI advances exponentially. Human systems adapt linearly.
                SafeHaven builds the infrastructure that closes the gap.
              </p>
              <div className="mt-10 flex flex-wrap gap-3 sh-fade sh-fade--3">
                <a href="#system" className="sh-btn sh-btn--gold">
                  See the system <Arrow />
                </a>
                <Link href="/join" className="sh-btn sh-btn--line">
                  Work with us
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5 lg:pb-2">
              <GapChart className="w-full h-auto" />
            </div>
          </div>
        </div>

        {/* The four systems, as the page's contents line */}
        <div className="border-t border-[var(--line-on-ink)]">
          <div className="sh-wrap grid grid-cols-2 lg:grid-cols-4">
            {SYSTEMS.map((s, i) => (
              <Link
                key={s.n}
                href={s.href}
                className={`group py-6 pr-4 ${i % 2 === 1 ? "pl-5" : ""} lg:pl-6 lg:first:pl-0 border-[var(--line-on-ink)] ${
                  i % 2 === 1 ? "border-l" : ""
                } ${i > 1 ? "border-t lg:border-t-0" : ""} ${i > 0 ? "lg:border-l" : ""}`}
              >
                <span className="sh-num">
                  {s.n} · {s.role}
                </span>
                <span className="mt-2 flex items-center gap-2 font-serif text-xl md:text-2xl group-hover:text-gold transition-colors">
                  {s.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 02. Why intelligence is not enough */}
      <section className="sh-section">
        <div className="sh-wrap grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6">
            <p className="sh-eyebrow">The problem</p>
            <h2 className="sh-h2 mt-6">
              The Intelligence Age needs more than intelligence.
            </h2>
            <p className="sh-body mt-8">
              AI is becoming capable of reasoning, creating, predicting and
              acting. The institutions, laws and skills that are meant to
              keep pace with it move at the speed they always have. Each year
              the distance between the two grows, and capability alone does
              nothing to close it.
            </p>
            <p className="sh-body mt-5">
              SafeHaven works on the layer between what AI can do and what
              human systems are ready for.
            </p>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="sh-num mb-2">Intelligence alone does not tell us</p>
            <ol>
              {QUESTIONS.map((q, i) => (
                <li
                  key={q}
                  className="flex gap-5 items-baseline py-5 border-b border-[var(--line)]"
                >
                  <span className="sh-num">0{i + 1}</span>
                  <span className="font-serif text-2xl md:text-[1.75rem] leading-tight">{q}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 03. The system */}
      <section id="system" className="sh-section on-paper-2 scroll-mt-16">
        <div className="sh-wrap">
          <div className="max-w-3xl">
            <p className="sh-eyebrow">The SafeHaven system</p>
            <h2 className="sh-h2 mt-6">
              A civic operating system for the Intelligence Age.
            </h2>
            <p className="sh-body mt-8">
              Four connected systems that help people, institutions and
              societies understand AI, measure where they stand, adapt, and
              govern what increasingly capable machines are allowed to do.
              Dialogue. Measurement. Action. Computable Authority.
            </p>
          </div>

          <div className="mt-14">
            {SYSTEMS.map((s) => (
              <Link key={s.n} href={s.href} className="sh-index-row">
                <span className="sh-num">{s.n}</span>
                <span className="sh-eyebrow">{s.role}</span>
                <span>
                  <span className="block font-serif text-3xl md:text-[2.1rem] leading-[1.1]">{s.name}</span>
                  <span className="block mt-2 font-serif italic text-xl text-muted">{s.line}</span>
                </span>
                <span className="text-[1rem] leading-relaxed text-[#2b3644]">{s.now}</span>
                <span className="go hidden lg:block justify-self-end self-center">
                  <Arrow className="w-5 h-5" />
                </span>
              </Link>
            ))}
          </div>

          <p className="mt-12 font-serif text-2xl md:text-3xl leading-snug max-w-4xl">
            Dialogue surfaces what matters. Measurement shows where we stand.
            Action closes the gaps. Authority makes the result hold.{" "}
            <span className="sh-em">Then we measure again.</span>
          </p>
        </div>
      </section>

      {/* 04. Computable Authority */}
      <section className="sh-section on-ink">
        <div className="sh-wrap">
          <div className="grid lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-7">
              <p className="sh-eyebrow">Computable Authority · An emerging discipline</p>
              <h2 className="sh-h1 mt-6">
                Authorize the act, <span className="sh-em">not the agent.</span>
              </h2>
            </div>
            <p className="sh-lede lg:col-span-5">
              Machines must be able to determine what they can do and also
              what they are authorised to do. SafeHaven founded the
              discipline that makes institutional authority executable by
              machines and verifiable by anyone who did not write it.
            </p>
          </div>

          <div className="mt-16 pt-12 border-t border-[var(--line-on-ink)] grid lg:grid-cols-12 gap-12 items-center">
            <Equation className="lg:col-span-7 text-[clamp(2.5rem,6.2vw,5.25rem)]" />
            <dl className="lg:col-span-5">
              {TERMS.map(([sym, means]) => (
                <div key={sym} className="flex gap-6 items-baseline py-3 border-b border-[var(--line-on-ink)]">
                  <dt className="font-serif italic text-2xl text-gold w-6">{sym}</dt>
                  <dd className="text-[0.98rem] opacity-80">{means}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-14 grid md:grid-cols-3 gap-x-12 gap-y-8">
            {[
              ["The agent is not an input.", "Authority is the institution's sealed rules, applied to proven facts about the exact action, by the system that would change. Proved in Lean."],
              ["Machine-enforced. Human-sovereign.", "People still grant authority, decide the cases it reserves, and answer for the result."],
              ["Built, and in use.", "NOMOS is the working protocol: an open specification, a verifier anyone can run, and laws published as authority."],
            ].map(([head, body]) => (
              <div key={head}>
                <h3 className="sh-h3">{head}</h3>
                <p className="sh-body mt-3">{body}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-3">
            <Link href="/computable-authority" className="sh-btn sh-btn--gold">
              Computable Authority <Arrow />
            </Link>
            <Link href="/nomos-protocol" className="sh-btn sh-btn--line">
              NOMOS, the protocol <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* 05. What exists today */}
      <section className="sh-section">
        <div className="sh-wrap">
          <p className="sh-eyebrow">On the record</p>
          <h2 className="sh-h2 mt-6 max-w-3xl">What exists today.</h2>

          <div className="mt-14 grid md:grid-cols-2 gap-x-16">
            {RECORD.map((r) => (
              <article key={r.what} className="py-8 border-t border-[var(--line)]">
                <p className="sh-num">{r.when}</p>
                <h3 className="sh-h3 mt-3">{r.what}</h3>
                <p className="sh-body mt-3">{r.detail}</p>
                {r.out ? (
                  <a href={r.href} target="_blank" rel="noopener noreferrer" className="sh-link mt-5 text-[0.95rem]">
                    {r.label} <Arrow out />
                  </a>
                ) : (
                  <Link href={r.href} className="sh-link mt-5 text-[0.95rem]">
                    {r.label} <Arrow />
                  </Link>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 06. The vision */}
      <section className="sh-section on-ink">
        <div className="sh-wrap">
          <p className="sh-eyebrow">Our vision</p>
          <h2 className="sh-h1 mt-6 max-w-5xl">
            A civilization capable of keeping pace with{" "}
            <span className="sh-em">its own intelligence.</span>
          </h2>
          <p className="sh-lede mt-8">
            Humanity&rsquo;s greatest challenge is not simply creating more
            intelligent machines. It is developing the capacity of our
            institutions and societies to adapt alongside them.
          </p>

          <dl className="mt-16 grid md:grid-cols-3 border-t border-[var(--line-on-ink)]">
            {[
              ["The industrial age", "We built infrastructure for physical power."],
              ["The information age", "We built infrastructure for information."],
              [
                "The Intelligence Age",
                "We need infrastructure for collective intelligence, societal adaptation and institutional authority.",
              ],
            ].map(([age, built], i) => (
              <div
                key={age}
                className={`py-8 md:py-10 md:pr-10 border-[var(--line-on-ink)] ${
                  i > 0 ? "border-t md:border-t-0 md:border-l md:pl-10" : ""
                }`}
              >
                <dt className={`sh-num ${i === 2 ? "!text-gold" : ""}`}>{age}</dt>
                <dd className={`mt-4 font-serif text-2xl leading-snug ${i === 2 ? "" : "opacity-70"}`}>{built}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 font-serif italic text-3xl text-gold">SafeHaven is building it.</p>
        </div>
      </section>

      {/* 07. Take part */}
      <section className="sh-section">
        <div className="sh-wrap">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <p className="sh-eyebrow">Take part</p>
              <h2 className="sh-h2 mt-6">Help build the Intelligence Age.</h2>
              <p className="sh-body mt-8">
                None of this is built by one organisation. We work with the
                people who govern, the institutions that deploy, and the
                citizens who live with the result.
              </p>
              <Link href="/join" className="sh-btn sh-btn--ink mt-10">
                Start a conversation <Arrow />
              </Link>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              {DOORS.map((d) => (
                <div key={d.who} className="py-7 border-t border-[var(--line)] last:border-b">
                  <h3 className="sh-h3">{d.who}</h3>
                  <p className="sh-body mt-2">{d.what}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="on-ink-2">
        <div className="sh-wrap py-16 md:py-20 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="sh-eyebrow">The Readiness Institute newsletter</p>
            <p className="mt-4 font-serif text-3xl md:text-4xl leading-tight">
              Research and field notes on how societies adapt to AI.
            </p>
          </div>
          <HomeNewsletterSignup />
        </div>
      </section>
    </main>
  );
}
