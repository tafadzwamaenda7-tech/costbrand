import { SITE_URL } from "@/lib/site-meta";

export type SitemapEntry = {
  path: string;
  changefreq: "daily" | "weekly" | "monthly" | "yearly";
  priority: number;
};

/**
 * Canonical, indexable routes only. Aliases (/about-us, /our-products,
 * /production-and-global-sourcing, /privacy-policy, /terms-and-conditions)
 * canonicalise to these paths, so they stay out of the sitemap.
 */
export const sitemapEntries: readonly SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: 1.0 },
  { path: "/agriculture", changefreq: "monthly", priority: 0.9 },
  { path: "/horticulture", changefreq: "monthly", priority: 0.9 },
  { path: "/international-sourcing", changefreq: "monthly", priority: 0.9 },
  { path: "/machinery", changefreq: "monthly", priority: 0.8 },
  { path: "/about", changefreq: "monthly", priority: 0.8 },
  { path: "/projects", changefreq: "monthly", priority: 0.7 },
  { path: "/global-market-reach", changefreq: "monthly", priority: 0.7 },
  { path: "/contact-us", changefreq: "yearly", priority: 0.8 },
  { path: "/privacy", changefreq: "yearly", priority: 0.3 },
  { path: "/terms", changefreq: "yearly", priority: 0.3 },
  { path: "/cookie-policy", changefreq: "yearly", priority: 0.3 },
];

const XML_ENTITIES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&apos;",
};

function escapeXml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => XML_ENTITIES[character] ?? character);
}

export function renderSitemap(host: string = SITE_URL): string {
  const base = host.replace(/\/+$/, "");
  const urls = sitemapEntries
    .map(({ path, changefreq, priority }) => {
      const loc = escapeXml(`${base}${path}`);
      return [
        "  <url>",
        `    <loc>${loc}</loc>`,
        `    <changefreq>${changefreq}</changefreq>`,
        `    <priority>${priority.toFixed(1)}</priority>`,
        "  </url>",
      ].join("\n");
    })
    .join("\n");

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    "</urlset>",
    "",
  ].join("\n");
}
