import type { Metadata } from "next";
import { Button, Eyebrow } from "@/components/sh/ui";

export const metadata: Metadata = {
  robots: { index: false, follow: true },
  alternates: { canonical: "/letter" },
  title: "A letter from the founder",
  description: "Why we are building a society that corrects itself. A letter from Allan Sendagi, founder of SafeHaven.",
};

/* DRAFT: built from SafeHaven's published lines. It stays labelled as a draft
   until Allan rewrites it in his own voice. */
export default function LetterPage() {
  return (
    <main className="sh-paper">
      <article style={{ maxWidth: 720, margin: "0 auto", padding: "clamp(56px,8vw,96px) max(24px, env(safe-area-inset-left, 0px)) clamp(72px,10vw,120px)" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 20, marginBottom: "clamp(40px,6vw,64px)" }}>
          <Eyebrow>A letter from the founder</Eyebrow>
          <h1 className="sh-display" style={{ fontSize: "clamp(40px,6vw,72px)", lineHeight: 1.04 }}>
            Why we are building <span className="sh-g">a society that corrects itself.</span>
          </h1>
          <span className="sh-mono" style={{ fontSize: 12.5, color: "#5E6B63", letterSpacing: ".06em" }}>
            DOHA · DRAFT FOR ALLAN TO REWRITE IN HIS OWN VOICE
          </span>
        </div>

        <div className="sh-letter">
          <p className="drop">
            I founded SafeHaven to prepare civilisation for the advent of artificial intelligence and superintelligence. That sentence can sound grand. What it means in practice is narrower and more urgent: making sure the people who will live with these systems still have a hand on the decisions about them.
          </p>
          <p>
            AI advances exponentially. Human systems adapt linearly. Our laws, our schools, our institutions of oversight were built to move at the pace of the problems they were made for. They are good at what they do. They were never designed to keep up with a technology that changes faster each year than they can convene.
          </p>
          <p>
            The usual answer is better technology. Faster models, safer models, smarter tools. That work matters, and others are doing it well. But the gap we worry about is not a gap in intelligence. It is a gap in readiness: in whether a society can notice what is happening to it, say what it wants, act on that, and hold its machines to it.
          </p>
          <p>No single institution can close that gap. So we built a loop.</p>
          <p>
            It begins in a room. At an AI TownSquare, twenty-five people from across a society spend an hour on one question that matters to them, and within two days a public Civic Brief records what they concluded. Their words become evidence in the Societal Readiness Index, which scores a society&apos;s capacity to adapt and, unlike other indices, asks the public. The Readiness Institute acts on the weakest points the Index finds. And Computable Authority makes the result binding where it counts: on the systems that act on our behalf, in a form anyone can verify.
          </p>
          <p>Then the room meets again, and the loop turns.</p>
          <p>
            A self-correcting society is not one that never errs. It is one that finds its errors quickly and has the means to fix them. That is the future I wrote about, and it is the one we are trying to build, one city, one brief and one rule at a time.
          </p>
          <p>
            None of this is built by one organisation. If you run a city, a regulator, a hospital, a bank or a school; if you study how societies change; or if you simply want a seat in the room, I would like to hear from you.
          </p>
        </div>

        <div style={{ marginTop: 56, paddingTop: 36, borderTop: "1px solid var(--sh-hair)", display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span className="sh-serif" style={{ fontSize: 40, fontWeight: 500, lineHeight: 1 }}>Allan Sendagi</span>
            <span style={{ fontSize: 15, color: "#5E6B63" }}>
              Founder, SafeHaven · Author of <em>The Self-Correcting Future</em>
            </span>
          </div>
        </div>

        <div style={{ marginTop: 72, display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Button href="/#join" blockOnPhone>Work with us →</Button>
          <Button href="/ai-townsquare" variant="line" blockOnPhone>Take a seat in the room</Button>
          <Button href="/book" variant="line" blockOnPhone>Read the book</Button>
        </div>
      </article>
    </main>
  );
}
