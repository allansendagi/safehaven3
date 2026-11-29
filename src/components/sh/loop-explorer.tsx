"use client";

import React from "react";

export type LoopPart = {
  id: string;
  n: string;
  kind: string;
  name: string;
  line: string;
  body: string;
  built: { name: string; note: string; href: string }[];
  evidence: { n: string; label: string; tag?: string }[];
  mission?: string;
};

const ARCS = [
  "M300 62 A238 238 0 0 1 538 300",
  "M538 300 A238 238 0 0 1 300 538",
  "M300 538 A238 238 0 0 1 62 300",
  "M62 300 A238 238 0 0 1 300 62",
];
const DOTS: [number, number][] = [[300, 62], [538, 300], [300, 538], [62, 300]];
const LABELS: [number, number, "start" | "end"][] = [[590, 30, "end"], [590, 590, "end"], [10, 590, "start"], [10, 30, "start"]];

const ext = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});

/** The loop as the map of everything SafeHaven has built: four parts on one
 *  ring; choosing a part shows what it is, what exists, and the evidence. */
export function LoopExplorer({ parts }: { parts: LoopPart[] }) {
  const [cur, setCur] = React.useState(0);
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const p = parts[cur];

  const onKey = (e: React.KeyboardEvent, i: number) => {
    let n = -1;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") n = (i + 1) % parts.length;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") n = (i - 1 + parts.length) % parts.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = parts.length - 1;
    if (n < 0) return;
    e.preventDefault();
    setCur(n);
    refs.current[n]?.focus();
  };

  return (
    <div className="sh-lx">
      <div className="sh-lx__map">
        <svg viewBox="0 0 600 600" className="sh-lx__ring" aria-hidden="true">
          <circle cx="300" cy="300" r="238" fill="none" stroke="#182D21" strokeOpacity=".14" strokeWidth="2" />
          <circle cx="306" cy="293" r="238" fill="none" stroke="#182D21" strokeOpacity=".08" />
          {ARCS.map((d, i) => (
            <path key={i} d={d} fill="none" stroke="#182D21" strokeOpacity={i === cur ? 1 : 0.18} strokeWidth={i === cur ? 7 : 3} style={{ transition: "stroke .3s, stroke-width .3s" }} />
          ))}
          {DOTS.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i === cur ? 11 : 7} fill="#182D21" />
          ))}
          {parts.map((q, i) => (
            <text key={q.id} x={LABELS[i][0]} y={LABELS[i][1]} textAnchor={LABELS[i][2]} className="sh-lx__lab" fill={i === cur ? "#182D21" : "#5E6B63"}>
              {q.n} {q.kind.toUpperCase()}
            </text>
          ))}
          <text x="300" y="290" textAnchor="middle" className="sh-lx__mid">{p.name}</text>
          <text x="300" y="322" textAnchor="middle" className="sh-lx__midsub">{p.line}</text>
        </svg>
        <div role="tablist" aria-label="The four parts of the loop" className="sh-lx__tabs">
          {parts.map((q, i) => (
            <button
              key={q.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              role="tab"
              id={`lx-tab-${q.id}`}
              aria-selected={i === cur}
              aria-controls={`lx-panel-${q.id}`}
              tabIndex={i === cur ? 0 : -1}
              className="sh-lx__tab"
              onClick={() => setCur(i)}
              onKeyDown={(e) => onKey(e, i)}
            >
              <span className="sh-lx__tabn">{q.n}</span>
              <span>{q.kind}</span>
            </button>
          ))}
        </div>
      </div>

      <div role="tabpanel" id={`lx-panel-${p.id}`} aria-labelledby={`lx-tab-${p.id}`} tabIndex={0} className="sh-lx__panel">
        <span className="sh-eyebrow">{p.n} · {p.kind}</span>
        <h3 className="sh-lx__name">{p.name}</h3>
        <p className="sh-lx__line">{p.line}</p>
        {p.mission && <p className="sh-lx__mission"><span>Mission</span>{p.mission}</p>}
        <p className="sh-text">{p.body}</p>

        <div className="sh-lx__cols">
          <div>
            <span className="sh-label">What exists</span>
            <ul className="sh-lx__built">
              {p.built.map((b) => (
                <li key={b.name}>
                  <a href={b.href} {...ext(b.href)}>
                    <span className="sh-lx__bname">{b.name} <span aria-hidden="true">→</span></span>
                    <span className="sh-lx__bnote">{b.note}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <span className="sh-label">The evidence</span>
            <div className="sh-lx__ev">
              {p.evidence.map((e) => (
                <div key={e.label} className="sh-lx__evi">
                  <b>{e.n}</b>
                  <span>{e.label}</span>
                  {e.tag && <em>{e.tag}</em>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
