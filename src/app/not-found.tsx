import Link from "next/link";

export default function NotFound() {
  return (
    <main className="sh-ink" style={{ minHeight: "70vh", display: "flex", alignItems: "center" }}>
      <div className="sh-wrap sh-dark" style={{ display: "flex", flexDirection: "column", gap: 24, paddingBlock: 120 }}>
        <span className="sh-eyebrow">404 · Not found</span>
        <h1 className="sh-display" style={{ fontSize: "clamp(40px,6vw,88px)", maxWidth: 900 }}>
          This page isn&apos;t part of the loop. <span className="sh-g">Yet.</span>
        </h1>
        <p className="sh-lede">The address may have changed. Everything SafeHaven builds starts from the homepage.</p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Link href="/" className="sh-btn sh-btn--gold">Back to SafeHaven</Link>
          <Link href="/#nomos" className="sh-btn sh-btn--line-d">Explore NOMOS</Link>
        </div>
      </div>
    </main>
  );
}
