import React from "react";

/** The arrow used in links and buttons; `out` marks a link that leaves the site. */
const Arrow = ({ out = false, className = "" }: { out?: boolean; className?: string }) => (
  <svg
    className={`arrow ${className}`}
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    aria-hidden="true"
  >
    {out ? <path d="M3 11L11 3M5 3h6v6" /> : <path d="M1 7h12M8 2l5 5-5 5" />}
  </svg>
);

export default Arrow;
