import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api/", "/auth/", "/analytics"] }],
    sitemap: "https://www.safehavenai.world/sitemap.xml",
    host: "https://www.safehavenai.world",
  };
}
