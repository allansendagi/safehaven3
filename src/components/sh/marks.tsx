import React from "react";

/** SafeHaven's mark: three overlapping circles. `arc` adds the gold quadrant
 *  (TownSquare's sub-brand marks use quadrant 1). */
export function RingMark({
  size = 34,
  color = "currentColor",
  stroke = 1.1,
  arc = false,
}: {
  size?: number;
  color?: string;
  stroke?: number;
  arc?: boolean;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <g fill="none" stroke={color} strokeWidth={stroke}>
        <circle cx="20" cy="20" r="16" />
        <circle cx="21.2" cy="19" r="16" />
        <circle cx="19" cy="21" r="15.6" />
      </g>
      {arc && <path d="M20 4 A16 16 0 0 1 36 20" fill="none" stroke="#FFD60A" strokeWidth="2.4" />}
    </svg>
  );
}

const QUADRANT_ARCS = [
  "M20 4 A16 16 0 0 1 36 20",
  "M36 20 A16 16 0 0 1 20 36",
  "M20 36 A16 16 0 0 1 4 20",
  "M4 20 A16 16 0 0 1 20 4",
];

/** Each system owns one quadrant of the ring: 1 dialogue, 2 measurement,
 *  3 action, 4 authority. */
export function QuadrantMark({
  q,
  size = 40,
  dark = false,
}: {
  q: 1 | 2 | 3 | 4;
  size?: number;
  dark?: boolean;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" style={{ flex: "none" }}>
      <circle cx="20" cy="20" r="16" fill="none" stroke={dark ? "#FFFFFF" : "#182D21"} strokeOpacity={dark ? 0.3 : 0.25} />
      <path d={QUADRANT_ARCS[q - 1]} fill="none" stroke={dark ? "#A9C7B4" : "#FFD60A"} strokeWidth="3" />
    </svg>
  );
}

/** Large quadrant artwork for the system bands: the system's quarter of the
 *  ring, drawn big, with its orbiting point. */
export function QuadrantArt({ q }: { q: 1 | 2 | 3 | 4 }) {
  const arcs = [
    ["M300 80 A220 220 0 0 1 520 300", 300, 80],
    ["M520 300 A220 220 0 0 1 300 520", 520, 300],
    ["M300 520 A220 220 0 0 1 80 300", 300, 520],
    ["M80 300 A220 220 0 0 1 300 80", 80, 300],
  ] as const;
  const [d, cx, cy] = arcs[q - 1];
  return (
    <svg viewBox="0 0 600 600" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style={{ position: "absolute", inset: 0 }}>
      <g fill="none" stroke="#FFFFFF">
        <circle cx="300" cy="300" r="220" strokeOpacity=".16" />
        <circle cx="308" cy="292" r="220" strokeOpacity=".09" />
        <circle cx="300" cy="300" r="236" strokeOpacity=".12" strokeDasharray="1 8" />
      </g>
      <path d={d} fill="none" stroke="#A9C7B4" strokeWidth="4" />
      <circle cx={cx} cy={cy} r="8" fill="#FFD60A" />
      <circle cx={cx} cy={cy} r="20" fill="none" stroke="#FFD60A" strokeOpacity=".45" />
    </svg>
  );
}

/** The original SafeHaven logo (wordmark set in the three circles), from
 *  public/images/logo. White on dark grounds, navy on paper. */
export function Logo({ height = 48, tone = "white", vector = false }: { height?: number; tone?: "white" | "navy"; vector?: boolean }) {
  const w = vector ? Math.round((height * 760) / 530) : Math.round((height * 749) / 527);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/images/logo/safehaven-logo-${tone}.${vector ? "svg" : "png"}`}
      alt="SafeHaven"
      width={w}
      height={height}
      style={{ display: "block", width: w, height }}
    />
  );
}
