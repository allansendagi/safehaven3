import type { MetadataRoute } from "next";

const BASE = "https://www.safehavenai.world";

/* Public pages only. Admin, auth, analytics and API routes are left out. */
const ROUTES: [string, number][] = [
  ["/", 1],
  ["/ai-townsquare", 0.9],
  ["/readiness", 0.9],
  ["/readiness-institute", 0.9],
  ["/computable-authority", 0.9],
  ["/nomos-protocol", 0.9],
  ["/about", 0.8],
  ["/readiness/white-paper", 0.7],
  ["/book", 0.7],
  ["/join", 0.7],
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-11-28");
  return ROUTES.map(([path, priority]) => ({ url: `${BASE}${path}`, lastModified, priority }));
}
