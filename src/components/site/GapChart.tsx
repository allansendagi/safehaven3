import React from "react";

/**
 * The thesis as a picture: AI capability climbs exponentially, human systems
 * adapt in a straight line, and the space between them is the readiness gap.
 * The dashed line is the point of SafeHaven: the same human systems, bending
 * upward once the civic infrastructure exists. A diagram of the argument,
 * not a plot of measured data.
 */
const GapChart = ({ className = "" }: { className?: string }) => {
  return (
    <svg
      viewBox="0 0 600 480"
      className={className}
      role="img"
      aria-label="Diagram: AI capability rises exponentially while human systems adapt linearly. The widening space between them is the readiness gap. A dashed line shows human systems bending upward with civic infrastructure."
    >
      <defs>
        <pattern id="sh-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="7" stroke="var(--gold)" strokeWidth="1" opacity="0.55" />
        </pattern>
      </defs>

      {/* Axes */}
      <line x1="40" y1="20" x2="40" y2="430" stroke="var(--line-on-ink)" />
      <line x1="40" y1="430" x2="580" y2="430" stroke="var(--line-on-ink)" />
      {[110, 190, 270, 350].map((y) => (
        <line key={y} x1="40" y1={y} x2="580" y2={y} stroke="var(--line-on-ink)" strokeDasharray="2 6" opacity="0.6" />
      ))}

      {/* The gap */}
      <path
        className="sh-fade sh-fade--late"
        d="M40,420 C330,416 470,330 570,40 L570,335 Z"
        fill="url(#sh-hatch)"
      />

      {/* Human systems: linear */}
      <path
        className="sh-draw"
        pathLength={1}
        d="M40,420 L570,335"
        fill="none"
        stroke="var(--paper)"
        strokeWidth="1.5"
        opacity="0.85"
      />

      {/* Human systems, with civic infrastructure */}
      <path
        className="sh-fade sh-fade--late"
        d="M40,420 C280,400 440,300 570,160"
        fill="none"
        stroke="var(--paper)"
        strokeWidth="1.5"
        strokeDasharray="5 6"
      />

      {/* AI capability: exponential */}
      <path
        className="sh-draw"
        pathLength={1}
        d="M40,420 C330,416 470,330 570,40"
        fill="none"
        stroke="var(--gold)"
        strokeWidth="2.25"
      />
      <circle className="sh-fade sh-fade--late" cx="570" cy="40" r="4" fill="var(--gold)" />

      <g fontFamily="var(--font-mono)" fontSize="13" letterSpacing="1.3" className="sh-fade sh-fade--late">
        <text x="560" y="28" textAnchor="end" fill="var(--gold)">AI CAPABILITY</text>
        <text x="570" y="392" textAnchor="end" fill="var(--paper)" opacity="0.85">HUMAN SYSTEMS</text>
        <text x="380" y="262" textAnchor="end" fill="var(--paper)">WITH CIVIC INFRASTRUCTURE</text>
        <text x="470" y="150" textAnchor="end" fill="var(--gold)">THE READINESS GAP</text>
        <line x1="478" y1="146" x2="520" y2="170" stroke="var(--gold)" strokeWidth="1" />
        <text x="580" y="452" textAnchor="end" fill="var(--paper)" opacity="0.5">TIME →</text>
      </g>
    </svg>
  );
};

export default GapChart;
