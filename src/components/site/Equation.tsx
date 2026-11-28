import React from "react";

/** V = Eval_A(a, F, t), the equation that defines an authorized action. */
const Equation = ({ className = "" }: { className?: string }) => (
  <p
    className={`font-serif italic tracking-[-0.01em] leading-none whitespace-nowrap ${className}`}
    aria-label="V equals Eval, under authority A, of action a, facts F and time t"
  >
    <span aria-hidden="true">
      V <span className="not-italic opacity-60">=</span> Eval
      <sub className="text-[0.5em] align-baseline relative top-[0.25em] text-gold">A</sub>
      <span className="not-italic">(</span>a<span className="not-italic">,</span> F
      <span className="not-italic">,</span> t<span className="not-italic">)</span>
    </span>
  </p>
);

export const TERMS: [string, string][] = [
  ["A", "The institution's sealed, versioned authority"],
  ["a", "The exact action"],
  ["F", "Proven facts"],
  ["t", "The moment of action"],
  ["V", "Authorized, denied, escalated or incomplete"],
];

export default Equation;
