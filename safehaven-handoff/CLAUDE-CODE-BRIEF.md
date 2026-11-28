# SafeHaven redesign — brief for Claude Code

Paste this into Claude Code from inside the `allansendagi/safehaven3` repo, with this folder (`safehaven-handoff/`) copied to the repo root.

---

Rebuild the SafeHaven site (Next.js 13 App Router, `src/app/`) to match the redesign in `safehaven-handoff/`.

**Sources of truth, in order**
1. `safehaven-handoff/canvas-source/*.dc.html`: one file per page design. Each is self-contained HTML with inline styles: copy layout, spacing, sizes and copy exactly. Ignore the canvas wrapper (`<script src="./support.js">`, `<x-dc>`, `<helmet>`, the `text/x-dc` script); in `HomePlatform.dc.html` that script holds the audience-tab data and the tab logic, which you re-implement as a React client component. `{{ }}` holes are template bindings into that script.
2. The spec: https://claude.ai/artifact/75CU8YTQQD2GZVd7eHWDYa (tokens, components, page structure, interaction and accessibility rules, open items).
3. The live canvas: https://claude.ai/artifact/FMrJQ1VkRCysQyQg7Q1y38 (read it to see the designs).
4. `safehaven-handoff/tokens/safehaven.css` / `.json`: merge into `src/app/globals.css`, keeping the existing `sh-` names where they already match.

**Rules**
- Work on a new branch; do not push or open a PR until asked.
- Fonts are already installed via @fontsource (Newsreader, Public Sans, IBM Plex Mono): use those, not Google Fonts links.
- `/_blob/1350d51f073fa38315b652f2d1531b31` in the sources is Allan's photo: use `safehaven-handoff/assets/allan-sendagi.jpg` (copy to `public/`).
- Keep the hatched photo placeholders as a `PhotoFrame` component with a caption prop; never add stock images.
- Keep every "pilot" / "illustrative" label beside Readiness Index figures. Computable Authority is the discipline, NOMOS its protocol.
- Don't link privacy/terms pages. Placeholder links stay `#` and are listed in your summary.
- `npm run build` must pass. Honour `prefers-reduced-motion`. Check each page at 390px and 1440px.

**Order**
1. Shared components: Header, Footer, Button, Eyebrow, RingMark, QuadrantMark, HeroRing, PhotoFrame, Stat, PillarBar.
2. `/ai-townsquare` from `TownSquare.dc.html` (the route already exists; replace its page).
3. `/letter` from `Letter.dc.html` (new route).
4. `/` — **ask Allan first** which homepage: Option A (`Main.dc.html`, institution layout) or Option B (`HomePlatform.dc.html`, platform layout), or a mix. `HomeMobile.dc.html` shows how A collapses on a phone. `Rationale.dc.html` is notes, not a page.
5. Leave the other existing routes (readiness, readiness-institute, computable-authority, nomos-protocol, etc.) working; restyle their header/footer only, and list them as next candidates.

**Open items you cannot resolve** (leave clearly marked, list at the end): DIFC photos, the founder's letter is draft text, book title (*The Self-Correcting Future* vs *The AI Roadmap*), the "founded the discipline" claim, TownSquare phase timings and CB-DXB-001 findings, newsletter/apply form back ends.
