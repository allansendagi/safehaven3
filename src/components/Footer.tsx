import React from "react";
import Link from "next/link";

const col = "text-[0.93rem] text-[rgba(245,242,234,0.72)] hover:text-paper transition-colors";

const Footer = () => {
  return (
    <footer className="on-ink">
      <div className="sh-wrap pt-20 pb-10">
        <p className="font-serif text-[clamp(2rem,5vw,3.75rem)] leading-[1.05] tracking-[-0.02em] max-w-4xl">
          Civic infrastructure for{" "}
          <span className="sh-em">the Intelligence Age.</span>
        </p>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
          <div>
            <h2 className="sh-eyebrow mb-5">The system</h2>
            <ul className="space-y-3">
              <li><Link href="/ai-townsquare" className={col}>AI TownSquare</Link></li>
              <li><Link href="/readiness" className={col}>Societal Readiness Index</Link></li>
              <li><Link href="/readiness-institute" className={col}>Readiness Institute</Link></li>
              <li><Link href="/computable-authority" className={col}>Computable Authority</Link></li>
              <li><Link href="/nomos-protocol" className={col}>NOMOS</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="sh-eyebrow mb-5">Read</h2>
            <ul className="space-y-3">
              <li><Link href="/readiness/white-paper" className={col}>The manifesto</Link></li>
              <li><Link href="/book" className={col}>The book</Link></li>
              <li><a href="https://readinessinstitute.substack.com" target="_blank" rel="noopener noreferrer" className={col}>Newsletter</a></li>
              <li><a href="https://www.computableauthority.com/research" target="_blank" rel="noopener noreferrer" className={col}>Research library</a></li>
            </ul>
          </div>

          <div>
            <h2 className="sh-eyebrow mb-5">Elsewhere</h2>
            <ul className="space-y-3">
              <li><a href="https://aitownsquare.org" target="_blank" rel="noopener noreferrer" className={col}>aitownsquare.org</a></li>
              <li><a href="https://www.computableauthority.com" target="_blank" rel="noopener noreferrer" className={col}>computableauthority.com</a></li>
              <li><a href="https://www.nomosprotocol.com" target="_blank" rel="noopener noreferrer" className={col}>nomosprotocol.com</a></li>
              <li><a href="https://linkedin.com/company/safehavenai" target="_blank" rel="noopener noreferrer" className={col}>LinkedIn</a></li>
              <li><a href="https://x.com/AITownSquare" target="_blank" rel="noopener noreferrer" className={col}>X</a></li>
            </ul>
          </div>

          <div>
            <h2 className="sh-eyebrow mb-5">SafeHaven</h2>
            <ul className="space-y-3">
              <li><Link href="/about" className={col}>About</Link></li>
              <li><Link href="/join" className={col}>Work with us</Link></li>
              <li><a href="mailto:allan@safehavenai.world" className={`${col} break-all`}>allan@safehavenai.world</a></li>
              <li className="text-[0.93rem] text-[rgba(245,242,234,0.72)]">+974 5017 6561</li>
            </ul>
          </div>
        </div>

        <hr className="sh-rule mt-16" />

        <div className="mt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4 font-mono text-[0.7rem] tracking-[0.1em] uppercase text-[rgba(245,242,234,0.5)]">
          <p>&copy; {new Date().getFullYear()} SafeHaven</p>
          <p>
            Qatar · SafeHaven AI LLC
            <span className="mx-3">/</span>
            UAE · SafeHaven AI Ltd.
            <span className="mx-3">/</span>
            USA · SafeHaven AI Corp.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
